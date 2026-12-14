import { STORAGE_KEY, LOG_SELL_PRICE, defaultState, state } from "./state.js";
import { PICKAXES, AXES, FISHING_TOOLS } from "./equipment.js";
import { WORLD_WIDTH, WORLD_HEIGHT } from "./world.js";
import { player } from "./player.js";
import { SWORDS } from "./equipment.js";
import { BOWS } from "./equipment.js";
import { STAFFS } from "./equipment.js";

// loadstate
export function loadState() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) return { ...defaultState };
  try {
    const parsed = JSON.parse(saved);
    const logsCount = Number(parsed.logs) || 0;
    const treesChoppedCount = Number(parsed.treesChopped || 0);
    const oreCount = Number(parsed.ore) || 0;
    const rocksMinedCount = Number(parsed.rocksMined || 0);
    const foodCount = Math.max(0, Number(parsed.food) || 0);
    const itemsSoldCount = Number(parsed.itemsSold || 0);
    const breadEatenCount = Number(parsed.breadEaten || 0);
    const logsSoldCount = Number(parsed.logsSold || 0);
    const oreSoldCount = Number(parsed.oreSold || 0);
    const savedTier =
      typeof parsed.axeTier === "number"
        ? parsed.axeTier
        : parsed.hasIronAxe
        ? 1
        : 0;

    const savedPickaxeTier =
      typeof parsed.pickaxeTier === "number"
        ? Math.max(0, Math.min(PICKAXES.length - 1, parsed.pickaxeTier))
        : 0;

    const savedSwordTier =
      typeof parsed.swordTier === "number"
        ? Math.max(-1, Math.min(SWORDS.length - 1, parsed.swordTier))
        : 0;    
        
    const savedBowTier =
      typeof parsed.bowTier === "number"
        ? Math.max(-1, Math.min(BOWS.length - 1, parsed.bowTier))
        : -1;

    const savedFishingToolTier =
      typeof parsed.fishingToolTier === "number"
        ? Math.max(0, Math.min(FISHING_TOOLS.length - 1, parsed.fishingToolTier))
        : 0;

    const savedStaffTier =
    typeof parsed.staffTier === "number"
    ? Math.max(-1, Math.min(STAFFS.length - 1, parsed.staffTier))
    : -1;
    // Backwards-compatible fallback if an old save only had `xp`
    const legacyXp = Number(parsed.xp) || 0;
    const wcXp =
      typeof parsed.woodcuttingXp === "number"
        ? Number(parsed.woodcuttingXp) || 0
        : legacyXp;
    const mnXp =
      typeof parsed.miningXp === "number"
        ? Number(parsed.miningXp) || 0
        : 0;

    const legacyCombatXp = Number(parsed.combatXp) || 0;
    player.attackXp =
      typeof parsed.attackXp === "number"
        ? Math.max(0, Number(parsed.attackXp) || 0)
        : legacyCombatXp;
       player.hpXp = Math.max(0, Number(parsed.hpXp) || 0);
       if (typeof parsed.hp === "number") {
       player.hp = Math.max(1, parsed.hp);
    }
    player.rangedXp = Math.max(0, Number(parsed.rangedXp) || 0);
    player.magicXp = Math.max(0, Number(parsed.magicXp) || 0);

    const padding = 16;
    const savedX =
      typeof parsed.playerX === "number" && Number.isFinite(parsed.playerX)
        ? Math.max(padding, Math.min(WORLD_WIDTH - padding, parsed.playerX))
        : 150;
    const savedY =
      typeof parsed.playerY === "number" && Number.isFinite(parsed.playerY)
        ? Math.max(padding, Math.min(WORLD_HEIGHT - padding, parsed.playerY))
        : 170;

    player.x = savedX;
    player.y = savedY;
    if (Array.isArray(parsed.inventory)) {
      player.inventory = parsed.inventory;
    }

    return {
      woodcuttingXp: wcXp,
      miningXp: mnXp,
      fishingXp: Number(parsed.fishingXp) || 0,
      logs: logsCount,
      treesChopped: treesChoppedCount,
      pendingLogValue:
        typeof parsed.pendingLogValue === "number"
          ? Math.max(0, Number(parsed.pendingLogValue) || 0)
          : logsCount * LOG_SELL_PRICE,
      ore: oreCount,
      rocksMined: rocksMinedCount,
      food: foodCount,
      pendingOreValue:
        typeof parsed.pendingOreValue === "number"
          ? Math.max(0, Number(parsed.pendingOreValue) || 0)
          : oreCount * 8,
      gp: Number(parsed.gp) || 0,
      itemsSold: itemsSoldCount,
      logsSold: logsSoldCount,
      oreSold: oreSoldCount,
      breadEaten: breadEatenCount,
      axeTier: Math.max(0, Math.min(AXES.length - 1, savedTier)),
      pickaxeTier: savedPickaxeTier,
      swordTier: savedSwordTier,
      bowTier: savedBowTier,
      staffTier: savedStaffTier,
      fishingToolTier: savedFishingToolTier,
      combatStyle: parsed.combatStyle === "bow" ? "bow" : parsed.combatStyle === "magic" ? "magic" : "sword",
      equippedTool: ["axe", "pickaxe", "sword", "bow", "staff"].includes(parsed.equippedTool) ? parsed.equippedTool : "axe",
      isChopping: false,
      chopProgress: 0,
      treeCut: false,
    };
  } catch {
    return { ...defaultState };
  }
}

// saves game on refresh
export function saveState() { 
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({
      woodcuttingXp: state.woodcuttingXp,
      miningXp: state.miningXp,
      fishingXp: state.fishingXp,
      logs: state.logs,
      treesChopped: state.treesChopped,
      pendingLogValue: state.pendingLogValue,
      ore: state.ore,
      pendingOreValue: state.pendingOreValue,
      rocksMined: state.rocksMined,
      gp: state.gp,
      axeTier: state.axeTier,
      pickaxeTier: state.pickaxeTier,
      swordTier: state.swordTier,
      bowTier: state.bowTier,
      fishingToolTier: state.fishingToolTier,
      combatStyle: state.combatStyle,
      staffTier: state.staffTier,
      equippedTool: player.equippedTool,
      food: state.food,
      attackXp: player.attackXp,
      hpXp: player.hpXp,
      hp: player.hp,
      rangedXp: player.rangedXp,
      magicXp: player.magicXp,
      itemsSold: state.itemsSold,
      breadEaten: state.breadEaten,
      logsSold: state.logsSold,
      oreSold: state.oreSold,
      playerX: Math.round(player.x),
      playerY: Math.round(player.y),
      inventory: player.inventory,
    })
  );
}