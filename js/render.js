import { canvas } from "./ui.js";
import { player } from "./player.js";
import { floatingTexts } from "./state.js";
import {
  WORLD_WIDTH,
  WORLD_HEIGHT,
  camera,
  trees,
  rocks,
  enemies,
  shopStall,
  scenery,
  campfire,
  fishingSpots,
} from "./world.js";
import { getWoodcuttingLevel, getMiningLevel } from "./xp.js";
import { getCurrentAxe, getCurrentPickaxe, getCurrentSword, getCurrentBow, getCurrentStaff } from "./equipment.js";
import { projectiles } from "./combat.js";

const ctx = canvas ? canvas.getContext("2d") : null;
const playerImg = new Image();
playerImg.src = "images/player.png";
const imageCache = {};

function getImage(src) {
  if (!src) return null;
  if (!imageCache[src]) {
    const img = new Image();
    img.src = src;
    imageCache[src] = img;
  }
  return imageCache[src];
}

function drawDirtPaths() {
  if (!ctx) return;

  const branches = [
    [
      { x: 150, y: 180 },
      { x: 520, y: 380 },
      { x: 700, y: 260 },
      { x: 840, y: 200 },
    ],
    [
      { x: 520, y: 380 },
      { x: 700, y: 510 },
      { x: 850, y: 600 },
      { x: 400, y: 650 },
      { x: 500, y: 1100},
    ],
  ];

  ctx.save();
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  for (const points of branches) {
    // Outer dirt edge
    ctx.strokeStyle = "#4a3723";
    ctx.lineWidth = 34;
    ctx.beginPath();
    ctx.moveTo(points[0].x, points[0].y);
    for (let i = 1; i < points.length; i++) {
      ctx.lineTo(points[i].x, points[i].y);
    }
    ctx.stroke();

    // Inner dirt fill
    ctx.strokeStyle = "#7c5d3b";
    ctx.lineWidth = 24;
    ctx.beginPath();
    ctx.moveTo(points[0].x, points[0].y);
    for (let i = 1; i < points.length; i++) {
      ctx.lineTo(points[i].x, points[i].y);
    }
    ctx.stroke();
  }

  ctx.restore();
}

export function drawWorld() {
  if (!ctx || !canvas) return;

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.save();
  ctx.translate(-camera.x, -camera.y);

  drawDirtPaths();

  for (const prop of scenery) {
    if (prop.type === "patch") {
      ctx.fillStyle = prop.color;
      ctx.beginPath();
      ctx.ellipse(prop.x, prop.y, prop.radius * 1.25, prop.radius * 0.8, 0, 0, Math.PI * 2);
      ctx.fill();
    } else if (prop.type === "crate") {
      ctx.fillStyle = prop.color;
      ctx.fillRect(prop.x - prop.size / 2, prop.y - prop.size / 2, prop.size, prop.size);
      ctx.strokeStyle = "#291507";
      ctx.lineWidth = 1.5;
      ctx.strokeRect(prop.x - prop.size / 2, prop.y - prop.size / 2, prop.size, prop.size);
    } else if (prop.type === "tuft") {
      ctx.strokeStyle = prop.color;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(prop.x - 5, prop.y + 4);
      ctx.lineTo(prop.x - 7, prop.y - 4);
      ctx.moveTo(prop.x, prop.y + 4);
      ctx.lineTo(prop.x, prop.y - 6);
      ctx.moveTo(prop.x + 5, prop.y + 4);
      ctx.lineTo(prop.x + 7, prop.y - 4);
      ctx.stroke();
    } else if (prop.type === "cobble") {
      ctx.fillStyle = "#475569";
      ctx.beginPath();
      ctx.ellipse(prop.x, prop.y, prop.radius * 1.2, prop.radius * 0.85, 0, 0, Math.PI * 2);
      ctx.fill();

      // Subtle stones inside the patch
      ctx.fillStyle = "#64748b";
      ctx.beginPath();
      ctx.arc(prop.x - 12, prop.y - 6, 6, 0, Math.PI * 2);
      ctx.arc(prop.x + 14, prop.y + 4, 7, 0, Math.PI * 2);
      ctx.arc(prop.x - 2, prop.y + 10, 5, 0, Math.PI * 2);
      ctx.fill();
    } else if (prop.type === "campfire") {
      // Stone ring
      ctx.fillStyle = "#64748b";
      ctx.beginPath();
      ctx.arc(prop.x, prop.y, 14, 0, Math.PI * 2);
      ctx.fill();

      // Crossed logs
      ctx.strokeStyle = "#78350f";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(prop.x - 9, prop.y - 5);
      ctx.lineTo(prop.x + 9, prop.y + 5);
      ctx.moveTo(prop.x + 9, prop.y - 5);
      ctx.lineTo(prop.x - 9, prop.y + 5);
      ctx.stroke();

      // Flickering flame
      const flicker = Math.sin(performance.now() / 110) * 2;
      ctx.fillStyle = "#f97316";
      ctx.beginPath();
      ctx.arc(prop.x, prop.y - 2, 7 + flicker * 0.4, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#facc15";
      ctx.beginPath();
      ctx.arc(prop.x, prop.y - 1, 3.5, 0, Math.PI * 2);
      ctx.fill();


    } else if (prop.type === "fence") {
      ctx.strokeStyle = "#78350f";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(prop.x, prop.y);
      ctx.lineTo(prop.x + prop.length, prop.y);
      ctx.stroke();
      

      ctx.fillStyle = "#92400e";
      for (let fx = prop.x; fx <= prop.x + prop.length; fx += 30) {
        ctx.fillRect(fx - 3, prop.y - 7, 6, 14);
      }
    } else if (prop.type === "barrel") {
      ctx.fillStyle = "#92400e";
      ctx.beginPath();
      ctx.arc(prop.x, prop.y, 9, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = "#1e293b";
      ctx.lineWidth = 2;
      ctx.stroke();
    } else if (prop.type === "rack") {
      // Wooden frame
      ctx.strokeStyle = "#78350f";
      ctx.lineWidth = 3;
      ctx.strokeRect(prop.x - 14, prop.y - 10, 28, 20);

      // Two display blades
      ctx.strokeStyle = "#cbd5e1";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(prop.x - 6, prop.y - 8);
      ctx.lineTo(prop.x - 6, prop.y + 8);
      ctx.moveTo(prop.x + 6, prop.y - 8);
      ctx.lineTo(prop.x + 6, prop.y + 8);
      ctx.stroke();
    }
  }

  // Campfire Heal label
  ctx.font = "bold 10px sans-serif";
  ctx.textAlign = "center";
  ctx.fillStyle = "#fdba74";
  ctx.fillText("CAMPFIRE (HEAL)", campfire.x, campfire.y - 20);

  // World boundary box
  ctx.strokeStyle = "#334155";
  ctx.lineWidth = 3;
  ctx.strokeRect(0, 0, WORLD_WIDTH, WORLD_HEIGHT);

  ctx.fillStyle = "#376b3d";
  ctx.beginPath();
  ctx.arc(120, 80, 36, 0, Math.PI * 2);
  ctx.arc(510, 260, 44, 0, Math.PI * 2);
  ctx.fill();

  if (player.targetX !== null && player.targetY !== null) {
    ctx.strokeStyle = "#fde047";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(player.targetX, player.targetY, 7, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = "#fde047";
    ctx.beginPath();
    ctx.arc(player.targetX, player.targetY, 2, 0, Math.PI * 2);
    ctx.fill();
  }

  const wcLevel = getWoodcuttingLevel();
  const miningLevel = getMiningLevel();

  // Trees loop
  for (const currentTree of trees) {
    const isUnlocked = wcLevel >= currentTree.reqLevel;

    ctx.fillStyle = "#6b3e26";
    ctx.fillRect(currentTree.x - 10, currentTree.y - 6, 20, 26);

    if (currentTree.treeCut) {
      ctx.fillStyle = "#8c583a";
      ctx.beginPath();
      ctx.ellipse(currentTree.x, currentTree.y + 12, 14, 7, 0, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.fillStyle = currentTree.canopyColor;
      ctx.beginPath();
      ctx.arc(currentTree.x, currentTree.y - 16, currentTree.radius, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.font = "bold 11px sans-serif";
    ctx.textAlign = "center";
    ctx.fillStyle = "#ecfdf5";
    ctx.fillText(currentTree.label, currentTree.x, currentTree.y + 20);

    ctx.fillStyle = isUnlocked ? "#bbf7d0" : "#fca5a5";
    ctx.fillText(
      `Lv. ${currentTree.reqLevel}${isUnlocked ? "" : " (Locked)"}`,
      currentTree.x,
      currentTree.y + 33
    );

    if (currentTree.isChopping) {
      const barW = 64;
      const barH = 8;
      const barX = currentTree.x - barW / 2;
      const barY = currentTree.y - 62;

      ctx.fillStyle = "#11141c";
      ctx.fillRect(barX, barY, barW, barH);

      ctx.fillStyle = "#22c55e";
      ctx.fillRect(barX, barY, barW * (currentTree.chopProgress / 100), barH);
    }
  }
  

  // Rocks loop
  for (const currentRock of rocks) {
    const isUnlocked = miningLevel >= currentRock.reqLevel;

    ctx.fillStyle = currentRock.rockCut ? "#334155" : currentRock.color;
    ctx.beginPath();
    ctx.arc(currentRock.x, currentRock.y, currentRock.radius, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = "#0f172a";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.font = "bold 11px sans-serif";
    ctx.textAlign = "center";

    ctx.fillStyle = "#e2e8f0";
    ctx.fillText(
      currentRock.label,
      currentRock.x,
      currentRock.y + currentRock.radius + 16
    );

    ctx.fillStyle = isUnlocked ? "#bae6fd" : "#fca5a5";
    ctx.fillText(
      `Lv. ${currentRock.reqLevel}${isUnlocked ? "" : " (Locked)"}`,
      currentRock.x,
      currentRock.y + currentRock.radius + 28
    );

    if (currentRock.isMining) {
      const barW = 64;
      const barH = 8;
      const barX = currentRock.x - barW / 2;
      const barY = currentRock.y - currentRock.radius - 16;

      ctx.fillStyle = "#11141c";
      ctx.fillRect(barX, barY, barW, barH);

      ctx.fillStyle = "#38bdf8";
      ctx.fillRect(barX, barY, barW * (currentRock.mineProgress / 100), barH);
    }
  }

  // Fishing spots
  for (const spot of fishingSpots) {
      ctx.fillStyle = "blue";   // what colour is water?
      ctx.beginPath();
      ctx.arc(spot.x, spot.y, spot.radius, 0, Math.PI * 2);   // across, then down
      ctx.fill();

      ctx.font = "bold 11px sans-serif";
      ctx.textAlign = "center";
      ctx.fillStyle = "#e2e8f0";
      ctx.fillText(spot.label, spot.x, spot.y + spot.radius + 16);
    if (spot.isFishing) {          // only show the bar while fishing
      const barW = 64;       // bar width
      const barH = 8;        // bar height
      const barX = spot.x - barW / 2;
      const barY = spot.y - spot.radius - 16;

      ctx.fillStyle = "#11141c";   // dark background
      ctx.fillRect(barX, barY, barW, barH);

      ctx.fillStyle = "#22c55e";   // green fill
      ctx.fillRect(barX, barY, barW * (spot.fishProgress / 100), barH);
    }
  }

  // Enemies loop
  for (const enemy of enemies) {
    if (enemy.isDead) continue;

    ctx.fillStyle = enemy.color || "#4d7c0f";
    ctx.beginPath();
    ctx.arc(enemy.x, enemy.y, enemy.radius, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = "#1a2e05";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.font = "bold 11px sans-serif";
    ctx.textAlign = "center";
    ctx.fillStyle = "#bef264";
    ctx.fillText(enemy.name, enemy.x, enemy.y + enemy.radius + 14);

    const barW = 36;
    const barH = 6;
    const barX = enemy.x - barW / 2;
    const barY = enemy.y - enemy.radius - 14;
    const hpRatio = Math.max(0, enemy.hp / enemy.maxHp);

    ctx.fillStyle = "#1e293b";
    ctx.fillRect(barX, barY, barW, barH);
    ctx.fillStyle = "#ef4444";
    ctx.fillRect(barX, barY, barW * hpRatio, barH);
  }
  
  // Flying projectiles (arrows & magic orbs)
  for (const p of projectiles) {
    if (p.type === "magic") {
      ctx.save();
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, 5.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#ffffff";
      ctx.globalAlpha = 0.55;
      ctx.beginPath();
      ctx.arc(p.x - 1.5, p.y - 1.5, 2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      continue;
    }

    const angle = Math.atan2(p.targetY - p.y, p.targetX - p.x);
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(angle);

    // Arrow shaft
    ctx.strokeStyle = p.color;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(-8, 0);
    ctx.lineTo(6, 0);
    ctx.stroke();

    // Arrowhead
    ctx.fillStyle = "#e2e8f0";
    ctx.beginPath();
    ctx.moveTo(9, 0);
    ctx.lineTo(3, -3.5);
    ctx.lineTo(3, 3.5);
    ctx.closePath();
    ctx.fill();

    ctx.restore();
  }

  // Shop stall base & awning
  ctx.fillStyle = "#78350f";
  ctx.fillRect(shopStall.x - 24, shopStall.y - 12, 48, 26);

  ctx.fillStyle = "#d97706";
  ctx.fillRect(shopStall.x - 28, shopStall.y - 22, 56, 12);

  ctx.fillStyle = "#fef08a";
  ctx.font = "bold 11px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("SHOP", shopStall.x, shopStall.y - 12);

  ctx.imageSmoothingEnabled = false;
   ctx.save();
  ctx.translate(player.x, player.y);
  ctx.scale(player.facing, 1);
  ctx.drawImage(playerImg, - 16, - 16, 48, 48);
  ctx.restore();

  // Tools equip
 if (player.equippedTool === "pickaxe") {
  const pickaxe = getCurrentPickaxe();
  const img = getImage(pickaxe.image);

  if (img && img.complete && img.naturalWidth > 0) {
    ctx.save();
    ctx.translate(player.x, player.y);
    ctx.scale(player.facing, 1);
    ctx.drawImage(img, 18, -12, 24, 24);
    ctx.restore();
  } else {
    ctx.fillStyle = pickaxe.color;
    ctx.fillRect(player.x + 12, player.y - 3, 7, 5);
  }


} else if (player.equippedTool === "sword") {
  const sword = getCurrentSword();
  const img = getImage(sword.image);

  if (img && img.complete && img.naturalWidth > 0) {
    ctx.save();
    ctx.translate(player.x, player.y);
    ctx.scale(player.facing, 1);
    ctx.drawImage(img, 18, -12, 24, 24);
    ctx.restore();
  } else if (sword.color) {
    ctx.fillStyle = sword.color;
    ctx.fillRect(player.x + 12, player.y - 4, 11, 4);
  }


} else if (player.equippedTool === "bow") {
  const bow = getCurrentBow();
  const img = getImage(bow.image);


  if (img && img.complete && img.naturalWidth > 0) {
    ctx.save();
    ctx.translate(player.x, player.y);
    ctx.scale(player.facing, 1);
    ctx.drawImage(img, 10, -5, 24, 24);
    ctx.restore();
  } else if (bow.color) {
    ctx.fillStyle = bow.color;
    ctx.fillRect(player.x + 12, player.y - 4, 11, 4);
  }


} else if (player.equippedTool === "axe") {
  const axe = getCurrentAxe();
  const img = getImage(axe.image);

  if (img && img.complete && img.naturalWidth > 0) {
    ctx.save();
    ctx.translate(player.x, player.y);
    ctx.scale(player.facing, 1);
    ctx.drawImage(img, 14, -12, 24, 24);
    ctx.restore();
  } else {
    ctx.fillStyle = axe.color;
    ctx.fillRect(player.x + 12, player.y - 3, 7, 5);
  }


} else if (player.equippedTool === "staff") {
  const staff = getCurrentStaff();
  const img = getImage(staff.image);


  if (img && img.complete && img.naturalWidth > 0) {
    ctx.save();
    ctx.translate(player.x, player.y);
    ctx.scale(player.facing, 1);
    ctx.drawImage(img, 10, -14, 24, 24);
    ctx.restore();
  } else if (staff.color) {
    ctx.fillStyle = staff.color;
    ctx.fillRect(player.x + 12, player.y - 4, 11, 4);
  }
}


  // Player HP bar (only shows once you've taken damage)
  if (player.hp < player.maxHp) {
    const pBarW = 36;
    const pBarH = 5;
    const pBarX = player.x - pBarW / 2;
    const pBarY = player.y - 26;
    const pRatio = Math.max(0, player.hp / player.maxHp);

    ctx.fillStyle = "#1e293b";
    ctx.fillRect(pBarX, pBarY, pBarW, pBarH);
    ctx.fillStyle = "#22c55e";
    ctx.fillRect(pBarX, pBarY, pBarW * pRatio, pBarH);
  }

  // Floating XP / GP drops
  ctx.font = "bold 13px sans-serif";
  ctx.textAlign = "center";

  for (let i = floatingTexts.length - 1; i >= 0; i--) {
    const item = floatingTexts[i];
    item.y -= 0.45;
    item.life -= 0.016;

    if (item.life <= 0) {
      floatingTexts.splice(i, 1);
      continue;
    }

    ctx.globalAlpha = Math.max(0, Math.min(1, item.life));
    ctx.fillStyle = item.color;
    ctx.fillText(item.text, item.x, item.y);
  }
  ctx.globalAlpha = 1;
  ctx.restore();

  const activeTarget = player.combatTarget || player.pendingTarget;
  if (
    activeTarget &&
    typeof activeTarget.x === "number" &&
    typeof activeTarget.y === "number"
  ) {
    const isFighting = Boolean(player.combatTarget);
    const radius = (activeTarget.radius || 18) + 8;

    ctx.save();
    ctx.strokeStyle = isFighting ? "#f87171" : "#facc15";
    ctx.lineWidth = 2.5;
    ctx.setLineDash(isFighting ? [] : [6, 4]);
    ctx.beginPath();
    ctx.arc(activeTarget.x, activeTarget.y, radius, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }
}