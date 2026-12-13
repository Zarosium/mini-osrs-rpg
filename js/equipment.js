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
    image: "images/bronze_axe.png",
  },
  {
    id: "iron",
    name: "Iron Axe",
    cost: 25,
    speedMultiplier: 0.5,   // twice as fast
    xpBonus: 10,          // +10 XP per log
    respawnMultiplier: 0.5, // twice as fast respawn
    color: "#e2e8f0",
    image: "images/iron_axe.png",
  },
  {
    id: "mithril",
    name: "Mithril Axe",
    cost: 75,
    speedMultiplier: 0.35,  // nearly 3x as fast
    xpBonus: 25,          // +25 XP per log
    respawnMultiplier: 0.35,
    color: "#166f96",
    image: "images/mithril_axe.png",
  },
  {
    id: "adamant",
    name: "Adamant Axe",
    cost: 150,
    speedMultiplier: 0.50,
    xpBonus: 35,
    respawnMultiplier: 0.50,
    color: "#34d399",
    image: "images/adamant_axe.png",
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
    image: "images/bronze_pickaxe.png",
  },
  {
    id: "iron_pick",
    name: "Iron Pickaxe",
    cost: 30,
    speedMultiplier: 0.5,   // twice as fast
    xpBonus: 10,          // +10 XP per ore
    respawnMultiplier: 0.5, // twice as fast respawn
    color: "#e2e8f0",
    image: "images/iron_pickaxe.png",
  },
  {
    id: "mithril_pick",
    name: "Mithril Pickaxe",
    cost: 85,
    speedMultiplier: 0.35,  // nearly 3x as fast
    xpBonus: 25,          // +25 XP per ore
    respawnMultiplier: 0.35,
    color: "#2040f5",
    image: "images/mithril_pickaxe.png",
  },
  {
    id: "adamant_pick",
    name: "Adamant Pickaxe",
    cost: 150,
    speedMultiplier: 0.50,
    xpBonus: 35,
    respawnMultiplier: 0.35,
    color: "#34d399",
    image: "images/adamant_pickaxe.png",
  },
];

export function getCurrentPickaxe() {
  return PICKAXES[state.pickaxeTier] || PICKAXES[0];
}

export function getNextPickaxe() {
  return PICKAXES[state.pickaxeTier + 1] || null;
}

//Fishing
export const FISHING_TOOLS = [
  {
    id: "small_net",
    name: "Small Net",
    cost: 0,
    speedMultiplier: 2,
    xpBonus: 0,
    color: "#d4d4d8",
  },
  {
    id: "fishing_rod",
    name: "Fishing Rod",
    cost: 100,
    speedMultiplier: 1.1,
    xpBonus: 5,
    color: "#a16207",
  },
];

export function getCurrentFishingTool() {
  return FISHING_TOOLS[state.fishingToolTier] || FISHING_TOOLS[0];
}

export function getNextFishingTool() {
  return FISHING_TOOLS[state.fishingToolTier + 1] || null;
}

//swords
export const SWORDS = [
  {
    id: "bronze_sword",
    name: "Bronze Sword",
    cost: 20,
    damageBonus: 0,
    attackspeed: 2.0,
    reqLevel: 1,
    color: "#b45309",
    image: "images/bronze_sword.png",
  },
  {
    id: "iron_sword",
    name: "Iron Sword",
    cost: 40,
    damageBonus: 5,
    attackspeed: 2.0,
    reqLevel: 5,
    color: "#e2e8f0",
    image: "images/iron_sword.png",
  },
  {
    id: "mithril_sword",
    name: "Mithril Sword",
    cost: 100,
    damageBonus: 12,
    attackspeed: 2.0,
    reqLevel: 10,
    color: "#166f96",
    image: "images/mithril_sword.png",
  },
  { 
    id: "adamant_sword",
    name: "Adamant Sword",
    cost: 200,
    damageBonus: 18,
    attackspeed: 2.0,
    reqLevel: 15,
    color: "rgba(30, 155, 61, 0.59)",
    image: "images/adamant_sword.png",
  }, 
  {
    id: "quick_sword",
    name: "Quick_Sword",
    cost: 400,
    damageBonus: 12,
    attackspeed: 0.5,
    reqLevel: 20,
    color: "rgb(240, 29, 29)",
    image: "images/quick_sword.png",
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
    reqLevel: 1,
    image: "images/short_bow.png",
    color: "rgb(143, 104, 47)",
  },
  {
    id: "long_bow",
    name: "Long Bow",
    cost: 50,
    damageBonus: 10,
    attackspeed: 2.0,
    reqLevel: 5,
    image: "images/long_bow.png",
    color: "rgb(143, 104, 47)"
  },
  {
    id: "redwood_short_bow",
    name: "Redwood Short Bow",
    cost: 100,
    damageBonus: 20,
    attackspeed: 2.0,
    reqLevel: 10,
    image: "images/redwood_short_bow.png",
    color: "rgb(110, 20, 40)"
  },
  {
    id: "quick_bow",
    name: "Quick Bow",
    cost: 200,
    damageBonus: 15,
    attackspeed: 0.5,
    reqLevel: 20,
    image: "images/quick_bow.png",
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
    reqLevel: 1,
    color: "#cbd5e1",
    projectileColor: "#e2e8f0",
    image: "images/staff.png",
  },
  {
    id: "water_staff",
    name: "Water Staff",
    cost: 50,
    damageBonus: 7,
    attackspeed: 3.0,
    reqLevel: 5,
    color: "#38bdf8",
    projectileColor: "#3b82f6",
    image: "images/water_staff.png",
  },
  {
    id: "fire_staff",
    name: "Fire Staff",
    cost: 75,
    damageBonus: 12,
    attackspeed: 3.0,
    reqLevel: 10,
    color: "#ef4444",
    projectileColor: "#ef4444",
    image: "images/fire_staff.png",
  },
  {
    id: "earth_staff",
    name: "Earth Staff",
    cost: 100,
    damageBonus: 18,
    attackspeed: 3.0,
    reqLevel: 15,
    color: "#22c55e",
    projectileColor: "#22c55e",
    image: "images/earth_staff.png",
  },
  {
    id: "elder_staff",
    name: "Elder_staff",
    cost: 200,
    damageBonus: 14,
    attackspeed: 0.5,
    reqLevel: 20,
    color: "rgb(0, 0, 0)",
    projectileColor: "rgb(0, 0, 0)",
    image: "images/elder_staff.png",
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




