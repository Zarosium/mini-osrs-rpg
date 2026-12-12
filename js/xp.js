import { state } from "./state.js";
import { player } from "./player.js";
import { trees, rocks, fishingSpots} from "./world.js";

export function getLevelFromXp(xp) {
  let level = 1;
  let xpNeededForNext = 50;
  let remainingXp = Math.max(0, Number(xp) || 0);

  while (remainingXp >= xpNeededForNext) {
    remainingXp -= xpNeededForNext;
    level += 1;
    xpNeededForNext = Math.floor(xpNeededForNext * 1.25);
  }

  return level;
}

export function getXpForLevel(level) {
  const targetLevel = Math.max(1, Number(level) || 1);
  let totalXp = 0;
  let xpNeededForNext = 50;

  for (let lv = 1; lv < targetLevel; lv++) {
    totalXp += xpNeededForNext;
    xpNeededForNext = Math.floor(xpNeededForNext * 1.25);
  }

  return totalXp;
}

export function getWoodcuttingLevel() {
  return getLevelFromXp(state.woodcuttingXp);
}

export function getMiningLevel() {
  return getLevelFromXp(state.miningXp);
}

export function getHpLevel() {
  return getLevelFromXp(player.hpXp);
}

export function getAttackLevel() {
  return getLevelFromXp(player.attackXp);
}

export function getRangedLevel() {
  return getLevelFromXp(player.rangedXp);
}

export function getMagicLevel() {
  return getLevelFromXp(player.magicXp);
}

export function getFishingLevel() {
  return getLevelFromXp(state.fishingXp);
}

export function syncPlayerMaxHp(healDifference = true) {
  const prevMaxHp = player.maxHp;
  player.maxHp = 10 + (getHpLevel() - 1) * 2;
  if (healDifference && player.maxHp > prevMaxHp) {
    player.hp += player.maxHp - prevMaxHp;
  }
  player.hp = Math.min(player.hp, player.maxHp);
}

export function getCurrentActionStatus() {
  const activeTree = trees.find((t) => t.isChopping);
  if (activeTree) {
    return `Chopping ${activeTree.label} (${Math.floor(activeTree.chopProgress)}%)`;
  }

  const activeRock = rocks.find((r) => r.isMining);
  if (activeRock) {
    return `Mining ${activeRock.label} (${Math.floor(activeRock.mineProgress)}%)`;
  }

  const activeSpot = fishingSpots.find((s) => s.isFishing);
  if (activeSpot) {
    return `Fishing ${activeSpot.label} (${Math.floor(activeSpot.fishProgress)}%)`;
  }

  if (player.combatTarget && !player.combatTarget.isDead) {
    return `Fighting ${player.combatTarget.name} (${player.combatTarget.hp}/${player.combatTarget.maxHp} HP)`;
  }

  if (player.targetX !== null && player.targetY !== null) {
    if (player.pendingAction === "chop" && player.pendingTarget) {
      return `Walking to ${player.pendingTarget.label}...`;
    }
    if (player.pendingAction === "mine" && player.pendingTarget) {
      return `Walking to ${player.pendingTarget.label}...`;
    }
    if (player.pendingAction === "sell") {
      return "Walking to Shop Stall...";
    }
    if (player.pendingAction === "attack" && player.pendingTarget) {
      return `Engaging ${player.pendingTarget.name}...`;
    }
    if (player.pendingAction === "heal") {
      return "Walking to Campfire...";
    }
    return "Walking...";
  }

  return "Idle";
}