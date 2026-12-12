import { player } from "./player.js";
import { shopStall } from "./world.js";

export function isNearShopStall(buffer = 12) {
  const distToShop = Math.hypot(player.x - shopStall.x, player.y - shopStall.y);
  return distToShop <= shopStall.interactRange + buffer;
}