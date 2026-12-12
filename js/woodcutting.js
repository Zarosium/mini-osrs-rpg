import { trees } from "./world.js";
import { state } from "./state.js";
import { saveState } from "./save.js";
import { getWoodcuttingLevel } from "./xp.js";
import { getCurrentAxe } from "./equipment.js";
import { updateGameUI, spawnFloatingText } from "./ui.js";

// start chopping
export function startChopping(targetTree = trees[0]) {
  if (!targetTree || targetTree.treeCut || targetTree.isChopping) return;
  if (getWoodcuttingLevel() < targetTree.reqLevel) return;

  const currentAxe = getCurrentAxe();
  const chopDurationMs = Math.round(targetTree.baseChopMs * currentAxe.speedMultiplier);
  const xpGain = targetTree.baseXp + currentAxe.xpBonus;
  const respawnDelay = Math.round(targetTree.respawnMs * currentAxe.respawnMultiplier);
  const tickMs = 50;
  const progressPerTick = (tickMs / chopDurationMs) * 100;

  targetTree.isChopping = true;
  targetTree.chopProgress = 0;
  updateGameUI();

  clearInterval(targetTree.chopIntervalId);
  targetTree.chopIntervalId = setInterval(() => {
    targetTree.chopProgress += progressPerTick;

    if (targetTree.chopProgress >= 100) {
      clearInterval(targetTree.chopIntervalId);
      targetTree.isChopping = false;
      targetTree.chopProgress = 0;

      state.woodcuttingXp += xpGain;
      state.logs += 1;
      state.treesChopped += 1;
      state.pendingLogValue += targetTree.logvalue;
      targetTree.treeCut = true;
      spawnFloatingText(`+${xpGain} WC XP`, "#4ade80", targetTree.x, targetTree.y - 28);
      saveState();
      updateGameUI();

      clearTimeout(targetTree.respawnTimerId);
      targetTree.respawnTimerId = setTimeout(() => {
        targetTree.treeCut = false;
        updateGameUI();
      }, respawnDelay);
    } else {
      updateGameUI();
    }
  }, tickMs);
}