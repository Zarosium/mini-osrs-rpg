import { state } from "./state.js";
import { saveState } from "./save.js";
import { getMiningLevel } from "./xp.js";
import { getCurrentPickaxe } from "./equipment.js";
import { updateGameUI, spawnFloatingText } from "./ui.js";

// start mining
export function startMining(targetRock) {
  if (!targetRock || targetRock.rockCut || targetRock.isMining) return;
  if (getMiningLevel() < targetRock.reqLevel) return;

  const currentPickaxe = getCurrentPickaxe();
  const mineDurationMs = Math.round(targetRock.baseMineMs * currentPickaxe.speedMultiplier);
  const xpGain = targetRock.baseXp + currentPickaxe.xpBonus;
  const respawnDelay = Math.round(targetRock.respawnMs * currentPickaxe.respawnMultiplier);
  const tickMs = 50;
  const progressPerTick = (tickMs / mineDurationMs) * 100;

  targetRock.isMining = true;
  targetRock.mineProgress = 0;
  updateGameUI();

  clearInterval(targetRock.mineIntervalId);
  targetRock.mineIntervalId = setInterval(() => {
    targetRock.mineProgress += progressPerTick;

    if (targetRock.mineProgress >= 100) {
      clearInterval(targetRock.mineIntervalId);
      targetRock.isMining = false;
      targetRock.mineProgress = 0;

      state.miningXp += xpGain;
      state.ore += 1;
      state.rocksMined += 1;
      state.pendingOreValue += targetRock.oreValue;
      targetRock.rockCut = true;
      spawnFloatingText(`+${xpGain} Mine XP`, "#38bdf8", targetRock.x, targetRock.y - 28);
      saveState();
      updateGameUI();

      clearTimeout(targetRock.respawnTimerId);
      targetRock.respawnTimerId = setTimeout(() => {
        targetRock.rockCut = false;
        updateGameUI();
      }, respawnDelay);
    } else {
      updateGameUI();
    }
  }, tickMs);
}