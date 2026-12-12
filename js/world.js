import { player } from "./player.js";

export const WORLD_WIDTH = 2400;
export const WORLD_HEIGHT = 1400;

export const camera = {
  x: 0,
  y: 0,
  width: 800,
  height: 500,
};

export function updateCamera() {
  const targetX = player.x - camera.width / 2;
  const targetY = player.y - camera.height / 2;

  const maxX = Math.max(0, WORLD_WIDTH - camera.width);
  const maxY = Math.max(0, WORLD_HEIGHT - camera.height);

  camera.x = Math.max(0, Math.min(maxX, targetX));
  camera.y = Math.max(0, Math.min(maxY, targetY));
}

// trees
export const trees = [
  {
    id: "regular",
    label: "Tree",
    x: 840,
    y: 200,
    radius: 34,
    baseChopMs: 2000,
    baseXp: 10,
    respawnMs: 3000,
    logvalue: 5,
    treeCut: false,
    isChopping: false,
    chopProgress: 0,
    chopIntervalId: null,
    respawnTimerId: null,
    reqLevel: 1,
    canopyColor: "#22c55e",
  },
  {
    id: "oak",
    label: "Oak Tree",
    x: 940,
    y: 150,
    radius: 40,
    baseChopMs: 3200,
    baseXp: 18,
    respawnMs: 4500,
    logvalue: 12,
    treeCut: false,
    isChopping: false,
    chopProgress: 0,
    chopIntervalId: null,
    respawnTimerId: null,
    reqLevel: 5,
    canopyColor: "#15803d",
  },
  {
    id: "Willow",
    label: "Willow Tree",
    x: 950,
    y: 290,
    radius: 40,
    baseChopMs: 3200,
    baseXp: 32,
    respawnMs: 4500,
    logvalue: 25,
    treeCut: false,
    isChopping: false,
    chopProgress: 0,
    chopIntervalId: null,
    respawnTimerId: null,
    reqLevel: 10,
    canopyColor: "#1c3826",
  },
];

// rocks
export const rocks = [
  {
    id: "copper",
    label: "Copper Rock",
    x: 850,
    y: 600,
    radius: 26,
    baseMineMs: 2200,
    baseXp: 15,
    respawnMs: 3500,
    oreValue: 8,
    reqLevel: 1,
    rockCut: false,
    isMining: false,
    mineProgress: 0,
    mineIntervalId: null,
    respawnTimerId: null,
    color: "#c26d3b",
  },
  {
    id: "tin",
    label: "Tin Rock",
    x: 1000,
    y: 600,
    radius: 28,
    baseMineMs: 2800,
    baseXp: 22,
    respawnMs: 4200,
    oreValue: 14,
    reqLevel: 8,
    rockCut: false,
    isMining: false,
    mineProgress: 0,
    mineIntervalId: null,
    respawnTimerId: null,
    color: "#94a3b8",
  },
  {
    id: "iron",
    label: "Iron Rock",
    x: 910,
    y: 560,
    radius: 28,
    baseMineMs: 3200,
    baseXp: 30,
    respawnMs: 4800,
    oreValue: 20,
    reqLevel: 15,
    rockCut: false,
    isMining: false,
    mineProgress: 0,
    mineIntervalId: null,
    respawnTimerId: null,
    color: "#64748b",
  },
  {
    id: "coal",
    label: "Coal rocks",
    x: 820,
    y: 680,
    radius: 28,
    baseMineMs: 3600,
    baseXp: 40,
    respawnMs: 5200,
    oreValue: 28,
    reqLevel: 20,
    rockCut: false, isMining: false, mineProgress: 0, mineIntervalId: null, respawnTimerId: null,
    color: "#1e293b",
  },
  {
    id: "coal_2",
    label: "Coal rocks",
    x: 900,
    y: 680,
    radius: 28,
    baseMineMs: 3600,
    baseXp: 40,
    respawnMs: 5200,
    oreValue: 28,
    reqLevel: 20,
    rockCut: false, isMining: false, mineProgress: 0, mineIntervalId: null, respawnTimerId: null,
    color: "#1e293b",
  }
];

// enemies
export const enemies = [
  {
    id: "goblin_1",
    name: "Goblin 1",
    x: 680,
    y: 420,
    spawnX: 680,
    spawnY: 420,
    radius: 18,
    hp: 25,
    maxHp: 25,
    maxHit: 3,
    attackSpeedMs: 3000,
    attackCooldown: 0,
    xpReward: 20,
    gpReward: 50,
    respawnMs: 4000,
    isDead: false,
    respawnTimerId: null,
  },
  {
    id: "goblin_2",
    name: "Goblin 2",
    x: 550,
    y: 400,
    spawnX: 550,
    spawnY: 400,
    radius: 18,
    hp: 25,
    maxHp: 25,
    maxHit: 3,
    attackSpeedMs: 3000,
    attackCooldown: 0,
    xpReward: 20,
    gpReward: 50,
    respawnMs: 4000,
    isDead: false,
    respawnTimerId: null,
  },
];

// shop stall
export const shopStall = {
  x: 35,
  y: 180,
  radius: 26,
  interactRange: 54,
};

// scenery
export const scenery = [
  { type: "patch", x: 110, y: 120, radius: 44, color: "#2d5a34" },
  { type: "patch", x: 260, y: 190, radius: 36, color: "#5c4932" },
  { type: "crate", x: 165, y: 240, size: 18, color: "#92400e" },
  { type: "crate", x: 186, y: 248, size: 15, color: "#78350f" },
  { type: "tuft", x: 95, y: 220, color: "#4ade80" },
  { type: "tuft", x: 215, y: 130, color: "#22c55e" },
  { type: "tuft", x: 135, y: 310, color: "#4ade80" },
  { type: "cobble", x: 150, y: 170, radius: 52 },
  { type: "cobble", x: 150, y: 225, radius: 34 },
  { type: "cobble", x: 215, y: 170, radius: 30 },
  { type: "campfire", x: 95, y: 155 },
  { type: "fence", x: 70, y: 95, length: 150 },
  { type: "barrel", x: 192, y: 262 },
  { type: "barrel", x: 208, y: 270 },
  { type: "crate", x: 112, y: 268, size: 16, color: "#92400e" },
  { type: "rack", x: 245, y: 140 },
];

export const campfire = scenery.find((prop) => prop.type === "campfire") || {
  x: 95,
  y: 155,
};
export const campfireHealRange = 54;

export const fishingSpots = [
  { label: "Fishing Spot", x: 400, y: 650, radius: 30 },
];