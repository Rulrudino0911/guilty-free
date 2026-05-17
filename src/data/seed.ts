import type { ActionDefinition, AppState, Transaction, UserProfile, WishItem } from "@/types";

export const seedUser: UserProfile = {
  id: "user_gf_001",
  nickname: "수진",
  personaType: "judge",
  characterLevel: 1,
  guiltFreePoints: 22,
  monthlyBudget: 520000
};

export const actionDefinitions: ActionDefinition[] = [
  {
    type: "campus_meal",
    label: "학식 먹음",
    points: 14,
    description: "외식 예산을 안정적으로 낮췄어요.",
    icon: "utensils"
  },
  {
    type: "skip_delivery",
    label: "배달 참음",
    points: 18,
    description: "즉흥 지출을 한 번 줄였어요.",
    icon: "bike"
  },
  {
    type: "ten_thousand_steps",
    label: "만보 걸음",
    points: 16,
    description: "건강 행동이 승인 근거에 반영돼요.",
    icon: "footprints"
  },
  {
    type: "reduce_cafe",
    label: "카페 지출 줄임",
    points: 12,
    description: "반복 소액 지출을 조정했어요.",
    icon: "coffee"
  },
  {
    type: "reduce_convenience",
    label: "편의점 지출 줄임",
    points: 10,
    description: "작은 지출을 예산 안으로 돌렸어요.",
    icon: "store"
  },
  {
    type: "study_done",
    label: "공부/과제 완료",
    points: 13,
    description: "계획된 루틴이 소비 판단에 반영돼요.",
    icon: "book"
  }
];

export const seedWishItems: WishItem[] = [
  {
    id: "wish_chicken",
    title: "치킨",
    category: "식비",
    price: 20000,
    requiredPoints: 42,
    status: "insufficient"
  },
  {
    id: "wish_game_skin",
    title: "게임 스킨",
    category: "디지털 콘텐츠",
    price: 35000,
    requiredPoints: 68,
    status: "insufficient"
  },
  {
    id: "wish_starbucks",
    title: "스타벅스",
    category: "카페",
    price: 6500,
    requiredPoints: 28,
    status: "insufficient"
  },
  {
    id: "wish_birthday_cafe",
    title: "아이돌 생일카페",
    category: "취미",
    price: 18000,
    requiredPoints: 46,
    status: "insufficient"
  },
  {
    id: "wish_concert_goods",
    title: "콘서트 굿즈",
    category: "굿즈",
    price: 49000,
    requiredPoints: 86,
    status: "insufficient"
  }
];

const yesterday = new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString();
const twoDaysAgo = new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString();

export const seedTransactions: Transaction[] = [
  {
    id: "tx_starbucks_yesterday",
    merchant: "스타벅스",
    amount: 6500,
    category: "cafe",
    createdAt: yesterday,
    judged: false
  },
  {
    id: "tx_delivery_yesterday",
    merchant: "배달의민족",
    amount: 21000,
    category: "delivery",
    createdAt: yesterday,
    judged: false
  },
  {
    id: "tx_convenience_two_days",
    merchant: "편의점",
    amount: 8900,
    category: "convenience",
    createdAt: twoDaysAgo,
    judged: false
  },
  {
    id: "tx_cafe_two_days",
    merchant: "동네 카페",
    amount: 5800,
    category: "cafe",
    createdAt: twoDaysAgo,
    judged: false
  }
];

export const initialState: AppState = {
  user: seedUser,
  actionLogs: [],
  wishItems: seedWishItems,
  transactions: seedTransactions,
  approvalHistory: [],
  auditResults: []
};
