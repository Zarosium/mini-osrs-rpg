import { state } from "./state.js";

// axes
export const AXES = [
  {
    id: "bronze",
    name: "Bronze Axe",
    cost: 0,
    speedMultiplier: 1,     // normal chop speed
    xpBonus: 0,           // normal tree XP
    respawnMultiplier: 1, // normal respawn time
    color: "#b45309",
  },
  {
    id: "iron",
    name: "Iron Axe",
    cost: 25,
    speedMultiplier: 0.5,   // twice as fast
    xpBonus: 10,          // +10 XP per log
    respawnMultiplier: 0.5, // twice as fast respawn
    color: "#e2e8f0",
  },
  {
    id: "mithril",
    name: "Mithril Axe",
    cost: 75,
    speedMultiplier: 0.35,  // nearly 3x as fast
    xpBonus: 25,          // +25 XP per log
    respawnMultiplier: 0.35,
    color: "#166f96",
  },
  {
    id: "adamant",
    name: "Adamant Axe",
    cost: 150,
    speedMultiplier: 0.50,
    xpBonus: 35,
    respawnMultiplier: 0.50,
    color: "#34d399",
  },
];

export function getCurrentAxe() {
  return AXES[state.axeTier] || AXES[0];
}

export function getNextAxe() {
  return AXES[state.axeTier + 1] || null;
}

// pickaxes
export const PICKAXES = [
  {
    id: "bronze_pick",
    name: "Bronze Pickaxe",
    cost: 0,
    speedMultiplier: 1,     // normal mine speed
    xpBonus: 0,           // normal rock XP
    respawnMultiplier: 1, // normal respawn time
    color: "#b45309",
  },
  {
    id: "iron_pick",
    name: "Iron Pickaxe",
    cost: 30,
    speedMultiplier: 0.5,   // twice as fast
    xpBonus: 10,          // +10 XP per ore
    respawnMultiplier: 0.5, // twice as fast respawn
    color: "#e2e8f0",
  },
  {
    id: "mithril_pick",
    name: "Mithril Pickaxe",
    cost: 85,
    speedMultiplier: 0.35,  // nearly 3x as fast
    xpBonus: 25,          // +25 XP per ore
    respawnMultiplier: 0.35,
    color: "#2040f5",
  },
  {
    id: "adamant_pick",
    name: "Adamant Pickaxe",
    cost: 150,
    speedMultiplier: 0.50,
    xpBonus: 35,
    respawnMultiplier: 0.35,
    color: "#34d399",
  },
];

export function getCurrentPickaxe() {
  return PICKAXES[state.pickaxeTier] || PICKAXES[0];
}

export function getNextPickaxe() {
  return PICKAXES[state.pickaxeTier + 1] || null;
}

//swords
export const SWORDS = [
  {
    id: "bronze_sword",
    name: "Bronze Sword",
    cost: 20,
    damageBonus: 0,
    attackspeed: 2.0,
    color: "#b45309",
  },
  {
    id: "iron_sword",
    name: "Iron Sword",
    cost: 40,
    damageBonus: 5,
    attackspeed: 2.0,
    color: "#e2e8f0",
  },
  {
    id: "mithril_sword",
    name: "Mithril Sword",
    cost: 100,
    damageBonus: 12,
    attackspeed: 2.0,
    color: "#166f96",
  },
  { 
    id: "adamant_sword",
    name: "Adamant Sword",
    cost: 200,
    damageBonus: 18,
    attackspeed: 2.0,
    color: "rgba(30, 155, 61, 0.59)"
  }, 
  {
    id: "quick_sword",
    name: "Quick_Sword",
    cost: 400,
    damageBonus: 12,
    attackspeed: 0.5,
    color: "rgb(240, 29, 29)"
  }
];

export function getCurrentSword() {
  if (state.swordTier < 0) {
    return {
      id: "none",
      name: "Unarmed",
      cost: 0,
      damageBonus: 0,
      color: null,
    };
  }
  return SWORDS[state.swordTier] || SWORDS[0];
}

export function getNextSword() {
  return SWORDS[state.swordTier + 1] || null;
}

//bows
export const BOWS = [
  {
    id: "short_bow",
    name: "Short Bow",
    cost: 20,
    damageBonus: 3,
    attackspeed: 3.0,
    color: "rgb(143, 104, 47)",
  },
  {
    id: "long_bow",
    name: "Long Bow",
    cost: 50,
    damageBonus: 10,
    attackspeed: 2.0,
    color: "rgb(143, 104, 47)"
  },
  {
    id: "redwood_short_bow",
    name: "Redwood Short Bow",
    cost: 100,
    damageBonus: 20,
    attackspeed: 2.0,
    color: "rgb(110, 20, 40)"
  },
  {
    id: "quick_bow",
    name: "Quick Bow",
    cost: 200,
    damageBonus: 15,
    attackspeed: 0.5,
    color: "rgb(240, 236, 25)"
  }
];

export function getCurrentBow() {
  if (state.bowTier < 0) {
    return {
      id: "none",
      name: "Unarmed",
      cost: 0,
      damageBonus: 0,
      color: null,
    };
  }
  return BOWS[state.bowTier] || BOWS[0];
}

export function getNextBow() {
  return BOWS[state.bowTier + 1] || null;
}

// staffs
export const STAFFS = [
  {
    id: "staff",
    name: "Staff",
    cost: 25,
    damageBonus: 3,
    attackspeed: 3.0,
    color: "#cbd5e1",
    projectileColor: "#e2e8f0",
  },
  {
    id: "water_staff",
    name: "Water Staff",
    cost: 50,
    damageBonus: 7,
    attackspeed: 3.0,
    color: "#38bdf8",
    projectileColor: "#3b82f6",
  },
  {
    id: "fire_staff",
    name: "Fire Staff",
    cost: 75,
    damageBonus: 12,
    attackspeed: 3.0,
    color: "#ef4444",
    projectileColor: "#ef4444",
  },
  {
    id: "earth_staff",
    name: "Earth Staff",
    cost: 100,
    damageBonus: 18,
    attackspeed: 3.0,
    color: "#22c55e",
    projectileColor: "#22c55e",
  },
  {
    id: "elder_staff",
    name: "Elder_staff",
    cost: 200,
    damageBonus: 14,
    attackspeed: 0.5,
    color: "rgb(0, 0, 0)",
    projectileColor: "rgb(0, 0, 0)",
  }
];

export function getCurrentStaff() {
  if (state.staffTier < 0) {
    return {
      id: "none",
      name: "Unarmed",
      cost: 0,
      damageBonus: 0,
      color: null,
      projectileColor: "#38bdf8",
    };
  }
  return STAFFS[state.staffTier] || STAFFS[0];
}

export function getNextStaff() {
  return STAFFS[state.staffTier + 1] || null;
}




