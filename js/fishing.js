import { addItemToInventory } from "./player.js";
import { saveState } from "./save.js";
import { updateGameUI, spawnFloatingText } from "./ui.js";
import { state } from "./state.js";
import { getCurrentFishingTool } from "./equipment.js";

const activeFishingSpots = new Set();

export function stopFishing(spot) {
  if (!spot) return;

  if (spot.fishIntervalId) {
    clearInterval(spot.fishIntervalId);
    spot.fishIntervalId = null;
  }

  spot.isFishing = false;
  spot.catchesRemaining = 0;
  activeFishingSpots.delete(spot);
}

export function stopAllFishing() {
  for (const spot of Array.from(activeFishingSpots)) {
    stopFishing(spot);
  }
}

export function startFishing(spot) {
  if (!spot || spot.isFishing) return; // already fishing, do nothing

  stopAllFishing();
  const tool = getCurrentFishingTool();

  spot.catchesRemaining = Math.floor(Math.random() * 3) + 3; // 3, 4, or 5 catches
  spot.isFishing = true;
  spot.fishProgress = 0;
  activeFishingSpots.add(spot);
  spawnFloatingText("Fishing...", "🟦#38bdf8", spot.x, spot.y - 28);

  spot.fishIntervalId = setInterval(() => {
    spot.fishProgress += 2 / tool.speedMultiplier; // fill the bar a bit 

    if (spot.fishProgress >= 100) {
      const xpGain = 15;
      state.fishingXp += xpGain;
      addItemToInventory("Raw_Shrimp", 1);
      spawnFloatingText("+1 Raw Shrimp", "🟦#38bdf8", spot.x, spot.y - 28);
      spawnFloatingText("Total Fishing XP: " + state.fishingXp, "🟩#4ade80", spot.x, spot.y - 44);
      saveState();
      updateGameUI();

      spot.catchesRemaining -= 1;

      if (spot.catchesRemaining > 0) {
        spot.fishProgress = 0;
      } else {
        stopFishing(spot);
      }
    }
  }, 50); // repeat every 50 milliseconds
}