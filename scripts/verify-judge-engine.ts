import { actionDefinitions, seedUser, seedWishItems } from "../src/data/seed";
import { auditTransactions, calculateGuiltFreePoints, evaluatePurchase, generateAlternativeMission } from "../src/services/judgeEngine";
import type { ActionLog, Transaction } from "../src/types";

function assert(condition: boolean, message: string) {
  if (!condition) {
    throw new Error(message);
  }
}

const logs: ActionLog[] = actionDefinitions.slice(0, 3).map((action, index) => ({
  id: `test_action_${index}`,
  type: action.type,
  label: action.label,
  points: action.points,
  createdAt: new Date(Date.now() - index * 1000).toISOString()
}));

const points = calculateGuiltFreePoints(logs);
assert(points === 48, `expected 48 points, received ${points}`);

const gameSkin = seedWishItems.find((item) => item.id === "wish_game_skin");
assert(Boolean(gameSkin), "game skin seed item should exist");

const blocked = evaluatePurchase(seedUser, gameSkin!, []);
assert(blocked.status === "blocked", "low score user should be blocked for game skin");
assert((blocked.missingPoints ?? 0) > 0, "blocked verdict should include missing points");

const approved = evaluatePurchase({ ...seedUser, guiltFreePoints: 90 }, gameSkin!, logs);
assert(approved.status === "approved", "high score user should be approved");
assert(approved.reasons.length > 0, "approved verdict should include reasons");

const transactions: Transaction[] = [
  {
    id: "t1",
    merchant: "스타벅스",
    amount: 6500,
    category: "cafe",
    createdAt: new Date().toISOString(),
    judged: false
  },
  {
    id: "t2",
    merchant: "동네 카페",
    amount: 5900,
    category: "cafe",
    createdAt: new Date().toISOString(),
    judged: false
  },
  {
    id: "t3",
    merchant: "배달의민족",
    amount: 22000,
    category: "delivery",
    createdAt: new Date().toISOString(),
    judged: false
  }
];

const audits = auditTransactions(seedUser, transactions, []);
assert(audits.some((audit) => audit.category === "cafe"), "audit should detect repeated cafe spend");
assert(audits.some((audit) => audit.category === "delivery"), "audit should detect delivery spend");

const mission = generateAlternativeMission(seedUser, gameSkin!);
assert(mission.points > 0, "alternative mission should include points");

console.log("judge engine verification passed");
