import { player, addItemToInventory } from "./player.js";
import { state } from "./state.js";
import { saveState } from "./save.js";
import { startChopping } from "./woodcutting.js";
import { startMining } from "./mining.js";
import { getCurrentSword, getCurrentBow, getCurrentStaff } from "./equipment.js";
import { enemies } from "./world.js";
import { startFishing, stopAllFishing } from "./fishing.js";
import {
  getAttackLevel,
  getHpLevel,
  syncPlayerMaxHp,
} from "./xp.js";
import {
  sellLogsBtn,
  updateGameUI,
  spawnFloatingText,
} from "./ui.js";

export const projectiles = [];
let lastMoveTargetX = null;
let lastMoveTargetY = null;

function ensureEnemyAiState(enemy) {
  if (typeof enemy.spawnX !== "number") enemy.spawnX = enemy.x;
  if (typeof enemy.spawnY !== "number") enemy.spawnY = enemy.y;
  if (typeof enemy.aggroRange !== "number") enemy.aggroRange = 135;
  if (typeof enemy.leashRange !== "number") enemy.leashRange = 240;
  if (typeof enemy.moveSpeed !== "number") enemy.moveSpeed = 75;
  if (typeof enemy.isAggro !== "boolean") enemy.isAggro = false;
  if (typeof enemy.isLeashing !== "boolean") enemy.isLeashing = false;
  if (typeof enemy.attackCooldown !== "number") enemy.attackCooldown = 0;
}

export function updatePlayer(dt) {
  if (player.targetX === null || player.targetY === null) {
    lastMoveTargetX = null;
    lastMoveTargetY = null;
    return;
  }

  if (player.targetX !== lastMoveTargetX || player.targetY !== lastMoveTargetY) {
    lastMoveTargetX = player.targetX;
    lastMoveTargetY = player.targetY;
    stopAllFishing();
  }

  const dx = player.targetX - player.x;
  const dy = player.targetY - player.y;
  const distance = Math.hypot(dx, dy);
  const step = player.speed * dt;
  if (dx < 0) player.facing = -1;
else if (dx > 0) player.facing = 1;

  if (distance <= step) {
    player.x = player.targetX;
    player.y = player.targetY;
    player.targetX = null;
    player.targetY = null;
    lastMoveTargetX = null;
    lastMoveTargetY = null;
    saveState();

    if (player.pendingAction === "chop") {
      const chosenTree = player.pendingTarget;
      player.pendingAction = null;
      player.pendingTarget = null;
      startChopping(chosenTree);
    } else if (player.pendingAction === "mine") {
      const chosenRock = player.pendingTarget;
      player.pendingAction = null;
      player.pendingTarget = null;
      startMining(chosenRock);
    } else if (player.pendingAction === "fish") {
      const chosenSpot = player.pendingTarget;
      player.pendingAction = null;
      player.pendingTarget = null;
      startFishing(chosenSpot);
    } else if (player.pendingAction === "sell") {
      player.pendingAction = null;
      sellLogsBtn.click();
    } else if (player.pendingAction === "attack") {
      player.combatTarget = player.pendingTarget;
      player.pendingAction = null;
      player.pendingTarget = null;
    } else if (player.pendingAction === "heal") {
      player.pendingAction = null;
      if (player.hp < player.maxHp) {
        player.hp = player.maxHp;
        spawnFloatingText("Healed to full HP!", "#4ade80", player.x, player.y - 26);
      } else {
        spawnFloatingText("Already full HP", "#cbd5e1", player.x, player.y - 26);
      }
    }
  } else {
    player.x += (dx / distance) * step;
    player.y += (dy / distance) * step;
  }
}

export function updateCombat(dt) {
  const dtMs = dt * 1000;
  if (player.attackCooldown > 0) {
    player.attackCooldown = Math.max(0, player.attackCooldown - dtMs);
  }

  for (let i = projectiles.length - 1; i >= 0; i--) {
    const p = projectiles[i];
    const dx = p.targetX - p.x;
    const dy = p.targetY - p.y;
    const dist = Math.hypot(dx, dy);
    const step = p.speed * dt;

    if (dist <= step || dist === 0) {
      projectiles.splice(i, 1);
    } else {
      p.x += (dx / dist) * step;
      p.y += (dy / dist) * step;
    }
  }

  for (const enemy of enemies) {
    if (enemy.isDead) {
      enemy.isAggro = false;
      enemy.isLeashing = false;
      continue;
    }

    ensureEnemyAiState(enemy);

    if (enemy.attackCooldown > 0) {
      enemy.attackCooldown = Math.max(0, enemy.attackCooldown - dtMs);
    }

    const distFromSpawn = Math.hypot(enemy.x - enemy.spawnX, enemy.y - enemy.spawnY);
    const distToPlayer = Math.hypot(player.x - enemy.x, player.y - enemy.y);

    if (enemy.isLeashing) {
      if (distFromSpawn <= 4) {
        enemy.x = enemy.spawnX;
        enemy.y = enemy.spawnY;
        enemy.isLeashing = false;
        enemy.isAggro = false;
        enemy.hp = enemy.maxHp || enemy.hp || 10;
        if (player.combatTarget === enemy) {
          player.combatTarget = null;
        }
      } else {
        const homeAngle = Math.atan2(enemy.spawnY - enemy.y, enemy.spawnX - enemy.x);
        const homeStep = Math.min(distFromSpawn, enemy.moveSpeed * 1.25 * dt);
        enemy.x += Math.cos(homeAngle) * homeStep;
        enemy.y += Math.sin(homeAngle) * homeStep;
      }
      continue;
    }

    if (!enemy.isAggro && distToPlayer <= enemy.aggroRange) {
      enemy.isAggro = true;
    }

    if (!enemy.isAggro) continue;

    if (distFromSpawn >= enemy.leashRange) {
      enemy.isAggro = false;
      enemy.isLeashing = true;
      continue;
    }

    const attackReach = (enemy.radius || 28) + (player.attackRange || 48);
    if (distToPlayer > attackReach) {
      const chaseAngle = Math.atan2(player.y - enemy.y, player.x - enemy.x);
      const chaseStep = Math.min(distToPlayer - attackReach + 2, enemy.moveSpeed * dt);
      enemy.x += Math.cos(chaseAngle) * chaseStep;
      enemy.y += Math.sin(chaseAngle) * chaseStep;
    } else if (enemy.attackCooldown <= 0) {
      enemy.attackCooldown = enemy.attackSpeedMs;
      const enemyHit = Math.floor(Math.random() * (enemy.maxHit + 1)); // 0 to maxHit
      player.hp = Math.max(0, player.hp - enemyHit);
      spawnFloatingText(`-${enemyHit}`, "#fb7185", player.x, player.y - 26);

      if (player.hp <= 0) {
        stopAllFishing();
        player.hp = player.maxHp;
        player.x = 150;
        player.y = 170;
        player.targetX = null;
        player.targetY = null;
        lastMoveTargetX = null;
        lastMoveTargetY = null;
        player.pendingAction = null;
        player.pendingTarget = null;
        player.combatTarget = null;
        spawnFloatingText("Respawned at camp!", "#fde047", player.x, player.y - 30);
      }
      updateGameUI();
    }
  }

  const target = player.combatTarget;
  if (!target || target.isDead) {
    player.combatTarget = null;
    return;
  }

  const isRanged = player.equippedTool === "bow" && state.bowTier >= 0;
  const isMagic = player.equippedTool === "staff" && state.staffTier >= 0;
  const effectiveRange = isRanged || isMagic ? 200 : player.attackRange;
  const currentStaff = getCurrentStaff();
  const dist = Math.hypot(target.x - player.x, target.y - player.y);

  if (dist > effectiveRange + target.radius) {
    const angle = Math.atan2(player.y - target.y, player.x - target.x);
    player.targetX = target.x + Math.cos(angle) * (effectiveRange - 6);
    player.targetY = target.y + Math.sin(angle) * (effectiveRange - 6);
    return;
  }

  // Player swing
  if (player.attackCooldown <= 0) {
    if (isRanged) {
      const bow = getCurrentBow();
      player.attackSpeedMs = (bow.attackspeed ?? 2.0) * 1000;
    } else if (isMagic) {
      const staff = getCurrentStaff();
      player.attackSpeedMs = (staff.attackspeed ?? 2.0) * 1000;
    } else {
      const sword = getCurrentSword();
      player.attackSpeedMs = (sword?.attackspeed ?? 1.1) * 1000;
    }

    player.attackCooldown = player.attackSpeedMs;
    if (!target.isLeashing) {
      target.isAggro = true;
    }
    if (isRanged) {
      projectiles.push({
        x: player.x,
        y: player.y,
        targetX: target.x,
        targetY: target.y,
        speed: 520,
        color: getCurrentBow().color || "#fde047",
      });
    } else if (isMagic) {
      projectiles.push({
        x: player.x,
        y: player.y,
        targetX: target.x,
        targetY: target.y,
        speed: 520,
        color: currentStaff.projectileColor,
        type: "magic",
      });
    }

    const weaponBonus = isRanged
      ? getCurrentBow().damageBonus
      : isMagic
      ? currentStaff.damageBonus
      : getCurrentSword().damageBonus;
    const maxHit = 20 + Math.floor(getAttackLevel() / 2) + weaponBonus;
    const minHit = 8 + weaponBonus;
    const hit = Math.floor(Math.random() * (maxHit - minHit + 1)) + minHit;

    target.hp = Math.max(0, target.hp - hit);
    spawnFloatingText(`-${hit}`, "#f87171", target.x, target.y - 24);

    ////target (goblin////enemies////)
    if (target.hp <= 0) {
      target.isDead = true;
      player.combatTarget = null;

      const oldAttackLevel = getAttackLevel();
      const oldHpLevel = getHpLevel();

      const styleXpGain = target.xpReward;
      const hpXpGain = Math.max(1, Math.floor(target.xpReward / 3));

      player.combatXp += styleXpGain;
      if (isRanged) {
        player.rangedXp += styleXpGain;
        spawnFloatingText(`+${styleXpGain} Rng XP`, "#c084fc", target.x, target.y - 42);
      } else if (isMagic) {
        player.magicXp += styleXpGain;
        spawnFloatingText(`+${styleXpGain} Mag XP`, "#c084fc", target.x, target.y - 42);
      } else {
        player.attackXp += styleXpGain;
        spawnFloatingText(`+${styleXpGain} Atk XP`, "#c084fc", target.x, target.y - 42);
      }

      player.hpXp += hpXpGain;
      state.gp += target.gpReward;
      addItemToInventory("goblin_bones", 1);
      spawnFloatingText("+1 Goblin Bones", "#e2e8f0", target.x, target.y - 56);

      const newAttackLevel = getAttackLevel();
      const newHpLevel = getHpLevel();

      if (newHpLevel > oldHpLevel) {
        syncPlayerMaxHp(true);
      }

      spawnFloatingText(`+${hpXpGain} HP XP`, "#4ade80", target.x, target.y - 26);
      spawnFloatingText(`+${target.gpReward} GP`, "#facc15", target.x, target.y - 10);

      if (!isRanged && newAttackLevel > oldAttackLevel) {
        spawnFloatingText(`Attack Level ${newAttackLevel}!`, "#fde047", player.x, player.y - 38);
      }
      if (newHpLevel > oldHpLevel) {
        spawnFloatingText(`HP Level ${newHpLevel}!`, "#86efac", player.x, player.y - 54);
      }

      saveState();
      updateGameUI();

      clearTimeout(target.respawnTimerId);
      target.respawnTimerId = setTimeout(() => {
        target.x = target.spawnX;
        target.y = target.spawnY;
        target.hp = target.maxHp;
        target.isDead = false;
        target.attackCooldown = 0;
      }, target.respawnMs);
      return;
    }
  }
}