//player
export const player = {
  hp: 30,
  maxHp: 30,
  attackRange: 52,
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

//addItemToInventory("test_item", 1);
//addItemToInventory("test_item", 1);
//console.log(player.inventory);
