import {
  resetGameBtn,
  sellLogsBtn,
  buyAxeBtn,
  buyPickaxeBtn,
  buyFishingRodBtn,
  buyFoodBtn,
  eatFoodBtn,
  canvas,                                               ////////REMEMBER IMPORTS//////////
  updateGameUI,
  spawnFloatingText,
  buySwordBtn,
  buyBowBtn,
  equipSwordBtn,
  equipBowBtn,
  equipAxeBtn,
  equipPickaxeBtn,
  buyStaffBtn,
  equipStaffBtn,
} from "./ui.js";
import { drawWorld } from "./render.js";
import { player, getInventoryValue, sellInventoryItems } from "./player.js";
import {
  state,
  defaultState,
} from "./state.js";
import { saveState } from "./save.js";
import {
  WORLD_WIDTH,
  WORLD_HEIGHT,
  camera,
  updateCamera,
  trees,
  rocks,
  enemies,
  shopStall,
  campfire,
  campfireHealRange,
  fishingSpots,
} from "./world.js";
import {
  getWoodcuttingLevel,
  getMiningLevel,
  syncPlayerMaxHp,
  getAttackLevel,
  getRangedLevel,
  getMagicLevel,
} from "./xp.js";
import { getNextAxe, getNextPickaxe, getNextSword, getNextBow, getNextStaff, getNextFishingTool, } from "./equipment.js";
import { isNearShopStall } from "./shop.js";
import { updatePlayer, updateCombat } from "./combat.js";

const skillsPanel = document.querySelector("#skills-panel");
const packPanel = document.querySelector("#pack-panel");
const toggleSkillsBtn = document.querySelector("#toggle-skills-btn");
const togglePackBtn = document.querySelector("#toggle-pack-btn");

toggleSkillsBtn.addEventListener("click", () => {
  skillsPanel.classList.toggle("panel-hidden");
});

togglePackBtn.addEventListener("click", () => {
  packPanel.classList.toggle("panel-hidden");
});

let lastFrameTime = performance.now();

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  camera.width = canvas.width;
  camera.height = canvas.height;
}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();

resetGameBtn.addEventListener("click", () => {
  for (const currentTree of trees) {
    clearInterval(currentTree.chopIntervalId);
    clearTimeout(currentTree.respawnTimerId);
    currentTree.chopIntervalId = null;
    currentTree.respawnTimerId = null;
    currentTree.treeCut = false;
    currentTree.isChopping = false;
    currentTree.chopProgress = 0;
  }

  for (const currentRock of rocks) {
    clearInterval(currentRock.mineIntervalId);
    clearTimeout(currentRock.respawnTimerId);
    currentRock.mineIntervalId = null;
    currentRock.respawnTimerId = null;
    currentRock.rockCut = false;
    currentRock.isMining = false;
    currentRock.mineProgress = 0;
  }

  Object.assign(state, defaultState);
  player.x = 150;
  player.y = 170;
  player.targetX = null;
  player.targetY = null;
  player.attackXp = 0;
  player.hpXp = 0;
  player.rangedXp = 0;
  player.magicXp = 0;
  player.combatXp = 0;
  player.hp = player.maxHp;
  syncPlayerMaxHp(false);
  player.combatTarget = null;
  player.pendingAction = null;
  player.pendingTarget = null;
  player.equippedTool = null;
  player.inventory = []
  saveState();
  updateGameUI();
});

sellLogsBtn.addEventListener("click", () => {
  const inventoryValue = getInventoryValue();
  if (state.logs === 0 && state.ore === 0 && inventoryValue === 0) return;

  if (!isNearShopStall()) {
    spawnFloatingText("Walk closer to the SHOP!", "#f87171", player.x, player.y - 26);
    return;
  }

  const payout = state.pendingLogValue + state.pendingOreValue + inventoryValue;
  state.itemsSold += state.logs + state.ore;
  state.logsSold += state.logs;
  state.oreSold += state.ore;
  state.gp += payout;
  state.logs = 0;
  state.pendingLogValue = 0;
  state.ore = 0; 
  state.pendingOreValue = 0;
  sellInventoryItems();
  spawnFloatingText(`+${payout} GP`, "#facc15");
  saveState();
  updateGameUI();
});
buyAxeBtn.addEventListener("click", () => {
  const nextAxe = getNextAxe();
  if (!nextAxe || state.gp < nextAxe.cost) return;

  state.gp -= nextAxe.cost;
  state.axeTier += 1;
  saveState();
  updateGameUI();
});

buyPickaxeBtn.addEventListener("click", () => {
  const nextPickaxe = getNextPickaxe();
  if (!nextPickaxe || state.gp < nextPickaxe.cost) return;

  state.gp -= nextPickaxe.cost;
  state.pickaxeTier += 1;
  saveState();
  updateGameUI();
});

console.log(state.fishingToolTier, getNextFishingTool());
buyFishingRodBtn.addEventListener("click", () => {
  const nextRod = getNextFishingTool();
  console.log(state.gp, nextRod);
  if(!nextRod || state.gp < nextRod.cost) return;

  state.gp -= nextRod.cost;
  state.fishingToolTier += 1;
  saveState();
  updateGameUI();
});


/////if buy  btns

if (buyFoodBtn) {
  buyFoodBtn.addEventListener("click", () => {
    if (!isNearShopStall()) {
      spawnFloatingText("Walk closer to the SHOP!", "#f87171", player.x, player.y - 26);
      return;
    }

    const cost = 5;
    if (state.gp < cost) return;

    state.gp -= cost;
    state.food += 1;
    spawnFloatingText("+1 Bread", "#fbbf24", player.x, player.y - 26);
    saveState();
    updateGameUI();
  });
}

if (eatFoodBtn) {
  eatFoodBtn.addEventListener("click", () => {
    if (state.food <= 0 || player.hp >= player.maxHp) return;

    const healAmount = 12;
    const actualHeal = Math.min(healAmount, player.maxHp - player.hp);
    state.breadEaten += 1;
    state.food -= 1;
    player.hp += actualHeal;
    spawnFloatingText(`+${actualHeal} HP`, "#4ade80", player.x, player.y - 26);
    saveState();
    updateGameUI();
  });
}

if (buySwordBtn) {
  buySwordBtn.addEventListener("click", () => {
    const nextSword = getNextSword();
    if (!nextSword || state.gp < nextSword.cost) return;
    if(getAttackLevel() < nextSword.reqLevel) {
      spawnFloatingText(`Requires Attack Lv. ${nextSword.reqLevel}`, "#f87171", player.x, player.y, -26);
      return;
    }

    state.gp -= nextSword.cost;
    state.swordTier += 1;
    state.combatStyle = "sword"; player.equippedTool = "sword";
    saveState();
    updateGameUI();
  });
}

if (buyBowBtn) {
  buyBowBtn.addEventListener("click", () => {
    const nextBow = getNextBow();
    if (!nextBow || state.gp < nextBow.cost) return;
    if (getRangedLevel() < nextBow.reqLevel) {
      spawnFloatingText(`Requires Range Lv. ${nextBow.reqLevel}`, "#f87171", player.x, player.y, -26);
      return;
    }


    state.gp -= nextBow.cost;
    state.bowTier += 1;
    state.combatStyle = "bow"; player.equippedTool = "bow";
    saveState();
    updateGameUI();
  });
}

if (buyStaffBtn) {
  buyStaffBtn.addEventListener("click", () => {
    const nextStaff = getNextStaff();
    if (!nextStaff || state.gp < nextStaff.cost) return;
    if (getMagicLevel() < nextStaff.reqLevel) {
      spawnFloatingText(`Requires Magic Lv. ${nextStaff.reqLevel}`, "#f87171", player.x, player.y, -26);
      return;
    }

    state.gp -= nextStaff.cost;
    state.staffTier += 1;
    state.combatStyle = "magic";
    player.equippedTool = "staff";
    saveState();
    updateGameUI();
  });
}

///////////////////////
////equip btns
if (equipSwordBtn) {
  equipSwordBtn.addEventListener("click", () => {
    if (state.swordTier < 0) return;
    state.combatStyle = "sword";
    player.combatStyle = "sword";
    player.equippedTool = "sword";
    saveState();
    updateGameUI();
  });
}

if (equipBowBtn) {
  equipBowBtn.addEventListener("click", () => {
    if (state.bowTier < 0) return;
    state.combatStyle = "bow";
    player.combatStyle = "bow";
    player.equippedTool = "bow";
    saveState();
    updateGameUI();
  });
}

if (equipAxeBtn) {
  equipAxeBtn.addEventListener("click", () => {
    player.equippedTool = "axe";
    state.combatStyle = "sword";
    saveState();
    updateGameUI();
  });
}

if (equipPickaxeBtn) {
  equipPickaxeBtn.addEventListener("click", () => {
    player.equippedTool = "pickaxe";
    state.combatStyle = "sword";
    player.combatStyle = "sword";
    saveState();
    updateGameUI();
  });
}

if (equipStaffBtn) {
  equipStaffBtn.addEventListener("click", () => {
    if (state.staffTier < 0) return;
    state.combatStyle = "magic";
    player.combatStyle = "magic"
    player.equippedTool = "staff";
    saveState();
    updateGameUI();
  });
}

/////////////////////
// Canvas clicks
canvas.addEventListener("click", (event) => {
  const rect = canvas.getBoundingClientRect();
  const scaleX = canvas.width / rect.width;
  const scaleY = canvas.height / rect.height;

  const clickX = (event.clientX - rect.left) * scaleX + camera.x;
  const clickY = (event.clientY - rect.top) * scaleY + camera.y;

  const clickedTree = trees.find(
    (t) => Math.hypot(clickX - t.x, clickY - t.y) <= t.radius + 14
  );
  const clickedRock = rocks.find(
    (r) => Math.hypot(clickX - r.x, clickY - r.y) <= r.radius + 14
  );

  const clickedSpot = fishingSpots.find(
  (s) => Math.hypot(clickX - s.x, clickY - s.y) <= s.radius + 14
);
  const distToStall = Math.hypot(clickX - shopStall.x, clickY - shopStall.y);
  const clickedEnemy = enemies.find(
    (e) => !e.isDead && Math.hypot(clickX - e.x, clickY - e.y) <= e.radius + 14
  );
  const distToCampfire = Math.hypot(clickX - campfire.x, clickY - campfire.y);

  player.combatTarget = null; // any new click ends the current fight

  if (clickedTree) {
    const wcLevel = getWoodcuttingLevel();
    if (wcLevel < clickedTree.reqLevel) {
      spawnFloatingText(
        `Requires WC Lv. ${clickedTree.reqLevel}`,
        "#f87171",
        clickedTree.x,
        clickedTree.y - 28
      );
      return;
    }
    const angle = Math.atan2(player.y - clickedTree.y, player.x - clickedTree.x);
    player.targetX = clickedTree.x + Math.cos(angle) * (player.chopRange - 6);
    player.targetY = clickedTree.y + Math.sin(angle) * (player.chopRange - 6);
    player.pendingAction = "chop";
    player.pendingTarget = clickedTree;
    player.equippedTool = "axe";

  } else if (clickedSpot) {
    const angle = Math.atan2(player.y - clickedSpot.y, player.x - clickedSpot.x);
    player.targetX = clickedSpot.x + Math.cos(angle) * (player.chopRange - 6);
    player.targetY = clickedSpot.y + Math.sin(angle) * (player.chopRange - 6);
    player.pendingAction = "fish";
    player.pendingTarget = clickedSpot;

  } else if (clickedRock) {
    const miningLevel = getMiningLevel();
    if (miningLevel < clickedRock.reqLevel) {
      spawnFloatingText(
        `Requires Mining Lv. ${clickedRock.reqLevel}`,
        "#f87171",
        clickedRock.x,
        clickedRock.y - 28
      );
      return;
    }
    
    const angle = Math.atan2(player.y - clickedRock.y, player.x - clickedRock.x);
    player.targetX = clickedRock.x + Math.cos(angle) * (player.chopRange - 6);
    player.targetY = clickedRock.y + Math.sin(angle) * (player.chopRange - 6);
    player.pendingAction = "mine";
    player.pendingTarget = clickedRock;
    player.equippedTool = "pickaxe";
  } else if (distToStall <= shopStall.radius + 14) {
    const angle = Math.atan2(player.y - shopStall.y, player.x - shopStall.x);
    player.targetX = shopStall.x + Math.cos(angle) * (shopStall.interactRange - 6);
    player.targetY = shopStall.y + Math.sin(angle) * (shopStall.interactRange - 6);
    player.pendingAction = "sell";
 } else if (clickedEnemy) {
    const useBow = state.combatStyle === "bow" && state.bowTier >= 0;
    const useMagic = state.combatStyle === "magic" && state.staffTier >= 0;
    const effectiveRange = useBow || useMagic ? 200 : player.attackRange;
    const angle = Math.atan2(player.y - clickedEnemy.y, player.x - clickedEnemy.x);
    player.targetX = clickedEnemy.x + Math.cos(angle) * (effectiveRange - 6);
    player.targetY = clickedEnemy.y + Math.sin(angle) * (effectiveRange - 6);
    player.pendingAction = "attack";
    player.pendingTarget = clickedEnemy;
    player.equippedTool = useBow ? "bow" : useMagic ? "staff" : "sword";
  } else if (distToCampfire <= campfireHealRange) {
    const angle = Math.atan2(player.y - campfire.y, player.x - campfire.x);
    player.targetX = campfire.x + Math.cos(angle) * (campfireHealRange - 6);
    player.targetY = campfire.y + Math.sin(angle) * (campfireHealRange - 6);
    player.pendingAction = "heal";
    player.pendingTarget = null;
    player.combatTarget = null;
  } else {
    const padding = 16;
    player.targetX = Math.max(padding, Math.min(WORLD_WIDTH - padding, clickX));
    player.targetY = Math.max(padding, Math.min(WORLD_HEIGHT - padding, clickY));
    player.pendingAction = null;
    player.pendingTarget = null;
    player.combatTarget = null;

    for (const currentTree of trees) {
      if (currentTree.isChopping) {
        clearInterval(currentTree.chopIntervalId);
        currentTree.chopIntervalId = null;
        currentTree.isChopping = false;
        currentTree.chopProgress = 0;
      }
    }
    for (const currentRock of rocks) {
      if (currentRock.isMining) {
        clearInterval(currentRock.mineIntervalId);
        currentRock.mineIntervalId = null;
        currentRock.isMining = false;
        currentRock.mineProgress = 0;
      }
    }
    updateGameUI();
  }
});

export function gameLoop(now) {
  const dt = Math.min((now - lastFrameTime) / 1000, 0.05);
  lastFrameTime = now;

  updatePlayer(dt);
  updateCombat(dt);
  updateCamera();
  drawWorld();

  requestAnimationFrame(gameLoop);
}

requestAnimationFrame(gameLoop);

player.combatStyle = state.combatStyle;
player.equippedTool = state.equippedTool;

// Initial render
syncPlayerMaxHp(false);
updateGameUI();