"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type PropsWithChildren
} from "react";
import { actionDefinitions, initialState, seedTransactions, seedWishItems } from "@/data/seed";
import { auditTransactions, evaluatePurchase } from "@/services/judgeEngine";
import type {
  ActionLog,
  ActionType,
  AlternativeMission,
  AppState,
  ApprovalHistory,
  AuditResult,
  Verdict,
  WishItem
} from "@/types";
import { createCaseNumber } from "@/lib/format";

const STORAGE_KEY = "guilty-free-state-v1";

function uid(prefix: string) {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

function normalizeWishStatus(items: WishItem[], points: number): WishItem[] {
  return items.map((item) => ({
    ...item,
    status: item.status === "approved" ? "approved" : points >= item.requiredPoints ? "available" : "insufficient"
  }));
}

function mergeSeedState(state: AppState): AppState {
  const wishMap = new Map(state.wishItems.map((item) => [item.id, item]));
  seedWishItems.forEach((item) => {
    if (!wishMap.has(item.id)) {
      wishMap.set(item.id, item);
    }
  });

  const txMap = new Map(state.transactions.map((item) => [item.id, item]));
  seedTransactions.forEach((transaction) => {
    if (!txMap.has(transaction.id)) {
      txMap.set(transaction.id, transaction);
    }
  });

  return {
    ...state,
    wishItems: normalizeWishStatus(Array.from(wishMap.values()), state.user.guiltFreePoints),
    transactions: Array.from(txMap.values())
  };
}

function loadState() {
  if (typeof window === "undefined") {
    return mergeSeedState(initialState);
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);

    if (!raw) {
      return mergeSeedState(initialState);
    }

    return mergeSeedState(JSON.parse(raw) as AppState);
  } catch {
    return mergeSeedState(initialState);
  }
}

interface AppStoreValue {
  state: AppState;
  recordAction: (type: ActionType) => ActionLog | null;
  previewPurchase: (wishItem: WishItem) => Verdict;
  applyApprovedPurchase: (wishItem: WishItem, verdict: Verdict) => ApprovalHistory;
  runAudit: () => AuditResult[];
  acceptMission: (mission: AlternativeMission) => ActionLog | null;
  resetDemo: () => void;
}

const AppStoreContext = createContext<AppStoreValue | null>(null);

export function AppStoreProvider({ children }: PropsWithChildren) {
  const [state, setState] = useState<AppState>(() => mergeSeedState(initialState));

  useEffect(() => {
    setState(loadState());
  }, []);

  useEffect(() => {
    if (typeof window !== "undefined") {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    }
  }, [state]);

  const recordAction = useCallback((type: ActionType) => {
    const definition = actionDefinitions.find((action) => action.type === type);

    if (!definition) {
      return null;
    }

    const log: ActionLog = {
      id: uid("act"),
      type: definition.type,
      label: definition.label,
      points: definition.points,
      createdAt: new Date().toISOString()
    };

    setState((current) => {
      const nextPoints = current.user.guiltFreePoints + definition.points;

      return {
        ...current,
        user: {
          ...current.user,
          guiltFreePoints: nextPoints,
          characterLevel: Math.max(current.user.characterLevel, Math.floor(nextPoints / 45) + 1)
        },
        actionLogs: [log, ...current.actionLogs],
        wishItems: normalizeWishStatus(current.wishItems, nextPoints)
      };
    });

    return log;
  }, []);

  const previewPurchase = useCallback(
    (wishItem: WishItem) => evaluatePurchase(state.user, wishItem, state.actionLogs),
    [state.actionLogs, state.user]
  );

  const applyApprovedPurchase = useCallback((wishItem: WishItem, verdict: Verdict) => {
    const pointsSpent = Math.max(10, Math.round(wishItem.requiredPoints * 0.58));
    const history: ApprovalHistory = {
      id: uid("approval"),
      wishItem: {
        ...wishItem,
        status: "approved"
      },
      verdict,
      createdAt: new Date().toISOString(),
      pointsSpent,
      caseNumber: createCaseNumber()
    };

    setState((current) => {
      const nextPoints = Math.max(0, current.user.guiltFreePoints - pointsSpent);
      const updatedItems = current.wishItems.map((item) =>
        item.id === wishItem.id ? { ...item, status: "approved" as const } : item
      );

      return {
        ...current,
        user: {
          ...current.user,
          guiltFreePoints: nextPoints
        },
        wishItems: normalizeWishStatus(updatedItems, nextPoints),
        approvalHistory: [history, ...current.approvalHistory]
      };
    });

    return history;
  }, []);

  const runAudit = useCallback(() => {
    const results = auditTransactions(state.user, state.transactions, state.actionLogs);
    const totalAdjustment = results.reduce((sum, result) => sum + result.pointAdjustment, 0);

    setState((current) => {
      const nextPoints = Math.max(0, current.user.guiltFreePoints + totalAdjustment);

      return {
        ...current,
        user: {
          ...current.user,
          guiltFreePoints: nextPoints
        },
        transactions: current.transactions.map((transaction) => ({
          ...transaction,
          judged: true
        })),
        auditResults: [...results, ...current.auditResults],
        wishItems: normalizeWishStatus(current.wishItems, nextPoints)
      };
    });

    return results;
  }, [state.actionLogs, state.transactions, state.user]);

  const acceptMission = useCallback(
    (mission: AlternativeMission) => recordAction(mission.actionType),
    [recordAction]
  );

  const resetDemo = useCallback(() => {
    setState(mergeSeedState(initialState));
    if (typeof window !== "undefined") {
      window.localStorage.removeItem(STORAGE_KEY);
    }
  }, []);

  const value = useMemo(
    () => ({
      state,
      recordAction,
      previewPurchase,
      applyApprovedPurchase,
      runAudit,
      acceptMission,
      resetDemo
    }),
    [applyApprovedPurchase, acceptMission, previewPurchase, recordAction, resetDemo, runAudit, state]
  );

  return <AppStoreContext.Provider value={value}>{children}</AppStoreContext.Provider>;
}

export function useAppStore() {
  const value = useContext(AppStoreContext);

  if (!value) {
    throw new Error("useAppStore must be used within AppStoreProvider");
  }

  return value;
}
