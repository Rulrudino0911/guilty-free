export type PersonaType = "coach" | "advisor" | "judge";

export type ActionType =
  | "campus_meal"
  | "skip_delivery"
  | "ten_thousand_steps"
  | "reduce_cafe"
  | "reduce_convenience"
  | "study_done";

export type WishStatus = "available" | "insufficient" | "approved" | "blocked";

export type TransactionCategory = "cafe" | "delivery" | "convenience" | "shopping" | "meal";

export type VerdictStatus = "approved" | "blocked" | "review";

export type ReceiptGrade = "Balanced" | "Good Choice" | "Excellent Control";

export type AuditSeverity = "notice" | "caution" | "stable";

export type AppTab = "home" | "actions" | "wishes" | "audit";

export interface UserProfile {
  id: string;
  nickname: string;
  personaType: PersonaType;
  characterLevel: number;
  guiltFreePoints: number;
  monthlyBudget: number;
}

export interface ActionLog {
  id: string;
  type: ActionType;
  label: string;
  points: number;
  createdAt: string;
}

export interface ActionDefinition {
  type: ActionType;
  label: string;
  points: number;
  description: string;
  icon: string;
}

export interface WishItem {
  id: string;
  title: string;
  category: string;
  price: number;
  requiredPoints: number;
  status: WishStatus;
}

export interface Transaction {
  id: string;
  merchant: string;
  amount: number;
  category: TransactionCategory;
  createdAt: string;
  judged: boolean;
}

export interface MissingRequirement {
  label: string;
  points: number;
}

export interface Verdict {
  status: VerdictStatus;
  title: string;
  message: string;
  reasons: string[];
  missingRequirements: MissingRequirement[];
  receiptGrade: ReceiptGrade;
  missingPoints?: number;
}

export interface ApprovalHistory {
  id: string;
  wishItem: WishItem;
  verdict: Verdict;
  createdAt: string;
  pointsSpent: number;
  caseNumber: string;
}

export interface AuditResult {
  id: string;
  title: string;
  message: string;
  severity: AuditSeverity;
  category: TransactionCategory;
  pointAdjustment: number;
  mission: string;
  createdAt: string;
}

export interface AlternativeMission {
  id: string;
  title: string;
  description: string;
  actionType: ActionType;
  points: number;
  estimatedAfterPoints: number;
}

export interface ToastState {
  id: string;
  message: string;
  tone?: "default" | "success" | "caution";
}

export interface AppState {
  user: UserProfile;
  actionLogs: ActionLog[];
  wishItems: WishItem[];
  transactions: Transaction[];
  approvalHistory: ApprovalHistory[];
  auditResults: AuditResult[];
}
