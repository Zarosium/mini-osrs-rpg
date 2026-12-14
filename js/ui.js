import { state, floatingTexts } from "./state.js";
import { player, getInventoryValue } from "./player.js";
import {
  getWoodcuttingLevel,
  getMiningLevel,
  getRangedLevel,
  getXpForLevel,
  getAttackLevel,
  getFishingLevel,
  getHpLevel,
  getLevelFromXp,
  getCurrentActionStatus,
  getMagicLevel,
} from "./xp.js";
import {
  getCurrentAxe,
  getNextAxe,
  getCurrentPickaxe,
  getNextPickaxe,
  getCurrentSword,
  getNextSword,
  getNextBow,
  getCurrentBow,
  getCurrentStaff,
  getNextStaff,
  getNextFishingTool,
} from "./equipment.js";

export const levelDisplay = document.querySelector("#level-display");
export const xpDisplay = document.querySelector("#xp-display");
export const logsDisplay = document.querySelector("#logs-display");
export const treeStatus = document.querySelector("#tree-status");
export const resetGameBtn = document.querySelector("#reset-game-btn");
export const gpDisplay = document.querySelector("#gp-display");
export const sellLogsBtn = document.querySelector("#sell-logs-btn");
export const axeDisplay = document.querySelector("#axe-display");
export const buyAxeBtn = document.querySelector("#buy-axe-btn");
export const buyFishingRodBtn = document.querySelector("#buy-fishing-rod-btn");
export const fishingRodDisplay = document.querySelector("#fishing-rod-display");
export const canvas = document.querySelector("#game-canvas");
export const xpBarFill = document.querySelector("#xp-bar-fill");
export const xpBarLabel = document.querySelector("#xp-bar-label");
export const pickaxeDisplay = document.querySelector("#pickaxe-display");
export const buyPickaxeBtn = document.querySelector("#buy-pickaxe-btn");
export const fishingXpBarFill = document.querySelector("#fishing-xp-bar-fill");
export const fishingXpBarLabel = document.querySelector("#fishing-xp-bar-label");
export const miningXpBarFill = document.querySelector("#mining-xp-bar-fill");
export const miningXpBarLabel = document.querySelector("#mining-xp-bar-label");
export const rangedXpDisplay = document.getElementById("ranged-xp-display");
export const rangedXpBarFill = document.getElementById("ranged-xp-bar-fill");
export const rangedXpBarLabel = document.getElementById("ranged-xp-bar-label");
export const attackXpBarFill = document.getElementById("attack-xp-bar-fill");
export const attackXpBarLabel = document.getElementById("attack-xp-bar-label");
export const magicXpBarFill = document.getElementById("magic-xp-bar-fill");
export const magicXpBarLabel = document.getElementById("magic-xp-bar-label");
export const buyFoodBtn = document.getElementById("buyFoodBtn");
export const eatFoodBtn = document.getElementById("eatFoodBtn");
export const combatSkillsDisplay = document.querySelector("#combat-skills-display");
export const actionStatusDisplay = document.querySelector("#action-status-display");
export const treesChoppedDisplay = document.getElementById("trees-chopped-display");
export const rocksMinedDisplay = document.getElementById("mined-rocks-display");
export const itemsSoldDisplay = document.getElementById("items-sold-display");
export const breadEatenDisplay = document.getElementById("bread-eaten-display");
export const logsSoldDisplay = document.getElementById("logs-sold");
export const oreSoldDisplay = document.getElementById("ore-sold");
export const buySwordBtn = document.querySelector("#buy-sword-btn");
export const swordDisplay = document.querySelector("#sword-display");
export const buyBowBtn = document.querySelector("#buy-bow-btn");
export const bowDisplay = document.querySelector("#bow-display");
export const equipSwordBtn = document.getElementById("equip-sword-btn");
export const equipBowBtn = document.getElementById("equip-bow-btn");
export const equipAxeBtn = document.getElementById("equip-axe-btn");
export const equipPickaxeBtn = document.getElementById("equip-pickaxe-btn");
export const buyStaffBtn = document.querySelector("#buy-staff-btn");
export const staffDisplay = document.querySelector("#staff-display");
export const equipStaffBtn = document.getElementById("equip-staff-btn");
const combatStyleDisplay = document.getElementById("combat-style-display");

function formatItemName(id) {
  return id
    .split("_")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export function renderInventory() {
  const listEl = document.getElementById("inventory-list");
  if (!listEl) return;

  listEl.innerHTML = "";
  if (player.inventory.length === 0) {
    listEl.innerHTML = "<li>Empty</li>";
    return;
  }

  player.inventory.forEach((slot) => {
    const li = document.createElement("li");
    li.textContent = `${formatItemName(slot.id)} x${slot.count}`;
    listEl.appendChild(li);
  });
}

// 3. Shared UI renderer
export function updateGameUI() {
  const wcLevel = getWoodcuttingLevel();
  const miningLevel = getMiningLevel();
  const rangedLevel = getRangedLevel();
  const fishingLevel = getFishingLevel();
  const currentAxe = getCurrentAxe();
  const nextAxe = getNextAxe();
  const currentPickaxe = getCurrentPickaxe();
  const nextPickaxe = getNextPickaxe();
  const currentSword = getCurrentSword();
  const nextSword = getNextSword();
  const currentBow = getCurrentBow();
  const nextBow = getNextBow();
  const currentStaff = getCurrentStaff();
  const nextStaff = getNextStaff();

  renderInventory();

  levelDisplay.textContent = `WC Lv. ${wcLevel} | Mine Lv. ${miningLevel} | Fishing lv. ${fishingLevel}`;
  xpDisplay.textContent = `WC XP: ${state.woodcuttingXp} | Mine XP: ${state.miningXp} | Fishing XP: ${state.fishingXp}`;
  logsDisplay.textContent = `Logs: ${state.logs} | Ore: ${state.ore}`;
  gpDisplay.textContent = `GP: ${state.gp}`;
  axeDisplay.textContent = `Axe: ${currentAxe.name}`;
  pickaxeDisplay.textContent = `Pickaxe: ${currentPickaxe.name}`;
  swordDisplay.textContent = `Sword: ${currentSword.name}`;
  bowDisplay.textContent = `Bow: ${currentBow.name}`;
  staffDisplay.textContent = `Staff: ${currentStaff.name}`;

  if (rangedXpDisplay) {
    rangedXpDisplay.textContent = `Ranged XP: ${player.rangedXp}`;
  }

  if (treesChoppedDisplay) {
    treesChoppedDisplay.textContent = `Trees Chopped: ${state.treesChopped}`;
    rocksMinedDisplay.textContent = `Rocks Mined: ${state.rocksMined}`;
    itemsSoldDisplay.textContent = `Items Sold: ${state.itemsSold}`;
    breadEatenDisplay.textContent = `Bread Eaten: ${state.breadEaten}`;
    logsSoldDisplay.textContent = `Logs Sold: ${state.logsSold}`;
    oreSoldDisplay.textContent = `Ore Sold: ${state.oreSold}`;
  }
  // Fishing Xp Bar
  const fishingLevelXp = getXpForLevel(fishingLevel);
  const nextFishingLevelXp = getXpForLevel(fishingLevel + 1);
  const fishingXpIntoLevel = state.fishingXp - fishingLevelXp;
  const fishingXpNeededForLevel = Math.max(1, nextFishingLevelXp -fishingLevelXp)
  const fishingxpPercent = Math.min(
    100,
    Math.max(0, (fishingXpIntoLevel / fishingXpNeededForLevel) * 100)
  );

  if (fishingXpBarFill) {
    fishingXpBarFill.style.width = `${fishingxpPercent}%`;
  }
  if (fishingXpBarLabel) {
    fishingXpBarLabel.textContent = `Fish Lv. ${fishingLevel} — ${fishingXpIntoLevel} / ${fishingXpNeededForLevel} XP`;
  }
  
  // WC XP bar
  const wcLevelXp = getXpForLevel(wcLevel);
  const nextWcLevelXp = getXpForLevel(wcLevel + 1);
  const xpIntoLevel = state.woodcuttingXp - wcLevelXp;
  const xpNeededForLevel = Math.max(1, nextWcLevelXp - wcLevelXp);
  const xpPercent = Math.min(100, Math.max(0, (xpIntoLevel / xpNeededForLevel) * 100));

  xpBarFill.style.width = `${xpPercent}%`;
  xpBarLabel.textContent = `WC Lv. ${wcLevel} — ${xpIntoLevel} / ${xpNeededForLevel} XP`;

  // Mining XP bar
  const miningLevelXp = getXpForLevel(miningLevel);
  const nextMiningLevelXp = getXpForLevel(miningLevel + 1);
  const miningXpIntoLevel = state.miningXp - miningLevelXp;
  const miningXpNeededForLevel = Math.max(1, nextMiningLevelXp - miningLevelXp);
  const miningXpPercent = Math.min(100, Math.max(0, (miningXpIntoLevel / miningXpNeededForLevel) * 100)
  );

  miningXpBarFill.style.width = `${miningXpPercent}%`;
  miningXpBarLabel.textContent = `Mine Lv. ${miningLevel} — ${miningXpIntoLevel} / ${miningXpNeededForLevel} XP`;


  // Ranged XP bar
  const rangedLevelXp = getXpForLevel(rangedLevel);
  const nextRangedLevelXp = getXpForLevel(rangedLevel + 1);
  const rangedXpIntoLevel = player.rangedXp - rangedLevelXp;
  const rangedXpNeededForLevel = Math.max(1, nextRangedLevelXp - rangedLevelXp);
  const rangedXpPercent = Math.min(
    100,
    Math.max(0, (rangedXpIntoLevel / rangedXpNeededForLevel) * 100)
  );

  if (rangedXpBarFill) {
    rangedXpBarFill.style.width = `${rangedXpPercent}%`;
  }
  if (rangedXpBarLabel) {
    rangedXpBarLabel.textContent = `Ranged Lv. ${rangedLevel} — ${rangedXpIntoLevel} / ${rangedXpNeededForLevel} XP`;
  }

  // Attack XP bar
  const attackLevel = getAttackLevel();
  const attackLevelXp = getXpForLevel(attackLevel);
  const nextAttackLevelXp = getXpForLevel(attackLevel + 1);
  const attackXpIntoLevel = Math.max(0, player.attackXp - attackLevelXp);
  const attackXpNeededForLevel = Math.max(1, nextAttackLevelXp - attackLevelXp);
  const attackXpPercent = Math.min(
    100,
    Math.max(0, (attackXpIntoLevel / attackXpNeededForLevel) * 100)
  );

  if (attackXpBarFill) {
    attackXpBarFill.style.width = `${attackXpPercent}%`;
  }
  if (attackXpBarLabel) {
    attackXpBarLabel.textContent = `Attack Lv. ${attackLevel} — ${attackXpIntoLevel} / ${attackXpNeededForLevel} XP`;
  }

  // Magic XP bar
  const magicLevel = getLevelFromXp(player.magicXp);
  const magicLevelXp = getXpForLevel(magicLevel);
  const nextMagicLevelXp = getXpForLevel(magicLevel + 1);
  const magicXpIntoLevel = Math.max(0, player.magicXp - magicLevelXp);
  const magicXpNeededForLevel = Math.max(1, nextMagicLevelXp - magicLevelXp);
  const magicXpPercent = Math.min(
    100,
    Math.max(0, (magicXpIntoLevel / magicXpNeededForLevel) * 100)
  );

  if (magicXpBarFill) {
    magicXpBarFill.style.width = `${magicXpPercent}%`;
  }
  if (magicXpBarLabel) {
    magicXpBarLabel.textContent = `Magic Lv. ${magicLevel} — ${magicXpIntoLevel} / ${magicXpNeededForLevel} XP`;
  }

  //Sell logic
  const totalPayout = state.pendingLogValue + state.pendingOreValue + getInventoryValue();

  if (totalPayout === 0) {
    sellLogsBtn.disabled = true;
    sellLogsBtn.textContent = "Nothing to Sell";
  } else {
    sellLogsBtn.disabled = false;
    sellLogsBtn.textContent = `Sell All (+${totalPayout} GP)`;
  }

  if (!nextAxe) {
    buyAxeBtn.disabled = true;
    buyAxeBtn.textContent = `${currentAxe.name} (Max Tier)`;
  } else if (state.gp < nextAxe.cost) {
    buyAxeBtn.disabled = true;
    buyAxeBtn.textContent = `Buy ${nextAxe.name} (${nextAxe.cost} GP)`;
  } else {
    buyAxeBtn.disabled = false;
    buyAxeBtn.textContent = `Buy ${nextAxe.name} (${nextAxe.cost} GP)`;
  }

  if (!nextPickaxe) { 
    buyPickaxeBtn.disabled = true;
    buyPickaxeBtn.textContent = `${currentPickaxe.name} (Max Tier)`;
  } else if (state.gp < nextPickaxe.cost) {
    buyPickaxeBtn.disabled = true;
    buyPickaxeBtn.textContent = `Buy ${nextPickaxe.name} (${nextPickaxe.cost} GP)`;
  } else {
    buyPickaxeBtn.disabled = false;
    buyPickaxeBtn.textContent = `Buy ${nextPickaxe.name} (${nextPickaxe.cost} GP)`;
  }

    // fishing rod button text
  const nextTool = getNextFishingTool();
  if (!nextTool) {
    buyFishingRodBtn.disabled = true;
    buyFishingRodBtn.textContent = "Fishing Rod (Owned)";
  } else {
    buyFishingRodBtn.disabled = state.gp < nextTool.cost;
    buyFishingRodBtn.textContent = `Buy ${nextTool.name} (${nextTool.cost} GP)`;
  }


  ///buy btns

  if (buySwordBtn) {
  if (!nextSword) {
    buySwordBtn.disabled = true;
    buySwordBtn.textContent = `${currentSword.name} (Max Tier)`;
  } else {
    const levelTooLow = getAttackLevel() < nextSword.reqLevel;
    buySwordBtn.disabled = state.gp < nextSword.cost || levelTooLow;
    buySwordBtn.textContent = `Buy ${nextSword.name} (${nextSword.cost} GP, Atk Lv. ${nextSword.reqLevel})`;
  }
}
  if (buyBowBtn) {
    if (!nextBow) {
      buyBowBtn.disabled = true;
      buyBowBtn.textContent = `${currentBow.name} (Max Tier)`;
    } else {
    const levelTooLow = getRangedLevel() < nextBow.reqLevel;
    buyBowBtn.disabled = state.gp < nextBow.cost || levelTooLow;
    buyBowBtn.textContent = `Buy ${nextBow.name} (${nextBow.cost} GP, Range Lv. ${nextBow.reqLevel})`;
  }
}

 if (buyStaffBtn) {
  if (!nextStaff) {
    buyStaffBtn.disabled = true;
    buyStaffBtn.textContent = `${currentStaff.name} (Max Tier)`;
  } else {
    const levelTooLow = getMagicLevel() < nextStaff.reqLevel;
    buyStaffBtn.disabled = state.gp < nextStaff.cost || levelTooLow;
    buyStaffBtn.textContent = `Buy ${nextStaff.name} (${nextStaff.cost} GP, Magic Lv. ${nextStaff.reqLevel})`;
  }
}

  if (combatStyleDisplay) {
  const styleLabel =
    state.combatStyle === "bow"
      ? "Ranged"
      : state.combatStyle === "magic"
      ? "Magic"
      : "Melee";
  combatStyleDisplay.textContent = `Style: ${styleLabel}`;
}


//// equip btns

  if (equipSwordBtn) {
    equipSwordBtn.disabled = state.swordTier < 0;
    equipSwordBtn.textContent = state.swordTier < 0 ? "Equip Sword (None)" : "Equip Sword";
  }

  if (equipBowBtn) {
    equipBowBtn.disabled = state.bowTier < 0;
    equipBowBtn.textContent = state.bowTier < 0 ? "Equip Bow (None)" : "Equip Bow";
  }

  if (equipStaffBtn) {
    equipStaffBtn.disabled = state.staffTier < 0;
    equipStaffBtn.textContent = state.staffTier < 0 ? "Equip Staff (None)" : "Equip Staff";
  }

  if (equipAxeBtn) {
  equipAxeBtn.disabled = player.equippedTool === "axe";
  equipAxeBtn.textContent = player.equippedTool === "axe" ? "Axe Equipped" : "Equip Axe";
  }

  if (equipPickaxeBtn) {
  equipPickaxeBtn.disabled = player.equippedTool === "pickaxe";
  equipPickaxeBtn.textContent = player.equippedTool === "pickaxe" ? "Pickaxe Equipped" : "Equip Pickaxe";
  }

  if (buyFoodBtn) {
    buyFoodBtn.disabled = state.gp < 5;
  }

  if (combatSkillsDisplay) {
    const atkLv = getAttackLevel();
    const hpLv = getHpLevel();
    const rngLv = getLevelFromXp(player.rangedXp);
    const magLv = getLevelFromXp(player.magicXp);
    combatSkillsDisplay.textContent = `HP: ${player.hp}/${player.maxHp} (Lv. ${hpLv}) | Atk Lv. ${atkLv} | Rng Lv. ${rngLv} | Mag Lv. ${magLv}`;
  }

  if (actionStatusDisplay) {
    actionStatusDisplay.textContent = `Status: ${getCurrentActionStatus()}`;
  }

  if (eatFoodBtn) {
    eatFoodBtn.textContent = `Eat Bread (${state.food})`;
    eatFoodBtn.disabled = state.food <= 0 || player.hp >= player.maxHp;
  }
}

export function spawnFloatingText(text, color, x = player.x, y = player.y - 22) {
  floatingTexts.push({
    text,
    color,
    x,
    y,
    life: 1.1,
  });
}