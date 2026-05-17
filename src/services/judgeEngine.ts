import { actionDefinitions } from "@/data/seed";
import type {
  ActionLog,
  AlternativeMission,
  AuditResult,
  MissingRequirement,
  Transaction,
  TransactionCategory,
  UserProfile,
  Verdict,
  WishItem
} from "@/types";

const receiptGrades = ["Balanced", "Good Choice", "Excellent Control"] as const;

export function calculateGuiltFreePoints(actionLogs: ActionLog[]) {
  return actionLogs.reduce((total, log) => total + log.points, 0);
}

function formatActionReason(log: ActionLog) {
  return `${log.label} ${log.points}점`;
}

function buildApprovalReasons(actionLogs: ActionLog[]) {
  const recent = [...actionLogs]
    .sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt))
    .slice(0, 3);

  if (recent.length === 0) {
    return ["오늘의 기본 예산 범위"];
  }

  return recent.map(formatActionReason);
}

function pickReceiptGrade(userPoints: number, requiredPoints: number): (typeof receiptGrades)[number] {
  const surplus = userPoints - requiredPoints;

  if (surplus >= 34) {
    return "Excellent Control";
  }

  if (surplus >= 14) {
    return "Good Choice";
  }

  return "Balanced";
}

function buildMissingRequirements(missingPoints: number): MissingRequirement[] {
  if (missingPoints <= 12) {
    return [{ label: "카페 지출 줄임 1회", points: 12 }];
  }

  if (missingPoints <= 16) {
    return [{ label: "만보 걷기 1회", points: 16 }];
  }

  if (missingPoints <= 24) {
    return [
      { label: "학식 1회", points: 14 },
      { label: "편의점 지출 줄임 1회", points: 10 }
    ];
  }

  return [
    { label: "학식 1회", points: 14 },
    { label: "만보 걷기 1회", points: 16 },
    { label: "배달 참기 1회", points: 18 }
  ];
}

export function evaluatePurchase(user: UserProfile, wishItem: WishItem, actionLogs: ActionLog[]): Verdict {
  const missingPoints = Math.max(wishItem.requiredPoints - user.guiltFreePoints, 0);

  if (missingPoints === 0) {
    return {
      status: "approved",
      title: "승인됨",
      message: "오늘의 절약 행동과 활동 기록을 기준으로 이 소비를 승인합니다.",
      reasons: buildApprovalReasons(actionLogs),
      missingRequirements: [],
      receiptGrade: pickReceiptGrade(user.guiltFreePoints, wishItem.requiredPoints)
    };
  }

  return {
    status: "blocked",
    title: "승인 기준 미충족",
    message: "현재 점수로는 이 소비를 승인하기 어렵습니다. 추가 행동을 기록하면 다시 검토할 수 있어요.",
    reasons: ["현재 점수와 필요 점수의 차이가 남아 있습니다."],
    missingRequirements: buildMissingRequirements(missingPoints),
    receiptGrade: "Balanced",
    missingPoints
  };
}

export function generateVerdictCopy(verdict: Verdict, user: UserProfile, wishItem: WishItem) {
  if (verdict.status === "approved") {
    return `${user.nickname}님의 행동 기록이 ${wishItem.title} 소비 기준을 충족했습니다. 균형 잡힌 소비로 판단되었습니다.`;
  }

  const mission = verdict.missingRequirements.map((item) => item.label).join(" 또는 ");
  return `${wishItem.title} 승인까지 ${verdict.missingPoints ?? 0}점이 부족합니다. ${mission}을 기록한 뒤 다시 요청해 주세요.`;
}

function getCategoryLabel(category: TransactionCategory) {
  const labels: Record<TransactionCategory, string> = {
    cafe: "카페",
    delivery: "배달",
    convenience: "편의점",
    shopping: "쇼핑",
    meal: "식비"
  };

  return labels[category];
}

export function auditTransactions(
  user: UserProfile,
  transactions: Transaction[],
  actionLogs: ActionLog[]
): AuditResult[] {
  const categoryTotals = transactions.reduce<Record<TransactionCategory, { count: number; amount: number }>>(
    (acc, transaction) => {
      acc[transaction.category].count += 1;
      acc[transaction.category].amount += transaction.amount;
      return acc;
    },
    {
      cafe: { count: 0, amount: 0 },
      delivery: { count: 0, amount: 0 },
      convenience: { count: 0, amount: 0 },
      shopping: { count: 0, amount: 0 },
      meal: { count: 0, amount: 0 }
    }
  );

  const now = new Date().toISOString();
  const results: AuditResult[] = [];
  const hasCafeControl = actionLogs.some((log) => log.type === "reduce_cafe");
  const hasDeliveryControl = actionLogs.some((log) => log.type === "skip_delivery");

  if (categoryTotals.cafe.count >= 2 && !hasCafeControl) {
    results.push({
      id: `audit_cafe_${Date.now()}`,
      title: "카페 지출 반복",
      message: "최근 카페 지출이 반복되고 있어요. 이번 주에는 카페 지출을 한 번 줄여보는 것을 추천합니다.",
      severity: "caution",
      category: "cafe",
      pointAdjustment: -6,
      mission: "카페 지출 줄임 1회",
      createdAt: now
    });
  }

  if (categoryTotals.delivery.amount >= 20000 && !hasDeliveryControl) {
    results.push({
      id: `audit_delivery_${Date.now()}`,
      title: "배달 지출 주의",
      message: "배달 지출이 예산 대비 높게 나타났습니다. 다음 소비 승인 전 절약 행동을 추가해 주세요.",
      severity: "caution",
      category: "delivery",
      pointAdjustment: -8,
      mission: "배달 참음 1회",
      createdAt: now
    });
  }

  if (categoryTotals.convenience.amount >= 8000) {
    results.push({
      id: `audit_convenience_${Date.now()}`,
      title: "소액 지출 누적",
      message: "편의점 소액 지출이 누적되고 있습니다. 작은 지출을 줄이면 승인 점수가 회복됩니다.",
      severity: "notice",
      category: "convenience",
      pointAdjustment: -4,
      mission: "편의점 지출 줄임 1회",
      createdAt: now
    });
  }

  if (results.length === 0) {
    results.push({
      id: `audit_stable_${Date.now()}`,
      title: "안정적인 소비 흐름",
      message: `${getCategoryLabel("meal")}와 생활 지출이 현재 예산 안에서 관리되고 있습니다.`,
      severity: "stable",
      category: "meal",
      pointAdjustment: 0,
      mission: "현재 리듬 유지",
      createdAt: now
    });
  }

  return results.map((result) => ({
    ...result,
    message:
      user.guiltFreePoints < 30 && result.severity !== "stable"
        ? `${result.message} 현재 점수가 낮아 회복 미션을 먼저 추천합니다.`
        : result.message
  }));
}

export function generateAlternativeMission(user: UserProfile, wishItem: WishItem): AlternativeMission {
  const deficit = Math.max(wishItem.requiredPoints - user.guiltFreePoints, 0);
  const candidates = actionDefinitions
    .filter((action) => action.points >= Math.min(deficit, 18))
    .sort((a, b) => a.points - b.points);
  const action = candidates[0] ?? actionDefinitions[2];

  return {
    id: `mission_${wishItem.id}_${action.type}`,
    title: `${action.label} 기록`,
    description: `${action.label}을 기록하면 ${wishItem.title} 승인 기준에 더 가까워집니다.`,
    actionType: action.type,
    points: action.points,
    estimatedAfterPoints: user.guiltFreePoints + action.points
  };
}
