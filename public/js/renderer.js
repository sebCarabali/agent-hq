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
  { x: 520, y: 472 },
  { x: 160, y: 122 },
  { x: 340, y: 122 },
  { x: 520, y: 122 },
  { x: 160, y: 405 },
  { x: 340, y: 405 },
  { x: 520, y: 405 }
];

const FLOOR_2_WORKSTATION_SLOTS = [
  { x: 190, y: 200, hue: '#10b981', initiallyActive: true },
  { x: 390, y: 200, hue: '#34d399', initiallyActive: true },
  { x: 300, y: 320, hue: '#a78bfa', initiallyActive: false },
  { x: 190, y: 430, hue: '#10b981', initiallyActive: false },
  { x: 390, y: 430, hue: '#34d399', initiallyActive: false },
  { x: 120, y: 320, hue: '#38bdf8', initiallyActive: false },
  { x: 480, y: 320, hue: '#fb7185', initiallyActive: false },
  { x: 300, y: 255, hue: '#c084fc', initiallyActive: false }
];

const FLOOR_3_WORKSTATION_SLOTS = Array.from({ length: 20 }, (_, index) => ({
  x: [610, 680, 820, 890][index % 4],
  y: 250 + Math.floor(index / 4) * 52
}));

const WORKSTATION_SLOTS_BY_FLOOR = {
  1: WORK_DESK_SLOTS,
  2: FLOOR_2_WORKSTATION_SLOTS,
  3: FLOOR_3_WORKSTATION_SLOTS
};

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
    const floorSlots = WORKSTATION_SLOTS_BY_FLOOR[ent.floor] || WORK_DESK_SLOTS;
    const desk = floorSlots[idx % floorSlots.length];
    const lounge = IDLE_BREAKROOM_SLOTS[idx % IDLE_BREAKROOM_SLOTS.length];

    if (!actor || actor.floor !== ent.floor) {
      const startPos = ent.status === 'working' ? desk : lounge;
      actor = {
        floor: ent.floor,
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

  drawFramedArtwork(x, y, artist, theme) {
    const ctx = this.ctx;
    ctx.fillStyle = '#211a25';
    ctx.fillRect(x + 3, y + 3, 82, 38);
    ctx.fillStyle = '#754c2d';
    ctx.fillRect(x, y, 82, 38);
    ctx.fillStyle = '#d6ad70';
    ctx.fillRect(x + 2, y + 2, 78, 2);
    ctx.fillRect(x + 2, y + 2, 2, 34);
    ctx.fillStyle = '#3b2518';
    ctx.fillRect(x + 78, y + 3, 2, 33);
    ctx.fillRect(x + 3, y + 35, 75, 2);

    const artX = x + 5;
    const artY = y + 5;
    ctx.fillStyle = '#172033';
    ctx.fillRect(artX, artY, 72, 22);

    if (theme === 'abstract') {
      ctx.fillStyle = '#172033';
      ctx.fillRect(artX, artY, 72, 22);
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(artX + 5, artY + 4, 18, 14);
      ctx.fillStyle = '#f97316';
      ctx.fillRect(artX + 19, artY + 8, 22, 10);
      ctx.fillStyle = '#facc15';
      ctx.fillRect(artX + 44, artY + 3, 18, 5);
      ctx.fillStyle = '#a78bfa';
      ctx.fillRect(artX + 48, artY + 11, 17, 8);
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(artX + 10, artY + 6, 3, 3);
      ctx.fillRect(artX + 55, artY + 15, 3, 3);
    } else if (theme === 'city') {
      ctx.fillStyle = '#a9d8e8';
      ctx.fillRect(artX, artY, 72, 22);
      ctx.fillStyle = '#f2bb72';
      ctx.fillRect(artX + 47, artY + 3, 10, 8);
      ctx.fillStyle = '#35445e';
      ctx.fillRect(artX + 3, artY + 11, 10, 11);
      ctx.fillRect(artX + 17, artY + 7, 13, 15);
      ctx.fillRect(artX + 34, artY + 12, 12, 10);
      ctx.fillRect(artX + 51, artY + 11, 18, 11);
      ctx.fillStyle = '#f4d36a';
      ctx.fillRect(artX + 20, artY + 10, 3, 3);
      ctx.fillRect(artX + 55, artY + 14, 3, 3);
      ctx.fillRect(artX + 7, artY + 15, 3, 3);
    } else if (theme === 'botanical') {
      ctx.fillStyle = '#d8bd8b';
      ctx.fillRect(artX, artY, 72, 22);
      ctx.fillStyle = '#426b53';
      ctx.fillRect(artX + 5, artY + 15, 62, 7);
      ctx.fillStyle = '#2f8c67';
      ctx.fillRect(artX + 12, artY + 5, 6, 12);
      ctx.fillRect(artX + 29, artY + 2, 6, 15);
      ctx.fillRect(artX + 49, artY + 6, 6, 11);
      ctx.fillStyle = '#8bcf83';
      ctx.fillRect(artX + 7, artY + 7, 9, 5);
      ctx.fillRect(artX + 19, artY + 4, 10, 5);
      ctx.fillRect(artX + 35, artY + 7, 11, 5);
      ctx.fillRect(artX + 54, artY + 4, 10, 5);
      ctx.fillStyle = '#e28c73';
      ctx.fillRect(artX + 29, artY + 18, 6, 4);
    } else if (theme === 'orbital') {
      ctx.fillStyle = '#1c2850';
      ctx.fillRect(artX, artY, 72, 22);
      ctx.fillStyle = '#f1d388';
      ctx.fillRect(artX + 35, artY + 9, 22, 3);
      ctx.fillRect(artX + 39, artY + 6, 14, 9);
      ctx.fillRect(artX + 43, artY + 4, 7, 13);
      ctx.fillStyle = '#de8969';
      ctx.fillRect(artX + 42, artY + 9, 8, 4);
      ctx.fillStyle = '#f7e8b1';
      ctx.fillRect(artX + 9, artY + 4, 2, 2);
      ctx.fillRect(artX + 23, artY + 13, 2, 2);
      ctx.fillRect(artX + 63, artY + 5, 2, 2);
      ctx.fillStyle = '#4b6884';
      ctx.fillRect(artX + 2, artY + 18, 68, 4);
    } else if (theme === 'lagoon') {
      ctx.fillStyle = '#fcd58a';
      ctx.fillRect(artX + 4, artY + 2, 24, 6);
      ctx.fillStyle = '#83c5be';
      ctx.fillRect(artX, artY + 9, 72, 4);
      ctx.fillStyle = '#27858a';
      ctx.fillRect(artX, artY + 13, 72, 9);
      ctx.fillStyle = '#f2b66d';
      ctx.fillRect(artX + 8, artY + 15, 13, 2);
      ctx.fillRect(artX + 37, artY + 18, 18, 2);
      ctx.fillStyle = '#4c9a76';
      ctx.fillRect(artX + 25, artY + 16, 5, 2);
      ctx.fillRect(artX + 59, artY + 14, 6, 2);
    } else if (theme === 'night') {
      ctx.fillStyle = '#263665';
      ctx.fillRect(artX, artY, 72, 22);
      ctx.fillStyle = '#f3d982';
      ctx.fillRect(artX + 48, artY + 3, 5, 5);
      ctx.fillRect(artX + 11, artY + 5, 2, 2);
      ctx.fillRect(artX + 32, artY + 2, 2, 2);
      ctx.fillStyle = '#7b6ab3';
      ctx.fillRect(artX + 4, artY + 8, 20, 3);
      ctx.fillRect(artX + 18, artY + 13, 24, 3);
      ctx.fillStyle = '#466a9b';
      ctx.fillRect(artX + 2, artY + 18, 68, 4);
      ctx.fillStyle = '#e69a72';
      ctx.fillRect(artX + 57, artY + 12, 4, 3);
    } else if (theme === 'portrait') {
      ctx.fillStyle = '#c9a768';
      ctx.fillRect(artX, artY, 72, 22);
      ctx.fillStyle = '#729079';
      ctx.fillRect(artX + 2, artY + 13, 68, 9);
      ctx.fillStyle = '#4a654f';
      ctx.fillRect(artX + 7, artY + 8, 11, 6);
      ctx.fillRect(artX + 55, artY + 7, 12, 7);
      ctx.fillStyle = '#543e32';
      ctx.fillRect(artX + 31, artY + 5, 10, 9);
      ctx.fillStyle = '#e8b982';
      ctx.fillRect(artX + 33, artY + 6, 6, 7);
      ctx.fillStyle = '#7d4638';
      ctx.fillRect(artX + 29, artY + 14, 14, 8);
      ctx.fillStyle = '#f0d7a2';
      ctx.fillRect(artX + 35, artY + 8, 2, 1);
    } else {
      ctx.fillStyle = '#e9c78e';
      ctx.fillRect(artX, artY, 72, 22);
      ctx.fillStyle = '#b94f3e';
      ctx.fillRect(artX + 49, artY + 3, 9, 9);
      ctx.fillStyle = '#658e78';
      ctx.fillRect(artX, artY + 15, 72, 7);
      ctx.fillStyle = '#3c6b67';
      ctx.fillRect(artX + 4, artY + 12, 22, 4);
      ctx.fillRect(artX + 34, artY + 11, 31, 5);
      ctx.fillStyle = '#e4a95c';
      ctx.fillRect(artX + 7, artY + 17, 8, 2);
      ctx.fillRect(artX + 43, artY + 18, 14, 2);
    }

    ctx.fillStyle = '#3b2518';
    ctx.fillRect(x + 5, y + 29, 72, 6);
    ctx.fillStyle = '#f1dfbd';
    ctx.font = 'bold 6px monospace';
    ctx.fillText(artist, x + 8, y + 34);
  }

  drawPixelChair(x, y, scale) {
    const ctx = this.ctx;
    const block = (color, bx, by, width, height) => {
      ctx.fillStyle = color;
      ctx.fillRect(
        Math.round(x + bx * scale),
        Math.round(y + by * scale),
        Math.max(1, Math.round(width * scale)),
        Math.max(1, Math.round(height * scale))
      );
    };

    block('rgba(10, 8, 18, 0.45)', 3, 30, 30, 4);
    block('#27213a', 6, 19, 4, 12);
    block('#27213a', 26, 19, 4, 12);
    block('#3b3151', 5, 2, 24, 16);
    block('#8b5cf6', 8, 4, 18, 11);
    block('#c4b5fd', 10, 5, 12, 2);
    block('#4c1d95', 4, 16, 28, 6);
    block('#a78bfa', 7, 16, 22, 4);
    block('#c4b5fd', 2, 15, 6, 3);
    block('#c4b5fd', 28, 15, 6, 3);
    block('#ddd6fe', 4, 14, 3, 2);
    block('#ddd6fe', 29, 14, 3, 2);
  }

  drawPixelMural(x, y, width, height) {
    const ctx = this.ctx;
    ctx.fillStyle = '#11172d';
    ctx.fillRect(x, y, width, height);

    const stars = [
      [18, 13], [54, 25], [91, 10], [126, 19], [169, 11],
      [208, 27], [248, 12], [284, 18], [378, 15]
    ];
    ctx.fillStyle = '#f5e6a8';
    stars.forEach(([sx, sy], index) => {
      ctx.fillRect(x + sx, y + sy, index % 3 === 0 ? 3 : 2, 2);
    });

    ctx.fillStyle = '#c18e57';
    ctx.fillRect(x + 279, y + 34, 94, 3);
    ctx.fillRect(x + 291, y + 28, 69, 3);
    ctx.fillRect(x + 302, y + 55, 67, 3);
    ctx.fillStyle = '#f2c879';
    ctx.fillRect(x + 310, y + 26, 44, 3);
    ctx.fillRect(x + 306, y + 29, 52, 4);
    ctx.fillRect(x + 302, y + 33, 60, 12);
    ctx.fillRect(x + 307, y + 45, 50, 5);
    ctx.fillRect(x + 314, y + 50, 36, 3);
    ctx.fillStyle = '#db9565';
    ctx.fillRect(x + 309, y + 36, 46, 5);
    ctx.fillStyle = '#c18e57';
    ctx.fillRect(x + 279, y + 37, 94, 3);

    ctx.fillStyle = '#27365f';
    ctx.fillRect(x, y + height - 19, width, 19);
    ctx.fillStyle = '#456c7e';
    ctx.fillRect(x, y + height - 12, width, 12);
    ctx.fillStyle = '#91b6a4';
    ctx.fillRect(x + 24, y + height - 15, 44, 3);
    ctx.fillRect(x + 148, y + height - 17, 54, 3);
    ctx.fillRect(x + 225, y + height - 14, 35, 3);
    ctx.fillStyle = '#1c2948';
    ctx.fillRect(x + 62, y + height - 29, 35, 10);
    ctx.fillRect(x + 75, y + height - 37, 25, 8);
    ctx.fillRect(x + 222, y + height - 27, 38, 8);
    ctx.fillRect(x + 236, y + height - 35, 27, 8);
    ctx.fillStyle = '#11172d';
    ctx.fillRect(x + 73, y + height - 19, 5, 5);
    ctx.fillRect(x + 88, y + height - 19, 4, 5);
    ctx.fillRect(x + 235, y + height - 19, 5, 5);
    ctx.fillRect(x + 251, y + height - 19, 4, 5);
  }

  drawOriginalArmorDisplay(x, y) {
    const ctx = this.ctx;
    ctx.fillStyle = 'rgba(10, 8, 18, 0.4)';
    ctx.beginPath();
    ctx.ellipse(x + 18, y + 88, 21, 6, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#334155';
    ctx.fillRect(x + 2, y + 81, 32, 7);
    ctx.fillStyle = '#64748b';
    ctx.fillRect(x + 5, y + 79, 26, 3);
    ctx.fillStyle = '#cbd5e1';
    ctx.font = 'bold 5px monospace';
    ctx.fillText('EXO', x + 12, y + 86);

    ctx.fillStyle = '#263a48';
    ctx.fillRect(x + 8, y + 48, 9, 29);
    ctx.fillRect(x + 19, y + 48, 9, 29);
    ctx.fillStyle = '#718f9a';
    ctx.fillRect(x + 9, y + 51, 7, 17);
    ctx.fillRect(x + 20, y + 51, 7, 17);
    ctx.fillStyle = '#172633';
    ctx.fillRect(x + 6, y + 73, 12, 6);
    ctx.fillRect(x + 18, y + 73, 12, 6);
    ctx.fillStyle = '#42d4c6';
    ctx.fillRect(x + 8, y + 74, 8, 3);
    ctx.fillRect(x + 20, y + 74, 8, 3);

    ctx.fillStyle = '#314b58';
    ctx.fillRect(x + 5, y + 25, 28, 27);
    ctx.fillStyle = '#91adb2';
    ctx.fillRect(x + 9, y + 27, 20, 20);
    ctx.fillStyle = '#274553';
    ctx.fillRect(x + 12, y + 32, 14, 11);
    ctx.fillStyle = '#35bdb8';
    ctx.fillRect(x + 14, y + 34, 10, 5);
    ctx.fillStyle = '#1e303b';
    ctx.fillRect(x + 2, y + 29, 7, 21);
    ctx.fillRect(x + 29, y + 29, 7, 21);
    ctx.fillStyle = '#7896a0';
    ctx.fillRect(x + 3, y + 34, 5, 13);
    ctx.fillRect(x + 30, y + 34, 5, 13);
    ctx.fillStyle = '#3e5b68';
    ctx.fillRect(x + 2, y + 44, 7, 9);
    ctx.fillRect(x + 29, y + 44, 7, 9);

    ctx.fillStyle = '#314b58';
    ctx.fillRect(x + 9, y + 7, 20, 19);
    ctx.fillStyle = '#91adb2';
    ctx.fillRect(x + 12, y + 5, 15, 17);
    ctx.fillStyle = '#42d4c6';
    ctx.fillRect(x + 12, y + 13, 15, 4);
    ctx.fillStyle = '#1e303b';
    ctx.fillRect(x + 7, y + 11, 5, 9);
    ctx.fillRect(x + 27, y + 11, 5, 9);
    ctx.fillStyle = '#d7e7e7';
    ctx.fillRect(x + 30, y + 3, 2, 10);
    ctx.fillStyle = '#ef8b73';
    ctx.fillRect(x + 29, y + 2, 4, 2);
  }

  drawPixelRug(x, y, width, height, baseColor, accentColor) {
    const ctx = this.ctx;
    ctx.fillStyle = 'rgba(10, 8, 18, 0.35)';
    ctx.fillRect(x + 5, y + 5, width, height);
    ctx.fillStyle = baseColor;
    ctx.fillRect(x, y, width, height);
    ctx.strokeStyle = accentColor;
    ctx.lineWidth = 3;
    ctx.strokeRect(x + 4, y + 4, width - 8, height - 8);
    ctx.fillStyle = accentColor;
    ctx.fillRect(x + 12, y + 12, width - 24, 3);
    ctx.fillRect(x + 12, y + height - 15, width - 24, 3);
    for (let stripeX = x + 24; stripeX < x + width - 20; stripeX += 32) {
      ctx.fillRect(stripeX, y + 19, 3, height - 38);
    }
  }

  drawPixelSofa(x, y, width, cushionColor) {
    const ctx = this.ctx;
    ctx.fillStyle = 'rgba(10, 8, 18, 0.4)';
    ctx.fillRect(x + 5, y + 42, width - 2, 6);
    ctx.fillStyle = '#253044';
    ctx.fillRect(x + 8, y + 5, width - 16, 25);
    ctx.fillStyle = cushionColor;
    ctx.fillRect(x + 12, y + 7, width - 24, 19);
    ctx.fillStyle = '#172033';
    ctx.fillRect(x + 6, y + 25, width - 12, 17);
    ctx.fillStyle = cushionColor;
    ctx.fillRect(x + 14, y + 27, width - 28, 12);

    const cushionCount = Math.max(1, Math.floor((width - 24) / 44));
    const cushionWidth = (width - 32) / cushionCount;
    ctx.fillStyle = '#f1f5f9';
    for (let cushion = 1; cushion < cushionCount; cushion++) {
      const seamX = x + 14 + cushion * cushionWidth;
      ctx.fillRect(Math.round(seamX), y + 8, 2, 16);
      ctx.fillRect(Math.round(seamX), y + 28, 2, 9);
    }

    ctx.fillStyle = '#334155';
    ctx.fillRect(x, y + 17, 16, 25);
    ctx.fillRect(x + width - 16, y + 17, 16, 25);
    ctx.fillStyle = cushionColor;
    ctx.fillRect(x + 2, y + 18, 12, 20);
    ctx.fillRect(x + width - 14, y + 18, 12, 20);
    ctx.fillStyle = '#111827';
    ctx.fillRect(x + 12, y + 41, 5, 6);
    ctx.fillRect(x + width - 17, y + 41, 5, 6);
  }

  drawPixelCoffeeTable(x, y, width) {
    const ctx = this.ctx;
    ctx.fillStyle = 'rgba(10, 8, 18, 0.4)';
    ctx.fillRect(x + 5, y + 30, width, 5);
    ctx.fillStyle = '#4b3024';
    ctx.fillRect(x + 10, y + 18, 5, 17);
    ctx.fillRect(x + width - 15, y + 18, 5, 17);
    ctx.fillStyle = '#7b5136';
    ctx.fillRect(x, y + 7, width, 14);
    ctx.fillStyle = '#b78354';
    ctx.fillRect(x + 3, y + 7, width - 6, 8);
    ctx.fillStyle = '#e9c58f';
    ctx.fillRect(x + 10, y + 9, Math.max(8, width - 46), 2);
    ctx.fillStyle = '#d6d3d1';
    ctx.fillRect(x + width - 25, y + 9, 9, 6);
    ctx.fillStyle = '#a16207';
    ctx.fillRect(x + width - 23, y + 10, 5, 3);
  }

  drawPixelFilingCabinet(x, y) {
    const ctx = this.ctx;
    ctx.fillStyle = '#1f2937';
    ctx.fillRect(x + 3, y + 4, 68, 46);
    ctx.fillStyle = '#64748b';
    ctx.fillRect(x, y, 66, 45);
    ctx.fillStyle = '#94a3b8';
    ctx.fillRect(x + 3, y + 3, 58, 11);
    ctx.fillRect(x + 3, y + 17, 58, 11);
    ctx.fillRect(x + 3, y + 31, 58, 11);
    ctx.fillStyle = '#334155';
    ctx.fillRect(x + 6, y + 7, 52, 2);
    ctx.fillRect(x + 6, y + 21, 52, 2);
    ctx.fillRect(x + 6, y + 35, 52, 2);
    ctx.fillStyle = '#e2e8f0';
    ctx.fillRect(x + 29, y + 8, 9, 3);
    ctx.fillRect(x + 29, y + 22, 9, 3);
    ctx.fillRect(x + 29, y + 36, 9, 3);
  }

  drawPixelFloorLamp(x, y) {
    const ctx = this.ctx;
    ctx.fillStyle = '#292524';
    ctx.fillRect(x + 13, y + 17, 4, 34);
    ctx.fillRect(x + 5, y + 49, 20, 4);
    ctx.fillStyle = '#fbbf24';
    ctx.fillRect(x + 4, y + 2, 22, 15);
    ctx.fillStyle = '#fde68a';
    ctx.fillRect(x + 8, y + 5, 14, 8);
    ctx.fillStyle = 'rgba(251, 191, 36, 0.12)';
    ctx.fillRect(x - 2, y + 16, 34, 36);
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
    this.drawFramedArtwork(438, 42, 'VISION', 'abstract');
    this.drawPixelFilingCabinet(46, 226);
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
    const visibleDeskCount = Math.min(WORK_DESK_SLOTS.length, Math.max(6, entities.length));
    WORK_DESK_SLOTS.slice(0, visibleDeskCount).forEach((slot, idx) => {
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
    chairs.forEach(([cx, cy]) => this.drawPixelChair(cx, cy, 0.55));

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

    this.drawPixelRug(92, 510, 282, 98, '#25435a', '#77b7a4');
    this.drawPixelFloorLamp(67, 521);
    this.drawPixelSofa(116, 532, 190, '#0f766e');
    this.drawPixelCoffeeTable(319, 542, 104);

    this.drawWaterCoolerAndCoffee(710, 402);
    this.drawPixelRug(694, 474, 310, 136, '#38254f', '#b994cc');
    this.drawPixelSofa(710, 500, 104, '#d97706');
    this.drawPixelSofa(846, 492, 142, '#b91c1c');
    this.drawPixelCoffeeTable(812, 558, 106);
    this.drawPottedPlant(1002, 412);
  }

  drawFloor2(t, entities = []) {
    this.drawOuterWalls(32, 36, 996, 596);
    this.drawWoodPlanks(32, 36, 540, 596);
    this.drawCreamTiles(572, 36, 456, 596, '#e5dec9', '#d8ceb4');
    this.drawBookshelf(54, 42);
    this.drawFramedArtwork(122, 42, 'RHYTHM', 'city');
    this.drawFramedArtwork(220, 42, 'GROW', 'botanical');
    this.drawFramedArtwork(318, 42, 'FOCUS', 'abstract');
    this.drawFramedArtwork(416, 42, 'FLOW', 'landscape');
    this.drawPixelFilingCabinet(42, 242);
    const visibleDeskCount = Math.min(FLOOR_2_WORKSTATION_SLOTS.length, Math.max(5, entities.length));
    FLOOR_2_WORKSTATION_SLOTS.slice(0, visibleDeskCount).forEach((slot, idx) => {
      const ent = entities[idx];
      const actor = ent ? this.actorStates.get(ent.id) : null;
      const isWorking = actor ? actor.mode === 'working' : slot.initiallyActive;
      this.drawPixelDesk(slot.x, slot.y, t, isWorking, slot.hue);
    });

    this.drawFramedArtwork(642, 42, 'GARDEN', 'botanical');
    this.drawFramedArtwork(740, 42, 'DUSK', 'landscape');
    this.drawFramedArtwork(838, 42, 'ORBIT', 'orbital');
    this.drawPixelRug(600, 150, 402, 375, '#33545a', '#a8cfb3');
    this.drawPixelSofa(676, 187, 252, '#0f766e');
    this.drawPixelSofa(608, 315, 108, '#256d78');
    this.drawPixelSofa(886, 315, 108, '#7c3aed');
    this.drawPixelCoffeeTable(746, 328, 132);
    this.drawPixelSofa(698, 442, 218, '#9a5c3a');
    this.drawWaterCoolerAndCoffee(630, 420);
    this.drawPixelFloorLamp(956, 389);
    this.drawPottedPlant(996, 62);
    this.drawBookshelf(950, 558);
  }

  drawFloor3(t, state = {}) {
    const ctx = this.ctx;
    const dockerServices = (state.services || []).filter((s) => s.source === 'docker');
    const dockerAvailable = state.dockerAvailable !== false;
    const dockerStatsAvailable = state.dockerStatsAvailable !== false;

    this.drawOuterWalls(32, 36, 996, 596);
    this.drawCreamTiles(32, 36, 470, 596, '#cbd5e1', '#94a3b8');
    this.drawWoodPlanks(502, 36, 526, 596);

    // Muro divisor entre Sala de Servidores y Auditorio
    ctx.fillStyle = '#4a3f52';
    ctx.fillRect(498, 36, 8, 220);
    ctx.fillRect(498, 335, 8, 297);

    // Cartel superior Sala de Servidores
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(54, 44, 426, 36);
    ctx.strokeStyle = dockerAvailable ? '#38bdf8' : '#ef4444';
    ctx.lineWidth = 2;
    ctx.strokeRect(54, 44, 426, 36);

    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 11px monospace';
    const headerTitle = !dockerAvailable
      ? '🐳 DOCKER DAEMON OFFLINE'
      : `🐳 SALA SERVIDORES · ${dockerServices.length} DOCKER RUNNING`;
    ctx.fillText(headerTitle, 68, 66);

    // Racks físicos con telemetría CPU/RAM
    const rackCount = Math.max(4, Math.min(6, dockerServices.length));
    const compactRacks = rackCount > 4;
    const rackWidth = compactRacks ? 58 : 78;
    const rackPitch = compactRacks ? 70 : 104;
    const rackStartX = compactRacks ? 56 : 64;

    for (let r = 0; r < rackCount; r++) {
      const rx = rackStartX + r * rackPitch;
      const svc = dockerServices[r] || null;
      const cpuVal = svc && dockerStatsAvailable
        ? parseFloat(String(svc.cpu || '0').replace('%', '')) || 0
        : 0;
      const highLoad = cpuVal >= 70;

      ctx.fillStyle = '#18181b';
      ctx.fillRect(rx, 95, rackWidth, 220);
      ctx.strokeStyle = !svc ? '#3f3f46' : (highLoad ? '#f59e0b' : '#10b981');
      ctx.lineWidth = 1.5;
      ctx.strokeRect(rx, 95, rackWidth, 220);

      // Barra superior de uso de CPU dentro del rack
      const cpuBarWidth = rackWidth - 12;
      ctx.fillStyle = '#090d16';
      ctx.fillRect(rx + 6, 100, cpuBarWidth, 6);
      if (svc && dockerStatsAvailable && svc.cpu) {
        const fillW = Math.max(3, Math.min(cpuBarWidth, Math.round((cpuVal / 100) * cpuBarWidth)));
        ctx.fillStyle = highLoad ? '#f59e0b' : '#22c55e';
        ctx.fillRect(rx + 6, 100, fillW, 6);
      }

      for (let u = 0; u < 6; u++) {
        const uy = 114 + u * 28;
        ctx.fillStyle = '#27272a';
        ctx.fillRect(rx + 8, uy, rackWidth - 16, 18);

        if (svc) {
          const blink = Math.sin(t * 0.008 + r + u) > 0;
          ctx.fillStyle = blink ? '#22c55e' : '#38bdf8';
          ctx.fillRect(rx + 12, uy + 6, 5, 5);
          ctx.fillStyle = highLoad ? '#ef4444' : '#f59e0b';
          ctx.fillRect(rx + 21, uy + 6, 5, 5);
        } else {
          ctx.fillStyle = '#52525b';
          ctx.fillRect(rx + 12, uy + 7, 4, 4);
        }
      }

      // Etiqueta LED en la base de cada rack (Nombre + CPU)
      ctx.fillStyle = svc ? '#064e3b' : '#1e293b';
      ctx.fillRect(rx - 4, 286, rackWidth + 8, 28);
      ctx.strokeStyle = svc ? (highLoad ? '#fbbf24' : '#34d399') : '#475569';
      ctx.lineWidth = 1;
      ctx.strokeRect(rx - 4, 286, rackWidth + 8, 28);

      ctx.fillStyle = svc ? '#ecfdf5' : '#94a3b8';
      ctx.font = 'bold 9px monospace';
      const rawLabel = svc ? svc.name : `RACK 0${r + 1} IDLE`;
      const maxLabelLength = compactRacks ? 8 : 12;
      const shortLabel = rawLabel.length > maxLabelLength
        ? `${rawLabel.slice(0, maxLabelLength - 1)}…`
        : rawLabel;
      ctx.fillText(shortLabel, rx + 2, 298);

      ctx.fillStyle = svc ? '#6ee7b7' : '#64748b';
      ctx.font = '8px monospace';
      const metricSub = svc
        ? `${dockerStatsAvailable ? (svc.cpu || 'N/D') : 'CPU N/D'} · ${dockerStatsAvailable ? (svc.mem || 'N/D') : 'RAM N/D'}`
        : 'SIN CARGA';
      ctx.fillText(metricSub.slice(0, compactRacks ? 9 : 14), rx + 2, 309);
    }

    // Consola / Terminal inferior con métricas CPU y RAM por contenedor
    ctx.fillStyle = '#090d16';
    ctx.fillRect(54, 336, 426, 272);
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 2;
    ctx.strokeRect(54, 336, 426, 272);

    ctx.fillStyle = '#1e293b';
    ctx.fillRect(54, 336, 426, 24);
    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 10px monospace';
    ctx.fillText('● DOCKER STATS — SERVICIOS, CPU Y MEMORIA', 66, 352);

    if (!dockerAvailable) {
      ctx.fillStyle = '#f87171';
      ctx.font = 'bold 11px monospace';
      ctx.fillText('No se detectó Docker activo en el sistema.', 72, 386);
      ctx.fillStyle = '#94a3b8';
      ctx.font = '10px monospace';
      ctx.fillText('Inicia Docker Desktop o el servicio dockerd para monitorear.', 72, 404);
      if (state.dockerError) {
        ctx.fillStyle = '#fca5a5';
        ctx.fillText(String(state.dockerError).slice(0, 58), 72, 424);
      }
    } else if (dockerServices.length === 0) {
      ctx.fillStyle = '#fbbf24';
      ctx.font = 'bold 11px monospace';
      ctx.fillText('0 contenedores corriendo actualmente.', 72, 386);
      ctx.fillStyle = '#94a3b8';
      ctx.font = '10px monospace';
      ctx.fillText('Ejecuta `docker compose up -d` o `docker run` para verlos aquí.', 72, 404);
    } else {
      const headerY = dockerStatsAvailable ? 372 : 392;
      const firstRowY = dockerStatsAvailable ? 380 : 400;
      if (!dockerStatsAvailable) {
        ctx.fillStyle = '#fbbf24';
        ctx.font = '9px monospace';
        ctx.fillText(`CPU/RAM no disponibles: ${String(state.dockerStatsError || 'docker stats falló').slice(0, 42)}`, 66, 376);
      }

      // Encabezado de columnas
      ctx.fillStyle = '#64748b';
      ctx.font = 'bold 9px monospace';
      ctx.fillText('SERVICIO', 86, headerY);
      ctx.fillText('PORT', 228, headerY);
      ctx.fillText('CPU', 284, headerY);
      ctx.fillText('RAM', 338, headerY);
      ctx.fillText('ESTADO', 414, headerY);

      const visibleList = dockerServices.slice(0, 7);
      visibleList.forEach((svc, idx) => {
        const rowY = firstRowY + idx * 28;
        const cpuNum = parseFloat(String(svc.cpu || '0').replace('%', '')) || 0;

        ctx.fillStyle = idx % 2 === 0 ? '#0f172a' : '#131c31';
        ctx.fillRect(64, rowY, 406, 23);

        // LED de estado
        ctx.fillStyle = cpuNum >= 70 ? '#f59e0b' : '#10b981';
        ctx.fillRect(72, rowY + 8, 6, 6);

        // Nombre del contenedor
        ctx.fillStyle = '#f8fafc';
        ctx.font = 'bold 10px monospace';
        const cName = svc.name.length > 18 ? `${svc.name.slice(0, 17)}…` : svc.name;
        ctx.fillText(cName, 86, rowY + 15);

        // Puerto expuesto
        ctx.fillStyle = '#38bdf8';
        ctx.font = '9px monospace';
        const portLabel = svc.port && svc.port !== 'internal' ? `:${svc.port}` : 'int';
        ctx.fillText(portLabel, 228, rowY + 15);

        // CPU %
        ctx.fillStyle = cpuNum >= 70 ? '#fbbf24' : '#a7f3d0';
        ctx.font = 'bold 9px monospace';
        ctx.fillText(dockerStatsAvailable ? (svc.cpu || 'N/D') : 'N/D', 284, rowY + 15);

        // RAM usada
        ctx.fillStyle = '#e2e8f0';
        ctx.font = '9px monospace';
        const memLabel = String(dockerStatsAvailable ? (svc.mem || 'N/D') : 'N/D').slice(0, 10);
        ctx.fillText(memLabel, 338, rowY + 15);

        // Badge UP
        ctx.fillStyle = '#065f46';
        ctx.fillRect(414, rowY + 4, 48, 15);
        ctx.fillStyle = '#6ee7b7';
        ctx.font = 'bold 9px monospace';
        ctx.fillText('RUNNING', 418, rowY + 14);
      });

      if (dockerServices.length > 7) {
        ctx.fillStyle = '#94a3b8';
        ctx.font = '10px monospace';
        ctx.fillText(`+ ${dockerServices.length - 7} contenedores adicionales activos...`, 72, 596);
      }
    }

    // Auditorio
    ctx.fillStyle = '#581c87';
    ctx.fillRect(555, 80, 425, 130);
    ctx.strokeStyle = '#fbbf24';
    ctx.strokeRect(555, 80, 425, 130);
    ctx.fillStyle = '#1e1b4b';
    ctx.fillRect(564, 88, 407, 20);
    this.drawPixelMural(568, 111, 399, 88);
    ctx.fillStyle = '#fef3c7';
    ctx.font = 'bold 9px monospace';
    ctx.fillText('AUDITORIO · DEMOS & ARCHITECTURE', 653, 101);

    this.drawFramedArtwork(560, 40, 'ORBIT', 'orbital');
    this.drawFramedArtwork(658, 40, 'GARDEN', 'botanical');
    this.drawFramedArtwork(756, 40, 'CITY', 'city');
    this.drawFramedArtwork(854, 40, 'FORM', 'abstract');

    ctx.fillStyle = '#2c1d3f';
    ctx.fillRect(530, 220, 474, 310);
    ctx.strokeStyle = '#a78bfa';
    ctx.lineWidth = 2;
    ctx.strokeRect(530, 220, 474, 310);
    ctx.fillStyle = '#3b2855';
    ctx.fillRect(752, 231, 22, 280);

    for (let row = 0; row < 5; row++) {
      const scale = 0.68 + row * 0.08;
      const seatWidth = 29 * scale;
      const seatGap = 12 * scale;
      const centerAisle = 24 * scale;
      const rowWidth = seatWidth * 8 + seatGap * 7 + centerAisle;
      const rowStart = 763 - rowWidth / 2;
      const rowY = 236 + row * 53;

      for (let column = 0; column < 8; column++) {
        const aisleOffset = column >= 4 ? centerAisle : 0;
        const seatX = rowStart + column * (seatWidth + seatGap) + aisleOffset;
        this.drawPixelChair(seatX, rowY, scale);
      }
    }
    this.drawOriginalArmorDisplay(982, 512);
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
    else if (currentFloor === 2) this.drawFloor2(now, floorEntities);
    else this.drawFloor3(now, state);

    floorEntities.forEach((ent, idx) => {
      const actor = this.getOrCreateActor(ent, idx, partyMode);
      this.drawCharacter(ent, actor, now, idx, selectedEntityId);
    });

    this.drawParticles();
  }
}

window.OfficePixelRenderer = OfficePixelRenderer;
window.ROLE_STYLES = ROLE_STYLES;
