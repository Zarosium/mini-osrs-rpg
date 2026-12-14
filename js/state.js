import { loadState } from "./save.js";

export const defaultState = {
  woodcuttingXp: 0,
  miningXp: 0,
  fishingXp: 0,
  logs: 0,
  pendingLogValue: 0,
  ore: 0,
  pendingOreValue: 0,
  gp: 0,
  axeTier: 0, 
  pickaxeTier: 0,
  swordTier: -1,
  bowTier: -1,
  staffTier: -1,
  combatStyle: "sword",
  treeCut: false,
  isChopping: false,
  chopProgress: 0,
  food: 0,
  treesChopped: 0,
  rocksMined: 0,
  itemsSold: 0,
  breadEaten: 0,
  logsSold: 0,
  oreSold: 0,

};

export const LOG_SELL_PRICE = 5;
export const STORAGE_KEY = "miniOsrsGameState";

export let state = loadState();
export let floatingTexts = [];