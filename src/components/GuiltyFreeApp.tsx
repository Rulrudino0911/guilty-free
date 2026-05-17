"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ClipboardCheck, FileCheck2, Sparkles, WalletCards } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { actionDefinitions } from "@/data/seed";
import { useAppStore, AppStoreProvider } from "@/lib/app-store";
import { generateAlternativeMission } from "@/services/judgeEngine";
import { ActionButtonCard } from "@/components/ActionButtonCard";
import { AlternativeMissionSheet } from "@/components/AlternativeMissionSheet";
import { AppHeader } from "@/components/AppHeader";
import { ApprovalReviewOverlay } from "@/components/ApprovalReviewOverlay";
import { Badge } from "@/components/ui/Badge";
import { BottomNav } from "@/components/BottomNav";
import { Button } from "@/components/ui/Button";
import { GuiltFreeGaugeCard } from "@/components/GuiltFreeGaugeCard";
import { HomeHero } from "@/components/HomeHero";
import { MobileShell } from "@/components/MobileShell";
import { ReceiptCard } from "@/components/ReceiptCard";
import { ScoreGauge } from "@/components/ScoreGauge";
import { TodayActionCard } from "@/components/TodayActionCard";
import { Toast } from "@/components/ui/Toast";
import { TransactionAuditCard } from "@/components/TransactionAuditCard";
import { WishItemCard } from "@/components/WishItemCard";
import type {
  ActionDefinition,
  ActionLog,
  AlternativeMission,
  AppTab,
  ApprovalHistory,
  ToastState,
  Verdict,
  WishItem
} from "@/types";

const actionFeedback = [
  "좋은 선택이에요. 오늘의 소비 승인 점수가 올라갔습니다.",
  "절약 행동이 기록되었습니다.",
  "건강한 행동이 소비 승인 근거에 반영됩니다.",
  "오늘의 절제 기록이 다음 소비 판단에 사용됩니다.",
  "작은 선택이 예산 관리에 도움이 됩니다."
];

function InnerApp() {
  const {
    state,
    recordAction,
    previewPurchase,
    applyApprovedPurchase,
    runAudit,
    acceptMission,
    resetDemo
  } = useAppStore();
  const [activeTab, setActiveTab] = useState<AppTab>("home");
  const [toast, setToast] = useState<ToastState | null>(null);
  const [reviewItem, setReviewItem] = useState<WishItem | null>(null);
  const [reviewVerdict, setReviewVerdict] = useState<Verdict | null>(null);
  const [mission, setMission] = useState<AlternativeMission | null>(null);
  const [missionOpen, setMissionOpen] = useState(false);
  const [selectedReceipt, setSelectedReceipt] = useState<ApprovalHistory | null>(null);
  const [auditLoading, setAuditLoading] = useState(false);
  const [lastActionMessage, setLastActionMessage] = useState("행동을 기록하면 AI 심사 기준에 즉시 반영됩니다.");

  useEffect(() => {
    if (!toast) {
      return;
    }

    const timeout = window.setTimeout(() => setToast(null), 2400);
    return () => window.clearTimeout(timeout);
  }, [toast]);

  const homeStatus = state.user.guiltFreePoints >= 42 ? "승인 가능" : "기준 보완 필요";
  const latestApproval = state.approvalHistory[0] ?? null;
  const recentActions = state.actionLogs.slice(0, 3);
  const gameSkin = state.wishItems.find((item) => item.id === "wish_game_skin");

  const orderedWishItems = useMemo(() => {
    const highlighted = state.wishItems.find((item) => item.id === "wish_game_skin");
    const rest = state.wishItems.filter((item) => item.id !== "wish_game_skin");
    return highlighted ? [highlighted, ...rest] : state.wishItems;
  }, [state.wishItems]);

  function showToast(message: string, tone: ToastState["tone"] = "default") {
    setToast({
      id: `toast_${Date.now()}`,
      message,
      tone
    });
  }

  function handleRecordAction(action: ActionDefinition) {
    const log = recordAction(action.type);
    const message = actionFeedback[Math.floor(Math.random() * actionFeedback.length)];
    setLastActionMessage(message);

    if (log) {
      showToast(`${log.label} 기록 완료, +${log.points}점`, "success");
    }
  }

  function handleRequestApproval(item: WishItem) {
    const verdict = previewPurchase(item);
    setSelectedReceipt(null);

    if (verdict.status === "approved") {
      const approval = applyApprovedPurchase(item, verdict);
      setSelectedReceipt(approval);
      setActiveTab("wishes");
      showToast("소비 승인 영수증이 발급되었습니다.", "success");
      return;
    }

    setReviewItem(item);
    setReviewVerdict(verdict);
  }

  function handleOpenMission() {
    if (!reviewItem) {
      return;
    }

    setMission(generateAlternativeMission(state.user, reviewItem));
    setMissionOpen(true);
  }

  function handleAcceptMission() {
    if (!mission) {
      return;
    }

    const log = acceptMission(mission);
    if (log) {
      showToast(`${log.label} 기록 완료, +${log.points}점`, "success");
      setLastActionMessage("추천 미션이 기록되었습니다. 같은 소비를 다시 검토할 수 있어요.");
    }
    setMissionOpen(false);
  }

  function handleRetryFromMission() {
    if (!reviewItem) {
      setMissionOpen(false);
      return;
    }

    const latest = state.wishItems.find((item) => item.id === reviewItem.id) ?? reviewItem;
    setMissionOpen(false);
    handleRequestApproval(latest);
  }

  function handleAudit() {
    setAuditLoading(true);
    window.setTimeout(() => {
      const results = runAudit();
      setAuditLoading(false);
      showToast(results.length > 1 ? "소비 패턴 진단이 완료되었습니다." : "소비 흐름을 확인했습니다.", "success");
    }, 950);
  }

  function handleReset() {
    resetDemo();
    setSelectedReceipt(null);
    setReviewItem(null);
    setReviewVerdict(null);
    setMissionOpen(false);
    setActiveTab("home");
    setLastActionMessage("데모 상태가 초기화되었습니다. 낮은 점수에서 다시 시작합니다.");
    showToast("데모 상태가 초기화되었습니다.", "default");
  }

  function renderContent() {
    if (selectedReceipt && activeTab === "wishes") {
      return (
        <ScrollableContent key="receipt">
          <ReceiptCard
            approval={selectedReceipt}
            onCopy={() => showToast("공유 카드가 복사되었습니다.", "success")}
          />
        </ScrollableContent>
      );
    }

    if (activeTab === "actions") {
      return (
        <ScrollableContent key="actions">
          <ActionScreen
            score={state.user.guiltFreePoints}
            message={lastActionMessage}
            onRecord={handleRecordAction}
          />
        </ScrollableContent>
      );
    }

    if (activeTab === "wishes") {
      return (
        <ScrollableContent key="wishes">
          <WishScreen
            score={state.user.guiltFreePoints}
            items={orderedWishItems}
            onRequest={handleRequestApproval}
          />
        </ScrollableContent>
      );
    }

    if (activeTab === "audit") {
      return (
        <ScrollableContent key="audit">
          <AuditScreen
            transactions={state.transactions}
            results={state.auditResults.slice(0, 3)}
            loading={auditLoading}
            onAudit={handleAudit}
          />
        </ScrollableContent>
      );
    }

    return (
      <ScrollableContent key="home">
        <HomeScreen
          score={state.user.guiltFreePoints}
          status={homeStatus}
          monthlyBudget={state.user.monthlyBudget}
          recentActions={recentActions}
          latestApproval={latestApproval}
          gameSkin={gameSkin}
          nickname={state.user.nickname}
          onReset={handleReset}
          onRecord={handleRecordAction}
          onGoActions={() => setActiveTab("actions")}
          onGoWishes={() => setActiveTab("wishes")}
          onGoAudit={() => setActiveTab("audit")}
          onRequestGameSkin={(item) => handleRequestApproval(item)}
        />
      </ScrollableContent>
    );
  }

  return (
    <MobileShell>
      {activeTab !== "home" || selectedReceipt ? (
        <AppHeader
          onReset={handleReset}
          nickname={state.user.nickname}
          status={homeStatus}
          onBack={selectedReceipt ? () => setSelectedReceipt(null) : undefined}
        />
      ) : null}
      <div className="relative flex min-h-0 flex-1 flex-col">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={`${activeTab}-${selectedReceipt?.id ?? "main"}`}
            initial={{ opacity: 0, x: 8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -8 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="min-h-0 flex-1"
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </div>
      {!selectedReceipt ? (
        <BottomNav
          activeTab={activeTab}
          onChange={(tab) => {
            setActiveTab(tab);
            setSelectedReceipt(null);
          }}
        />
      ) : null}
      <ApprovalReviewOverlay
        open={Boolean(reviewItem && reviewVerdict)}
        item={reviewItem}
        verdict={reviewVerdict}
        currentPoints={state.user.guiltFreePoints}
        onClose={() => {
          setReviewItem(null);
          setReviewVerdict(null);
        }}
        onGoActions={() => {
          setReviewItem(null);
          setReviewVerdict(null);
          setActiveTab("actions");
        }}
        onAlternativeMission={handleOpenMission}
      />
      <AlternativeMissionSheet
        open={missionOpen}
        mission={mission}
        item={reviewItem}
        onClose={() => setMissionOpen(false)}
        onAccept={handleAcceptMission}
        onRetry={handleRetryFromMission}
      />
      <Toast toast={toast} offset={selectedReceipt ? "base" : "nav"} />
    </MobileShell>
  );
}

function ScrollableContent({ children }: { children: React.ReactNode }) {
  return (
    <div className="no-scrollbar h-full min-h-0 overflow-y-auto px-0 pb-4">
      {children}
    </div>
  );
}

function HomeScreen({
  score,
  status,
  monthlyBudget,
  recentActions,
  latestApproval,
  gameSkin,
  nickname,
  onReset,
  onRecord,
  onGoActions,
  onGoWishes,
  onGoAudit,
  onRequestGameSkin
}: {
  score: number;
  status: string;
  monthlyBudget: number;
  recentActions: ActionLog[];
  latestApproval: ApprovalHistory | null;
  gameSkin?: WishItem;
  nickname: string;
  onReset: () => void;
  onRecord: (action: ActionDefinition) => void;
  onGoActions: () => void;
  onGoWishes: () => void;
  onGoAudit: () => void;
  onRequestGameSkin: (item: WishItem) => void;
}) {
  const todayPoints = Math.max(0, recentActions.reduce((sum, action) => sum + action.points, 0));

  return (
    <div className="pb-6">
      <HomeHero nickname={nickname} status={status} score={score} onReset={onReset} />
      <GuiltFreeGaugeCard score={score} todayPoints={todayPoints} monthlyBudget={monthlyBudget} />

      <div className="mt-4 space-y-4">
        <TodayActionCard actions={recentActions} onRecord={onRecord} />

      {gameSkin ? (
        <section className="mx-4 rounded-[28px] bg-white p-4 shadow-soft">
          <div className="mb-3 flex items-center justify-between gap-3">
            <div>
              <p className="text-[12px] font-medium text-mute">데모 승인 요청</p>
              <h3 className="mt-1 text-[18px] font-semibold leading-6">게임 스킨 35,000원</h3>
            </div>
            <Badge tone={score >= gameSkin.requiredPoints ? "success" : "danger"}>
              {score >= gameSkin.requiredPoints ? "요청 가능" : `${gameSkin.requiredPoints - score}점 부족`}
            </Badge>
          </div>
          <Button fullWidth variant="primary" onClick={() => onRequestGameSkin(gameSkin)}>
            게임 스킨 승인 요청
          </Button>
        </section>
      ) : null}

      <section className="mx-4 rounded-[28px] bg-white p-4 shadow-soft">
        <div className="mb-2.5 flex items-center justify-between">
          <h2 className="text-[18px] font-semibold">최근 승인/보류</h2>
          <Badge tone={latestApproval ? "success" : "neutral"}>{latestApproval ? "영수증 있음" : "대기"}</Badge>
        </div>
        <div className="rounded-[20px] bg-[#F3F6FB] p-3.5">
          {latestApproval ? (
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-[11px] font-medium text-mute">승인 번호 {latestApproval.caseNumber}</p>
                <h3 className="mt-1 text-[15px] font-semibold">{latestApproval.wishItem.title}</h3>
              </div>
              <Badge tone="success">{latestApproval.verdict.receiptGrade}</Badge>
            </div>
          ) : (
            <p className="text-[13px] font-medium leading-5 text-mute">
              승인 요청을 하면 AI 판정과 영수증 기록이 여기에 남습니다.
            </p>
          )}
        </div>
      </section>

      <section className="mx-4 grid grid-cols-1 gap-2 pb-2">
        <Button fullWidth variant="dark" onClick={onGoWishes} icon={<ClipboardCheck size={17} aria-hidden="true" />}>
          소비 승인 요청
        </Button>
        <div className="grid grid-cols-2 gap-2">
          <Button fullWidth variant="secondary" onClick={onGoActions} icon={<Sparkles size={17} aria-hidden="true" />}>
            행동 기록하기
          </Button>
          <Button fullWidth variant="secondary" onClick={onGoAudit} icon={<WalletCards size={17} aria-hidden="true" />}>
            소비 패턴 진단
          </Button>
        </div>
      </section>
      </div>
    </div>
  );
}

function ActionScreen({
  score,
  message,
  onRecord
}: {
  score: number;
  message: string;
  onRecord: (action: ActionDefinition) => void;
}) {
  return (
    <div className="space-y-4 px-4 pb-6">
      <section className="flex items-center justify-between rounded-[28px] bg-white p-4 shadow-soft">
        <div>
          <p className="text-[12px] font-medium text-mute">오늘의 승인 점수</p>
          <h2 className="mt-1 text-[22px] font-semibold leading-7">행동 기록하기</h2>
          <p className="mt-2 max-w-[190px] text-[13px] font-medium leading-5 text-mute">{message}</p>
        </div>
        <ScoreGauge score={score} size="sm" />
      </section>
      <div className="grid grid-cols-2 gap-2.5">
        {actionDefinitions.map((action) => (
          <ActionButtonCard key={action.type} action={action} onRecord={onRecord} />
        ))}
      </div>
    </div>
  );
}

function WishScreen({
  score,
  items,
  onRequest
}: {
  score: number;
  items: WishItem[];
  onRequest: (item: WishItem) => void;
}) {
  return (
    <div className="space-y-3.5 px-4 pb-6">
      <section className="rounded-[28px] bg-white p-4 shadow-soft">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-[12px] font-medium text-mute">소비 목표</p>
            <h2 className="mt-1 text-[22px] font-semibold leading-7">AI판결</h2>
            <p className="mt-2 text-[13px] font-medium leading-5 text-mute">현재 점수와 필요 점수를 기준으로 AI가 소비를 검토합니다.</p>
          </div>
          <Badge tone="primary">{score}점</Badge>
        </div>
      </section>
      {items.map((item) => (
        <WishItemCard key={item.id} item={item} currentPoints={score} onRequest={onRequest} />
      ))}
    </div>
  );
}

function AuditScreen({
  transactions,
  results,
  loading,
  onAudit
}: {
  transactions: Parameters<typeof TransactionAuditCard>[0]["transaction"][];
  results: Parameters<typeof TransactionAuditCard>[0]["result"][];
  loading: boolean;
  onAudit: () => void;
}) {
  return (
    <div className="space-y-4 px-4 pb-6">
      <section className="rounded-[28px] bg-white p-4 shadow-soft">
        <div className="mb-3 flex items-center justify-between gap-4">
          <div>
            <p className="text-[12px] font-medium text-mute">Mock transaction feed</p>
            <h2 className="mt-1 text-[22px] font-semibold leading-7">소비 패턴 진단</h2>
          </div>
          <div className="flex h-11 w-11 items-center justify-center rounded-[18px] bg-primary-soft text-primary">
            <FileCheck2 size={20} aria-hidden="true" />
          </div>
        </div>
        <p className="text-[13px] font-medium leading-5 text-mute">
          실제 오픈뱅킹 대신 샘플 거래내역을 분석해 조정 미션을 추천합니다.
        </p>
        <Button
          fullWidth
          className="mt-4"
          variant="dark"
          disabled={loading}
          onClick={onAudit}
          icon={loading ? undefined : <ArrowRight size={17} aria-hidden="true" />}
        >
          {loading ? "최근 소비 패턴을 분석하고 있어요..." : "소비 패턴 진단 시작"}
        </Button>
      </section>

      <section>
        <h3 className="mb-2.5 text-[18px] font-semibold">거래내역</h3>
        <div className="space-y-2">
          {transactions.map((transaction) => (
            <TransactionAuditCard key={transaction?.id} transaction={transaction} />
          ))}
        </div>
      </section>

      <section>
        <div className="mb-2.5 flex items-center justify-between">
          <h3 className="text-[18px] font-semibold">AI 진단 결과</h3>
          <Badge tone={results.length > 0 ? "primary" : "neutral"}>{results.length > 0 ? "분석됨" : "대기"}</Badge>
        </div>
        <div className="space-y-3">
          {loading ? (
            <motion.div
              initial={{ opacity: 0.6 }}
              animate={{ opacity: 1 }}
              transition={{ repeat: Infinity, repeatType: "reverse", duration: 0.8 }}
              className="rounded-[28px] bg-white p-5 text-[13px] font-bold text-mute shadow-soft"
            >
              최근 소비 패턴을 분석하고 있어요...
            </motion.div>
          ) : results.length > 0 ? (
            results.map((result) => <TransactionAuditCard key={result?.id} result={result} />)
          ) : (
            <div className="rounded-[28px] bg-white p-5 text-[13px] font-semibold leading-5 text-mute shadow-soft">
              진단을 시작하면 반복 지출과 회복 미션이 이곳에 표시됩니다.
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export function GuiltyFreeApp() {
  return (
    <AppStoreProvider>
      <InnerApp />
    </AppStoreProvider>
  );
}
