import { ITEM_PRICES } from "./items.js";

//player
export const player = {
  hp: 30,
  maxHp: 30,
  attackRange: 80,
  facing: 1,   // 1 = facing right, -1 = facing left
  attackSpeedMs: 1100,
  attackCooldown: 0,
  combatXp: 0,
  x: 150,
  y: 170,
  targetX: null,
  targetY: null,
  speed: 170, // pixels per second
  chopRange: 58,
  pendingAction: null,
  pendingTarget: null,
  equippedTool: "axe", // "axe" or "pickaxe"
  attackXp: 0,
  hpXp: 0,
  rangedXp: 0,
  magicXp: 0,
  combatStyle: "sword", // "sword" | "ranged" | "magic"
  inventory: []
};

export function addItemToInventory(itemId, amount = 1) {
  if (!itemId || amount <= 0) return;

  const existing = player.inventory.find((slot) => slot.id === itemId);

  if (existing) {
    existing.count += amount;
  } else {
    player.inventory.push({
      id: itemId,
      count: amount,
    });
  }
}

export function getInventoryValue() {
  let total = 0;
  for (const slot of player.inventory) {
    const price = ITEM_PRICES[slot.id] || 0;
    total = total + price * slot.count;
  }
  return total;
}

export function sellInventoryItems() {
  player.inventory = player.inventory.filter((slot) => !ITEM_PRICES[slot.id]);
}

//addItemToInventory("test_item", 1);
//addItemToInventory("test_item", 1);
//console.log(player.inventory);
