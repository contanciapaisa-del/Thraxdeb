/* ============================================================================
   THRAXDEB v23 — BEASTKILL (MOTOR 3D AISLADO · SOMBRAS REALES · PBR)
   - Renderizador WebGL independiente con PCFSoftShadowMap y ACESFilmicToneMapping
   - Cero interferencia con el Lobby ni con otros modos
   - Spawn Santuario 3D + Emparejamiento + Sorteo Aleatorio de La Bestia
   - Territorio 76x76m: Bosque, Tuneles, Cuevas de Cristal, Ruinas, Paso Secreto y Base
   - Baules 3D: Espada Runica, Arco Compuesto con Flechas 3D, Botiquin y Stamina
   ============================================================================ */
(function initBeastKillProEngine() {
  const BANK_KEY = "flako_economy_bank_v1";
  const PLAYER_UID = "u_" + Math.random().toString(36).slice(2, 9);
  const HALF = 240; const HALF_X = 240; const HALF_Z = 180; // Territorio 76m x 76m

  const E = () => window.__flakoEngine || {};
  const gSt = () => (E().getState ? E().getState() : (typeof state !== "undefined" ? state : null));
  const gWorld = () => (E().getWorldGroup ? E().getWorldGroup() : (typeof worldGroup !== "undefined" ? worldGroup : null));

  // ==================== 1. UTILIDADES DE PERFIL Y ECONOMIA ====================
  function getPlayerName() {
    try {
      const p = JSON.parse(localStorage.getItem("flako_player_profile_v1") || "null");
      if (p && p.name) return String(p.name).slice(0, 14);
    } catch (_) {}
    return "Superviviente";
  }

  function addBankCoins(amt) {
    if (!amt || amt <= 0) return;
    try {
      const b = JSON.parse(localStorage.getItem(BANK_KEY) || "{}");
      b.coins = Math.floor((b.coins || 0) + amt);
      localStorage.setItem(BANK_KEY, JSON.stringify(b));
      if (window.FlakoEconomy && window.FlakoEconomy.refreshUI) window.FlakoEconomy.refreshUI();
    } catch (_) {}
  }

  // ==================== 2. AUDIO TACTICO Y AMBIENTE SINTETIZADO ====================
  const SFX = { ctx: null, windNode: null, windGain: null };
  function ensureAudio() {
    try {
      if (!SFX.ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (AC) SFX.ctx = new AC();
      }
      if (SFX.ctx && SFX.ctx.state === "suspended") SFX.ctx.resume();
    } catch (_) {}
    return SFX.ctx;
  }

  function startAmbientWind() {
    const ctx = ensureAudio();
    if (!ctx || SFX.windNode) return;
    try {
      const buf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
      const data = buf.getChannelData(0);
      let last = 0;
      for (let i = 0; i < data.length; i++) {
        const w = Math.random() * 2 - 1;
        data[i] = (last + 0.025 * w) / 1.025;
        last = data[i];
      }
      const src = ctx.createBufferSource();
      src.buffer = buf; src.loop = true;
      const flt = ctx.createBiquadFilter();
      flt.type = "lowpass"; flt.frequency.value = 260;
      const g = ctx.createGain(); g.gain.value = 0.09;
      src.connect(flt); flt.connect(g); g.connect(ctx.destination);
      src.start();
      SFX.windNode = src; SFX.windGain = g;
    } catch (_) {}
  }

  function stopAmbientWind() {
    try { if (SFX.windNode) { SFX.windNode.stop(); SFX.windNode.disconnect(); } } catch (_) {}
    SFX.windNode = null; SFX.windGain = null;
  }

  function playSfx(kind) {
    const ctx = ensureAudio();
    if (!ctx) return;
    try {
      const t0 = ctx.currentTime;
      const osc = ctx.createOscillator(), g = ctx.createGain();
      if (kind === "roar") {
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(145, t0);
        osc.frequency.exponentialRampToValueAtTime(38, t0 + 0.65);
        g.gain.setValueAtTime(0.28, t0); g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.68);
        osc.connect(g); g.connect(ctx.destination); osc.start(t0); osc.stop(t0 + 0.70);
      } else if (kind === "slash") {
        osc.type = "triangle";
        osc.frequency.setValueAtTime(640, t0);
        osc.frequency.exponentialRampToValueAtTime(110, t0 + 0.14);
        g.gain.setValueAtTime(0.22, t0); g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.16);
        osc.connect(g); g.connect(ctx.destination); osc.start(t0); osc.stop(t0 + 0.17);
      } else if (kind === "bow") {
        osc.type = "sine";
        osc.frequency.setValueAtTime(760, t0);
        osc.frequency.exponentialRampToValueAtTime(190, t0 + 0.12);
        g.gain.setValueAtTime(0.20, t0); g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.13);
        osc.connect(g); g.connect(ctx.destination); osc.start(t0); osc.stop(t0 + 0.14);
      } else if (kind === "hit") {
        osc.type = "square";
        osc.frequency.setValueAtTime(220, t0);
        osc.frequency.exponentialRampToValueAtTime(70, t0 + 0.10);
        g.gain.setValueAtTime(0.20, t0); g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.11);
        osc.connect(g); g.connect(ctx.destination); osc.start(t0); osc.stop(t0 + 0.12);
      } else if (kind === "trap") {
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(380, t0);
        osc.frequency.exponentialRampToValueAtTime(60, t0 + 0.18);
        g.gain.setValueAtTime(0.26, t0); g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.19);
        osc.connect(g); g.connect(ctx.destination); osc.start(t0); osc.stop(t0 + 0.20);
      } else if (kind === "switch" || kind === "chest" || kind === "gate") {
        osc.type = "sine";
        osc.frequency.setValueAtTime(kind === "gate" ? 210 : (kind === "chest" ? 460 : 340), t0);
        osc.frequency.exponentialRampToValueAtTime(kind === "gate" ? 540 : 960, t0 + 0.28);
        g.gain.setValueAtTime(0.20, t0); g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.30);
        osc.connect(g); g.connect(ctx.destination); osc.start(t0); osc.stop(t0 + 0.32);
      } else if (kind === "heart") {
        osc.type = "sine";
        osc.frequency.setValueAtTime(64, t0);
        osc.frequency.exponentialRampToValueAtTime(34, t0 + 0.15);
        g.gain.setValueAtTime(0.22, t0); g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.17);
        osc.connect(g); g.connect(ctx.destination); osc.start(t0); osc.stop(t0 + 0.18);
      } else if (kind === "step") {
        osc.type = "triangle";
        osc.frequency.setValueAtTime(110, t0);
        osc.frequency.exponentialRampToValueAtTime(48, t0 + 0.05);
        g.gain.setValueAtTime(0.06, t0); g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.06);
        osc.connect(g); g.connect(ctx.destination); osc.start(t0); osc.stop(t0 + 0.065);
      }
    } catch (_) {}
  }

  // ==================== 3. TEXTURAS PROCEDURALES PBR (256x256 CON RELIEVE) ====================
  const TEX = {};
  function makeTexPair(key, drawFn, repX, repY) {
    if (TEX[key]) return TEX[key];
    const c = document.createElement("canvas"); c.width = 256; c.height = 256;
    const x = c.getContext("2d");
    const b = document.createElement("canvas"); b.width = 256; b.height = 256;
    const bx = b.getContext("2d");
    bx.fillStyle = "#808080"; bx.fillRect(0, 0, 256, 256);
    drawFn(x, bx);

    const map = new THREE.CanvasTexture(c);
    map.wrapS = THREE.RepeatWrapping; map.wrapT = THREE.RepeatWrapping;
    map.repeat.set(repX || 1, repY || 1);

    const bump = new THREE.CanvasTexture(b);
    bump.wrapS = THREE.RepeatWrapping; bump.wrapT = THREE.RepeatWrapping;
    bump.repeat.set(repX || 1, repY || 1);

    TEX[key] = { map, bump };
    return TEX[key];
  }

  function buildAllTextures() {
    // 1. Suelo de bosque organico sin rayas diagonales (PRNG determinista + musgo y hojas)
    makeTexPair("forest_ground", (x, bx) => {
      let s = 133791;
      const rnd = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
      x.fillStyle = "#223428"; x.fillRect(0, 0, 256, 256);
      for (let i = 0; i < 42; i++) {
        const cx = rnd() * 256, cy = rnd() * 256, r = 14 + rnd() * 26;
        const col = i % 3 === 0 ? "rgba(31,52,36,0.42)" : (i % 3 === 1 ? "rgba(48,42,31,0.34)" : "rgba(22,36,27,0.40)");
        x.fillStyle = col;
        x.beginPath(); x.arc(cx, cy, r, 0, Math.PI * 2); x.fill();
      }
      for (let i = 0; i < 1200; i++) {
        const px = Math.floor(rnd() * 256), py = Math.floor(rnd() * 256);
        const w = 1 + Math.floor(rnd() * 3), h = 1 + Math.floor(rnd() * 3);
        const pick = i % 5;
        if (pick === 0) { x.fillStyle = "rgba(18,28,21,0.52)"; bx.fillStyle = "#5c5c5c"; }
        else if (pick === 1) { x.fillStyle = "rgba(56,88,60,0.46)"; bx.fillStyle = "#a8a8a8"; }
        else if (pick === 2) { x.fillStyle = "rgba(74,58,40,0.40)"; bx.fillStyle = "#727272"; }
        else if (pick === 3) { x.fillStyle = "rgba(42,68,48,0.45)"; bx.fillStyle = "#949494"; }
        else { x.fillStyle = "rgba(96,104,92,0.24)"; bx.fillStyle = "#bcbcbc"; }
        x.fillRect(px, py, w, h); bx.fillRect(px, py, w, h);
      }
    }, 16, 16);

    // 2. Sendero de adoquines de piedra desgastada
    makeTexPair("cobble_road", (x, bx) => {
      x.fillStyle = "#28303d"; x.fillRect(0, 0, 256, 256);
      bx.fillStyle = "#2a2a2a"; bx.fillRect(0, 0, 256, 256);
      for (let row = 0; row < 8; row++) {
        const off = (row % 2) * 16;
        for (let col = -1; col < 8; col++) {
          const sx = col * 32 + off + 2, sy = row * 32 + 2;
          const v = 64 + ((row * 17 + col * 31) & 31);
          x.fillStyle = "rgb(" + v + "," + (v + 8) + "," + (v + 18) + ")";
          x.fillRect(sx, sy, 28, 28);
          bx.fillStyle = "rgb(" + (165 + (v & 31)) + "," + (165 + (v & 31)) + "," + (165 + (v & 31)) + ")";
          bx.fillRect(sx + 1, sy + 1, 26, 26);
        }
      }
    }, 2, 16);

    // 3. Mamposteria de ruinas y santuario
    makeTexPair("ruin_stone", (x, bx) => {
      x.fillStyle = "#1f2733"; x.fillRect(0, 0, 256, 256);
      bx.fillStyle = "#303030"; bx.fillRect(0, 0, 256, 256);
      for (let r = 0; r < 6; r++) {
        const off = (r % 2) * 32;
        for (let c0 = -1; c0 < 5; c0++) {
          const sx = c0 * 64 + off + 3, sy = r * 42 + 3;
          const v = 54 + ((r * 23 + c0 * 19) & 28);
          x.fillStyle = "rgb(" + v + "," + (v + 6) + "," + (v + 14) + ")";
          x.fillRect(sx, sy, 58, 36);
          bx.fillStyle = "#c4c4c4"; bx.fillRect(sx + 2, sy + 2, 54, 32);
        }
      }
      // Musgo verde oscuro en junturas
      x.fillStyle = "rgba(34, 72, 46, 0.35)";
      for (let i = 0; i < 65; i++) x.fillRect((i * 47) % 240, (i * 83) % 240, 14, 6);
    }, 3, 2);

    // 4. Acero tactico remachado para la Base Norte
    makeTexPair("base_steel", (x, bx) => {
      x.fillStyle = "#2b3648"; x.fillRect(0, 0, 256, 256);
      bx.fillStyle = "#7a7a7a"; bx.fillRect(0, 0, 256, 256);
      x.strokeStyle = "#141c29"; x.lineWidth = 5;
      x.strokeRect(4, 4, 248, 248); x.strokeRect(4, 128, 248, 124);
      bx.strokeStyle = "#202020"; bx.lineWidth = 5;
      bx.strokeRect(4, 4, 248, 248); bx.strokeRect(4, 128, 248, 124);
      // Franja de advertencia inferior
      x.fillStyle = "#eab308";
      for (let s = -256; s < 512; s += 32) {
        x.beginPath(); x.moveTo(s, 232); x.lineTo(s + 16, 232); x.lineTo(s + 4, 252); x.lineTo(s - 12, 252); x.fill();
      }
      // Remaches
      x.fillStyle = "#64748b"; bx.fillStyle = "#f0f0f0";
      [18, 238].forEach(rx => [18, 114, 142, 218].forEach(ry => {
        x.beginPath(); x.arc(rx, ry, 4, 0, Math.PI * 2); x.fill();
        bx.beginPath(); bx.arc(rx, ry, 4, 0, Math.PI * 2); bx.fill();
      }));
    }, 4, 1);

    // 5. Corteza de arbol
    makeTexPair("tree_bark", (x, bx) => {
      x.fillStyle = "#3a271b"; x.fillRect(0, 0, 256, 256);
      for (let i = 0; i < 160; i++) {
        const px = (i * 19) % 256;
        x.fillStyle = i % 2 === 0 ? "#281910" : "#513726";
        x.fillRect(px, 0, 4 + (i % 5), 256);
        bx.fillStyle = i % 2 === 0 ? "#383838" : "#c8c8c8";
        bx.fillRect(px, 0, 3 + (i % 4), 256);
      }
    }, 2, 3);
  }

  function makeSkyDome(isBeastView) {
    const c = document.createElement("canvas"); c.width = 512; c.height = 256;
    const x = c.getContext("2d");
    const g = x.createLinearGradient(0, 0, 0, 256);
    if (isBeastView) {
      g.addColorStop(0, "#12040a");
      g.addColorStop(0.55, "#2b0d17");
      g.addColorStop(1, "#3b1520");
    } else {
      g.addColorStop(0, "#050b18");
      g.addColorStop(0.52, "#12223d");
      g.addColorStop(1, "#1e3252");
    }
    x.fillStyle = g; x.fillRect(0, 0, 512, 256);
    // Estrellas nitidas
    for (let i = 0; i < 240; i++) {
      const sx = (i * 97 + 13) % 512, sy = (i * 53 + 7) % 135;
      const al = 0.35 + (i % 5) * 0.14;
      x.fillStyle = "rgba(226, 232, 240, " + al + ")";
      x.fillRect(sx, sy, (i % 7 === 0) ? 2 : 1.3, (i % 7 === 0) ? 2 : 1.3);
    }
    // Luna brillante con halo suave
    const mx = 350, my = 62;
    const mg = x.createRadialGradient(mx, my, 8, mx, my, 46);
    mg.addColorStop(0, isBeastView ? "rgba(248, 113, 113, 0.95)" : "rgba(241, 245, 249, 0.98)");
    mg.addColorStop(0.32, isBeastView ? "rgba(239, 68, 68, 0.45)" : "rgba(186, 230, 253, 0.36)");
    mg.addColorStop(1, "rgba(0,0,0,0)");
    x.fillStyle = mg; x.beginPath(); x.arc(mx, my, 46, 0, Math.PI * 2); x.fill();
    x.fillStyle = isBeastView ? "#fecaca" : "#f8fafc";
    x.beginPath(); x.arc(mx, my, 15, 0, Math.PI * 2); x.fill();

    const dome = new THREE.Mesh(
      new THREE.SphereGeometry(140, 24, 16),
      new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), side: THREE.BackSide, fog: false, depthWrite: false })
    );
    return dome;
  }

  // ==================== 4. MODELOS 3D DE ALTA CALIDAD ====================
  function makeFaceCanvasTex(eyeCss, beard) {
    const c = document.createElement("canvas"); c.width = 256; c.height = 128;
    const x = c.getContext("2d");
    x.fillStyle = "#eab992"; x.fillRect(0, 0, 256, 128);
    if (beard) { x.fillStyle = "rgba(45, 28, 18, 0.40)"; x.fillRect(92, 82, 72, 42); }
    x.fillStyle = "#1e1b18"; x.fillRect(94, 40, 24, 5); x.fillRect(138, 40, 24, 5);
    [106, 150].forEach(ex => {
      x.fillStyle = "#f8fafc"; x.beginPath(); x.ellipse(ex, 55, 10, 6.5, 0, 0, Math.PI * 2); x.fill();
      x.fillStyle = eyeCss || "#0284c7"; x.beginPath(); x.arc(ex, 55, 5.2, 0, Math.PI * 2); x.fill();
      x.fillStyle = "#090d16"; x.beginPath(); x.arc(ex, 55, 2.7, 0, Math.PI * 2); x.fill();
      x.fillStyle = "#ffffff"; x.beginPath(); x.arc(ex - 2, 52.5, 1.8, 0, Math.PI * 2); x.fill();
    });
    x.fillStyle = "rgba(155, 88, 56, 0.48)"; x.fillRect(126, 58, 4, 15);
    x.fillStyle = "#9a4432"; x.fillRect(114, 90, 28, 4.5);
    return new THREE.CanvasTexture(c);
  }

  function makeRunicSword3D() {
    const g = new THREE.Group();
    const darkM  = new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.88, roughness: 0.28 });
    const steelM = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.92, roughness: 0.20 });
    const runeM  = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
    const hilt = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.032, 0.30, 8), darkM); hilt.rotation.x = Math.PI / 2; hilt.position.z = 0.22;
    const pomm = new THREE.Mesh(new THREE.OctahedronGeometry(0.055, 0), runeM); pomm.position.z = 0.38;
    const guard = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.06, 0.055), darkM); guard.position.z = 0.06;
    const blade = new THREE.Mesh(new THREE.BoxGeometry(0.042, 0.095, 1.02), steelM); blade.position.z = -0.46;
    const edge  = new THREE.Mesh(new THREE.BoxGeometry(0.048, 0.025, 1.04), runeM); edge.position.set(0, 0.045, -0.46);
    const tip   = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.22, 4), steelM); tip.rotation.x = -Math.PI / 2; tip.position.z = -1.08;
    g.add(hilt, pomm, guard, blade, edge, tip);
    return g;
  }

  function makeCompositeBow3D() {
    const g = new THREE.Group();
    const limbM = new THREE.MeshStandardMaterial({ color: 0x92400e, roughness: 0.52, metalness: 0.25 });
    const darkM = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.85, roughness: 0.30 });
    const glowM = new THREE.MeshBasicMaterial({ color: 0xf59e0b });
    const arc = new THREE.Mesh(new THREE.TorusGeometry(0.50, 0.028, 8, 20, Math.PI * 1.06), limbM);
    arc.rotation.set(0, Math.PI / 2, -Math.PI / 2); arc.position.set(0, 0, -0.18);
    const riser = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.24, 8), darkM); riser.position.set(0, 0, -0.66);
    const str = new THREE.Mesh(new THREE.CylinderGeometry(0.007, 0.007, 0.98, 5), new THREE.MeshBasicMaterial({ color: 0xf8fafc })); str.position.set(0, 0, -0.16);
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.013, 0.013, 0.92, 6), new THREE.MeshStandardMaterial({ color: 0xd97706 })); shaft.rotation.x = Math.PI / 2; shaft.position.set(0.035, 0.02, -0.52);
    const tip = new THREE.Mesh(new THREE.ConeGeometry(0.038, 0.14, 5), glowM); tip.rotation.x = -Math.PI / 2; tip.position.set(0.035, 0.02, -1.02);
    g.add(arc, riser, str, shaft, tip);
    return g;
  }

  function makeBeastClawsFP() {
    const g = new THREE.Group();
    const furM = new THREE.MeshStandardMaterial({ color: 0x1a0b10, roughness: 0.78 });
    const boneM = new THREE.MeshStandardMaterial({ color: 0xe7e5e4, roughness: 0.35, metalness: 0.2 });
    const redM = new THREE.MeshBasicMaterial({ color: 0xef4444 });
    [-0.32, 0.32].forEach(sx => {
      const arm = new THREE.Group(); arm.position.set(sx, -0.18, -0.35);
      const paw = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.12, 0.36), furM);
      arm.add(paw);
      [-0.055, 0, 0.055].forEach(cx => {
        const cl = new THREE.Mesh(new THREE.ConeGeometry(0.022, 0.38, 6), boneM);
        cl.rotation.x = -Math.PI / 2 + 0.18; cl.position.set(cx, 0.01, -0.32);
        const tip = new THREE.Mesh(new THREE.ConeGeometry(0.014, 0.10, 5), redM);
        tip.rotation.x = -Math.PI / 2 + 0.18; tip.position.set(cx, 0.04, -0.48);
        arm.add(cl, tip);
      });
      g.add(arm);
    });
    return g;
  }

  function makeBeastRig3D() {
    const root = new THREE.Group();
    const furM   = new THREE.MeshStandardMaterial({ color: 0x160a10, roughness: 0.76, metalness: 0.18 });
    const sinewM = new THREE.MeshStandardMaterial({ color: 0x7f1d1d, roughness: 0.42, emissive: 0x3b0707, emissiveIntensity: 0.55 });
    const boneM  = new THREE.MeshStandardMaterial({ color: 0xe7e5e4, roughness: 0.45, metalness: 0.15 });
    const eyeM   = new THREE.MeshBasicMaterial({ color: 0xef4444 });

    const makeLeg = (sx) => {
      const hip = new THREE.Group(); hip.position.set(sx, 1.32, 0);
      const th = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.16, 0.72, 10), furM); th.position.y = -0.36; th.castShadow = true;
      const sh = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.11, 0.66, 10), furM); sh.position.set(0, -0.96, -0.10); sh.rotation.x = 0.28; sh.castShadow = true;
      const paw = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.16, 0.48), sinewM); paw.position.set(0, -1.26, 0.08);
      hip.add(th, sh, paw); return hip;
    };
    const legL = makeLeg(-0.34), legR = makeLeg(0.34);

    const upper = new THREE.Group(); upper.position.y = 1.34;
    const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.36, 1.12, 12), furM); torso.position.y = 0.54; torso.scale.set(1.22, 1.0, 0.86); torso.castShadow = true;
    const chest = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.56, 0.22), sinewM); chest.position.set(0, 0.58, 0.42);
    upper.add(torso, chest);

    // Espinas dorsales de hueso
    for (let s = 0; s < 5; s++) {
      const sp = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.48, 6), boneM);
      sp.position.set(0, 0.32 + s * 0.21, -0.44); sp.rotation.x = -0.82; sp.castShadow = true;
      upper.add(sp);
    }

    // Craneo depredador con cuernos curvos y ojos incandescentes
    const head = new THREE.Group(); head.position.set(0, 1.28, 0.32);
    const skull = new THREE.Mesh(new THREE.SphereGeometry(0.38, 14, 12), furM); skull.scale.set(0.95, 0.92, 1.28); skull.castShadow = true;
    const snout = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.24, 0.44), furM); snout.position.set(0, -0.07, 0.38);
    const jaw   = new THREE.Mesh(new THREE.BoxGeometry(0.30, 0.12, 0.40), sinewM); jaw.position.set(0, -0.22, 0.34);
    [-0.14, 0.14].forEach(ex => {
      const ey = new THREE.Mesh(new THREE.SphereGeometry(0.068, 8, 8), eyeM); ey.position.set(ex, 0.08, 0.42); head.add(ey);
      const h1 = new THREE.Mesh(new THREE.ConeGeometry(0.078, 0.68, 8), boneM);
      h1.position.set(ex * 2.1, 0.36, -0.05); h1.rotation.set(-0.52, 0, ex > 0 ? -0.48 : 0.48); h1.castShadow = true; head.add(h1);
      const fang = new THREE.Mesh(new THREE.ConeGeometry(0.025, 0.14, 5), boneM);
      fang.rotation.x = Math.PI; fang.position.set(ex * 0.65, -0.18, 0.54); head.add(fang);
    });
    head.add(skull, snout, jaw); upper.add(head);

    // Brazos largos con garras de hueso
    const makeArm = (sx) => {
      const sh = new THREE.Group(); sh.position.set(sx, 0.96, 0.12);
      const ua = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.13, 0.74, 10), furM); ua.position.y = -0.37; ua.castShadow = true;
      const fa = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.09, 0.72, 10), furM); fa.position.set(0, -0.98, 0.18); fa.rotation.x = -0.45; fa.castShadow = true;
      for (let c = -1; c <= 1; c++) {
        const cl = new THREE.Mesh(new THREE.ConeGeometry(0.036, 0.50, 6), boneM);
        cl.rotation.x = Math.PI + 0.35; cl.position.set(c * 0.07, -1.40, 0.38); sh.add(cl);
      }
      sh.add(ua, fa); return sh;
    };
    const armL = makeArm(-0.68), armR = makeArm(0.68);
    upper.add(armL, armR);

    const aura = new THREE.PointLight(0xef4444, 2.2, 14, 1.2); aura.position.set(0, 2.0, 0.45);
    root.add(legL, legR, upper, aura);
    root.userData.parts = { legL, legR, upper, armL, armR, head };
    return root;
  }

  function makeSurvivorRig3D(cfg) {
    const root = (window.ThraxBody3D && window.ThraxBody3D.buildRealisticHuman)
      ? window.ThraxBody3D.buildRealisticHuman({
          id: cfg.name || "user",
          name: cfg.name || "User",
          gender: cfg.gender || "male",
          shirt: cfg.shirt || 0x334155,
          pants: 0x1e293b,
          skin: 0xeab992,
          hair: cfg.hair || 0x1e293b,
          css: cfg.css || "#38bdf8",
          features: ["short_sleeve", "cargo_pockets"]
        })
      : new THREE.Group();

    const pts = root.userData && root.userData.parts ? root.userData.parts : (root.userData.parts = {});
    const swordM = makeRunicSword3D();
    swordM.scale.setScalar(0.88); swordM.position.set(0.30, 0.25, 0.42); swordM.rotation.y = Math.PI; swordM.visible = false;
    const bowM = makeCompositeBow3D();
    bowM.scale.setScalar(0.85); bowM.position.set(-0.26, 0.30, 0.40); bowM.rotation.y = Math.PI; bowM.visible = false;
    if (pts.upper) pts.upper.add(swordM, bowM);
    pts.swordM = swordM; pts.bowM = bowM;

    if (cfg.showTag) {
      const c = document.createElement("canvas"); c.width = 256; c.height = 64;
      const ctx = c.getContext("2d"), tex = new THREE.CanvasTexture(c);
      const spr = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true }));
      spr.scale.set(1.05, 0.26, 1); spr.position.set(0, 2.28, 0);
      root.add(spr);
      pts.ctx = ctx; pts.tex = tex; pts.spr = spr;
    }
    return root;
  }

  function lerpAngle(a, b, t) {
    let diff = ((b - a + Math.PI) % (Math.PI * 2)) - Math.PI;
    if (diff < -Math.PI) diff += Math.PI * 2;
    return a + diff * t;
  }

  function pointBlockedForBot(px, pz, rad) {
    const r = rad || 0.58;
    for (let i = 0; i < BK.colliders.length; i++) {
      const c = BK.colliders[i];
      if (c.disabled) continue;
      if (px > c.xMin - r && px < c.xMax + r && pz > c.zMin - r && pz < c.zMax + r) return true;
    }
    return false;
  }

  // Navegacion inteligente en abanico de 7 rayos: elimina 100% las vueltas en circulos
  function smartSteerHuman(actor, dx, dz, rad) {
    const len = Math.hypot(dx, dz) || 1;
    const nx = dx / len, nz = dz / len;
    const baseAng = Math.atan2(nx, nz);
    const probes = [0, 0.48, -0.48, 0.98, -0.98, 1.55, -1.55];
    const sideBias = actor.avoidSign || 1;
    let bestAng = baseAng, bestScore = -999;

    for (let i = 0; i < probes.length; i++) {
      const ang = baseAng + probes[i] * sideBias;
      const ux = Math.sin(ang), uz = Math.cos(ang);
      const clear1 = !pointBlockedForBot(actor.pos.x + ux * 1.15, actor.pos.z + uz * 1.15, rad);
      const clear2 = clear1 && !pointBlockedForBot(actor.pos.x + ux * 2.35, actor.pos.z + uz * 2.35, rad);
      const clear3 = clear2 && !pointBlockedForBot(actor.pos.x + ux * 3.60, actor.pos.z + uz * 3.60, rad);
      const score = (clear1 ? 3 : -8) + (clear2 ? 3 : -3) + (clear3 ? 2 : 0) - Math.abs(probes[i]) * 1.45;
      if (score > bestScore) { bestScore = score; bestAng = ang; }
    }
    return [Math.sin(bestAng), Math.cos(bestAng), bestScore < 1];
  }

  function lerpAngle(a, b, t) {
    let diff = ((b - a + Math.PI) % (Math.PI * 2)) - Math.PI;
    if (diff < -Math.PI) diff += Math.PI * 2;
    return a + diff * t;
  }

  function refreshBotTag(bot) {
    const p = bot.mesh.userData.parts;
    if (!p || !p.ctx) return;
    const sig = Math.round(bot.hp / 8) + "_" + (bot.alive ? 1 : 0) + "_" + (bot.weapon || "");
    if (bot._tagSig === sig) return;
    bot._tagSig = sig;
    const x = p.ctx;
    x.clearRect(0, 0, 256, 64);
    x.fillStyle = "rgba(8,12,24,0.88)"; x.fillRect(6, 4, 244, 56);
    x.strokeStyle = bot.alive ? p.css : "#ef4444"; x.lineWidth = 4; x.strokeRect(6, 4, 244, 56);
    x.fillStyle = "#f8fafc"; x.font = "900 20px sans-serif"; x.textAlign = "center";
    const ico = !bot.alive ? "☠️ " : (bot.weapon === "sword" ? "⚔️ " : (bot.weapon === "bow" ? "🏹 " : "🔦 "));
    x.fillText(ico + bot.name, 128, 30);
    x.fillStyle = "#1e293b"; x.fillRect(24, 40, 208, 10);
    x.fillStyle = bot.hp > 50 ? "#22c55e" : (bot.hp > 25 ? "#f59e0b" : "#ef4444");
    x.fillRect(24, 40, Math.round(208 * Math.max(0, bot.hp / bot.maxHp)), 10);
    p.tex.needsUpdate = true;
  }

  // ==================== 5. ESTADO DEL MOTOR AISLADO BEASTKILL ====================
  const BK = {
    active: false,
    phase: "IDLE", // IDLE | SPAWN | REVEAL | PLAYING | ENDED
    officialPortalPos: null,
    nearOfficialPortal: false,

    // Motor 3D propio
    rootEl: null,
    canvas: null,
    renderer: null,
    scene: null,
    camera: null,
    rafId: 0,
    lastTs: 0,
    firstPerson: false,

    // Jugador
    role: "survivor", // survivor | beast
    alive: true,
    specIdx: 0,
    pos: new THREE.Vector3(0, 0, 8),
    yaw: 0,
    pitch: -0.10,
    hp: 100,
    maxHp: 100,
    stamina: 100, staminaExhausted: false, sprintToggle: false, sprintingNow: false,
    crouching: false,
    hiddenInBush: false,
    noise: 0,
    trappedT: 0,
    speedBoostT: 0,
    flashlightOn: true,
    medkits: 0,
    stamPacks: 0,
    hasSword: false,
    hasBow: false,
    arrows: 0,
    activeWeapon: "none", // none | sword | bow | claws
    attackCd: 0,
    attackAnimT: 0,
    lungeCd: 0,
    lungeActiveT: 0,
    trapCd: 0,
    stepPhase: 0,
    heartT: 0,
    hurtFlash: 0,
    camShake: 0,
    playerRig: null,
    fpRoot: null,
    fpModel: null,
    fpSig: "",
    flashLight: null,
    flashTarget: null,

    // Partida y entidades
    spawnTimer: 12.0,
    revealTimer: 0,
    beastName: "LA BESTIA",
    beastHp: 1400,
    beastMaxHp: 1400,
    baseUnlocked: false,
    switchesDone: 0,
    gateOpenProg: 0,
    gateLeft: null,
    gateRight: null,
    gateCol: null,
    secretMesh: null,
    secretCol: null,
    colliders: [],
    bushes: [],
    switches: [],
    chests: [],
    traps: [],
    arrows3D: [],
    pings: [],
    particles: [],
    flickerLights: [],
    bots: [],
    beastBot: null,
    spawnPuppets: [],
    statueRef: null,
    promptFn: null,

    // Entrada PC + Celular
    keys: {},
    dragLook: false,
    lastDragX: 0,
    lastDragY: 0,
    joy: { active: false, id: null, cx: 0, cy: 0, x: 0, y: 0 },
    touchLook: { active: false, id: null, lx: 0, ly: 0 },

    // Emparejamiento simultaneo
    channel: null,
    remotePeers: {},
    lastHeartbeat: 0,
    lastPingT: 0
  };

  // ==================== 6. INTERFAZ VISUAL PRO (OVERLAY A PANTALLA COMPLETA) ====================
  function buildOverlayDOM() {
    if (document.getElementById("bk-pro-css") === null) {
      const st = document.createElement("style");
      st.id = "bk-pro-css";
      st.textContent = `
        #bk-pro-root {
          position: fixed; inset: 0; z-index: 99990;
          background: #050810; overflow: hidden; user-select: none;
          font-family: "Inter", "Segoe UI", system-ui, sans-serif; color: #f8fafc;
        }
        #bk-pro-canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; touch-action: none; }
        #bk-pro-vignette { position: absolute; inset: 0; pointer-events: none; transition: box-shadow 0.16s ease; }

        /* Barra superior tactica */
        #bk-pro-top {
          position: absolute; top: 12px; left: 50%; transform: translateX(-50%);
          min-width: min(360px, 78vw); max-width: 540px; padding: 7px 16px;
          background: rgba(6, 10, 18, 0.88); border: 1px solid rgba(239, 68, 68, 0.55);
          border-top: 2.5px solid #ef4444; backdrop-filter: blur(10px);
          text-align: center; pointer-events: none;
          clip-path: polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 12px 100%, 0 calc(100% - 12px));
        }
        #bk-pro-role { font-family: ui-monospace, Menlo, monospace; font-size: 10px; font-weight: 900; letter-spacing: 0.16em; color: #f87171; }
        #bk-pro-obj { font-size: 12.5px; font-weight: 800; color: #ffffff; margin-top: 2px; }
        .bk-track { width: 100%; height: 6px; background: rgba(30, 41, 59, 0.95); overflow: hidden; margin-top: 4px; }
        #bk-pro-beast-fill { height: 100%; width: 100%; background: linear-gradient(90deg, #991b1b, #ef4444, #f97316); transition: width 0.12s linear; }

        /* Panel izquierdo: Sigilo + Vida + Stamina */
        #bk-pro-left {
          position: absolute; left: 14px; top: 14px; width: 196px;
          padding: 9px 11px; background: rgba(6, 10, 18, 0.84);
          border: 1px solid rgba(148, 163, 184, 0.28); border-left: 3px solid #38bdf8;
          backdrop-filter: blur(8px); pointer-events: none;
        }
        #bk-pro-noise-fill { height: 100%; width: 0%; background: linear-gradient(90deg, #22c55e, #facc15, #ef4444); }

        /* Esquina superior derecha: Miniradar tactico + botones de Camara y Salir */
        #bk-pro-right-top {
          position: absolute; right: 14px; top: 14px;
          display: flex; flex-direction: column; align-items: flex-end; gap: 7px;
        }
        #bk-pro-radar {
          width: 112px; height: 112px; border-radius: 50%;
          border: 2px solid rgba(56, 189, 248, 0.55); background: rgba(5, 10, 20, 0.85);
          box-shadow: 0 6px 20px rgba(0, 0, 0, 0.65);
        }
        .bk-top-btn {
          padding: 5px 10px; background: rgba(10, 15, 28, 0.90);
          border: 1px solid rgba(148, 163, 184, 0.40); color: #e2e8f0;
          font-family: ui-monospace, Menlo, monospace; font-size: 10.5px; font-weight: 800;
          cursor: pointer; touch-action: manipulation;
        }
        .bk-top-btn:hover { border-color: #f97316; color: #ffffff; }

        /* Barra inferior central: Salud, Stamina y Armas */
        #bk-pro-bottom {
          position: absolute; bottom: 14px; left: 50%; transform: translateX(-50%);
          width: min(360px, 76vw); padding: 8px 12px;
          background: rgba(6, 10, 18, 0.88); border: 1px solid rgba(148, 163, 184, 0.30);
          backdrop-filter: blur(8px); display: flex; flex-direction: column; gap: 6px;
        }
        .bk-wep-row { display: flex; align-items: center; justify-content: center; gap: 8px; }
        .bk-wep-slot {
          padding: 5px 11px; background: rgba(15, 23, 42, 0.90);
          border: 1.5px solid rgba(71, 85, 105, 0.55); color: #cbd5e1;
          font-family: ui-monospace, Menlo, monospace; font-size: 11px; font-weight: 900;
          cursor: pointer; touch-action: manipulation;
        }
        .bk-wep-slot.is-active { border-color: #facc15; background: rgba(234, 179, 8, 0.18); color: #ffffff; }

        /* Mira central + aviso de interaccion + toast */
        #bk-pro-crosshair {
          position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%);
          width: 18px; height: 18px; pointer-events: none;
        }
        #bk-pro-crosshair::before, #bk-pro-crosshair::after {
          content: ""; position: absolute; background: rgba(248, 250, 252, 0.88);
        }
        #bk-pro-crosshair::before { left: 8px; top: 0; width: 2px; height: 18px; }
        #bk-pro-crosshair::after  { top: 8px; left: 0; width: 18px; height: 2px; }

        #bk-pro-prompt {
          position: absolute; left: 50%; bottom: 122px; transform: translateX(-50%);
          padding: 8px 16px; background: rgba(9, 14, 26, 0.94);
          border: 1.5px solid #facc15; color: #fef08a;
          font-family: ui-monospace, Menlo, monospace; font-size: 12px; font-weight: 900;
          cursor: pointer; touch-action: manipulation; box-shadow: 0 8px 24px rgba(0, 0, 0, 0.7);
        }
        #bk-pro-toast {
          position: absolute; top: 96px; left: 50%; transform: translateX(-50%);
          padding: 7px 14px; background: rgba(8, 12, 22, 0.94);
          border: 1px solid rgba(249, 115, 22, 0.72); color: #f8fafc;
          font-size: 12px; font-weight: 800; pointer-events: none; max-width: 84vw; text-align: center;
        }
        #bk-pro-lock-hint {
          position: absolute; left: 50%; top: 43%; transform: translate(-50%, -50%);
          padding: 7px 14px; background: rgba(7, 11, 22, 0.86);
          border: 1px solid rgba(148, 163, 184, 0.45); color: #e2e8f0;
          font-size: 11.5px; font-weight: 700; pointer-events: none;
        }

        /* Panel de emparejamiento del Spawn */
        #bk-pro-spawn-box {
          position: absolute; left: 16px; top: 112px; width: min(300px, 84vw);
          padding: 13px 15px; background: rgba(7, 10, 18, 0.92);
          border: 1px solid rgba(239, 68, 68, 0.62); border-left: 3.5px solid #ef4444;
          backdrop-filter: blur(10px);
        }
        .bk-pro-roster-row {
          display: flex; align-items: center; justify-content: space-between;
          padding: 4px 8px; background: rgba(15, 23, 42, 0.80);
          border: 1px solid rgba(71, 85, 105, 0.35); font-family: ui-monospace, Menlo, monospace; font-size: 11px;
        }

        /* Controles de accion (derecha) + Joystick tactil (izquierda en movil) */
        #bk-pro-actions {
          position: absolute; right: 14px; bottom: 18px;
          display: grid; grid-template-columns: repeat(2, auto); gap: 7px; justify-items: end;
        }
        .bk-pro-btn {
          min-width: 78px; height: 36px; padding: 0 11px;
          background: rgba(10, 15, 28, 0.90); border: 1.5px solid rgba(148, 163, 184, 0.45);
          color: #f8fafc; font-family: ui-monospace, Menlo, monospace; font-size: 10.5px; font-weight: 900;
          cursor: pointer; touch-action: manipulation;
        }
        .bk-pro-btn.is-on { background: rgba(56, 189, 248, 0.25); border-color: #38bdf8; color: #e0f2fe; }
        .bk-pro-btn.is-red { background: rgba(220, 38, 38, 0.26); border-color: #ef4444; color: #fecaca; }
        .bk-pro-btn.is-green { border-color: #22c55e; color: #dcfce7; }
        .bk-pro-btn.is-amber { border-color: #f59e0b; color: #fef3c7; }

        #bk-pro-joy {
          position: absolute; left: 22px; bottom: 26px; width: 114px; height: 114px;
          border-radius: 50%; background: rgba(15, 23, 42, 0.42);
          border: 2px solid rgba(56, 189, 248, 0.45); touch-action: none;
        }
        #bk-pro-joy-knob {
          position: absolute; left: 50%; top: 50%; width: 46px; height: 46px;
          margin: -23px 0 0 -23px; border-radius: 50%;
          background: radial-gradient(circle, #38bdf8, #0284c7);
          box-shadow: 0 0 16px rgba(56, 189, 248, 0.6); pointer-events: none;
        }

        /* Pantalla de Sorteo y Resultado */
        #bk-pro-banner {
          position: absolute; inset: 0; z-index: 40;
          background: radial-gradient(circle at 50% 44%, rgba(42, 10, 16, 0.94), rgba(4, 6, 12, 0.98));
          display: flex; flex-direction: column; align-items: center; justify-content: center;
          padding: 24px; text-align: center;
        }
        .bk-hide { display: none !important; }
      `;
      document.head.appendChild(st);
    }

    const old = document.getElementById("bk-pro-root");
    if (old) old.remove();

    const root = document.createElement("div");
    root.id = "bk-pro-root";
    const isTouch = ("ontouchstart" in window) || (navigator.maxTouchPoints > 0) || (window.innerWidth <= 960);

    root.innerHTML = `
      <canvas id="bk-pro-canvas"></canvas>
      <div id="bk-pro-vignette"></div>
      <div id="bk-pro-crosshair"></div>
      <div id="bk-pro-lock-hint" class="${isTouch ? "bk-hide" : ""}">🖱️ Haz clic en la pantalla para apuntar con el ratón · [ESC] liberar</div>
      <div id="bk-pro-toast" class="bk-hide"></div>
      <button id="bk-pro-prompt" type="button" class="bk-hide">[E] INTERACTUAR</button>

      <div id="bk-pro-top">
        <div id="bk-pro-role">BEASTKILL // EMPAREJAMIENTO</div>
        <div id="bk-pro-obj">Preparando santuario de emparejamiento...</div>
        <div id="bk-pro-beast-wrap" class="bk-hide" style="margin-top:5px;">
          <div style="display:flex;justify-content:space-between;font-family:ui-monospace,monospace;font-size:10px;color:#fca5a5;">
            <span id="bk-pro-beast-lbl">🩸 LA BESTIA</span>
            <span id="bk-pro-beast-hp">1400 / 1400</span>
          </div>
          <div class="bk-track"><div id="bk-pro-beast-fill"></div></div>
        </div>
      </div>

      <div id="bk-pro-left" class="bk-hide">
        <div style="display:flex;justify-content:space-between;font-family:ui-monospace,monospace;font-size:10px;">
          <span id="bk-pro-st-lbl" style="font-weight:900;color:#38bdf8;">NIVEL DE RUIDO</span>
          <span id="bk-pro-noise-pct" style="font-weight:800;">0%</span>
        </div>
        <div class="bk-track"><div id="bk-pro-noise-fill"></div></div>
        <div id="bk-pro-surv-cnt" style="font-family:ui-monospace,monospace;font-size:10px;color:#cbd5e1;margin-top:6px;">Supervivientes vivos: 4 / 4</div>
      </div>

      <div id="bk-pro-right-top">
        <div style="display:flex;gap:6px;">
          <button id="bk-pro-cam-btn" type="button" class="bk-top-btn">🎥 3ª Persona [F5]</button>
          <button id="bk-pro-exit-btn" type="button" class="bk-top-btn" style="border-color:rgba(239,68,68,0.6);color:#fecaca;">SALIR</button>
        </div>
        <canvas id="bk-pro-radar" width="112" height="112" class="bk-hide"></canvas>
      </div>

      <div id="bk-pro-spawn-box">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
          <div>
            <div style="font-family:ui-monospace,monospace;font-size:9.5px;font-weight:900;letter-spacing:0.14em;color:#f87171;">SPAWN · SANTUARIO</div>
            <div style="font-size:14px;font-weight:900;">BEASTKILL (5/5)</div>
          </div>
          <div id="bk-pro-cd" style="padding:4px 9px;background:rgba(220,38,38,0.28);border:1px solid #ef4444;font-family:ui-monospace,monospace;font-size:14px;font-weight:900;color:#fecaca;">12s</div>
        </div>
        <div id="bk-pro-roster" style="display:flex;flex-direction:column;gap:4px;margin-bottom:9px;"></div>
        <div style="font-size:11px;color:#cbd5e1;margin-bottom:10px;line-height:1.4;">Uno será elegido <b>al azar como La Bestia</b>. Los bots entrenados cumplen la misma misión.</div>
        <div style="display:flex;gap:7px;">
          <button id="bk-pro-start-now" type="button" style="flex:1;padding:7px;border:none;background:linear-gradient(95deg,#dc2626,#ea580c);color:#fff;font-family:ui-monospace,monospace;font-size:11px;font-weight:900;cursor:pointer;">⚡ INICIAR YA</button>
          <button id="bk-pro-spawn-exit" type="button" class="bk-top-btn">Lobby</button>
        </div>
      </div>

      <div id="bk-pro-bottom" class="bk-hide">
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;font-family:ui-monospace,monospace;font-size:10px;">
          <div>
            <div style="display:flex;justify-content:space-between;"><span>SALUD</span><b id="bk-pro-hp-txt" style="color:#4ade80;">100 / 100</b></div>
            <div class="bk-track"><div id="bk-pro-hp-bar" style="height:100%;width:100%;background:linear-gradient(90deg,#16a34a,#4ade80);"></div></div>
          </div>
          <div>
            <div style="display:flex;justify-content:space-between;"><span>STAMINA</span><b id="bk-pro-st-txt" style="color:#38bdf8;">100%</b></div>
            <div class="bk-track"><div id="bk-pro-st-bar" style="height:100%;width:100%;background:linear-gradient(90deg,#0284c7,#38bdf8);"></div></div>
          </div>
        </div>
        <div id="bk-pro-weps" class="bk-wep-row"></div>
      </div>

      <div id="bk-pro-actions" class="bk-hide">
        <button id="bk-act-atk"   type="button" class="bk-pro-btn is-red ${isTouch ? "" : "bk-hide"}">⚔️ ATACAR</button>
        <button id="bk-act-run"   type="button" class="bk-pro-btn">⚡ Correr [Shift]</button>
        <button id="bk-act-crch"  type="button" class="bk-pro-btn">🥷 Sigilo [C]</button>
        <button id="bk-act-flsh"  type="button" class="bk-pro-btn is-on">🔦 Luz [F]</button>
        <button id="bk-act-med"   type="button" class="bk-pro-btn is-green bk-hide">🩹 Cura [H]</button>
        <button id="bk-act-stam"  type="button" class="bk-pro-btn is-amber bk-hide">⚡ Stam [X]</button>
        <button id="bk-act-lunge" type="button" class="bk-pro-btn is-red bk-hide">🩸 Embestir [G]</button>
        <button id="bk-act-trap"  type="button" class="bk-pro-btn is-amber bk-hide">🪤 Trampa [V]</button>
        <button id="bk-act-spec"  type="button" class="bk-pro-btn bk-hide">👁️ Otra Cam</button>
      </div>

      <div id="bk-pro-joy" class="${isTouch ? "" : "bk-hide"}"><div id="bk-pro-joy-knob"></div></div>

      <div id="bk-pro-banner" class="bk-hide">
        <div id="bk-ban-tag" style="font-family:ui-monospace,monospace;font-size:11px;font-weight:900;letter-spacing:0.2em;color:#f87171;margin-bottom:8px;">BEASTKILL</div>
        <h2 id="bk-ban-title" style="font-size:clamp(24px,4vw,42px);font-weight:900;margin:0 0 12px 0;">SORTEO EN CURSO</h2>
        <p id="bk-ban-desc" style="max-width:520px;font-size:13.5px;color:#cbd5e1;line-height:1.55;margin:0 0 20px 0;"></p>
        <div id="bk-ban-btns" style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;"></div>
      </div>
    `;

    document.body.appendChild(root);
    BK.rootEl = root;
    BK.canvas = root.querySelector("#bk-pro-canvas");

    // Enlaces de botones de interfaz
    root.querySelector("#bk-pro-start-now").onclick = () => { if (BK.phase === "SPAWN") BK.spawnTimer = 0.05; };
    root.querySelector("#bk-pro-spawn-exit").onclick = exitToLobby;
    root.querySelector("#bk-pro-exit-btn").onclick = exitToLobby;
    root.querySelector("#bk-pro-cam-btn").onclick = toggleCameraView;
    root.querySelector("#bk-pro-prompt").onclick = () => { if (BK.promptFn) BK.promptFn(); };
    root.querySelector("#bk-act-atk").onclick = performPlayerAttack;
    root.querySelector("#bk-act-run").onclick = () => { BK.sprintToggle = !BK.sprintToggle; if (BK.sprintToggle) { BK.crouching = false; const cb = BK.rootEl.querySelector("#bk-act-crch"); if (cb) cb.classList.remove("is-on"); } const rb = BK.rootEl.querySelector("#bk-act-run"); if (rb) rb.classList.toggle("is-on", BK.sprintToggle); };
    root.querySelector("#bk-act-crch").onclick = toggleCrouch;
    root.querySelector("#bk-act-flsh").onclick = toggleFlashlight;
    root.querySelector("#bk-act-med").onclick = useMedkit;
    root.querySelector("#bk-act-stam").onclick = useStaminaPack;
    root.querySelector("#bk-act-lunge").onclick = triggerBeastLunge;
    root.querySelector("#bk-act-trap").onclick = placeBeastTrap;
    root.querySelector("#bk-act-spec").onclick = () => { BK.specIdx += 1; };

    // Joystick tactil (movil)
    const joyEl = root.querySelector("#bk-pro-joy");
    const knobEl = root.querySelector("#bk-pro-joy-knob");
    if (joyEl) {
      joyEl.addEventListener("touchstart", (e) => {
        const t = e.changedTouches[0]; if (!t) return;
        e.stopPropagation(); e.preventDefault();
        const r = joyEl.getBoundingClientRect();
        BK.joy.active = true; BK.joy.id = t.identifier;
        BK.joy.cx = r.left + r.width * 0.5; BK.joy.cy = r.top + r.height * 0.5;
      }, { passive: false });
      joyEl.addEventListener("touchmove", (e) => {
        if (!BK.joy.active) return;
        for (let i = 0; i < e.changedTouches.length; i++) {
          const t = e.changedTouches[i];
          if (t.identifier !== BK.joy.id) continue;
          e.stopPropagation(); e.preventDefault();
          const dx = t.clientX - BK.joy.cx, dy = t.clientY - BK.joy.cy;
          const d = Math.min(42, Math.hypot(dx, dy));
          const a = Math.atan2(dy, dx);
          BK.joy.x = (Math.cos(a) * d) / 42; BK.joy.y = (Math.sin(a) * d) / 42;
          knobEl.style.transform = "translate(" + (Math.cos(a) * d) + "px," + (Math.sin(a) * d) + "px)";
        }
      }, { passive: false });
      const endJoy = (e) => {
        for (let i = 0; i < e.changedTouches.length; i++) {
          if (e.changedTouches[i].identifier === BK.joy.id) {
            BK.joy.active = false; BK.joy.x = 0; BK.joy.y = 0;
            knobEl.style.transform = "translate(0px,0px)";
          }
        }
      };
      joyEl.addEventListener("touchend", endJoy);
      joyEl.addEventListener("touchcancel", endJoy);
    }

    // Mirar arrastrando en movil + Pointer Lock en PC
    BK.canvas.addEventListener("touchstart", (e) => {
      const t = e.changedTouches[0]; if (!t) return;
      BK.touchLook.active = true; BK.touchLook.id = t.identifier;
      BK.touchLook.lx = t.clientX; BK.touchLook.ly = t.clientY;
    }, { passive: true });
    BK.canvas.addEventListener("touchmove", (e) => {
      if (!BK.touchLook.active) return;
      for (let i = 0; i < e.changedTouches.length; i++) {
        const t = e.changedTouches[i];
        if (t.identifier !== BK.touchLook.id) continue;
        BK.yaw -= (t.clientX - BK.touchLook.lx) * 0.0052;
        BK.pitch = Math.max(-1.05, Math.min(0.95, BK.pitch - (t.clientY - BK.touchLook.ly) * 0.0042));
        BK.touchLook.lx = t.clientX; BK.touchLook.ly = t.clientY;
      }
    }, { passive: true });
    BK.canvas.addEventListener("touchend", (e) => {
      for (let i = 0; i < e.changedTouches.length; i++) {
        if (e.changedTouches[i].identifier === BK.touchLook.id) BK.touchLook.active = false;
      }
    });

    BK.canvas.addEventListener("mousedown", (e) => {
      ensureAudio();
      if (e.button === 0) {
        if (document.pointerLockElement !== BK.canvas && BK.canvas.requestPointerLock) {
          try { BK.canvas.requestPointerLock(); } catch (_) {}
          BK.dragLook = true; BK.lastDragX = e.clientX; BK.lastDragY = e.clientY;
        } else if (BK.phase === "PLAYING") {
          performPlayerAttack();
        }
      }
    });
  }

  let toastTimer = 0;
  function showBkToast(msg, ms) {
    if (!BK.rootEl) return;
    const el = BK.rootEl.querySelector("#bk-pro-toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.remove("bk-hide");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { if (el) el.classList.add("bk-hide"); }, ms || 2600);
  }

  // ==================== 7. COLISIONES, NAVEGACION Y VISIBILIDAD ====================
  function addCol(x, z, w, d, tag) {
    const c = { xMin: x - w * 0.5, xMax: x + w * 0.5, zMin: z - d * 0.5, zMax: z + d * 0.5, active: true, tag: tag || "" };
    BK.colliders.push(c);
    return c;
  }

  function resolveCols(pos, rad) {
    const lim = (BK.phase === "SPAWN" ? 13.4 : HALF - 1.1);
    pos.x = Math.max(-lim, Math.min(lim, pos.x));
    pos.z = Math.max(-lim, Math.min(lim, pos.z));
    for (let i = 0; i < BK.colliders.length; i++) {
      const c = BK.colliders[i];
      if (!c.active) continue;
      const a = c.xMin - rad, b = c.xMax + rad, d0 = c.zMin - rad, d1 = c.zMax + rad;
      if (pos.x > a && pos.x < b && pos.z > d0 && pos.z < d1) {
        const m = Math.min(pos.x - a, b - pos.x, pos.z - d0, d1 - pos.z);
        if (m === pos.x - a) pos.x = a;
        else if (m === b - pos.x) pos.x = b;
        else if (m === pos.z - d0) pos.z = d0;
        else pos.z = d1;
      }
    }
  }

  function isBlocked(x, z, rad) {
    if (x < -HALF + 1 || x > HALF - 1 || z < -HALF + 1 || z > HALF - 1) return true;
    for (let i = 0; i < BK.colliders.length; i++) {
      const c = BK.colliders[i];
      if (!c.active) continue;
      if (x > c.xMin - rad && x < c.xMax + rad && z > c.zMin - rad && z < c.zMax + rad) return true;
    }
    return false;
  }

  function hasLOS(x1, z1, x2, z2) {
    const dist = Math.hypot(x2 - x1, z2 - z1);
    if (dist < 1.2) return true;
    const steps = Math.min(30, Math.max(4, Math.ceil(dist / 1.1)));
    for (let i = 1; i < steps; i++) {
      const t = i / steps;
      if (isBlocked(x1 + (x2 - x1) * t, z1 + (z2 - z1) * t, 0.12)) return false;
    }
    return true;
  }

  function steer(ent, dx, dz) {
    if (!isBlocked(ent.pos.x + dx * 1.5, ent.pos.z + dz * 1.5, 0.55)) return [dx, dz];
    const base = Math.atan2(dz, dx), sgn = ent.avoidSign || 1;
    const angles = [0.62 * sgn, -0.62 * sgn, 1.25 * sgn, -1.25 * sgn, 2.0 * sgn];
    for (let i = 0; i < angles.length; i++) {
      const cx = Math.cos(base + angles[i]), cz = Math.sin(base + angles[i]);
      if (!isBlocked(ent.pos.x + cx * 1.5, ent.pos.z + cz * 1.5, 0.52)) {
        ent.avoidSign = angles[i] >= 0 ? 1 : -1;
        return [cx, cz];
      }
    }
    return [-dz * sgn, dx * sgn];
  }

  // ==================== 8. CONSTRUCCION DE ESCENAS 3D DE ALTA CALIDAD ====================
  function clearBkScene() {
    if (!BK.scene) return;
    while (BK.scene.children.length) BK.scene.remove(BK.scene.children[0]);
    BK.colliders = []; BK.bushes = []; BK.switches = []; BK.chests = [];
    BK.traps = []; BK.arrows3D = []; BK.pings = []; BK.particles = [];
    BK.flickerLights = []; BK.bots = []; BK.beastBot = null; BK.spawnPuppets = [];
    BK.playerRig = null; BK.fpRoot = null; BK.fpModel = null; BK.fpSig = "";
    BK.gateLeft = null; BK.gateRight = null; BK.gateCol = null;
    BK.secretMesh = null; BK.secretCol = null; BK.statueRef = null;
  }

  function attachPlayer3DRig() {
    if (BK.role === "beast" && BK.phase === "PLAYING") {
      BK.playerRig = makeBeastRig3D();
    } else if (window.ThraxAvatarsPro && window.ThraxAvatarsPro.buildProAvatar3D) {
      BK.playerRig = window.ThraxAvatarsPro.buildProAvatar3D(window.ThraxAvatarsPro.getSavedGender());
      const pts = BK.playerRig.userData.parts;
      if (pts && pts.upper && !pts.swordM) {
        const swordM = makeRunicSword3D();
        swordM.scale.setScalar(0.88); swordM.position.set(0.32, 0.26, 0.42); swordM.rotation.y = Math.PI; swordM.visible = false;
        const bowM = makeCompositeBow3D();
        bowM.scale.setScalar(0.85); bowM.position.set(-0.26, 0.30, 0.40); bowM.rotation.y = Math.PI; bowM.visible = false;
        pts.upper.add(swordM, bowM);
        pts.swordM = swordM; pts.bowM = bowM;
      }
    } else {
      BK.playerRig = makeSurvivorRig3D({ name: getPlayerName(), shirt: 0xe2e8f0, hair: 0x38bdf8, css: "#38bdf8", showTag: false });
    }
    BK.playerRig.position.copy(BK.pos);
    BK.scene.add(BK.playerRig);

    BK.fpRoot = new THREE.Group();
    BK.scene.add(BK.fpRoot);
  }

  function buildSpawnSanctuary() {
    clearBkScene();
    const sc = BK.scene;
    sc.background = new THREE.Color(0x0b1220);
    sc.fog = new THREE.FogExp2(0x0b1220, 0.015);
    sc.add(makeSkyDome(false));

    const hemi = new THREE.HemisphereLight(0xbcd0ea, 0x1e293b, 0.95);
    const dir = new THREE.DirectionalLight(0xfde68a, 1.10);
    dir.position.set(14, 28, 12); dir.castShadow = true;
    dir.shadow.mapSize.set(1024, 1024); dir.shadow.bias = -0.0006;
    sc.add(hemi, dir);

    const floorM = new THREE.MeshStandardMaterial({ map: TEX.ruin_stone.map, bumpMap: TEX.ruin_stone.bump, bumpScale: 0.06, roughness: 0.82 });
    const floor = new THREE.Mesh(new THREE.CylinderGeometry(16, 16.5, 0.5, 32), floorM);
    floor.position.y = -0.25; floor.receiveShadow = true;
    const runeRing = new THREE.Mesh(new THREE.RingGeometry(4.4, 4.9, 36), new THREE.MeshBasicMaterial({ color: 0xef4444, side: THREE.DoubleSide }));
    runeRing.rotation.x = -Math.PI / 2; runeRing.position.y = 0.03;
    const innerRing = new THREE.Mesh(new THREE.RingGeometry(8.5, 8.75, 36), new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.45, side: THREE.DoubleSide }));
    innerRing.rotation.x = -Math.PI / 2; innerRing.position.y = 0.03;
    sc.add(floor, runeRing, innerRing);

    // 8 Pilares con braseros encendidos y llamas parpadeantes
    const pilM = new THREE.MeshStandardMaterial({ map: TEX.ruin_stone.map, bumpMap: TEX.ruin_stone.bump, bumpScale: 0.08, roughness: 0.85 });
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const px = Math.cos(a) * 13.6, pz = Math.sin(a) * 13.6;
      const base = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.6, 2.0), pilM); base.position.set(px, 0.3, pz);
      const col  = new THREE.Mesh(new THREE.BoxGeometry(1.45, 5.0, 1.45), pilM); col.position.set(px, 2.8, pz); col.castShadow = true; col.receiveShadow = true;
      const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.40, 0.45, 8), new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.8, roughness: 0.35 })); bowl.position.set(px, 5.5, pz);
      const flame = new THREE.Mesh(new THREE.ConeGeometry(0.36, 0.85, 7), new THREE.MeshBasicMaterial({ color: 0xf97316 })); flame.position.set(px, 6.05, pz);
      sc.add(base, col, bowl, flame);
      if (i % 2 === 0) {
        const pl = new THREE.PointLight(0xf97316, 2.0, 18, 1.2); pl.position.set(px, 6.2, pz); sc.add(pl);
        BK.flickerLights.push({ light: pl, base: 2.0, seed: i * 2.1, flame });
      }
    }

    // Altar central con la silueta monumental de La Bestia
    const altar = new THREE.Mesh(new THREE.CylinderGeometry(2.4, 2.9, 0.65, 8), pilM); altar.position.set(0, 0.32, -6.5); altar.receiveShadow = true;
    const statue = makeBeastRig3D(); statue.position.set(0, 0.65, -6.5); statue.scale.setScalar(1.18);
    sc.add(altar, statue);
    BK.statueRef = statue;

    // 4 bots entrenados esperando contigo en el Spawn
    const roster = [
      { name: "Valkiria", shirt: 0x0284c7, hair: 0x4a2511, css: "#38bdf8", x: -4.4, z: -1.2 },
      { name: "Sombra",   shirt: 0x6d28d9, hair: 0x0f172a, css: "#c084fc", x:  4.4, z: -1.2 },
      { name: "Ragnar",   shirt: 0x047857, hair: 0x3b2314, css: "#34d399", x: -3.2, z:  3.6, style: "beard" },
      { name: "Nyx",      shirt: 0xc2410c, hair: 0x1e293b, css: "#fb923c", x:  3.2, z:  3.6 }
    ];
    roster.forEach((r, i) => {
      const m = makeSurvivorRig3D(Object.assign({ showTag: true }, r));
      m.position.set(r.x, 0, r.z); m.rotation.y = Math.atan2(-r.x, -r.z);
      sc.add(m);
      const rec = { name: r.name, mesh: m, hp: 100, maxHp: 100, alive: true, weapon: "", phase: i * 1.6 };
      refreshBotTag(rec);
      BK.spawnPuppets.push(rec);
    });

    // Brasas flotantes en el santuario
    const pMat = new THREE.MeshBasicMaterial({ color: 0xfb923c, transparent: true, opacity: 0.75 });
    const pGeo = new THREE.SphereGeometry(0.05, 4, 4);
    for (let i = 0; i < 40; i++) {
      const pm = new THREE.Mesh(pGeo, pMat);
      pm.position.set((Math.random() - 0.5) * 24, 0.5 + Math.random() * 6, (Math.random() - 0.5) * 24);
      sc.add(pm);
      BK.particles.push({ mesh: pm, vy: 0.4 + Math.random() * 0.7, ph: Math.random() * 6.28 });
    }

    BK.pos.set(0, 0, 8.2); BK.yaw = 0; BK.pitch = -0.08;
    attachPlayer3DRig();
  }

  function addLantern(sc, x, z, colHex) {
    const postM = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.82, roughness: 0.36 });
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.12, 3.6, 8), postM); post.position.set(x, 1.8, z); post.castShadow = true;
    const arm  = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.08, 0.08), postM); arm.position.set(x + 0.32, 3.5, z);
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.18, 8, 8), new THREE.MeshBasicMaterial({ color: colHex })); bulb.position.set(x + 0.62, 3.35, z);
    const cone = new THREE.Mesh(
      new THREE.ConeGeometry(1.75, 3.4, 12, 1, true),
      new THREE.MeshBasicMaterial({ color: colHex, transparent: true, opacity: 0.09, side: THREE.DoubleSide, depthWrite: false })
    );
    cone.position.set(x + 0.62, 1.68, z);
    const pl = new THREE.PointLight(colHex, 2.0, 17, 1.15); pl.position.set(x + 0.62, 3.2, z);
    sc.add(post, arm, bulb, cone, pl);
    BK.flickerLights.push({ light: pl, base: 2.0, seed: x * 0.3 + z * 0.7 });
  }

  function addChest3D(sc, x, z, kind, label, colHex) {
    const g = new THREE.Group(); g.position.set(x, 0, z);
    const woodM = new THREE.MeshStandardMaterial({ color: 0x5c3a21, roughness: 0.68, bumpMap: TEX.tree_bark.bump, bumpScale: 0.04 });
    const ironM = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.85, roughness: 0.30 });
    const glowM = new THREE.MeshBasicMaterial({ color: colHex });

    const base = new THREE.Mesh(new THREE.BoxGeometry(1.90, 0.74, 1.10), woodM); base.position.y = 0.37; base.castShadow = true; base.receiveShadow = true;
    const bandL = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.78, 1.14), ironM); bandL.position.set(-0.68, 0.39, 0);
    const bandR = bandL.clone(); bandR.position.x = 0.68;
    const lidPivot = new THREE.Group(); lidPivot.position.set(0, 0.74, -0.54);
    const lid = new THREE.Mesh(new THREE.BoxGeometry(1.94, 0.28, 1.12), woodM); lid.position.set(0, 0.14, 0.54); lid.castShadow = true;
    const lock = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.24, 0.10), glowM); lock.position.set(0, 0.02, 1.12);
    lidPivot.add(lid, lock);

    const halo = new THREE.Mesh(new THREE.RingGeometry(0.85, 1.12, 20), new THREE.MeshBasicMaterial({ color: colHex, transparent: true, opacity: 0.48, side: THREE.DoubleSide }));
    halo.rotation.x = -Math.PI / 2; halo.position.y = 0.03;
    const pl = new THREE.PointLight(colHex, 1.8, 10, 1.2); pl.position.set(0, 1.5, 0.3);

    // Letrero nitido sobre el baul
    const c = document.createElement("canvas"); c.width = 256; c.height = 68;
    const cx = c.getContext("2d");
    cx.fillStyle = "rgba(6,10,20,0.92)"; cx.fillRect(4, 4, 248, 60);
    cx.strokeStyle = "#" + colHex.toString(16).padStart(6, "0"); cx.lineWidth = 5; cx.strokeRect(4, 4, 248, 60);
    cx.fillStyle = "#ffffff"; cx.font = "900 22px sans-serif"; cx.textAlign = "center";
    cx.fillText(label, 128, 42);
    const spr = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), transparent: true }));
    spr.scale.set(2.05, 0.54, 1); spr.position.set(0, 2.05, 0);

    // Miniatura 3D flotando sobre los baules de armas
    let floatProp = null;
    if (kind === "sword") { floatProp = makeRunicSword3D(); floatProp.scale.setScalar(0.85); floatProp.position.y = 1.45; }
    else if (kind === "bow") { floatProp = makeCompositeBow3D(); floatProp.scale.setScalar(0.85); floatProp.position.y = 1.45; }
    if (floatProp) g.add(floatProp);

    g.add(base, bandL, bandR, lidPivot, halo, pl, spr);
    sc.add(g);
    addCol(x, z, 2.0, 1.25);
    BK.chests.push({ kind, label, x, z, lidPivot, floatProp, opened: false, openProg: 0 });
  }

  function spawnTrap3D(x, z) {
    if (!BK.scene) return;
    const g = new THREE.Group(); g.position.set(x, 0.06, z);
    const ironM = new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.88, roughness: 0.32 });
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.68, 0.065, 6, 16), ironM); ring.rotation.x = Math.PI / 2;
    const core = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.07, 8), new THREE.MeshBasicMaterial({ color: 0xef4444 }));
    g.add(ring, core);
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const tooth = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.18, 4), ironM);
      tooth.position.set(Math.cos(a) * 0.62, 0.12, Math.sin(a) * 0.62);
      g.add(tooth);
    }
    BK.scene.add(g);
    BK.traps.push({ x, z, mesh: g, active: true });
    if (BK.traps.length > 9) { const old = BK.traps.shift(); try { BK.scene.remove(old.mesh); } catch (_) {} }
  }

  function emitSoundPing(x, z, strength, colHex) {
    if (!BK.scene) return;
    const mat = new THREE.MeshBasicMaterial({ color: colHex || 0xef4444, transparent: true, opacity: 0.82, side: THREE.DoubleSide, depthWrite: false });
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.35, 0.65, 22), mat);
    ring.rotation.x = -Math.PI / 2; ring.position.set(x, 0.14, z);
    BK.scene.add(ring);
    BK.pings.push({ mesh: ring, mat, x, z, age: 0, maxAge: 1.8, maxScale: 5.0 + strength * 5.0 });
    if (BK.beastBot && BK.beastBot.alive && strength >= 0.42) {
      if (Math.hypot(BK.beastBot.pos.x - x, BK.beastBot.pos.z - z) < 42) {
        BK.beastBot.investigatePos = new THREE.Vector3(x, 0, z);
        BK.beastBot.investigateT = 7.0;
      }
    }
  }

  function addStaircase(sc, x, y0, z, steps, stepH, stepD, width, dirZ, mat) {
    for (let i = 0; i < steps; i++) {
      const topY = y0 + (i + 1) * stepH;
      const cz = z + dirZ * (i * stepD);
      addPlatform(sc, x, topY, cz, width, stepH + 0.08, stepD + 0.14, mat, 0);
    }
  }

  function addShippingContainer(sc, x, y, z, rotY, colorHex, isRedExplosive) {
    const grp = new THREE.Group();
    grp.position.set(x, y, z);
    grp.rotation.y = rotY || 0;

    const cMat = new THREE.MeshStandardMaterial({
      color: isRedExplosive ? 0xdc2626 : colorHex,
      map: TEX.base_steel.map,
      bumpMap: TEX.base_steel.bump,
      bumpScale: 0.10,
      metalness: isRedExplosive ? 0.48 : 0.60,
      roughness: isRedExplosive ? 0.36 : 0.48,
      emissive: isRedExplosive ? 0x450a0a : 0x000000
    });
    const body = new THREE.Mesh(new THREE.BoxGeometry(6.2, 2.9, 2.7), cMat);
    body.position.y = 1.45; body.castShadow = true; body.receiveShadow = true;
    grp.add(body);

    if (isRedExplosive) {
      // Franjas de peligro explosivo + simbolo luminoso en los contenedores rojos
      const warnM = new THREE.MeshBasicMaterial({ color: 0xfacc15 });
      const stripeF = new THREE.Mesh(new THREE.BoxGeometry(6.28, 0.24, 0.06), warnM); stripeF.position.set(0, 1.45, 1.36);
      const stripeB = stripeF.clone(); stripeB.position.z = -1.36;
      const hazard  = new THREE.Mesh(new THREE.OctahedronGeometry(0.36, 0), new THREE.MeshBasicMaterial({ color: 0xf97316 }));
      hazard.position.set(0, 3.25, 0);
      grp.add(stripeF, stripeB, hazard);
    }
    sc.add(grp);

    const rot90 = Math.abs(Math.sin(rotY || 0)) > 0.5;
    const cw = rot90 ? 2.85 : 6.35;
    const cd = rot90 ? 6.35 : 2.85;
    const col = addCol(x, z, cw, cd, isRedExplosive ? "red_container" : "container");
    BK.platforms.push({ xMin: x - cw * 0.5, xMax: x + cw * 0.5, zMin: z - cd * 0.5, zMax: z + cd * 0.5, topY: y + 2.92 });

    if (isRedExplosive) {
      BK.redContainers.push({ x, y, z, rad: 3.6, blastRad: 13.5, mesh: grp, col, exploded: false });
    }
  }

  function detonateRedContainer(rc) {
    if (!rc || rc.exploded) return;
    rc.exploded = true;
    if (rc.mesh) rc.mesh.visible = false;
    if (rc.col) rc.col.disabled = true;

    const pos = new THREE.Vector3(rc.x, rc.y + 1.2, rc.z);
    if (window.ThraxVFX) window.ThraxVFX.spawnExplosion(BK.scene, pos, rc.blastRad);
    else playSfx("roar");
    BK.camShake = Math.max(BK.camShake || 0, 0.55);

    const blastR = rc.blastRad;
    // Baja exactamente 50% de la vida maxima a quien este dentro del radio de explosion
    if (BK.alive && Math.hypot(BK.pos.x - rc.x, BK.pos.z - rc.z) <= blastR) {
      const d50 = Math.round(BK.maxHp * 0.50);
      BK.hp = Math.max(0, BK.hp - d50);
      if (window.ThraxVFX) {
        window.ThraxVFX.triggerDamageVignette();
        window.ThraxVFX.showDamageNumber(new THREE.Vector3(BK.pos.x, BK.pos.y + 1.9, BK.pos.z), BK.camera, d50, false, "BOOM");
      }
      showBkToast("CONTENEDOR ROJO EXPLOTÓ (-50% VIDA: -" + d50 + " HP)", 2400);
      if (BK.hp <= 0) {
        BK.alive = false;
        if (BK.role === "beast") finishMatch(false, "DERROTA POR EXPLOSIÓN", "Un contenedor rojo detonó y liquidó a La Bestia.", 40);
        else finishMatch(false, "CAÍSTE EN LA EXPLOSIÓN", "Un contenedor explosivo redujo tu salud a cero.", 35);
      }
    }

    if (BK.beastBot && BK.beastBot.alive && Math.hypot(BK.beastBot.pos.x - rc.x, BK.beastBot.pos.z - rc.z) <= blastR) {
      const b50 = Math.round(BK.beastBot.maxHp * 0.50);
      damageBeast(b50, new THREE.Vector3(), false);
      if (window.ThraxVFX) window.ThraxVFX.showDamageNumber(new THREE.Vector3(BK.beastBot.pos.x, BK.beastBot.pos.y + 2.3, BK.beastBot.pos.z), BK.camera, b50, false, "BOOM");
      showBkToast("IMPACTO EXPLOSIVO A LA BESTIA (-50% VIDA: -" + b50 + " HP)", 2500);
    }

    BK.bots.forEach(bot => {
      if (!bot.alive) return;
      if (Math.hypot(bot.pos.x - rc.x, bot.pos.z - rc.z) <= blastR) {
        const u50 = Math.round(bot.maxHp * 0.50);
        bot.hp = Math.max(0, bot.hp - u50);
        if (bot.hp <= 0) { bot.alive = false; bot.mesh.visible = false; }
        if (window.ThraxBotsPro) window.ThraxBotsPro.refreshBotTag(bot);
        if (window.ThraxVFX) window.ThraxVFX.showDamageNumber(new THREE.Vector3(bot.pos.x, 1.9, bot.pos.z), BK.camera, u50, false, "BOOM");
      }
    });
  }

  function addWatchtower(sc, x, z) {
    const steelM = new THREE.MeshStandardMaterial({ map: TEX.base_steel.map, metalness: 0.65, roughness: 0.38 });
    const deckM  = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.72 });
    // 4 pilares de acero hasta 7.2m
    [[-2.8, -2.8], [2.8, -2.8], [-2.8, 2.8], [2.8, 2.8]].forEach(([px, pz]) => {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.45, 7.6, 0.45), steelM);
      leg.position.set(x + px, 3.8, z + pz); leg.castShadow = true; sc.add(leg);
    });
    // Plataforma intermedia (3.6m) + Mirador superior (7.2m) + techo con reflector
    addPlatform(sc, x, 3.6, z, 6.4, 0.38, 6.4, deckM, 0x38bdf8);
    addPlatform(sc, x, 7.2, z, 6.8, 0.42, 6.8, steelM, 0xfacc15);
    const roof = new THREE.Mesh(new THREE.BoxGeometry(7.2, 0.35, 7.2), steelM);
    roof.position.set(x, 10.6, z); roof.castShadow = true; sc.add(roof);
    const beacon = new THREE.PointLight(0xfde68a, 3.2, 34, 1.1);
    beacon.position.set(x, 9.8, z); sc.add(beacon);

    // Escalas / escaleras reales subibles en 2 tramos (0 -> 3.6m y 3.6m -> 7.2m)
    addStaircase(sc, x + 4.4, 0.0, z + 6.4, 12, 0.30, 0.56, 2.2, -1, deckM);
    addStaircase(sc, x - 4.4, 3.6, z - 1.2, 12, 0.30, 0.56, 2.2,  1, deckM);
  }

  function addRiverAndBridge(sc, zCenter) {
    // Rio extenso de este a oeste con agua azul semitransparente
    const waterM = new THREE.MeshStandardMaterial({ color: 0x0ea5e9, transparent: true, opacity: 0.68, roughness: 0.16, metalness: 0.25 });
    const river = new THREE.Mesh(new THREE.PlaneGeometry(HALF_X * 1.95, 16), waterM);
    river.rotation.x = -Math.PI / 2; river.position.set(0, 0.06, zCenter); sc.add(river);

    const bed = new THREE.Mesh(new THREE.PlaneGeometry(HALF_X * 1.95, 16.8), new THREE.MeshStandardMaterial({ color: 0x16324f, roughness: 0.95 }));
    bed.rotation.x = -Math.PI / 2; bed.position.set(0, 0.01, zCenter); sc.add(bed);

    // Puente 3D transitable en el centro (x = 0) con barandas y rampas suaves
    const woodM = new THREE.MeshStandardMaterial({ color: 0x78492a, roughness: 0.80 });
    const railM = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.72, roughness: 0.36 });
    addPlatform(sc, 0, 1.35, zCenter, 9.2, 0.45, 20.0, woodM, 0xfacc15);
    addStaircase(sc, 0, 0.0, zCenter + 12.6, 5, 0.27, 0.62, 8.8, -1, woodM);
    addStaircase(sc, 0, 0.0, zCenter - 12.6, 5, 0.27, 0.62, 8.8,  1, woodM);
    [-4.3, 4.3].forEach(rx => {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(0.24, 1.15, 20.2), railM);
      rail.position.set(rx, 2.0, zCenter); rail.castShadow = true; sc.add(rail);
    });

    // 14 Peces 3D nadando bajo el agua junto al puente
    const fishCols = [0xf97316, 0x38bdf8, 0xfacc15, 0xfb7185];
    for (let i = 0; i < 14; i++) {
      const fg = new THREE.Group();
      const fm = new THREE.MeshStandardMaterial({ color: fishCols[i % fishCols.length], roughness: 0.35 });
      const bd = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.56, 6), fm); bd.rotation.x = Math.PI / 2;
      const tl = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.24, 4), fm); tl.rotation.x = -Math.PI / 2; tl.position.z = -0.34;
      fg.add(bd, tl);
      const fx = -55 + i * 8.5, fz = zCenter + (Math.random() - 0.5) * 11;
      fg.position.set(fx, 0.03, fz);
      sc.add(fg);
      BK.wildlife.fish.push({ mesh: fg, baseX: fx, baseZ: fz, dir: i % 2 === 0 ? 1 : -1, spd: 2.2 + (i % 4) * 0.7, phase: i * 1.1 });
    }
  }

  function spawnOpenFieldWildlife(sc) {
    // 8 Gallinas 3D en la pradera del campo abierto
    const whtM = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.75 });
    const combM = new THREE.MeshStandardMaterial({ color: 0xdc2626 });
    const beakM = new THREE.MeshStandardMaterial({ color: 0xf59e0b });
    [[26, 46], [31, 49], [28, 54], [35, 44], [22, 52], [38, 52], [-24, 52], [-30, 48]].forEach(([cx, cz], i) => {
      const g = new THREE.Group();
      const body = new THREE.Mesh(new THREE.SphereGeometry(0.24, 10, 8), whtM); body.scale.set(0.95, 0.85, 1.25); body.position.y = 0.34; body.castShadow = true;
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.13, 8, 8), whtM); head.position.set(0, 0.56, 0.22);
      const comb = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.09, 0.11), combM); comb.position.set(0, 0.68, 0.22);
      const beak = new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.11, 4), beakM); beak.rotation.x = Math.PI / 2; beak.position.set(0, 0.55, 0.35);
      g.add(body, head, comb, beak);
      g.position.set(cx, 0, cz); sc.add(g);
      BK.wildlife.chickens.push({ mesh: g, pos: new THREE.Vector3(cx, 0, cz), goal: new THREE.Vector3(cx, 0, cz), waitT: 0.4 + i * 0.3, phase: i });
    });

    // EXACTAMENTE 1 VACA 3D POR PARTIDA pastando en la pradera abierta
    const cow = new THREE.Group();
    const cowW = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.82 });
    const cowB = new THREE.MeshStandardMaterial({ color: 0x18181b, roughness: 0.85 });
    const pink = new THREE.MeshStandardMaterial({ color: 0xfbcfe8, roughness: 0.72 });
    const torso = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.92, 1.85), cowW); torso.position.y = 1.18; torso.castShadow = true;
    const spot1 = new THREE.Mesh(new THREE.BoxGeometry(0.98, 0.46, 0.62), cowB); spot1.position.set(0, 1.28, 0.22);
    const spot2 = new THREE.Mesh(new THREE.BoxGeometry(0.98, 0.38, 0.52), cowB); spot2.position.set(0, 1.04, -0.52);
    const headG = new THREE.Group(); headG.position.set(0, 1.48, 1.06);
    const skull = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.54, 0.66), cowW);
    const snout = new THREE.Mesh(new THREE.BoxGeometry(0.50, 0.26, 0.24), pink); snout.position.set(0, -0.10, 0.36);
    [-0.22, 0.22].forEach(hx => {
      const horn = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.22, 6), new THREE.MeshStandardMaterial({ color: 0xfef3c7 }));
      horn.position.set(hx, 0.32, -0.05); horn.rotation.z = hx > 0 ? -0.45 : 0.45; headG.add(horn);
    });
    headG.add(skull, snout);
    [[-0.32, 0.64], [0.32, 0.64], [-0.32, -0.64], [0.32, -0.64]].forEach(([lx, lz]) => {
      const lg = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.85, 0.22), cowW); lg.position.set(lx, 0.425, lz); lg.castShadow = true; cow.add(lg);
    });
    cow.add(torso, spot1, spot2, headG);
    const cowX = 34, cowZ = 34;
    cow.position.set(cowX, 0, cowZ); sc.add(cow);
    BK.wildlife.cow = { mesh: cow, headG, pos: new THREE.Vector3(cowX, 0, cowZ), goal: new THREE.Vector3(cowX, 0, cowZ), waitT: 1.5, phase: 0 };
  }

  function buildHuntTerritory() {
    clearBkScene();
    BK.platforms = []; BK.jumpPads = []; BK.suitRings = []; BK.redContainers = [];
    BK.wildlife = { fish: [], chickens: [], cow: null };

    const sc = BK.scene;
    const isBeastView = (BK.role === "beast");
    const bgCol = isBeastView ? 0x1e0910 : 0x0d1b2d;
    sc.background = new THREE.Color(bgCol);
    sc.fog = new THREE.FogExp2(bgCol, isBeastView ? 0.0042 : 0.0048);
    sc.add(makeSkyDome(isBeastView));

    const hemi = new THREE.HemisphereLight(isBeastView ? 0xfca5a5 : 0xdbeafe, 0x1e293b, isBeastView ? 1.18 : 1.08);
    const sun  = new THREE.DirectionalLight(isBeastView ? 0xf87171 : 0xf1f5f9, 1.22);
    sun.position.set(-48, 86, 44); sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024); sun.shadow.camera.near = 10; sun.shadow.camera.far = 260;
    sun.shadow.camera.left = -125; sun.shadow.camera.right = 125; sun.shadow.camera.top = 125; sun.shadow.camera.bottom = -125;
    sun.shadow.bias = -0.0005;

    BK.flashLight = new THREE.SpotLight(0xfffbeb, isBeastView ? 0 : 6.4, 58, Math.PI * 0.28, 0.42, 0.72);
    BK.flashTarget = new THREE.Object3D(); BK.flashLight.target = BK.flashTarget;
    sc.add(hemi, sun, BK.flashLight, BK.flashTarget);

    // Campo abierto real: 480 m x 360 m con textura organica
    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(HALF_X * 2, HALF_Z * 2),
      new THREE.MeshStandardMaterial({ map: TEX.forest_ground.map, bumpMap: TEX.forest_ground.bump, bumpScale: 0.08, roughness: 0.92 })
    );
    ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; sc.add(ground);

    // Red de carreteras principales del nucleo tactico de 200 m
    const roadM = new THREE.MeshStandardMaterial({ map: TEX.cobble_road.map, bumpMap: TEX.cobble_road.bump, bumpScale: 0.06, roughness: 0.84 });
    const rMain = new THREE.Mesh(new THREE.BoxGeometry(6.4, 0.05, 196), roadM); rMain.position.set(0, 0.025, -4); rMain.receiveShadow = true;
    const rCross = new THREE.Mesh(new THREE.BoxGeometry(170, 0.05, 5.2), roadM); rCross.position.set(0, 0.025, -18); rCross.receiveShadow = true;
    sc.add(rMain, rCross);

    // Muros perimetrales de limite de campo abierto (480m x 360m)
    const wallM = new THREE.MeshStandardMaterial({ map: TEX.ruin_stone.map, roughness: 0.90 });
    const wN = new THREE.Mesh(new THREE.BoxGeometry(HALF_X * 2, 10, 2), wallM); wN.position.set(0, 5, -HALF_Z);
    const wS = wN.clone(); wS.position.z = HALF_Z;
    const wW = new THREE.Mesh(new THREE.BoxGeometry(2, 10, HALF_Z * 2), wallM); wW.position.set(-HALF_X, 5, 0);
    const wE = wW.clone(); wE.position.x = HALF_X;
    sc.add(wN, wS, wW, wE);

    // 1. RIO CON PECES + PUENTE 3D TRANSITABLE (z = +16)
    addRiverAndBridge(sc, 16);

    // 2. TORRE DE VIGILANCIA CON ESCALAS REALES (sector suroeste tactico)
    addWatchtower(sc, -28, 42);

    // 3. PATIO DE CONTENEDORES VARIADOS + CONTENEDORES ROJOS EXPLOSIVOS (-50% VIDA)
    // Variedad de colores militares/industriales + 6 contenedores ROJOS detonables estrategicos
    addShippingContainer(sc, -18, 0, -28, 0,          0x1e3a5f, false);
    addShippingContainer(sc, -18, 0, -34, 0,          0x3f4f36, false);
    addShippingContainer(sc, -11, 0, -24, Math.PI/2,  0xdc2626, true);   // ROJO explosivo centro-oeste
    addShippingContainer(sc,  14, 0, -26, 0,          0x475569, false);
    addShippingContainer(sc,  22, 0, -30, Math.PI/2,  0xdc2626, true);   // ROJO explosivo centro-este
    addShippingContainer(sc,   8, 0,  -4, 0,          0xdc2626, true);   // ROJO explosivo junto al cruce
    addShippingContainer(sc, -14, 0,  -6, 0,          0xb45309, false);
    addShippingContainer(sc,  26, 0,  -8, Math.PI/2,  0x1e40af, false);
    addShippingContainer(sc, -36, 0, -18, 0,          0xdc2626, true);   // ROJO explosivo entrada cueva oeste
    addShippingContainer(sc,  38, 0, -16, 0,          0xdc2626, true);   // ROJO explosivo entrada cueva este
    addShippingContainer(sc, -12, 0,  46, 0,          0x334155, false);
    addShippingContainer(sc,  16, 0,  40, Math.PI/2,  0xdc2626, true);   // ROJO explosivo zona sur

    // 4. CIRCUITOS DE PARKOUR + TRAMPOLINES + FOGATAS + FAROLES
    const pkSteel = new THREE.MeshStandardMaterial({ map: TEX.base_steel.map, metalness: 0.55, roughness: 0.42 });
    addJumpPad(sc, -10, 0, 32, 16.0);
    addPlatform(sc, -14, 3.2, 26, 3.8, 0.4, 3.8, pkSteel, 0x38bdf8);
    addPlatform(sc, -18, 5.2, 18, 4.2, 0.4, 5.0, pkSteel, 0xfacc15);
    addJumpPad(sc,  14, 0, 30, 15.8);
    addPlatform(sc,  18, 3.2, 24, 3.8, 0.4, 3.8, pkSteel, 0x22d3ee);
    addCampfireProp(sc, -10, 56);
    addCampfireProp(sc,  14, 52);
    [[-6,58,0xfde68a],[6,44,0xfde68a],[-8,4,0xfca5a5],[8,4,0x7dd3fc],[-10,-48,0x4ade80],[10,-48,0x4ade80]].forEach(([lx,lz,lc]) => addLantern(sc, lx, lz, lc));

    // 5. BOSQUE INSTANCIADO (OPTIMO 60 FPS EN CAMPO ABIERTO 480x360) + ARBUSTOS DE SIGILO
    const barkM = new THREE.MeshStandardMaterial({ map: TEX.tree_bark.map, roughness: 0.92 });
    const pineM = new THREE.MeshStandardMaterial({ color: 0x163d28, roughness: 0.88 });
    const treeCoords = [];
    for (let ring = 0; ring < 96; ring++) {
      const ang = (ring / 96) * Math.PI * 2 + (ring % 3) * 0.08;
      const rx = (56 + (ring % 5) * 34) * Math.cos(ang);
      const rz = (48 + (ring % 4) * 28) * Math.sin(ang);
      if (Math.abs(rx) < 18 && Math.abs(rz) < 92) continue;
      if (Math.abs(rz - 16) < 12) continue;
      treeCoords.push([Math.max(-HALF_X + 12, Math.min(HALF_X - 12, rx)), Math.max(-HALF_Z + 12, Math.min(HALF_Z - 12, rz)), 0.9 + (ring % 4) * 0.22]);
    }
    const trInst = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.32, 0.62, 6.0, 7), barkM, treeCoords.length);
    const cnInst = new THREE.InstancedMesh(new THREE.ConeGeometry(3.1, 6.4, 7), pineM, treeCoords.length);
    const dum = new THREE.Object3D();
    treeCoords.forEach(([tx, tz, hs], i) => {
      dum.position.set(tx, 3.0 * hs, tz); dum.scale.set(1, hs, 1); dum.updateMatrix(); trInst.setMatrixAt(i, dum.matrix);
      dum.position.set(tx, 6.2 * hs, tz); dum.scale.set(hs, hs, hs); dum.updateMatrix(); cnInst.setMatrixAt(i, dum.matrix);
      if (Math.hypot(tx, tz) < 115) addCol(tx, tz, 1.3, 1.3);
    });
    sc.add(trInst, cnInst);

    const bushM = new THREE.MeshStandardMaterial({ color: 0x1f5938, roughness: 0.88, transparent: true, opacity: 0.92 });
    [[-22,50],[22,52],[-26,6],[24,4],[-24,-38],[26,-36],[-10,-12],[12,-14]].forEach(([bx, bz]) => {
      const grp = new THREE.Group(); grp.position.set(bx, 0, bz);
      const b1 = new THREE.Mesh(new THREE.DodecahedronGeometry(1.7, 1), bushM); b1.scale.set(1.25, 0.85, 1.25); b1.position.y = 0.9;
      grp.add(b1); sc.add(grp); BK.bushes.push({ x: bx, z: bz, rad: 2.1, grp });
    });

    // 6. CUEVAS PROFUNDAS (Oeste y Este) + 3 INTERRUPTORES
    const rockM = new THREE.MeshStandardMaterial({ map: TEX.ruin_stone.map, color: 0x64748b, roughness: 0.94 });
    const crysM = new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 0.95, roughness: 0.15 });
    // Cueva Oeste con techo de roca transitable
    const cwRoof = new THREE.Mesh(new THREE.BoxGeometry(22, 1.2, 34), rockM); cwRoof.position.set(-64, 6.2, -18); sc.add(cwRoof);
    const cwBack = new THREE.Mesh(new THREE.BoxGeometry(2.0, 6.2, 34), rockM); cwBack.position.set(-74, 3.1, -18); sc.add(cwBack);
    addCol(-74, -18, 2.2, 34);
    const cwLight = new THREE.PointLight(0xef4444, 3.0, 32, 1.1); cwLight.position.set(-64, 5.0, -18); sc.add(cwLight);

    // Cueva Este de Cristal
    const ceRoof = new THREE.Mesh(new THREE.BoxGeometry(22, 1.2, 34), rockM); ceRoof.position.set(64, 6.2, -18); sc.add(ceRoof);
    const ceBack = new THREE.Mesh(new THREE.BoxGeometry(2.0, 6.2, 34), rockM); ceBack.position.set(74, 3.1, -18); sc.add(ceBack);
    addCol(74, -18, 2.2, 34);
    [[58,-10],[66,-24],[62,-18],[70,-12]].forEach(([rx, rz]) => {
      const cr = new THREE.Mesh(new THREE.OctahedronGeometry(0.95, 0), crysM); cr.scale.set(0.65, 2.3, 0.65); cr.position.set(rx, 1.4, rz); sc.add(cr);
    });
    const ceLight = new THREE.PointLight(0x38bdf8, 3.2, 32, 1.1); ceLight.position.set(64, 5.0, -18); sc.add(ceLight);

    [
      { id: "sw_cave_w", name: "Generador Cueva Oeste", x: -64, z: -18 },
      { id: "sw_cave_e", name: "Rele Cueva Cristal",    x:  64, z: -18 },
      { id: "sw_tower",  name: "Consola Torre Vigia",   x: -28, z:  42 }
    ].forEach(s => {
      const base = new THREE.Mesh(new THREE.BoxGeometry(1.2, 2.0, 0.9), new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.75, roughness: 0.35 })); base.position.set(s.x, 1.0, s.z);
      const ledMat = new THREE.MeshBasicMaterial({ color: 0xf59e0b });
      const orb = new THREE.Mesh(new THREE.OctahedronGeometry(0.38, 1), ledMat); orb.position.set(s.x, 2.3, s.z);
      const beamMat = new THREE.MeshBasicMaterial({ color: 0xf59e0b, transparent: true, opacity: 0.24, depthWrite: false, side: THREE.DoubleSide });
      const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.55, 24, 10, 1, true), beamMat); beam.position.set(s.x, 12, s.z);
      const pl = new THREE.PointLight(0xf59e0b, 2.2, 18, 1.1); pl.position.set(s.x, 2.8, s.z);
      sc.add(base, orb, beam, pl); addCol(s.x, s.z, 1.3, 1.1);
      BK.switches.push({ id: s.id, name: s.name, x: s.x, z: s.z, done: false, orb, ledMat, beamMat, light: pl });
    });

    // 7. BASE DE ARMAMENTO NORTE (z = -62 a -84) + PORTON + CAMINO SECRETO + 5 BAULES (INCLUYE RIFLE TACTICO [3])
    const steelM = new THREE.MeshStandardMaterial({ map: TEX.base_steel.map, bumpMap: TEX.base_steel.bump, bumpScale: 0.08, metalness: 0.62, roughness: 0.42 });
    const baseFloor = new THREE.Mesh(new THREE.BoxGeometry(34, 0.16, 22), new THREE.MeshStandardMaterial({ map: TEX.cobble_road.map, color: 0x475569, roughness: 0.65 }));
    baseFloor.position.set(0, 0.08, -73); baseFloor.receiveShadow = true; sc.add(baseFloor);

    const bWL = new THREE.Mesh(new THREE.BoxGeometry(13.2, 6.0, 1.1), steelM); bWL.position.set(-10.4, 3.0, -62); bWL.castShadow = true;
    const bWR = bWL.clone(); bWR.position.x = 10.4;
    const bE  = new THREE.Mesh(new THREE.BoxGeometry(1.1, 6.0, 22.5), steelM); bE.position.set(17, 3.0, -73);
    const bW1 = new THREE.Mesh(new THREE.BoxGeometry(1.1, 6.0, 10.5), steelM); bW1.position.set(-17, 3.0, -78.5);
    const bW2 = new THREE.Mesh(new THREE.BoxGeometry(1.1, 6.0, 6.2), steelM); bW2.position.set(-17, 3.0, -65.0);
    sc.add(bWL, bWR, bE, bW1, bW2);
    addCol(-10.4, -62, 13.4, 1.2); addCol(10.4, -62, 13.4, 1.2); addCol(17, -73, 1.2, 22.6); addCol(-17, -78.5, 1.2, 10.6); addCol(-17, -65.0, 1.2, 6.3);

    const sC = document.createElement("canvas"); sC.width = 512; sC.height = 96;
    const sX = sC.getContext("2d"); sX.fillStyle = "#070b14"; sX.fillRect(0, 0, 512, 96); sX.strokeStyle = "#22c55e"; sX.lineWidth = 6; sX.strokeRect(4, 4, 504, 88);
    sX.fillStyle = "#4ade80"; sX.font = "900 38px sans-serif"; sX.textAlign = "center"; sX.fillText("BASE DE ARMAMENTO", 256, 62);
    const board = new THREE.Mesh(new THREE.BoxGeometry(8.2, 1.4, 0.25), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(sC) }));
    board.position.set(0, 6.2, -61.8); sc.add(board);

    BK.secretMesh = new THREE.Mesh(new THREE.BoxGeometry(1.2, 5.2, 4.8), rockM); BK.secretMesh.position.set(-17, 2.6, -70.6); sc.add(BK.secretMesh);
    BK.secretCol = addCol(-17, -70.6, 1.4, 4.9, "secret");

    const gateM = new THREE.MeshStandardMaterial({ color: 0x991b1b, metalness: 0.78, roughness: 0.30 });
    BK.gateLeft  = new THREE.Mesh(new THREE.BoxGeometry(3.8, 5.6, 0.7), gateM); BK.gateLeft.position.set(-1.9, 2.8, -62);
    BK.gateRight = new THREE.Mesh(new THREE.BoxGeometry(3.8, 5.6, 0.7), gateM); BK.gateRight.position.set( 1.9, 2.8, -62);
    const basePl = new THREE.PointLight(0x4ade80, 3.0, 34, 1.0); basePl.position.set(0, 5.2, -73);
    sc.add(BK.gateLeft, BK.gateRight, basePl);
    BK.gateCol = addCol(0, -62, 7.6, 1.3, "gate");

    addChest3D(sc, -10.2, -76.5, "sword",   "ESPADA RUNICA",  0x38bdf8);
    addChest3D(sc,  -5.2, -78.2, "bow",     "ARCO Y FLECHAS", 0xf59e0b);
    addChest3D(sc,   0.0, -78.8, "rifle",   "RIFLE TACTICO",  0xef4444);
    addChest3D(sc,   5.2, -78.2, "medkit",  "BOTIQUIN 100%",  0x22c55e);
    addChest3D(sc,  10.2, -76.5, "stamina", "STAMINA RAPIDA", 0xa855f7);

    // 8. FAUNA VIVA: GALLINAS + 1 VACA UNICA POR PARTIDA
    spawnOpenFieldWildlife(sc);

    [[-24, 34], [22, 32], [-28, -22], [26, -24]].forEach(([tx, tz]) => spawnTrap3D(tx, tz));

    // Usuarios emparejados + perro de Willy + La Bestia
    const BPRO = window.ThraxBotsPro;
    const specs = (BK.selectedSpecs && BK.selectedSpecs.length) ? BK.selectedSpecs : (BPRO ? BPRO.pickRandomMatchBots(4) : []);
    const survSpawns = [[-8, 66], [8, 66], [-15, 60], [15, 60]];

    const makeMatchBot = (spec, sx, sz, idx) => {
      const m = BPRO.buildBot3D(spec, { showTag: true });
      const pts = m.userData.parts;
      const swordM = makeRunicSword3D(); swordM.scale.setScalar(0.88); swordM.position.set(0.32, 0.25, 0.42); swordM.rotation.y = Math.PI; swordM.visible = false;
      const bowM = makeCompositeBow3D(); bowM.scale.setScalar(0.85); bowM.position.set(-0.26, 0.30, 0.40); bowM.rotation.y = Math.PI; bowM.visible = false;
      if (pts && pts.upper) { pts.upper.add(swordM, bowM); pts.swordM = swordM; pts.bowM = bowM; }
      m.position.set(sx, 0, sz); sc.add(m);
      const train = BPRO.getBotProgress(spec.id);
      const bot = { id: spec.id, spec, name: spec.name, roleAI: spec.roleAI, train, alive: true, hp: 100, maxHp: 100, pos: new THREE.Vector3(sx, 0, sz), mesh: m, weapon: "", attackCd: 0, attackAnimT: 0, trappedT: 0, avoidSign: idx % 2 ? 1 : -1, phase: idx * 1.4, hidden: false, pingCd: 0, dog: null };
      if (spec.features.indexOf("dog_companion") !== -1) {
        const dm = BPRO.buildCompanionDog3D(); dm.position.set(sx + 1.2, 0, sz + 0.8); sc.add(dm);
        bot.dog = { mesh: dm, pos: new THREE.Vector3(sx + 1.2, 0, sz + 0.8), biteCd: 0, phase: 0 };
      }
      BPRO.refreshBotTag(bot);
      return bot;
    };

    if (BK.role === "beast") {
      specs.forEach((s, i) => { const [sx, sz] = survSpawns[i]; BK.bots.push(makeMatchBot(s, sx, sz, i)); });
      BK.pos.set(0, 0, -28); BK.vy = 0; BK.yaw = Math.PI; BK.pitch = -0.06;
    } else {
      let si = 0;
      specs.forEach((s, i) => {
        if (s.id === BK.beastSpecId) return;
        const [sx, sz] = survSpawns[si++];
        BK.bots.push(makeMatchBot(s, sx, sz, i));
      });
      const bm = makeBeastRig3D(); bm.position.set(0, 0, -28); sc.add(bm);
      const bTr = BPRO ? BPRO.getBotProgress(BK.beastSpecId) : { level: 1 };
      BK.beastBot = { id: BK.beastSpecId, name: BK.beastName, alive: true, hp: BK.beastMaxHp, maxHp: BK.beastMaxHp, pos: new THREE.Vector3(0, 0, -28), mesh: bm, speed: 6.8 + Math.min(1.8, (bTr.level - 1) * 0.12), attackCd: 0, attackAnimT: 0, trapCd: 11, roarCd: 12, patrolIdx: 0, investigatePos: null, investigateT: 0, avoidSign: 1, phase: 0 };
      BK.pos.set(0, 0, 68); BK.vy = 0; BK.yaw = 0; BK.pitch = -0.06;
    }
    attachPlayer3DRig();
  }

  // ==================== 9. COMBATE, ARMAS Y HABILIDADES ====================
  function syncWeaponsUI() {
    if (!BK.rootEl) return;
    const row = BK.rootEl.querySelector("#bk-pro-weps");
    if (!row) return;
    row.innerHTML = "";
    const list = [];
    if (BK.role === "beast") {
      list.push({ id: "claws", label: "🩸 GARRAS DE LA BESTIA" });
    } else {
      if (BK.hasSword) list.push({ id: "sword", label: "[1] ⚔️ ESPADA RÚNICA" });
      if (BK.hasBow)   list.push({ id: "bow",   label: "[2] 🏹 ARCO (" + BK.arrows + ")" });
      if (list.length === 0) list.push({ id: "none", label: "🔦 DESARMADO · ABRE LA BASE NORTE" });
    }
    list.forEach(item => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "bk-wep-slot" + (BK.activeWeapon === item.id ? " is-active" : "");
      btn.textContent = item.label;
      btn.onclick = () => {
        if (item.id === "sword" && BK.hasSword) BK.activeWeapon = "sword";
        else if (item.id === "bow" && BK.hasBow) BK.activeWeapon = "bow";
        syncWeaponsUI();
      };
      row.appendChild(btn);
    });

    const mBtn = BK.rootEl.querySelector("#bk-act-med");
    const sBtn = BK.rootEl.querySelector("#bk-act-stam");
    if (mBtn) { mBtn.classList.toggle("bk-hide", BK.medkits <= 0 || BK.role === "beast"); mBtn.textContent = "🩹 Cura ×" + BK.medkits; }
    if (sBtn) { sBtn.classList.toggle("bk-hide", BK.stamPacks <= 0 || BK.role === "beast"); sBtn.textContent = "⚡ Stam ×" + BK.stamPacks; }
  }

  function toggleCameraView() {
    BK.firstPerson = !BK.firstPerson;
    const btn = BK.rootEl ? BK.rootEl.querySelector("#bk-pro-cam-btn") : null;
    if (btn) btn.textContent = BK.firstPerson ? "👁️ 1ª Persona [F5]" : "🎥 3ª Persona [F5]";
  }
  function toggleCrouch() {
    if (BK.phase !== "PLAYING" || BK.role !== "survivor") return;
    BK.crouching = !BK.crouching;
    const b = BK.rootEl ? BK.rootEl.querySelector("#bk-act-crch") : null;
    if (b) b.classList.toggle("is-on", BK.crouching);
  }
  function toggleFlashlight() {
    if (BK.phase !== "PLAYING" || BK.role !== "survivor") return;
    BK.flashlightOn = !BK.flashlightOn;
    if (BK.flashLight) BK.flashLight.intensity = BK.flashlightOn ? 6.0 : 0;
    const b = BK.rootEl ? BK.rootEl.querySelector("#bk-act-flsh") : null;
    if (b) b.classList.toggle("is-on", BK.flashlightOn);
  }
  function useMedkit() {
    if (BK.phase !== "PLAYING" || BK.role !== "survivor" || !BK.alive || BK.medkits <= 0) return;
    BK.medkits -= 1; BK.hp = BK.maxHp;
    playSfx("chest"); showBkToast("🩹 Botiquín aplicado: Salud 100%.", 2000); syncWeaponsUI();
  }
  function useStaminaPack() {
    if (BK.phase !== "PLAYING" || BK.role !== "survivor" || !BK.alive || BK.stamPacks <= 0) return;
    BK.stamPacks -= 1; BK.stamina = 100; BK.speedBoostT = 45.0;
    playSfx("chest"); showBkToast("⚡ Stamina Rápida activa durante 45s.", 2200); syncWeaponsUI();
  }
  function triggerBeastLunge() {
    if (BK.phase !== "PLAYING" || BK.role !== "beast" || BK.lungeCd > 0) return;
    BK.lungeCd = 10.0; BK.lungeActiveT = 3.2;
    playSfx("roar"); showBkToast("🩸 ¡EMBESTIDA DEPREDADORA ACTIVA!", 1800);
  }
  function placeBeastTrap() {
    if (BK.phase !== "PLAYING" || BK.role !== "beast" || BK.trapCd > 0) return;
    BK.trapCd = 7.5; spawnTrap3D(BK.pos.x, BK.pos.z);
    playSfx("trap"); showBkToast("🪤 Trampa de acero colocada.", 1700);
  }

  function unlockBaseGate(reason) {
    if (BK.baseUnlocked) return;
    BK.baseUnlocked = true;
    if (BK.gateCol) BK.gateCol.active = false;
    playSfx("gate");
    showBkToast("🔓 ¡BASE NORTE ABIERTA! (" + reason + ") ¡Corre por Espadas y Arcos en los baúles!", 4200);
  }

  function openChest(ch) {
    if (!BK.alive || BK.role !== "survivor") return;
    ch.opened = true; playSfx("chest");
    if (ch.kind === "sword") { BK.hasSword = true; BK.activeWeapon = "sword"; showBkToast("⚔️ ¡Equipaste la ESPADA RÚNICA!", 2400); }
    else if (ch.kind === "bow") { BK.hasBow = true; BK.arrows = 30; BK.activeWeapon = "bow"; showBkToast("🏹 ¡Equipaste ARCO COMPUESTO con 30 flechas!", 2400); }
    else if (ch.kind === "rifle") { BK.hasRifle = true; BK.rifleMag = 24; BK.rifleAmmo = 96; BK.activeWeapon = "rifle"; BK.equipAnimT = 0.42; playSfx("reload"); showBkToast("Rifle Tactico equipado [3] (Casquillos + Headshot x2.2)", 2200); } else if (ch.kind === "medkit") { BK.medkits = Math.min(3, BK.medkits + 1); showBkToast("🩹 Botiquín añadido a tu inventario [H].", 2200); }
    else if (ch.kind === "stamina") { BK.stamPacks = Math.min(3, BK.stamPacks + 1); showBkToast("⚡ Stamina Rápida añadida [X].", 2200); }
    syncWeaponsUI();
  }

  function spawnSlashBurst(pos, colHex) {
    if (!BK.scene) return;
    const mat = new THREE.MeshBasicMaterial({ color: colHex, transparent: true, opacity: 0.85, side: THREE.DoubleSide });
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.25, 0.85, 16), mat);
    ring.position.copy(pos); ring.lookAt(BK.camera.position);
    BK.scene.add(ring);
    BK.pings.push({ mesh: ring, mat, x: pos.x, z: pos.z, age: 0, maxAge: 0.28, maxScale: 2.2 });
  }

  function fireArrow3D(origin, dir, fromPlayer, dmg) {
    if (!BK.scene) return;
    const g = new THREE.Group();
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.92, 6), new THREE.MeshBasicMaterial({ color: 0xfef08a })); shaft.rotation.x = Math.PI / 2;
    const tip = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.18, 6), new THREE.MeshBasicMaterial({ color: 0x38bdf8 })); tip.rotation.x = Math.PI / 2; tip.position.z = 0.50;
    g.add(shaft, tip); g.position.copy(origin); g.lookAt(origin.clone().add(dir));
    BK.scene.add(g);
    BK.arrows3D.push({ mesh: g, vel: dir.clone().multiplyScalar(40), dmg: dmg || 78, age: 0, fromPlayer });
  }

  function damageBeast(dmg, pushVec, fromPlayer) {
    if (BK.role === "beast") {
      BK.hp = Math.max(0, BK.hp - dmg); BK.beastHp = BK.hp;
      BK.hurtFlash = 0.28; BK.camShake = 0.25; playSfx("hit");
      if (BK.hp <= 0) finishMatch(false, "DERROTA — LOS SUPERVIVIENTES TE CAZARON", "El escuadrón logró abrir la Base, armarse y abatir a La Bestia.", 150);
      return;
    }
    const bb = BK.beastBot; if (!bb || !bb.alive) return;
    bb.hp = Math.max(0, bb.hp - dmg); BK.beastHp = bb.hp;
    if (pushVec) { bb.pos.x += pushVec.x; bb.pos.z += pushVec.z; resolveCols(bb.pos, 0.82); }
    spawnSlashBurst(bb.pos.clone().add(new THREE.Vector3(0, 1.7, 0)), fromPlayer ? 0x38bdf8 : 0xfacc15);
    playSfx("hit");
    if (bb.hp <= 0) {
      bb.alive = false;
      spawnSlashBurst(bb.pos.clone().add(new THREE.Vector3(0, 1.5, 0)), 0xf97316);
      playSfx("roar");
      finishMatch(true, "🏆 ¡LA BESTIA HA SIDO DERROTADA!", "Cooperaste con el escuadrón, abriste la Base de Armamento y acabaste con la criatura.", 850);
    }
  }

  function damageSurvivorPlayer(dmg) {
    if (!BK.alive || BK.role !== "survivor") return;
    BK.hp = Math.max(0, BK.hp - dmg);
    BK.hurtFlash = 0.35; BK.camShake = 0.34; playSfx("hit");
    if (BK.hp <= 0) {
      BK.alive = false;
      const sb = BK.rootEl ? BK.rootEl.querySelector("#bk-act-spec") : null;
      if (sb) sb.classList.remove("bk-hide");
      showBkToast("☠️ La Bestia te atrapó. Observando a los supervivientes restantes...", 3500);
      checkAllSurvivorsDead();
    }
  }

  function checkAllSurvivorsDead() {
    const aliveCount = BK.bots.filter(b => b.alive).length + (BK.role === "survivor" && BK.alive ? 1 : 0);
    if (aliveCount <= 0) {
      if (BK.role === "beast") finishMatch(true, "🩸 VICTORIA DEPREDADORA", "Cazaste a los 4 supervivientes antes de que pudieran derrotarte.", 750);
      else finishMatch(false, "☠️ TODOS LOS SUPERVIVIENTES CAYERON", "La Bestia dominó el territorio. Regresando al Lobby...", 100);
    }
  }

  function performPlayerAttack() {
    if (BK.phase !== "PLAYING" || !BK.alive || BK.attackCd > 0) return;
    const fwd = new THREE.Vector3();
    BK.camera.getWorldDirection(fwd);

    if (BK.role === "beast") {
      BK.attackCd = 0.52; BK.attackAnimT = 0.35; playSfx("slash");
      BK.bots.forEach(bot => {
        if (!bot.alive) return;
        const d = Math.hypot(bot.pos.x - BK.pos.x, bot.pos.z - BK.pos.z);
        if (d < 3.6) {
          bot.hp = Math.max(0, bot.hp - 44); refreshBotTag(bot);
          spawnSlashBurst(bot.pos.clone().add(new THREE.Vector3(0, 1.1, 0)), 0xef4444);
          playSfx("hit");
          if (bot.hp <= 0) {
            bot.alive = false; bot.mesh.rotation.x = Math.PI * 0.48; refreshBotTag(bot);
            showBkToast("🩸 ¡Atrapaste a " + bot.name + "!", 2200);
            checkAllSurvivorsDead();
          }
        }
      });
      return;
    }

    if (BK.activeWeapon === "none") {
      showBkToast("🔓 Estás desarmado: abre la Base Norte y equipa Espada o Arco en los baúles.", 2200);
      return;
    }

    if (BK.activeWeapon === "sword") {
      BK.attackCd = 0.40; BK.attackAnimT = 0.32; BK.noise = Math.min(100, BK.noise + 28);
      playSfx("slash");
      if (BK.beastBot && BK.beastBot.alive && Math.hypot(BK.beastBot.pos.x - BK.pos.x, BK.beastBot.pos.z - BK.pos.z) < 4.5) {
        damageBeast(84, fwd.clone().setY(0).normalize().multiplyScalar(1.8), true);
        showBkToast("⚔️ ¡Corte Rúnico a La Bestia (-84 HP)!", 1200);
      }
      return;
    }

    if (BK.activeWeapon === "bow") {
      if (BK.arrows <= 0) { showBkToast("🏹 Sin flechas — recarga en el baúl de Arcos de la Base.", 2000); return; }
      BK.attackCd = 0.45; BK.attackAnimT = 0.25; BK.arrows -= 1; BK.noise = Math.min(100, BK.noise + 14);
      playSfx("bow"); syncWeaponsUI();
      const orig = new THREE.Vector3(BK.pos.x, 1.52, BK.pos.z).addScaledVector(fwd, 0.7);
      fireArrow3D(orig, fwd, true, 78);
    }
  }

  // ==================== 10. FLUJO DE PARTIDA Y RADAR TACTICO ====================
  function startRoleReveal() {
    BK.phase = "REVEAL"; BK.revealTimer = 2.8;
    if (BK.rootEl) BK.rootEl.querySelector("#bk-pro-spawn-box").classList.add("bk-hide");
    if (BK.channel) { try { BK.channel.postMessage({ type: "start_sync", uid: PLAYER_UID }); } catch (_) {} }

    const names = [getPlayerName(), "Valkiria", "Sombra", "Ragnar", "Nyx"];
    const pick = Math.floor(Math.random() * names.length);
    BK.role = (pick === 0) ? "beast" : "survivor";
    BK.beastName = names[pick];

    const ban = BK.rootEl.querySelector("#bk-pro-banner");
    const tag = BK.rootEl.querySelector("#bk-ban-tag");
    const tit = BK.rootEl.querySelector("#bk-ban-title");
    const des = BK.rootEl.querySelector("#bk-ban-desc");
    const bts = BK.rootEl.querySelector("#bk-ban-btns");
    bts.innerHTML = ""; ban.classList.remove("bk-hide");
    playSfx("roar");

    if (BK.role === "beast") {
      tag.textContent = "SORTEO AL AZAR // DEPREDADOR"; tag.style.color = "#ef4444";
      tit.textContent = "🩸 ERES LA BESTIA";
      des.textContent = "Escucha las ondas de ruido en el mapa y el radar, coloca trampas [V], embiste [G] y atrapa a los 4 supervivientes antes de que se armen en la Base Norte.";
    } else {
      tag.textContent = "SORTEO AL AZAR // SUPERVIVIENTE"; tag.style.color = "#38bdf8";
      tit.textContent = "🛡️ SOBREVIVE Y ABRE LA BASE";
      des.textContent = "La Bestia es " + BK.beastName + ". Sigue los faroles, escóndete en arbustos [C], activa los 3 interruptores (o el paso secreto) para abrir la Base Norte, equipa Espadas y Arcos y acaba con ella.";
    }
  }

  function startHuntPhase() {
    BK.phase = "PLAYING";
    BK.alive = true; BK.baseUnlocked = false; BK.switchesDone = 0; BK.gateOpenProg = 0;
    BK.hasSword = false; BK.hasBow = false; BK.hasRifle = false; BK.rifleMag = 24; BK.rifleAmmo = 0; BK.arrows = 0; BK.medkits = 0; BK.stamPacks = 0;
    BK.stamina = 100; BK.crouching = false; BK.speedBoostT = 0; BK.trappedT = 0;
    BK.beastHp = BK.beastMaxHp;

    if (BK.role === "beast") { BK.hp = BK.beastMaxHp; BK.maxHp = BK.beastMaxHp; BK.activeWeapon = "claws"; }
    else { BK.hp = 100; BK.maxHp = 100; BK.activeWeapon = "none"; }

    buildHuntTerritory();
    startAmbientWind();

    const r = BK.rootEl;
    r.querySelector("#bk-pro-banner").classList.add("bk-hide");
    r.querySelector("#bk-pro-left").classList.remove("bk-hide");
    r.querySelector("#bk-pro-bottom").classList.remove("bk-hide");
    r.querySelector("#bk-pro-actions").classList.remove("bk-hide");
    r.querySelector("#bk-pro-radar").classList.remove("bk-hide");
    r.querySelector("#bk-pro-beast-wrap").classList.remove("bk-hide");
    r.querySelector("#bk-act-spec").classList.add("bk-hide");

    r.querySelector("#bk-act-crch").classList.toggle("bk-hide", BK.role === "beast");
    r.querySelector("#bk-act-flsh").classList.toggle("bk-hide", BK.role === "beast");
    r.querySelector("#bk-act-lunge").classList.toggle("bk-hide", BK.role !== "beast");
    r.querySelector("#bk-act-trap").classList.toggle("bk-hide", BK.role !== "beast");
    syncWeaponsUI();
  }

  function finishMatch(victory, title, desc, coins) {
    if (BK.phase === "ENDED") return;
    BK.phase = "ENDED";
    if (coins > 0) addBankCoins(coins);
    try { if (document.pointerLockElement) document.exitPointerLock(); } catch (_) {}

    const r = BK.rootEl;
    const ban = r.querySelector("#bk-pro-banner");
    const tag = r.querySelector("#bk-ban-tag");
    const tit = r.querySelector("#bk-ban-title");
    const des = r.querySelector("#bk-ban-desc");
    const bts = r.querySelector("#bk-ban-btns");
    tag.textContent = victory ? "BEASTKILL // VICTORIA" : "BEASTKILL // DERROTA";
    tag.style.color = victory ? "#4ade80" : "#ef4444";
    tit.textContent = title;
    des.textContent = desc + (coins > 0 ? (" (Recompensa: +" + coins + " 🪙)") : "");
    bts.innerHTML = "";

    const bLob = document.createElement("button");
    bLob.style.cssText = "padding:11px 22px;border:none;background:linear-gradient(95deg,#0284c7,#38bdf8);color:#060a14;font-weight:900;font-size:13px;cursor:pointer;";
    bLob.textContent = "🏛️ VOLVER AL LOBBY";
    bLob.onclick = exitToLobby;

    const bRe = document.createElement("button");
    bRe.style.cssText = "padding:11px 18px;border:1px solid #475569;background:#1e293b;color:#f8fafc;font-weight:800;font-size:13px;cursor:pointer;";
    bRe.textContent = "🔄 Jugar Otra Vez (Spawn)";
    bRe.onclick = restartSpawnInsidePro;

    bts.appendChild(bLob); bts.appendChild(bRe);
    ban.classList.remove("bk-hide");
    if (!victory) setTimeout(() => { if (BK.active && BK.phase === "ENDED") exitToLobby(); }, 7500);
  }

  function drawRadar() {
    const cv = BK.rootEl ? BK.rootEl.querySelector("#bk-pro-radar") : null;
    if (!cv || cv.classList.contains("bk-hide")) return;
    const x = cv.getContext("2d"), W = cv.width, C = W * 0.5, sc = (W * 0.44) / HALF;
    x.clearRect(0, 0, W, W);
    x.fillStyle = "rgba(6, 12, 24, 0.85)"; x.beginPath(); x.arc(C, C, C - 1, 0, Math.PI * 2); x.fill();
    x.strokeStyle = "rgba(56, 189, 248, 0.22)"; x.lineWidth = 1;
    x.beginPath(); x.arc(C, C, C * 0.55, 0, Math.PI * 2); x.stroke();

    // Base Norte
    x.fillStyle = BK.baseUnlocked ? "rgba(74, 222, 128, 0.42)" : "rgba(239, 68, 68, 0.35)";
    x.fillRect(C - 13 * sc, C - 35 * sc, 26 * sc, 14 * sc);

    // Interruptores
    BK.switches.forEach(s => {
      x.fillStyle = s.done ? "#4ade80" : "#f59e0b";
      x.beginPath(); x.arc(C + s.x * sc, C + s.z * sc, 3.5, 0, Math.PI * 2); x.fill();
    });

    // Ondas de sonido visibles en radar
    BK.pings.forEach(pg => {
      if (pg.maxAge < 0.8) return;
      x.strokeStyle = "rgba(248, 113, 113, 0.75)"; x.lineWidth = 1.5;
      x.beginPath(); x.arc(C + pg.x * sc, C + pg.z * sc, 4 + (pg.age / pg.maxAge) * 7, 0, Math.PI * 2); x.stroke();
    });

    // Aliados (solo visibles para supervivientes)
    if (BK.role === "survivor") {
      BK.bots.forEach(b => {
        if (!b.alive) return;
        x.fillStyle = "#38bdf8"; x.beginPath(); x.arc(C + b.pos.x * sc, C + b.pos.z * sc, 3, 0, Math.PI * 2); x.fill();
      });
    }

    // Jugador + flecha de orientacion
    const px = C + BK.pos.x * sc, py = C + BK.pos.z * sc;
    x.fillStyle = BK.role === "beast" ? "#ef4444" : "#ffffff";
    x.beginPath(); x.arc(px, py, 3.6, 0, Math.PI * 2); x.fill();
    x.strokeStyle = "#facc15"; x.lineWidth = 1.8;
    x.beginPath(); x.moveTo(px, py); x.lineTo(px - Math.sin(BK.yaw) * 9, py - Math.cos(BK.yaw) * 9); x.stroke();
  }

  // ==================== 11. BUCLE DE RENDERIZADO 3D DEDICADO (60 FPS) ====================
  function updateFPWeapon(dt, speedNow) {
    if (!BK.fpRoot || !BK.playerRig) return;
    const showFP = BK.firstPerson && BK.alive && BK.phase === "PLAYING";
    BK.playerRig.visible = !showFP;

    // Mostrar arma en mano 3a persona
    const pts = BK.playerRig.userData.parts;
    if (pts && pts.swordM && pts.bowM) {
      pts.swordM.visible = (BK.activeWeapon === "sword");
      pts.bowM.visible   = (BK.activeWeapon === "bow");
    }

    if (!showFP || BK.activeWeapon === "none") {
      BK.fpRoot.visible = false;
      return;
    }
    BK.fpRoot.visible = true;
    if (BK.fpSig !== BK.activeWeapon) {
      if (BK.fpModel) BK.fpRoot.remove(BK.fpModel);
      BK.fpModel = BK.activeWeapon === "claws" ? makeBeastClawsFP() : (BK.activeWeapon === "sword" ? makeRunicSword3D() : makeCompositeBow3D());
      BK.fpModel.scale.setScalar(BK.activeWeapon === "claws" ? 0.72 : 0.62);
      BK.fpRoot.add(BK.fpModel);
      BK.fpSig = BK.activeWeapon;
    }

    BK.fpRoot.position.copy(BK.camera.position);
    BK.fpRoot.quaternion.copy(BK.camera.quaternion);
    const swX = Math.cos(BK.stepPhase * 0.5) * (speedNow > 0.4 ? 0.018 : 0.004);
    const swY = Math.abs(Math.sin(BK.stepPhase)) * (speedNow > 0.4 ? 0.018 : 0.004);
    const atk = BK.attackAnimT > 0 ? Math.sin((BK.attackAnimT / 0.34) * Math.PI) : 0;

    if (BK.activeWeapon === "claws") {
      BK.fpModel.position.set(swX, -0.05 - swY, -0.10 - atk * 0.22);
      BK.fpModel.rotation.set(atk * 0.45, 0, 0);
    } else if (BK.activeWeapon === "sword") {
      BK.fpModel.position.set(0.28 + swX - atk * 0.25, -0.22 - swY, -0.45 - atk * 0.16);
      BK.fpModel.rotation.set(-0.25 - atk * 0.85, 0.18 + atk * 0.75, atk * 0.65);
    } else {
      BK.fpModel.position.set(-0.22 + swX, -0.18 - swY, -0.46 + atk * 0.12);
      BK.fpModel.rotation.set(0.05, 0.12, 0);
    }
  }

  function tickLoop(nowMs) {
    if (!BK.active || !BK.renderer) return;
    BK.rafId = requestAnimationFrame(tickLoop);

    const dt = Math.min(0.05, Math.max(0.001, (nowMs - BK.lastTs) / 1000));
    BK.lastTs = nowMs;
    const tSec = nowMs * 0.001;

    // Parpadeo de faroles y braseros + particulas ambientales
    BK.flickerLights.forEach(fl => {
      fl.light.intensity = fl.base * (0.86 + Math.sin(tSec * 7.5 + fl.seed) * 0.14);
      if (fl.flame) fl.flame.scale.setScalar(0.88 + Math.sin(tSec * 12 + fl.seed) * 0.14);
    });
    BK.particles.forEach(pt => {
      pt.mesh.position.y += pt.vy * dt;
      pt.mesh.position.x += Math.sin(tSec + pt.ph) * 0.15 * dt;
      if (pt.mesh.position.y > 7.5) pt.mesh.position.y = 0.4;
    });

    // Movimiento del jugador (Sprint REAL 9.4 m/s + FOV dinamico + articulacion completa)
    let speedNow = 0;
    BK.sprintingNow = false;
    if ((BK.phase === "SPAWN" || (BK.phase === "PLAYING" && BK.alive)) && BK.trappedT <= 0) {
      let ix = 0, iz = 0;
      if (BK.keys.KeyW || BK.keys.ArrowUp) iz += 1;
      if (BK.keys.KeyS || BK.keys.ArrowDown) iz -= 1;
      if (BK.keys.KeyD || BK.keys.ArrowRight) ix += 1;
      if (BK.keys.KeyA || BK.keys.ArrowLeft) ix -= 1;
      if (BK.joy.active) { ix += BK.joy.x; iz -= BK.joy.y; }

      const mag = Math.hypot(ix, iz);
      if (BK.staminaExhausted && BK.stamina >= 22) BK.staminaExhausted = false;

      if (mag > 0.08) {
        ix /= Math.max(1, mag); iz /= Math.max(1, mag);
        const shiftHeld = !!(BK.keys.ShiftLeft || BK.keys.ShiftRight || BK.sprintToggle);
        if (shiftHeld && BK.crouching) {
          BK.crouching = false;
          const cb = BK.rootEl ? BK.rootEl.querySelector("#bk-act-crch") : null;
          if (cb) cb.classList.remove("is-on");
        }
        const canSprint = shiftHeld && !BK.staminaExhausted && BK.stamina > 1 && !BK.crouching;

        let baseSpd = 4.8;
        if (BK.role === "beast" && BK.phase === "PLAYING") {
          baseSpd = BK.lungeActiveT > 0 ? 11.4 : (canSprint ? 9.2 : 7.2);
          if (canSprint) { BK.sprintingNow = true; BK.stamina = Math.max(0, BK.stamina - 16 * dt); }
          else BK.stamina = Math.min(100, BK.stamina + 16 * dt);
        } else if (BK.crouching) {
          baseSpd = 2.8;
          BK.stamina = Math.min(100, BK.stamina + 18 * dt);
        } else if (BK.speedBoostT > 0) {
          baseSpd = shiftHeld ? 11.2 : 8.2;
          BK.sprintingNow = shiftHeld;
          BK.stamina = 100;
        } else if (canSprint) {
          baseSpd = 9.4;
          BK.sprintingNow = true;
          BK.stamina = Math.max(0, BK.stamina - 22 * dt);
          if (BK.stamina <= 0.5) {
            BK.staminaExhausted = true;
            BK.sprintToggle = false;
            const rb = BK.rootEl ? BK.rootEl.querySelector("#bk-act-run") : null;
            if (rb) rb.classList.remove("is-on");
          }
        } else {
          BK.stamina = Math.min(100, BK.stamina + 15 * dt);
        }

        const sinY = Math.sin(BK.yaw), cosY = Math.cos(BK.yaw);
        const wx = (-sinY * iz) + (cosY * ix);
        const wz = (-cosY * iz) + (-sinY * ix);
        BK.pos.x += wx * baseSpd * dt;
        BK.pos.z += wz * baseSpd * dt;
        resolveCols(BK.pos, BK.role === "beast" ? 0.72 : 0.48);
        speedNow = baseSpd;

        const prevStep = Math.floor(BK.stepPhase / Math.PI);
        BK.stepPhase += dt * baseSpd * 1.95;
        if (Math.floor(BK.stepPhase / Math.PI) !== prevStep && !BK.crouching) playSfx("step");
      } else {
        BK.stamina = Math.min(100, BK.stamina + 20 * dt);
      }
    } else if (BK.trappedT > 0) {
      BK.trappedT = Math.max(0, BK.trappedT - dt);
    }

    if (BK.camera) {
      const wantFov = BK.sprintingNow ? 78 : (BK.crouching ? 63 : 68);
      if (Math.abs(BK.camera.fov - wantFov) > 0.08) {
        BK.camera.fov += (wantFov - BK.camera.fov) * Math.min(1, dt * 8.5);
        BK.camera.updateProjectionMatrix();
      }
    }

    if (BK.playerRig) {
      BK.playerRig.position.copy(BK.pos);
      BK.playerRig.rotation.y = BK.yaw + Math.PI;
      BK.playerRig.scale.y = BK.crouching ? 0.80 : 1.0;
      const pts = BK.playerRig.userData.parts;
      if (pts && pts.legL) {
        const isArt = !!(pts.legL.hip && pts.armL && pts.armL.sh);
        if (speedNow > 0.25) {
          const ph = BK.stepPhase;
          const sw = Math.sin(ph) * (BK.sprintingNow ? 0.88 : 0.64);
          if (isArt) {
            pts.legL.hip.rotation.x  = sw;
            pts.legL.knee.rotation.x = Math.max(0, -Math.cos(ph)) * (BK.sprintingNow ? 1.05 : 0.72);
            pts.legR.hip.rotation.x  = -sw;
            pts.legR.knee.rotation.x = Math.max(0, Math.cos(ph)) * (BK.sprintingNow ? 1.05 : 0.72);
            pts.armL.sh.rotation.x   = -sw * (BK.sprintingNow ? 0.82 : 0.56);
            pts.armL.elbow.rotation.x = (BK.sprintingNow ? -0.78 : -0.28) - Math.max(0, -sw) * 0.35;
            pts.armR.sh.rotation.x   = (BK.attackAnimT > 0 ? -1.45 : sw * (BK.sprintingNow ? 0.82 : 0.56));
            pts.armR.elbow.rotation.x = (BK.sprintingNow ? -0.78 : -0.28) - Math.max(0, sw) * 0.35;
            if (pts.upper) pts.upper.rotation.x = BK.sprintingNow ? 0.24 : 0.08;
          } else {
            pts.legL.rotation.x = sw; pts.legR.rotation.x = -sw;
            pts.armL.rotation.x = -sw * 0.55; pts.armR.rotation.x = sw * 0.55 - (BK.attackAnimT > 0 ? 1.2 : 0);
          }
          BK.playerRig.position.y = Math.abs(Math.sin(ph)) * (BK.sprintingNow ? 0.085 : 0.048);
        } else {
          if (isArt) {
            pts.legL.hip.rotation.x *= 0.78; pts.legL.knee.rotation.x *= 0.78;
            pts.legR.hip.rotation.x *= 0.78; pts.legR.knee.rotation.x *= 0.78;
            pts.armL.sh.rotation.x  *= 0.78; pts.armL.elbow.rotation.x *= 0.78;
            pts.armR.sh.rotation.x  = BK.attackAnimT > 0 ? -1.45 : pts.armR.sh.rotation.x * 0.78;
            pts.armR.elbow.rotation.x *= 0.78;
            if (pts.upper) pts.upper.rotation.x *= 0.80;
          } else {
            pts.legL.rotation.x *= 0.80; pts.legR.rotation.x *= 0.80;
            pts.armL.rotation.x *= 0.80; pts.armR.rotation.x *= 0.80;
          }
        }
      }
    }

    // FASE SPAWN
    if (BK.phase === "SPAWN") {
      if (BK.statueRef) BK.statueRef.rotation.y = Math.sin(tSec * 0.6) * 0.35;
      BK.spawnPuppets.forEach(sp => { sp.mesh.position.y = Math.abs(Math.sin(tSec * 2 + sp.phase)) * 0.04; });
      BK.spawnTimer -= dt;
      if (tSec - BK.lastHeartbeat > 1.2) {
        BK.lastHeartbeat = tSec;
        if (BK.channel) { try { BK.channel.postMessage({ type: "presence", uid: PLAYER_UID, name: getPlayerName() }); } catch (_) {} }
      }
      const cdEl = BK.rootEl.querySelector("#bk-pro-cd");
      const rEl  = BK.rootEl.querySelector("#bk-pro-roster");
      const obj  = BK.rootEl.querySelector("#bk-pro-obj");
      if (cdEl) cdEl.textContent = Math.max(0, Math.ceil(BK.spawnTimer)) + "s";
      if (obj)  obj.textContent  = "Emparejamiento en el Santuario · Sorteo de La Bestia en " + Math.max(0, Math.ceil(BK.spawnTimer)) + "s";
      if (rEl) {
        const now = Date.now(), list = [{ name: getPlayerName(), tag: "TÚ" }];
        Object.keys(BK.remotePeers).forEach(u => { if (now - BK.remotePeers[u].ts < 5000 && list.length < 5) list.push({ name: BK.remotePeers[u].name, tag: "ONLINE" }); });
        BK.spawnPuppets.forEach(p => { if (list.length < 5) list.push({ name: p.name, tag: "BOT PRO" }); });
        rEl.innerHTML = list.map(it => `<div class="bk-pro-roster-row"><span>${it.name}</span><span style="color:${it.tag === "TÚ" ? "#38bdf8" : (it.tag === "ONLINE" ? "#4ade80" : "#94a3b8")};font-weight:900;">${it.tag}</span></div>`).join("");
      }
      if (BK.spawnTimer <= 0) startRoleReveal();
    }

    // FASE REVEAL
    if (BK.phase === "REVEAL") {
      BK.revealTimer -= dt;
      if (BK.revealTimer <= 0) startHuntPhase();
    }

    // FASE PLAYING
    if (BK.phase === "PLAYING") {
      if (BK.attackCd > 0) BK.attackCd = Math.max(0, BK.attackCd - dt);
      if (BK.attackAnimT > 0) BK.attackAnimT = Math.max(0, BK.attackAnimT - dt);
      if (BK.lungeCd > 0) BK.lungeCd = Math.max(0, BK.lungeCd - dt);
      if (BK.lungeActiveT > 0) BK.lungeActiveT = Math.max(0, BK.lungeActiveT - dt);
      if (BK.trapCd > 0) BK.trapCd = Math.max(0, BK.trapCd - dt);
      if (BK.speedBoostT > 0) { BK.speedBoostT = Math.max(0, BK.speedBoostT - dt); BK.stamina = 100; }
      if (BK.hurtFlash > 0) BK.hurtFlash = Math.max(0, BK.hurtFlash - dt);
      if (BK.camShake > 0) BK.camShake = Math.max(0, BK.camShake - dt * 1.4);

      // Si murio el jugador superviviente, espectar bots vivos
      if (!BK.alive) {
        const aliveBots = BK.bots.filter(b => b.alive);
        if (aliveBots.length > 0) {
          const tgt = aliveBots[BK.specIdx % aliveBots.length];
          BK.pos.set(tgt.pos.x, 0, tgt.pos.z);
        }
      }

      // Sigilo, ruido y trampas del jugador superviviente
      if (BK.role === "survivor" && BK.alive) {
        BK.hiddenInBush = BK.bushes.some(b => Math.hypot(BK.pos.x - b.x, BK.pos.z - b.z) < b.rad) && (BK.crouching || speedNow < 0.2);
        const tgtN = BK.hiddenInBush ? 0 : (BK.crouching ? speedNow * 4 : speedNow * 13.5);
        BK.noise = Math.max(0, Math.min(100, BK.noise + (tgtN - BK.noise) * Math.min(1, dt * 4.5)));
        if (BK.noise > 56 && tSec - BK.lastPingT > 1.35) { BK.lastPingT = tSec; emitSoundPing(BK.pos.x, BK.pos.z, BK.noise / 100, 0xfacc15); }
        BK.traps.forEach(tr => {
          if (tr.active && Math.hypot(BK.pos.x - tr.x, BK.pos.z - tr.z) < 0.92) {
            tr.active = false; tr.mesh.visible = false; BK.trappedT = 2.6;
            damageSurvivorPlayer(16); playSfx("trap"); emitSoundPing(BK.pos.x, BK.pos.z, 1.0, 0xef4444);
            showBkToast("🪤 ¡Caíste en una trampa de acero! Inmovilizado 2.6s.", 2600);
          }
        });
      }

      // Animar porton de la Base, orbes de interruptores y tapas/miniaturas de baules
      if (BK.baseUnlocked && BK.gateOpenProg < 1 && BK.gateLeft && BK.gateRight) {
        BK.gateOpenProg = Math.min(1, BK.gateOpenProg + dt * 0.72);
        BK.gateLeft.position.x = -1.6 - BK.gateOpenProg * 3.2;
        BK.gateRight.position.x = 1.6 + BK.gateOpenProg * 3.2;
      }
      BK.switches.forEach(sw => { if (sw.orb) sw.orb.rotation.y += dt * 2.2; });
      BK.chests.forEach(ch => {
        if (ch.opened && ch.openProg < 1) { ch.openProg = Math.min(1, ch.openProg + dt * 3.5); ch.lidPivot.rotation.x = -ch.openProg * 1.38; }
        if (ch.floatProp) { ch.floatProp.rotation.y = tSec * 1.4; ch.floatProp.position.y = 1.45 + Math.sin(tSec * 2.5) * 0.08; }
      });

      // Interacciones [E]
      let pTxt = null, pFn = null;
      if (BK.role === "survivor" && BK.alive) {
        for (let i = 0; i < BK.switches.length; i++) {
          const sw = BK.switches[i];
          if (!sw.done && Math.hypot(BK.pos.x - sw.x, BK.pos.z - sw.z) < 3.2) {
            pTxt = "[E] Activar " + sw.name;
            pFn = () => {
              sw.done = true; sw.ledMat.color.setHex(0x22c55e); sw.beamMat.color.setHex(0x22c55e); sw.light.color.setHex(0x22c55e);
              BK.switchesDone += 1; playSfx("switch"); emitSoundPing(sw.x, sw.z, 0.95, 0x38bdf8);
              showBkToast("⚡ Interruptor " + BK.switchesDone + "/3 activado (" + sw.name + ").", 2400);
              if (BK.switchesDone >= 3) unlockBaseGate("3/3 Interruptores");
            };
            break;
          }
        }
        if (!pTxt && BK.secretCol && BK.secretCol.active && Math.hypot(BK.pos.x - (-13.8), BK.pos.z - (-27.1)) < 3.0) {
          pTxt = "[E] Forzar Camino Secreto a la Base";
          pFn = () => { BK.secretCol.active = false; if (BK.secretMesh) BK.secretMesh.visible = false; unlockBaseGate("Camino Secreto descubierto"); };
        }
        if (!pTxt) {
          for (let i = 0; i < BK.chests.length; i++) {
            const ch = BK.chests[i];
            if (Math.hypot(BK.pos.x - ch.x, BK.pos.z - ch.z) < 2.9) { pTxt = "[E] Abrir " + ch.label; pFn = () => openChest(ch); break; }
          }
        }
      }
      BK.promptFn = pFn;
      const prEl = BK.rootEl.querySelector("#bk-pro-prompt");
      if (prEl) { prEl.classList.toggle("bk-hide", !pTxt); if (pTxt) prEl.textContent = pTxt; }

      // Flechas 3D en vuelo
      for (let i = BK.arrows3D.length - 1; i >= 0; i--) {
        const ar = BK.arrows3D[i]; ar.age += dt; ar.vel.y -= 5.8 * dt;
        ar.mesh.position.addScaledVector(ar.vel, dt);
        let hit = isBlocked(ar.mesh.position.x, ar.mesh.position.z, 0.14) || ar.mesh.position.y < 0.06;
        if (!hit) {
          const bPos = BK.role === "beast" ? BK.pos : (BK.beastBot && BK.beastBot.alive ? BK.beastBot.pos : null);
          if (bPos && Math.hypot(ar.mesh.position.x - bPos.x, ar.mesh.position.z - bPos.z) < 1.25 && ar.mesh.position.y < 2.8) {
            damageBeast(ar.mesh.position.y > 2.0 ? Math.round(ar.dmg * 1.55) : ar.dmg, ar.vel.clone().setY(0).normalize().multiplyScalar(0.65), ar.fromPlayer);
            hit = true;
          }
        }
        if (hit || ar.age > 2.2) { BK.scene.remove(ar.mesh); BK.arrows3D.splice(i, 1); }
      }

      // Ondas de sonido y chispas
      for (let i = BK.pings.length - 1; i >= 0; i--) {
        const pg = BK.pings[i]; pg.age += dt; const k = pg.age / pg.maxAge;
        pg.mesh.scale.setScalar(1 + k * pg.maxScale);
        pg.mat.opacity = (1 - k) * (BK.role === "beast" ? 0.90 : 0.55);
        if (pg.age >= pg.maxAge) { BK.scene.remove(pg.mesh); pg.mat.dispose(); BK.pings.splice(i, 1); }
      }

      // IA HUMANA CON PERSONALIDAD REAL (cero vueltas en circulos, sprint con stamina, saltos, escaneo de cabeza e interaccion)
      const beastPos = BK.role === "beast" ? BK.pos : (BK.beastBot && BK.beastBot.alive ? BK.beastBot.pos : null);
      BK.bots.forEach((bot, idx) => {
        if (!bot.alive) return;
        if (bot.trappedT > 0) { bot.trappedT = Math.max(0, bot.trappedT - dt); return; }
        if (bot.attackCd > 0) bot.attackCd -= dt;
        if (bot.attackAnimT > 0) bot.attackAnimT = Math.max(0, bot.attackAnimT - dt);
        if (bot.pingCd > 0) bot.pingCd -= dt;
        if (bot.vx === undefined) {
          bot.vx = 0; bot.vz = 0; bot.vy = 0; bot.stamina = 100;
          bot.stuckT = 0; bot.lastCheckPos = bot.pos.clone();
          bot.interactT = 0; bot.interactTarget = null;
          bot.strafeDir = idx % 2 === 0 ? 1 : -1; bot.strafeSwitchT = 1.5 + idx * 0.4;
          bot.scanTimer = 1.2 + idx * 0.6; bot.scanTargetYaw = 0;
          bot.sprintWantT = 2.0; bot.pauseT = 0;
          bot.animState = { baseScale: (bot.spec && bot.spec.features && bot.spec.features.indexOf("kid_scale") !== -1) ? 0.84 : 1.0 };
        }

        // Trampas en el suelo
        BK.traps.forEach(tr => {
          if (tr.active && Math.hypot(bot.pos.x - tr.x, bot.pos.z - tr.z) < 0.90) {
            tr.active = false; tr.mesh.visible = false; bot.trappedT = 2.4; bot.hp = Math.max(1, bot.hp - 14);
            if (window.ThraxBotsPro) window.ThraxBotsPro.refreshBotTag(bot);
            else refreshBotTag(bot);
            emitSoundPing(bot.pos.x, bot.pos.z, 1.0, 0xef4444);
          }
        });

        const dB = beastPos ? Math.hypot(beastPos.x - bot.pos.x, beastPos.z - bot.pos.z) : 999;
        let gx = bot.pos.x, gz = bot.pos.z, wantSpd = 0, wantMove = false;
        let faceYaw = bot.mesh.rotation.y, isInteracting = false, isSprinting = false;
        bot.hidden = false;

        // Cambio natural de direccion de strafe como jugador humano
        bot.strafeSwitchT -= dt;
        if (bot.strafeSwitchT <= 0) {
          bot.strafeDir *= -1;
          bot.strafeSwitchT = 1.6 + Math.random() * 2.2;
        }
        bot.scanTimer -= dt;
        if (bot.scanTimer <= 0) {
          bot.scanTargetYaw = (Math.random() - 0.5) * 1.05;
          bot.scanTimer = 1.4 + Math.random() * 2.1;
        }

        // Si esta interactuando con una consola o baul (0.85s natural de pie frente al objeto)
        if (bot.interactT > 0) {
          bot.interactT -= dt;
          isInteracting = true;
          if (bot.interactTarget) faceYaw = Math.atan2(bot.interactTarget.x - bot.pos.x, bot.interactTarget.z - bot.pos.z);
          if (bot.interactT <= 0 && bot.interactTarget) {
            const it = bot.interactTarget;
            if (it.kind === "switch" && !it.ref.done) {
              const sw = it.ref;
              sw.done = true; sw.ledMat.color.setHex(0x22c55e); sw.beamMat.color.setHex(0x22c55e); sw.light.color.setHex(0x22c55e);
              BK.switchesDone += 1; playSfx("switch"); emitSoundPing(sw.x, sw.z, 0.95, 0x38bdf8);
              showBkToast(bot.name + " activó " + sw.name + " (" + BK.switchesDone + "/3).", 2200);
              if (BK.switchesDone >= 3) unlockBaseGate("3/3 Interruptores");
            } else if (it.kind === "chest" && !bot.weapon) {
              it.ref.opened = true;
              bot.weapon = (idx % 2 === 0) ? "sword" : "bow";
              bot.hp = Math.min(bot.maxHp, bot.hp + 45);
              const ptsW = bot.mesh.userData.parts;
              if (ptsW) { if (ptsW.swordM) ptsW.swordM.visible = bot.weapon === "sword"; if (ptsW.bowM) ptsW.bowM.visible = bot.weapon === "bow"; }
              if (window.ThraxBotsPro) window.ThraxBotsPro.refreshBotTag(bot); else refreshBotTag(bot);
              showBkToast(bot.name + " equipó " + (bot.weapon === "sword" ? "Espada Rúnica" : "Arco Compuesto") + " en la Base.", 2000);
            }
            bot.interactTarget = null;
          }
        } else if (BK.baseUnlocked && !bot.weapon) {
          // Ir a un punto despejado delante del baul (nunca dentro de su colision)
          const ch = BK.chests[idx % BK.chests.length];
          gx = ch.x; gz = ch.z + 2.2;
          const dc = Math.hypot(bot.pos.x - ch.x, bot.pos.z - ch.z);
          if (dc < 3.1) {
            bot.interactT = 0.75; bot.interactTarget = { kind: "chest", ref: ch, x: ch.x, z: ch.z };
          } else {
            wantMove = true; isSprinting = bot.stamina > 25; wantSpd = isSprinting ? 8.2 : 5.4;
          }
        } else if (bot.weapon && beastPos) {
          // Combate humano contra La Bestia: kiting, strafing, saltos evasivos y disparo medido
          const dxB = beastPos.x - bot.pos.x, dzB = beastPos.z - bot.pos.z;
          const invD = 1 / Math.max(0.01, dB);
          faceYaw = Math.atan2(dxB, dzB);
          if (bot.weapon === "bow") {
            const radPush = dB < 11 ? -1.0 : (dB > 19 ? 0.9 : 0.0);
            gx = bot.pos.x + (dxB * invD * radPush - dzB * invD * bot.strafeDir * 0.85) * 6.0;
            gz = bot.pos.z + (dzB * invD * radPush + dxB * invD * bot.strafeDir * 0.85) * 6.0;
            isSprinting = dB < 10 && bot.stamina > 20;
            wantSpd = isSprinting ? 8.4 : 5.4; wantMove = true;
            if (dB < 7.5 && bot.pos.y <= 0.05 && Math.random() < dt * 1.4) bot.vy = 8.4;
          } else {
            if (dB > 2.6) {
              gx = beastPos.x - dzB * invD * bot.strafeDir * 1.4;
              gz = beastPos.z + dxB * invD * bot.strafeDir * 1.4;
              isSprinting = dB > 7 && bot.stamina > 25;
              wantSpd = isSprinting ? 8.6 : 5.8; wantMove = true;
            }
          }
          if (bot.attackCd <= 0) {
            if (bot.weapon === "sword" && dB < 3.6) {
              bot.attackCd = 0.70; bot.attackAnimT = 0.36;
              damageBeast(52, new THREE.Vector3(), false); playSfx("slash");
            } else if (bot.weapon === "bow" && dB < 28 && hasLOS(bot.pos.x, bot.pos.z, beastPos.x, beastPos.z)) {
              bot.attackCd = 1.08; bot.attackAnimT = 0.28;
              fireArrow3D(new THREE.Vector3(bot.pos.x, 1.48, bot.pos.z), new THREE.Vector3(dxB, 0.32, dzB).normalize(), false, 48);
              playSfx("bow");
            }
          }
        } else {
          // Supervivencia: huir con sprint + sigilo en arbustos o ir al interruptor mas cercano
          if (dB < 16 && bot.roleAI !== "distract") {
            const bush = BK.bushes.find(b => Math.hypot(b.x - bot.pos.x, b.z - bot.pos.z) < 10.5 && Math.hypot(b.x - beastPos.x, b.z - beastPos.z) > 8.5);
            if (bush && Math.hypot(bush.x - bot.pos.x, bush.z - bot.pos.z) < 1.9) {
              bot.hidden = true; wantMove = false;
              faceYaw = Math.atan2(beastPos.x - bot.pos.x, beastPos.z - bot.pos.z);
            } else if (bush) {
              gx = bush.x; gz = bush.z; isSprinting = bot.stamina > 18; wantSpd = isSprinting ? 8.8 : 5.6; wantMove = true;
            } else {
              const awayX = (bot.pos.x - beastPos.x) / Math.max(0.1, dB);
              const awayZ = (bot.pos.z - beastPos.z) / Math.max(0.1, dB);
              gx = bot.pos.x + (awayX - awayZ * bot.strafeDir * 0.35) * 14;
              gz = bot.pos.z + (awayZ + awayX * bot.strafeDir * 0.35) * 14;
              isSprinting = bot.stamina > 15; wantSpd = isSprinting ? 9.0 : 5.6; wantMove = true;
              if (dB < 6.5 && bot.pos.y <= 0.05 && Math.random() < dt * 1.2) bot.vy = 8.2;
            }
          } else {
            // Elegir interruptor pendiente mas cercano (punto despejado a 2.1m del generador)
            let bestSw = null, bestSwD = 9999;
            BK.switches.forEach(s => {
              if (s.done) return;
              const sd = Math.hypot(s.x - bot.pos.x, s.z - bot.pos.z);
              if (sd < bestSwD) { bestSwD = sd; bestSw = s; }
            });
            if (bestSw) {
              if (bestSwD < 2.95) {
                bot.interactT = 0.85; bot.interactTarget = { kind: "switch", ref: bestSw, x: bestSw.x, z: bestSw.z };
              } else {
                const vxS = (bot.pos.x - bestSw.x) / Math.max(0.1, bestSwD);
                const vzS = (bot.pos.z - bestSw.z) / Math.max(0.1, bestSwD);
                gx = bestSw.x + vxS * 1.95; gz = bestSw.z + vzS * 1.95;
                bot.sprintWantT -= dt;
                if (bot.sprintWantT <= -2.0) bot.sprintWantT = 2.4 + Math.random() * 2.2;
                isSprinting = bot.sprintWantT > 0 && bot.stamina > 28 && bestSwD > 8;
                wantSpd = isSprinting ? 8.4 : 5.2; wantMove = true;
              }
            } else if (BK.role === "survivor" && BK.alive) {
              // Si no hay switches libres, reagruparse tacticamente cerca del jugador
              const dp = Math.hypot(BK.pos.x - bot.pos.x, BK.pos.z - bot.pos.z);
              if (dp > 8.5) {
                gx = BK.pos.x + bot.strafeDir * 3.5; gz = BK.pos.z + 3.0;
                wantSpd = dp > 18 ? 7.8 : 5.0; isSprinting = dp > 18 && bot.stamina > 30; wantMove = true;
              }
            }
          }
        }

        // Gestion real de stamina por usuario
        if (isSprinting && wantMove) bot.stamina = Math.max(0, bot.stamina - 18 * dt);
        else bot.stamina = Math.min(100, bot.stamina + 16 * dt);

        // Movimiento con navegacion en abanico de 7 rayos + desbloqueo por salto
        let targetVx = 0, targetVz = 0;
        if (wantMove && wantSpd > 0.1) {
          const [sx, sz, tight] = smartSteerHuman(bot, gx - bot.pos.x, gz - bot.pos.z, 0.56);
          targetVx = sx * wantSpd; targetVz = sz * wantSpd;
          if (!bot.weapon || dB > 18) faceYaw = Math.atan2(sx, sz);
          if (tight && bot.pos.y <= 0.05 && Math.random() < dt * 1.6) bot.vy = 8.4;
        }

        // Separacion natural entre companeros y el jugador
        BK.bots.forEach((o, oi) => {
          if (oi === idx || !o.alive) return;
          const sdx = bot.pos.x - o.pos.x, sdz = bot.pos.z - o.pos.z, sd = Math.hypot(sdx, sdz);
          if (sd > 0.01 && sd < 2.0) { const f = (2.0 - sd) * 2.6; targetVx += (sdx / sd) * f; targetVz += (sdz / sd) * f; }
        });
        if (BK.role === "survivor" && BK.alive) {
          const pdx = bot.pos.x - BK.pos.x, pdz = bot.pos.z - BK.pos.z, pd = Math.hypot(pdx, pdz);
          if (pd > 0.01 && pd < 1.75) { const f = (1.75 - pd) * 2.4; targetVx += (pdx / pd) * f; targetVz += (pdz / pd) * f; }
        }

        const acc = Math.min(1, dt * 9.0);
        bot.vx += (targetVx - bot.vx) * acc;
        bot.vz += (targetVz - bot.vz) * acc;
        bot.pos.x += bot.vx * dt; bot.pos.z += bot.vz * dt;
        resolveCols(bot.pos, 0.52);

        // Fisica vertical (saltos reales de los usuarios)
        if (bot.pos.y > 0 || bot.vy > 0) {
          bot.vy -= 22.0 * dt;
          bot.pos.y = Math.max(0, bot.pos.y + bot.vy * dt);
          if (bot.pos.y === 0) bot.vy = 0;
        }

        // Antiatasco limpio: invierte sesgo y salta si progreso < 0.4m en 0.8s
        const realSpd = Math.hypot(bot.vx, bot.vz);
        if (wantMove && wantSpd > 1.5) {
          bot.stuckT += dt;
          if (bot.stuckT > 0.80) {
            if (bot.pos.distanceTo(bot.lastCheckPos) < 0.45) {
              bot.avoidSign = -(bot.avoidSign || 1);
              if (bot.pos.y <= 0.05) bot.vy = 8.0;
            }
            bot.lastCheckPos.copy(bot.pos); bot.stuckT = 0;
          }
        } else { bot.stuckT = 0; }

        bot.mesh.rotation.y = lerpAngle(bot.mesh.rotation.y, faceYaw, Math.min(1, dt * 10.5));
        bot.mesh.position.set(bot.pos.x, bot.pos.y, bot.pos.z);

        // Animacion realista 3D (pasos suaves, sprint, sigilo, interaccion, salto y escaneo de cabeza)
        let headLook = bot.scanTargetYaw * (wantMove ? 0.45 : 0.90);
        if (beastPos && dB < 24) {
          let rel = ((Math.atan2(beastPos.x - bot.pos.x, beastPos.z - bot.pos.z) - bot.mesh.rotation.y + Math.PI) % (Math.PI * 2)) - Math.PI;
          if (rel < -Math.PI) rel += Math.PI * 2;
          headLook = Math.max(-0.82, Math.min(0.82, rel));
        }
        const atkSwing = bot.attackAnimT > 0 ? Math.sin((bot.attackAnimT / 0.36) * Math.PI) : 0;
        if (window.ThraxBody3D) {
          bot.animState.speed = realSpd;
          bot.animState.crouching = !!bot.hidden;
          bot.animState.inAir = bot.pos.y > 0.12;
          bot.animState.baseY = bot.pos.y;
          bot.animState.interacting = isInteracting;
          bot.animState.weapon = bot.weapon || "";
          bot.animState.atkSwing = atkSwing;
          bot.animState.headYaw = headLook;
          window.ThraxBody3D.animateHuman(bot.mesh, bot.animState, dt, tSec);
        }

        if (realSpd > 6.2 && bot.pingCd <= 0) { bot.pingCd = 2.4; emitSoundPing(bot.pos.x, bot.pos.z, 0.72, 0xfacc15); }
        if (bot.dog) {
          const d = bot.dog; if (d.biteCd > 0) d.biteCd -= dt;
          const chaseB = (beastPos && Math.hypot(beastPos.x - bot.pos.x, beastPos.z - bot.pos.z) < 20);
          const tx = chaseB ? beastPos.x : (bot.pos.x + 1.15), tz = chaseB ? beastPos.z : (bot.pos.z + 0.85);
          const ddx = tx - d.pos.x, ddz = tz - d.pos.z, dd = Math.hypot(ddx, ddz);
          if (dd > (chaseB ? 1.5 : 0.65)) {
            const ds = chaseB ? 8.6 : Math.min(6.6, dd * 2.6);
            d.pos.x += (ddx / dd) * ds * dt; d.pos.z += (ddz / dd) * ds * dt; resolveCols(d.pos, 0.35);
            d.mesh.rotation.y = lerpAngle(d.mesh.rotation.y, Math.atan2(ddx, ddz), Math.min(1, dt * 12));
            d.phase += dt * ds * 3.2;
            const dp = d.mesh.userData.parts;
            if (dp) { dp.legs.forEach((lg, li) => { lg.rotation.x = Math.sin(d.phase + (li % 2) * Math.PI) * 0.7; }); dp.tail.rotation.z = Math.sin(tSec * 12) * 0.4; }
          } else if (chaseB && d.biteCd <= 0) {
            d.biteCd = 1.35; playSfx("bark"); damageBeast(26, new THREE.Vector3(), false);
            showBkToast("Max (perro de Willy) mordió a La Bestia (-26 HP)", 1200);
          }
          d.mesh.position.copy(d.pos);
        }
      });

      // IA de La Bestia (cuando es controlada por bot)
      if (BK.beastBot && BK.beastBot.alive) {
        const bb = BK.beastBot;
        if (bb.attackCd > 0) bb.attackCd -= dt;
        if (bb.attackAnimT > 0) bb.attackAnimT = Math.max(0, bb.attackAnimT - dt);
        if (bb.trapCd > 0) bb.trapCd -= dt;
        if (bb.roarCd > 0) bb.roarCd -= dt;

        const targets = [];
        if (BK.role === "survivor" && BK.alive) {
          const dp = Math.hypot(BK.pos.x - bb.pos.x, BK.pos.z - bb.pos.z);
          const vis = (!BK.hiddenInBush || dp < 3.2) && dp < (BK.flashlightOn ? 26 : 17) && hasLOS(bb.pos.x, bb.pos.z, BK.pos.x, BK.pos.z);
          if (vis || (BK.noise > 48 && dp < 30)) targets.push({ isP: true, pos: BK.pos, d: dp });
        }
        BK.bots.forEach(bot => {
          if (!bot.alive) return;
          const db = Math.hypot(bot.pos.x - bb.pos.x, bot.pos.z - bb.pos.z);
          if ((!bot.hidden || db < 3.2) && db < 24 && hasLOS(bb.pos.x, bb.pos.z, bot.pos.x, bot.pos.z)) targets.push({ isP: false, bot, pos: bot.pos, d: db });
        });
        targets.sort((a, b) => a.d - b.d);

        const patrols = [[-25, -3], [25, -6], [0, 5], [-12, 22], [12, 20], [0, -16]];
        let tx = 0, tz = 0, spd = bb.speed;
        if (targets.length > 0) {
          const prey = targets[0]; tx = prey.pos.x; tz = prey.pos.z; spd = 7.1;
          if (bb.roarCd <= 0 && prey.d < 16) { bb.roarCd = 13; playSfx("roar"); }
          if (prey.d < 2.5 && bb.attackCd <= 0) {
            bb.attackCd = 0.85; bb.attackAnimT = 0.42; playSfx("slash");
            if (prey.isP) damageSurvivorPlayer(34);
            else {
              prey.bot.hp = Math.max(0, prey.bot.hp - 34); refreshBotTag(prey.bot);
              if (prey.bot.hp <= 0) { prey.bot.alive = false; prey.bot.mesh.rotation.x = Math.PI * 0.48; refreshBotTag(prey.bot); showBkToast("☠️ La Bestia atrapó a " + prey.bot.name + ".", 2200); checkAllSurvivorsDead(); }
            }
          }
        } else if (bb.investigatePos && bb.investigateT > 0) {
          bb.investigateT -= dt; tx = bb.investigatePos.x; tz = bb.investigatePos.z; spd = 6.3;
          if (Math.hypot(tx - bb.pos.x, tz - bb.pos.z) < 2.4) bb.investigateT = 0;
        } else {
          const wp = patrols[bb.patrolIdx % patrols.length]; tx = wp[0]; tz = wp[1]; spd = 5.3;
          if (Math.hypot(tx - bb.pos.x, tz - bb.pos.z) < 2.8) bb.patrolIdx += 1;
        }
        if (bb.trapCd <= 0 && BK.traps.length < 8) { bb.trapCd = 14.0; spawnTrap3D(bb.pos.x, bb.pos.z); }

        const dx = tx - bb.pos.x, dz = tz - bb.pos.z, dl = Math.hypot(dx, dz) || 1;
        if (dl > 1.6) {
          const [sx, sz] = steer(bb, dx / dl, dz / dl);
          bb.pos.x += sx * spd * dt; bb.pos.z += sz * spd * dt; resolveCols(bb.pos, 0.80);
          bb.mesh.rotation.y = Math.atan2(sx, sz); bb.phase += dt * spd * 1.85;
          const pts = bb.mesh.userData.parts;
          if (pts) {
            const w = Math.sin(bb.phase) * 0.72;
            const atk = bb.attackAnimT > 0 ? Math.sin((bb.attackAnimT / 0.42) * Math.PI) * 1.3 : 0;
            pts.legL.rotation.x = w; pts.legR.rotation.x = -w;
            pts.armL.rotation.x = -0.85 - w * 0.4 - atk; pts.armR.rotation.x = -0.85 + w * 0.4 - atk;
            pts.upper.rotation.x = 0.26 + Math.abs(w) * 0.08 + atk * 0.2;
          }
        }
        bb.mesh.position.copy(bb.pos);

        // Latido cardiaco y viñeta de peligro por cercania
        if (BK.role === "survivor" && BK.alive) {
          const dp = Math.hypot(bb.pos.x - BK.pos.x, bb.pos.z - BK.pos.z);
          if (dp < 17) {
            BK.heartT -= dt;
            if (BK.heartT <= 0) { BK.heartT = Math.max(0.32, (dp / 17) * 0.95); playSfx("heart"); }
          }
          const vig = BK.rootEl.querySelector("#bk-pro-vignette");
          const danger = dp < 17 ? Math.min(0.78, (1 - dp / 17) * 0.85) : 0;
          const totalRed = Math.max(danger, BK.hurtFlash * 1.8);
          if (vig) vig.style.boxShadow = "inset 0 0 130px rgba(220, 38, 38, " + Math.min(0.85, totalRed).toFixed(2) + ")";
        }
      }

      // Actualizar HUD de partida
      const r = BK.rootEl;
      const aliveSurvs = BK.bots.filter(b => b.alive).length + (BK.role === "survivor" && BK.alive ? 1 : 0);
      r.querySelector("#bk-pro-surv-cnt").textContent = "Supervivientes vivos: " + aliveSurvs + " / 4";
      r.querySelector("#bk-pro-beast-hp").textContent = Math.ceil(BK.beastHp) + " / " + BK.beastMaxHp;
      r.querySelector("#bk-pro-beast-fill").style.width = Math.max(0, (BK.beastHp / BK.beastMaxHp) * 100) + "%";
      r.querySelector("#bk-pro-hp-txt").textContent = Math.ceil(BK.hp) + " / " + BK.maxHp;
      r.querySelector("#bk-pro-hp-bar").style.width = Math.max(0, (BK.hp / BK.maxHp) * 100) + "%";
      r.querySelector("#bk-pro-st-txt").textContent = (BK.sprintingNow ? "CORRIENDO · " : (BK.staminaExhausted ? "AGOTADO · " : "")) + Math.round(BK.stamina) + "%";
      r.querySelector("#bk-pro-st-bar").style.width = Math.round(BK.stamina) + "%";

      if (BK.role === "beast") {
        r.querySelector("#bk-pro-role").textContent = "BEASTKILL // ROL: LA BESTIA";
        r.querySelector("#bk-pro-obj").textContent  = BK.baseUnlocked ? "¡LA BASE ESTÁ ABIERTA! Caza a los supervivientes." : ("Caza a los supervivientes (" + aliveSurvs + " vivos) · Interruptores: " + BK.switchesDone + "/3");
        r.querySelector("#bk-pro-st-lbl").textContent = BK.lungeActiveT > 0 ? "🩸 EMBESTIDA ACTIVA" : "EMBESTIDA [G]";
        r.querySelector("#bk-pro-noise-pct").textContent = BK.lungeCd > 0 ? (Math.ceil(BK.lungeCd) + "s") : "LISTA";
        r.querySelector("#bk-pro-noise-fill").style.width = (BK.lungeCd > 0 ? Math.max(0, 100 - (BK.lungeCd / 10) * 100) : 100) + "%";
      } else {
        r.querySelector("#bk-pro-role").textContent = "BEASTKILL // SUPERVIVIENTE · BESTIA: " + BK.beastName.toUpperCase();
        r.querySelector("#bk-pro-obj").textContent  = !BK.baseUnlocked
          ? ("Activa los interruptores (" + BK.switchesDone + "/3) o fuerza el Camino Secreto Oeste para abrir la Base.")
          : ((!BK.hasSword && !BK.hasBow) ? "¡BASE NORTE ABIERTA! Abre los baúles por Espada y Arco." : "¡Armado! Coopera con los bots y derrota a La Bestia.");
        r.querySelector("#bk-pro-st-lbl").textContent = BK.hiddenInBush ? "🌿 OCULTO EN ARBUSTO" : (BK.crouching ? "🥷 SIGILO ACTIVO" : "NIVEL DE RUIDO");
        r.querySelector("#bk-pro-noise-pct").textContent = Math.round(BK.noise) + "%";
        r.querySelector("#bk-pro-noise-fill").style.width = Math.round(BK.noise) + "%";
      }
      drawRadar();
    }

    // Posicionar camara 1a / 3a Persona con colision suave contra muros
    const eyeH = (BK.role === "beast" && BK.phase === "PLAYING") ? 2.25 : (BK.crouching ? 1.15 : 1.62);
    const sx = BK.camShake > 0 ? (Math.random() - 0.5) * BK.camShake * 0.25 : 0;
    const sy = BK.camShake > 0 ? (Math.random() - 0.5) * BK.camShake * 0.25 : 0;

    if (BK.firstPerson && BK.alive) {
      BK.camera.position.set(BK.pos.x + sx, eyeH + sy, BK.pos.z);
      BK.camera.rotation.order = "YXZ";
      BK.camera.rotation.set(BK.pitch, BK.yaw, 0);
    } else {
      const dist = (BK.role === "beast" && BK.phase === "PLAYING") ? 6.2 : 4.8;
      const sinY = Math.sin(BK.yaw), cosY = Math.cos(BK.yaw);
      const backX = sinY, backZ = cosY;
      let effDist = dist;
      for (let d = 1.2; d <= dist; d += 0.45) {
        if (isBlocked(BK.pos.x + backX * d, BK.pos.z + backZ * d, 0.25)) { effDist = Math.max(1.2, d - 0.35); break; }
      }
      const camH = eyeH + 1.05 - Math.sin(BK.pitch) * effDist * 0.55;
      BK.camera.position.set(BK.pos.x + backX * effDist + sx, Math.max(0.85, camH) + sy, BK.pos.z + backZ * effDist);
      BK.camera.lookAt(BK.pos.x - sinY * 3.5, eyeH + Math.sin(BK.pitch) * 3.0, BK.pos.z - cosY * 3.5);
    }

    // Linterna del superviviente siguiendo la mirada
    if (BK.flashLight && BK.flashTarget) {
      const fwd = new THREE.Vector3(); BK.camera.getWorldDirection(fwd);
      BK.flashLight.position.set(BK.pos.x, eyeH, BK.pos.z);
      BK.flashTarget.position.set(BK.pos.x + fwd.x * 16, Math.max(0.15, eyeH + (fwd.y - 0.12) * 16), BK.pos.z + fwd.z * 16);
    }

    updateFPWeapon(dt, speedNow);
    BK.renderer.render(BK.scene, BK.camera);
  }

  // ==================== 12. EVENTOS, ARRANQUE Y SALIDA AL LOBBY ====================
  function onKeyDown(e) {
    if (!BK.active) return;
    const tag = (document.activeElement && document.activeElement.tagName || "").toLowerCase();
    if (tag === "input" || tag === "textarea") return;
    BK.keys[e.code] = true;
    if (e.code === "F5") { e.preventDefault(); toggleCameraView(); }
    else if (e.code === "KeyE" && BK.promptFn) { e.preventDefault(); BK.promptFn(); }
    else if (e.code === "KeyC" || e.code === "ControlLeft") toggleCrouch();
    else if (e.code === "KeyF") toggleFlashlight();
    else if (e.code === "KeyH") useMedkit();
    else if (e.code === "KeyX") useStaminaPack();
    else if (e.code === "KeyG") triggerBeastLunge();
    else if (e.code === "KeyV") placeBeastTrap();
    else if (e.code === "Digit1" && BK.hasSword) { BK.activeWeapon = "sword"; syncWeaponsUI(); }
    else if (e.code === "Digit2" && BK.hasBow) { BK.activeWeapon = "bow"; syncWeaponsUI(); }
  }
  function onKeyUp(e) { BK.keys[e.code] = false; }
  function onMouseMove(e) {
    if (!BK.active) return;
    if (document.pointerLockElement === BK.canvas) {
      BK.yaw -= (e.movementX || 0) * 0.0023;
      BK.pitch = Math.max(-1.05, Math.min(0.95, BK.pitch - (e.movementY || 0) * 0.0021));
    } else if (BK.dragLook) {
      BK.yaw -= (e.clientX - BK.lastDragX) * 0.0045;
      BK.pitch = Math.max(-1.05, Math.min(0.95, BK.pitch - (e.clientY - BK.lastDragY) * 0.0038));
      BK.lastDragX = e.clientX; BK.lastDragY = e.clientY;
    }
  }
  function onMouseUp() { BK.dragLook = false; }
  function onPointerLockChange() {
    if (!BK.rootEl) return;
    const h = BK.rootEl.querySelector("#bk-pro-lock-hint");
    if (h) h.classList.toggle("bk-hide", document.pointerLockElement === BK.canvas);
  }
  function onResize() {
    if (!BK.renderer || !BK.camera) return;
    const w = window.innerWidth, h = window.innerHeight;
    BK.camera.aspect = w / h; BK.camera.updateProjectionMatrix();
    BK.renderer.setSize(w, h, false);
  }

  function setupSyncChannel() {
    try {
      if (!BK.channel && typeof BroadcastChannel !== "undefined") {
        BK.channel = new BroadcastChannel("thrax_beastkill_pro_v23");
        BK.channel.onmessage = (ev) => {
          const d = ev.data; if (!d || d.uid === PLAYER_UID) return;
          if (d.type === "presence") BK.remotePeers[d.uid] = { name: d.name || "Jugador", ts: Date.now() };
          else if (d.type === "start_sync" && BK.active && BK.phase === "SPAWN") BK.spawnTimer = Math.min(BK.spawnTimer, 0.2);
        };
      }
    } catch (_) {}
  }

  function restartSpawnInsidePro() {
    BK.phase = "SPAWN"; BK.spawnTimer = 12.0; BK.role = "survivor"; BK.alive = true;
    BK.keys = {};
    const r = BK.rootEl;
    r.querySelector("#bk-pro-banner").classList.add("bk-hide");
    r.querySelector("#bk-pro-spawn-box").classList.remove("bk-hide");
    ["#bk-pro-left", "#bk-pro-bottom", "#bk-pro-actions", "#bk-pro-radar", "#bk-pro-beast-wrap", "#bk-pro-prompt"].forEach(s => {
      const el = r.querySelector(s); if (el) el.classList.add("bk-hide");
    });
    buildSpawnSanctuary();
  }

  function enterSpawn() {
    if (BK.active) return;
    const st = gSt();
    if (st) st.modalOpen = true;
    try { if (document.pointerLockElement) document.exitPointerLock(); } catch (_) {}

    buildAllTextures();
    buildOverlayDOM();
    setupSyncChannel();

    BK.renderer = new THREE.WebGLRenderer({ canvas: BK.canvas, antialias: true, powerPreference: "high-performance" });
    BK.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    BK.renderer.setSize(window.innerWidth, window.innerHeight, false);
    BK.renderer.shadowMap.enabled = true;
    if (THREE.PCFSoftShadowMap !== undefined) BK.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    if (THREE.ACESFilmicToneMapping !== undefined) {
      BK.renderer.toneMapping = THREE.ACESFilmicToneMapping;
      BK.renderer.toneMappingExposure = 1.18;
    }

    BK.scene = new THREE.Scene();
    BK.camera = new THREE.PerspectiveCamera(68, window.innerWidth / window.innerHeight, 0.1, 220);

    BK.active = true;
    BK.firstPerson = false;
    BK.lastTs = performance.now();
    restartSpawnInsidePro();

    window.addEventListener("keydown", onKeyDown, true);
    window.addEventListener("keyup", onKeyUp, true);
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);
    window.addEventListener("resize", onResize);
    document.addEventListener("pointerlockchange", onPointerLockChange);

    BK.rafId = requestAnimationFrame(tickLoop);
  }

  function exitToLobby() {
    if (!BK.active) return;
    BK.active = false; BK.phase = "IDLE"; BK.keys = {};
    if (BK.rafId) { cancelAnimationFrame(BK.rafId); BK.rafId = 0; }
    stopAmbientWind();
    try { if (document.pointerLockElement) document.exitPointerLock(); } catch (_) {}

    window.removeEventListener("keydown", onKeyDown, true);
    window.removeEventListener("keyup", onKeyUp, true);
    window.removeEventListener("mousemove", onMouseMove);
    window.removeEventListener("mouseup", onMouseUp);
    window.removeEventListener("resize", onResize);
    document.removeEventListener("pointerlockchange", onPointerLockChange);

    try {
      if (BK.renderer) { BK.renderer.dispose(); if (BK.renderer.forceContextLoss) BK.renderer.forceContextLoss(); }
    } catch (_) {}
    BK.renderer = null; BK.scene = null; BK.camera = null;
    if (BK.rootEl) { BK.rootEl.remove(); BK.rootEl = null; }

    const st = gSt();
    if (st) { st.modalOpen = false; st.mode = "LOBBY"; }
  }

  // ==================== 13. ENLACE LIMPIO CON EL PORTAL VERDE DEL LOBBY ====================
  function findOfficialGreenPortalPos(wg) {
    if (BK.officialPortalPos) return BK.officialPortalPos;
    if (wg && wg.traverse) {
      let best = null;
      wg.traverse(obj => {
        if (best || !obj.isMesh || !obj.material || !obj.material.color) return;
        const c = obj.material.color;
        if (c.g > 0.50 && c.g > c.r * 1.45 && c.g > c.b * 1.10) {
          const wp = new THREE.Vector3(); obj.getWorldPosition(wp);
          const rDist = Math.hypot(wp.x, wp.z);
          if (wp.y < 1.2 && rDist > 5.0 && rDist < 24.0) best = { x: wp.x, z: wp.z };
        }
      });
      if (best) { BK.officialPortalPos = best; return best; }
    }
    return null;
  }

  function hideGreenPortalPadlock(wg, pPos) {
    if (!wg || !pPos || !wg.traverse) return;
    const box = new THREE.Box3(), sz = new THREE.Vector3(), ctr = new THREE.Vector3();
    wg.traverse(obj => {
      if (!obj || !obj.isMesh || !obj.visible) return;
      if (obj.material && obj.material.map) return;
      box.setFromObject(obj); box.getSize(sz); box.getCenter(ctr);
      if (Math.hypot(ctr.x - pPos.x, ctr.z - pPos.z) < 1.65 && ctr.y > 1.30 && ctr.y < 4.70) {
        if (sz.x < 1.95 && sz.y < 1.95 && sz.z < 1.95) obj.visible = false;
      }
    });
  }

  function postUpdatePlayer() {
    try {
      if (BK.active) return;
      const st = gSt(), wg = gWorld();
      if (!st || !st.player || st.mode !== "LOBBY") { BK.nearOfficialPortal = false; return; }
      const pPos = findOfficialGreenPortalPos(wg);
      if (pPos) {
        hideGreenPortalPadlock(wg, pPos);
        BK.nearOfficialPortal = (Math.hypot(st.player.pos.x - pPos.x, st.player.pos.z - pPos.z) < 4.6);
        if (BK.nearOfficialPortal && E().setInteractPrompt) {
          E().setInteractPrompt("Entrar a BEASTKILL [E]", enterSpawn);
        }
      } else {
        BK.nearOfficialPortal = false;
      }
    } catch (_) {}
  }

  // Tecla [E] en el Lobby frente al portal verde oficial
  window.addEventListener("keydown", (e) => {
    if (BK.active) return;
    const st = gSt();
    if (st && st.mode === "LOBBY" && !st.modalOpen && BK.nearOfficialPortal && e.code === "KeyE") {
      e.preventDefault(); e.stopImmediatePropagation();
      enterSpawn();
    }
  }, true);

  // API compatible con index.html y el boton del Lobby
  window.BeastKillMode = {
    isActive: () => BK.active,
    isPlayerBeast: () => BK.active && BK.role === "beast",
    isNearOfficialPortal: () => !!BK.nearOfficialPortal,
    enterSpawn,
    cleanup: exitToLobby,
    postUpdatePlayer,
    interceptFire: () => BK.active,
    getHeldSpec: () => null
  };
})();
