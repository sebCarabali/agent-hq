// Pixel-Art Office Canvas Renderer & Character Animation Engine

const ROLE_STYLES = {
  architect: { shirt: '#d97706', hair: '#292524', skin: '#f1c27d', glasses: true, icon: '📐' },
  dba:       { shirt: '#0d9488', hair: '#1e293b', skin: '#e0ac69', glasses: true, icon: '🗄️' },
  dev:       { shirt: '#2563eb', hair: '#451a03', skin: '#ffdbac', glasses: false, icon: '💻' },
  pm:        { shirt: '#e11d48', hair: '#1c1917', skin: '#e0ac69', glasses: false, icon: '📋' },
  test:      { shirt: '#16a34a', hair: '#7c2d12', skin: '#c68642', glasses: true, icon: '🧪' },
  ux:        { shirt: '#9333ea', hair: '#312e81', skin: '#f1c27d', glasses: false, icon: '🎨' }
};

const WORK_DESK_SLOTS = [
  { x: 160, y: 192 },
  { x: 340, y: 192 },
  { x: 520, y: 192 },
  { x: 160, y: 472 },
  { x: 340, y: 472 },
  { x: 520, y: 472 }
];

const MEETING_ROOM_SLOTS = [
  { x: 765, y: 125 },
  { x: 855, y: 122 },
  { x: 945, y: 125 },
  { x: 765, y: 292 },
  { x: 855, y: 295 },
  { x: 945, y: 292 },
  { x: 718, y: 208 },
  { x: 992, y: 208 }
];

const IDLE_BREAKROOM_SLOTS = [
  { x: 735, y: 465 },
  { x: 815, y: 465 },
  { x: 760, y: 540 },
  { x: 840, y: 540 },
  { x: 920, y: 555 },
  { x: 975, y: 465 }
];

const PARTY_QUOTES = [
  '🎉 ¡Party Mode!',
  '🥳 ¡Sprint completado!',
  '🍕 ¡Reunión festiva!',
  '✨ ¡Código limpio!',
  '🎵 ¡A celebrar equipo!',
  '🚀 ¡Deploy exitoso!'
];

class OfficePixelRenderer {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.actorStates = new Map();
    this.particles = [];
    this.lastTime = performance.now();
  }

  getOrCreateActor(ent, idx, partyMode) {
    let actor = this.actorStates.get(ent.id);
    const desk = WORK_DESK_SLOTS[idx % WORK_DESK_SLOTS.length];
    const lounge = IDLE_BREAKROOM_SLOTS[idx % IDLE_BREAKROOM_SLOTS.length];

    if (!actor) {
      const startPos = ent.status === 'working' ? desk : lounge;
      actor = {
        x: startPos.x,
        y: startPos.y,
        targetX: startPos.x,
        targetY: startPos.y,
        mode: ent.status === 'working' ? 'working' : 'idle',
        walkPhase: idx * 0.9
      };
      this.actorStates.set(ent.id, actor);
    }

    if (partyMode) {
      const spot = MEETING_ROOM_SLOTS[idx % MEETING_ROOM_SLOTS.length];
      actor.targetX = spot.x;
      actor.targetY = spot.y;
    } else if (ent.id && ent.id.startsWith('reviewer-')) {
      actor.targetX = 855;
      actor.targetY = 205;
    } else if (ent.status === 'idle') {
      actor.targetX = lounge.x;
      actor.targetY = lounge.y;
    } else {
      actor.targetX = desk.x;
      actor.targetY = desk.y;
    }

    return actor;
  }

  stepPhysics(dt, entities, currentFloor, partyMode) {
    const floorEntities = entities.filter((e) => e.floor === currentFloor);

    floorEntities.forEach((ent, idx) => {
      const actor = this.getOrCreateActor(ent, idx, partyMode);
      const dx = actor.targetX - actor.x;
      const dy = actor.targetY - actor.y;
      const dist = Math.hypot(dx, dy);

      if (dist > 2.5) {
        const speed = partyMode ? 175 : 150;
        const step = Math.min(dist, speed * dt);
        actor.x += (dx / dist) * step;
        actor.y += (dy / dist) * step;
        actor.walkPhase += dt * 14;
        actor.mode = 'walking';
      } else {
        actor.x = actor.targetX;
        actor.y = actor.targetY;
        if (partyMode) {
          actor.mode = 'party';
        } else if (ent.status === 'idle') {
          actor.mode = 'idle';
        } else {
          actor.mode = 'working';
        }
      }

      if (actor.mode === 'working' && Math.random() < dt * 2.6) {
        const glyphs = ['<>', '01', '⚡', '{}', '✓'];
        this.particles.push({
          x: actor.x + (Math.random() * 24 - 12),
          y: actor.y - 26,
          vx: (Math.random() - 0.5) * 12,
          vy: -22 - Math.random() * 14,
          life: 1.0,
          text: glyphs[Math.floor(Math.random() * glyphs.length)],
          color: '#38bdf8'
        });
      }
    });

    if (partyMode && currentFloor === 1 && Math.random() < dt * 28) {
      const colors = ['#f43f5e', '#f59e0b', '#10b981', '#38bdf8', '#a855f7', '#fde047'];
      this.particles.push({
        x: 695 + Math.random() * 320,
        y: 48,
        vx: (Math.random() - 0.5) * 35,
        vy: 42 + Math.random() * 45,
        life: 1.8,
        size: 4 + Math.random() * 3,
        color: colors[Math.floor(Math.random() * colors.length)],
        confetti: true
      });
    }

    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.life -= dt;
      if (p.life <= 0) {
        this.particles.splice(i, 1);
      }
    }
  }

  drawWoodPlanks(x, y, w, h) {
    const ctx = this.ctx;
    ctx.fillStyle = '#b6895b';
    ctx.fillRect(x, y, w, h);
    const plankH = 16;
    const plankW = 48;
    for (let py = y; py < y + h; py += plankH) {
      const row = Math.floor((py - y) / plankH);
      ctx.fillStyle = row % 2 === 0 ? '#be9163' : '#ae8052';
      ctx.fillRect(x, py, w, Math.min(plankH - 1, y + h - py));
      ctx.fillStyle = '#8c6239';
      ctx.fillRect(x, py + plankH - 1, w, 1);
      const offset = (row % 2) * 24;
      for (let px = x + offset; px < x + w; px += plankW) {
        ctx.fillRect(px, py, 1, Math.min(plankH, y + h - py));
      }
    }
  }

  drawCreamTiles(x, y, w, h, c1 = '#dfd3be', c2 = '#d3c4aa') {
    const ctx = this.ctx;
    const size = 20;
    for (let py = y; py < y + h; py += size) {
      for (let px = x; px < x + w; px += size) {
        const even = ((Math.floor(px / size) + Math.floor(py / size)) % 2) === 0;
        ctx.fillStyle = even ? c1 : c2;
        ctx.fillRect(px, py, Math.min(size, x + w - px), Math.min(size, y + h - py));
      }
    }
    ctx.strokeStyle = '#b8a68a';
    ctx.lineWidth = 1;
    ctx.strokeRect(x, y, w, h);
  }

  drawOuterWalls(x, y, w, h) {
    const ctx = this.ctx;
    ctx.fillStyle = '#3b3340';
    ctx.fillRect(x - 10, y - 26, w + 20, h + 36);
    ctx.fillStyle = '#574b5e';
    ctx.fillRect(x - 10, y - 26, w + 20, 22);
    ctx.fillStyle = '#29232d';
    ctx.fillRect(x - 10, y - 4, w + 20, 4);
  }

  drawBookshelf(x, y) {
    const ctx = this.ctx;
    ctx.fillStyle = '#5c3a21';
    ctx.fillRect(x, y, 54, 42);
    ctx.fillStyle = '#3d2514';
    ctx.fillRect(x + 3, y + 4, 48, 10);
    ctx.fillRect(x + 3, y + 17, 48, 10);
    ctx.fillRect(x + 3, y + 30, 48, 9);
    const bookColors = ['#ef4444', '#3b82f6', '#10b981', '#f59e0b', '#a855f7', '#ec4899'];
    for (let shelf = 0; shelf < 3; shelf++) {
      for (let b = 0; b < 8; b++) {
        ctx.fillStyle = bookColors[(shelf * 3 + b) % bookColors.length];
        ctx.fillRect(x + 5 + b * 5.8, y + 5 + shelf * 13, 4, 8);
      }
    }
  }

  drawPixelDesk(x, y, t, isOccupiedWorking, screenHue = '#38bdf8') {
    const ctx = this.ctx;
    ctx.fillStyle = '#27272a';
    ctx.fillRect(x - 12, y + 18, 24, 12);
    ctx.fillStyle = '#3f3f46';
    ctx.fillRect(x - 10, y + 24, 20, 8);

    ctx.fillStyle = '#6b4226';
    ctx.fillRect(x - 38, y - 2, 76, 24);
    ctx.fillStyle = '#9c663d';
    ctx.fillRect(x - 36, y - 2, 72, 18);
    ctx.fillStyle = '#3f2716';
    ctx.fillRect(x - 34, y + 22, 6, 10);
    ctx.fillRect(x + 28, y + 22, 6, 10);

    if (isOccupiedWorking) {
      ctx.fillStyle = 'rgba(56, 189, 248, 0.2)';
      ctx.fillRect(x - 24, y - 22, 48, 28);
    }

    ctx.fillStyle = '#18181b';
    ctx.fillRect(x - 16, y - 16, 32, 18);
    ctx.fillStyle = isOccupiedWorking ? screenHue : '#1e293b';
    ctx.fillRect(x - 14, y - 14, 28, 13);

    if (isOccupiedWorking) {
      ctx.fillStyle = '#0f172a';
      const step = Math.floor(t * 0.012) % 3;
      ctx.fillRect(x - 11, y - 11 + step * 2, 15, 2);
      ctx.fillRect(x - 11, y - 7 + step * 2, 21, 2);
    }

    ctx.fillStyle = '#52525b';
    ctx.fillRect(x - 4, y + 2, 8, 3);
    ctx.fillStyle = '#d4d4d8';
    ctx.fillRect(x - 12, y + 7, 22, 5);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(x + 21, y + 4, 6, 6);
    ctx.fillStyle = '#78350f';
    ctx.fillRect(x + 22, y + 5, 4, 2);
  }

  drawPottedPlant(x, y) {
    const ctx = this.ctx;
    ctx.fillStyle = '#b45309';
    ctx.fillRect(x - 7, y + 6, 14, 11);
    ctx.fillStyle = '#92400e';
    ctx.fillRect(x - 8, y + 4, 16, 3);
    ctx.fillStyle = '#15803d';
    ctx.fillRect(x - 10, y - 7, 20, 11);
    ctx.fillStyle = '#22c55e';
    ctx.fillRect(x - 6, y - 13, 12, 8);
    ctx.fillStyle = '#4ade80';
    ctx.fillRect(x - 3, y - 10, 4, 4);
  }

  drawWaterCoolerAndCoffee(x, y) {
    const ctx = this.ctx;
    ctx.fillStyle = '#e5e7eb';
    ctx.fillRect(x, y + 10, 18, 26);
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(x + 2, y - 4, 14, 14);
    ctx.fillStyle = '#0284c7';
    ctx.fillRect(x + 4, y - 2, 10, 6);

    ctx.fillStyle = '#78716c';
    ctx.fillRect(x + 26, y + 12, 48, 24);
    ctx.fillStyle = '#d6d3d1';
    ctx.fillRect(x + 26, y + 10, 48, 4);
    ctx.fillStyle = '#1c1917';
    ctx.fillRect(x + 34, y, 16, 11);
    ctx.fillStyle = '#ef4444';
    ctx.fillRect(x + 46, y + 3, 2, 2);
  }

  drawFloor1(t, entities, partyMode) {
    const ctx = this.ctx;
    this.drawOuterWalls(32, 36, 996, 596);
    this.drawWoodPlanks(32, 36, 650, 596);
    this.drawWoodPlanks(682, 36, 346, 350);
    this.drawCreamTiles(682, 386, 346, 246);

    ctx.fillStyle = '#4a3f52';
    ctx.fillRect(678, 36, 8, 130);
    ctx.fillRect(678, 245, 8, 215);
    ctx.fillRect(678, 535, 8, 97);
    ctx.fillRect(682, 382, 346, 8);

    ctx.fillStyle = '#7c2d12';
    ctx.fillRect(110, 292, 460, 76);
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 2;
    ctx.strokeRect(114, 296, 452, 68);

    this.drawBookshelf(52, 42);
    this.drawBookshelf(118, 42);
    this.drawBookshelf(540, 42);
    this.drawPottedPlant(48, 595);
    this.drawPottedPlant(648, 62);
    this.drawPottedPlant(648, 595);

    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(250, 42, 180, 38);
    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 2;
    ctx.strokeRect(250, 42, 180, 38);
    ctx.fillStyle = '#0284c7';
    ctx.fillRect(266, 52, 36, 16);
    ctx.fillStyle = '#10b981';
    ctx.fillRect(322, 52, 36, 16);
    ctx.fillStyle = '#f59e0b';
    ctx.fillRect(378, 52, 36, 16);

    const hues = ['#38bdf8', '#2dd4bf', '#60a5fa', '#fb7185', '#4ade80', '#c084fc'];
    WORK_DESK_SLOTS.forEach((slot, idx) => {
      const ent = entities[idx];
      const actor = ent ? this.actorStates.get(ent.id) : null;
      const isWorkingAtDesk = Boolean(!partyMode && actor && actor.mode === 'working');
      this.drawPixelDesk(slot.x, slot.y - 17, t, isWorkingAtDesk, hues[idx % hues.length]);
    });

    ctx.fillStyle = '#78350f';
    ctx.fillRect(745, 145, 220, 125);
    ctx.fillStyle = '#92400e';
    ctx.fillRect(751, 151, 208, 113);

    const chairs = [
      [780, 128], [845, 128], [910, 128],
      [780, 276], [845, 276], [910, 276],
      [726, 195], [972, 195]
    ];
    ctx.fillStyle = '#27272a';
    chairs.forEach(([cx, cy]) => ctx.fillRect(cx, cy, 22, 14));

    ctx.fillStyle = partyMode ? '#3b0764' : '#1e1b4b';
    ctx.fillRect(745, 44, 220, 42);
    ctx.strokeStyle = partyMode ? '#f472b6' : '#a78bfa';
    ctx.strokeRect(745, 44, 220, 42);
    ctx.fillStyle = partyMode ? '#fde047' : '#ede9fe';
    ctx.font = 'bold 10px monospace';
    ctx.fillText(partyMode ? '🎉 PARTY MODE · SALA REUNIÓN' : 'SALA REUNIÓN · SOLID & REVIEW', 762, 62);
    ctx.fillStyle = partyMode ? '#f472b6' : '#34d399';
    ctx.fillText(partyMode ? '🥳 ¡TODOS LOS AGENTES REUNIDOS!' : 'SRP · OCP · LSP · ISP · DIP', 766, 77);

    if (partyMode) {
      const discoColors = [
        'rgba(236, 72, 153, 0.16)',
        'rgba(245, 158, 11, 0.16)',
        'rgba(56, 189, 248, 0.16)',
        'rgba(168, 85, 247, 0.16)'
      ];
      const cIdx = Math.floor(t * 0.004) % discoColors.length;
      ctx.fillStyle = discoColors[cIdx];
      ctx.fillRect(686, 38, 340, 344);
    }

    this.drawWaterCoolerAndCoffee(710, 402);
    ctx.fillStyle = '#b91c1c';
    ctx.fillRect(855, 495, 130, 46);
    ctx.fillStyle = '#991b1b';
    ctx.fillRect(855, 485, 130, 13);
    this.drawPottedPlant(1002, 412);
  }

  drawFloor2(t) {
    this.drawOuterWalls(32, 36, 996, 596);
    this.drawWoodPlanks(32, 36, 540, 596);
    this.drawCreamTiles(572, 36, 456, 596, '#e5dec9', '#d8ceb4');
    this.drawBookshelf(54, 42);
    this.drawPixelDesk(190, 200, t, true, '#10b981');
    this.drawPixelDesk(390, 200, t, true, '#34d399');
    this.drawPixelDesk(190, 430, t, false, '#10b981');
    this.drawPixelDesk(390, 430, t, false, '#34d399');
    this.drawWaterCoolerAndCoffee(630, 420);
    this.drawPottedPlant(996, 62);
  }

  drawFloor3(t) {
    const ctx = this.ctx;
    this.drawOuterWalls(32, 36, 996, 596);
    this.drawCreamTiles(32, 36, 470, 596, '#cbd5e1', '#94a3b8');
    this.drawWoodPlanks(502, 36, 526, 596);
    for (let r = 0; r < 4; r++) {
      const rx = 64 + r * 104;
      ctx.fillStyle = '#18181b';
      ctx.fillRect(rx, 95, 78, 220);
      for (let u = 0; u < 7; u++) {
        const uy = 110 + u * 27;
        ctx.fillStyle = '#27272a';
        ctx.fillRect(rx + 8, uy, 62, 17);
        const blink = Math.sin(t * 0.008 + r + u) > 0;
        ctx.fillStyle = blink ? '#22c55e' : '#38bdf8';
        ctx.fillRect(rx + 12, uy + 5, 5, 5);
        ctx.fillStyle = '#f59e0b';
        ctx.fillRect(rx + 21, uy + 5, 5, 5);
      }
    }
    ctx.fillStyle = '#581c87';
    ctx.fillRect(555, 80, 425, 130);
    ctx.strokeStyle = '#fbbf24';
    ctx.strokeRect(555, 80, 425, 130);
    ctx.fillStyle = '#fef3c7';
    ctx.font = 'bold 12px monospace';
    ctx.fillText('AUDITORIO · DEMOS & ARCHITECTURE', 645, 150);
  }

  drawCharacter(ent, actor, t, idx, selectedEntityId) {
    const ctx = this.ctx;
    const style = ROLE_STYLES[String(ent.name || '').toLowerCase()] || {};
    const isHuman = ent.kind === 'human';
    const isSelected = ent.id === selectedEntityId;
    const shirt = ent.appearance?.shirt || style.shirt || (isHuman ? '#10b981' : '#f59e0b');
    const skin = ent.appearance?.skin || style.skin || '#f1c27d';
    const hair = ent.appearance?.hair || style.hair || '#292524';
    const glasses = ent.appearance?.glasses ?? style.glasses ?? false;

    let bounceY = 0;
    let leftArmOffset = 0;
    let rightArmOffset = 0;
    let leftLegOffset = 0;
    let rightLegOffset = 0;

    if (actor.mode === 'walking') {
      bounceY = Math.abs(Math.sin(actor.walkPhase)) * 3;
      leftLegOffset = Math.sin(actor.walkPhase) * 3;
      rightLegOffset = -Math.sin(actor.walkPhase) * 3;
      leftArmOffset = -Math.sin(actor.walkPhase) * 2;
      rightArmOffset = Math.sin(actor.walkPhase) * 2;
    } else if (actor.mode === 'working') {
      bounceY = Math.abs(Math.sin(t * 0.012 + idx)) * 1.5;
      leftArmOffset = Math.sin(t * 0.032 + idx) * 2.5;
      rightArmOffset = -Math.sin(t * 0.032 + idx) * 2.5;
    } else if (actor.mode === 'party') {
      bounceY = Math.abs(Math.sin(t * 0.014 + idx * 1.1)) * 6;
      leftArmOffset = -8 + Math.sin(t * 0.02 + idx) * 2;
      rightArmOffset = -8 - Math.sin(t * 0.02 + idx) * 2;
    } else {
      bounceY = Math.sin(t * 0.004 + idx) * 1;
    }

    const x = Math.round(actor.x);
    const y = Math.round(actor.y - bounceY);

    ent._renderX = x;
    ent._renderY = y;

    ctx.fillStyle = 'rgba(20, 14, 10, 0.36)';
    ctx.beginPath();
    ctx.ellipse(x, Math.round(actor.y + 18), 13, 5, 0, 0, Math.PI * 2);
    ctx.fill();

    if (isSelected) {
      ctx.strokeStyle = '#fbbf24';
      ctx.lineWidth = 2;
      ctx.strokeRect(x - 17, y - 34, 34, 54);
    }

    ctx.fillStyle = '#1e293b';
    ctx.fillRect(x - 7, y + 9 + leftLegOffset, 5, 8);
    ctx.fillRect(x + 2, y + 9 + rightLegOffset, 5, 8);

    ctx.fillStyle = shirt;
    ctx.fillRect(x - 10, y - 6, 20, 16);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(x - 3, y - 6, 6, 3);

    ctx.fillStyle = skin;
    ctx.fillRect(x - 14, y - 4 + leftArmOffset, 4, 10);
    ctx.fillRect(x + 10, y - 4 + rightArmOffset, 4, 10);

    ctx.fillStyle = skin;
    ctx.fillRect(x - 9, y - 24, 18, 18);

    ctx.fillStyle = hair;
    ctx.fillRect(x - 10, y - 28, 20, 6);
    ctx.fillRect(x - 10, y - 24, 3, 8);
    ctx.fillRect(x + 7, y - 24, 3, 8);

    ctx.fillStyle = '#18181b';
    ctx.fillRect(x - 5, y - 16, 3, 3);
    ctx.fillRect(x + 2, y - 16, 3, 3);
    if (glasses) {
      ctx.strokeStyle = '#18181b';
      ctx.lineWidth = 1;
      ctx.strokeRect(x - 7, y - 18, 6, 5);
      ctx.strokeRect(x + 1, y - 18, 6, 5);
    }

    let bubbleText = ent.bubble || `${style.icon || '⚡'} ${ent.name}`;
    if (actor.mode === 'party') {
      bubbleText = PARTY_QUOTES[idx % PARTY_QUOTES.length];
    } else if (actor.mode === 'walking') {
      bubbleText = `🚶 ${ent.name}`;
    } else if (actor.mode === 'working' && ent.bubble) {
      bubbleText = ent.bubble;
    } else if (actor.mode === 'idle') {
      bubbleText = ent.bubble && ent.bubble.startsWith('✅') ? ent.bubble : `☕ ${ent.name}`;
    }

    ctx.font = 'bold 10px monospace';
    const tw = ctx.measureText(bubbleText).width;
    const bw = Math.round(tw + 14);
    const bh = 18;
    const bx = Math.round(x - bw / 2);
    const by = Math.round(y - 52);

    ctx.fillStyle = 'rgba(0,0,0,0.28)';
    ctx.fillRect(bx + 2, by + 2, bw, bh);

    ctx.fillStyle = actor.mode === 'party' ? '#fdf2f8' : '#fffbeb';
    ctx.fillRect(bx, by, bw, bh);
    ctx.strokeStyle = actor.mode === 'party' ? '#db2777' : (actor.mode === 'working' ? '#059669' : '#292524');
    ctx.lineWidth = 1.5;
    ctx.strokeRect(bx, by, bw, bh);

    ctx.fillStyle = actor.mode === 'party' ? '#fdf2f8' : '#fffbeb';
    ctx.beginPath();
    ctx.moveTo(x - 4, by + bh);
    ctx.lineTo(x + 4, by + bh);
    ctx.lineTo(x, by + bh + 5);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#1c1917';
    ctx.fillText(bubbleText, bx + 7, by + 12);

    const nameTag = `${isHuman ? '🟢 ' : ''}${ent.name}`;
    const nw = ctx.measureText(nameTag).width;
    ctx.fillStyle = 'rgba(24, 20, 28, 0.86)';
    ctx.fillRect(x - nw / 2 - 5, Math.round(actor.y + 21), nw + 10, 14);
    ctx.fillStyle = isSelected ? '#fbbf24' : '#fafaf9';
    ctx.fillText(nameTag, x - nw / 2, Math.round(actor.y + 31));
  }

  drawParticles() {
    const ctx = this.ctx;
    for (const p of this.particles) {
      ctx.globalAlpha = Math.max(0, Math.min(1, p.life));
      if (p.confetti) {
        ctx.fillStyle = p.color;
        ctx.fillRect(Math.round(p.x), Math.round(p.y), p.size, p.size);
      } else {
        ctx.fillStyle = p.color;
        ctx.font = 'bold 10px monospace';
        ctx.fillText(p.text, Math.round(p.x), Math.round(p.y));
      }
    }
    ctx.globalAlpha = 1;
  }

  renderFrame(now, state, currentFloor, selectedEntityId) {
    const dt = Math.min(0.05, (now - this.lastTime) / 1000);
    this.lastTime = now;

    const entities = state.entities || [];
    const partyMode = Boolean(state.partyMode);
    this.stepPhysics(dt, entities, currentFloor, partyMode);

    const ctx = this.ctx;
    ctx.fillStyle = '#18151d';
    ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
    ctx.imageSmoothingEnabled = false;

    const floorEntities = entities.filter((e) => e.floor === currentFloor);
    if (currentFloor === 1) this.drawFloor1(now, floorEntities, partyMode);
    else if (currentFloor === 2) this.drawFloor2(now);
    else this.drawFloor3(now);

    floorEntities.forEach((ent, idx) => {
      const actor = this.getOrCreateActor(ent, idx, partyMode);
      this.drawCharacter(ent, actor, now, idx, selectedEntityId);
    });

    this.drawParticles();
  }
}

window.OfficePixelRenderer = OfficePixelRenderer;
window.ROLE_STYLES = ROLE_STYLES;
