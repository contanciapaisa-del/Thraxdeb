/* ============================================================================
   THRAXDEB v15 — MODO "BEASTKILL" (CAZA ASIMÉTRICA · SPAWN + TERRITORIO + BASE)
   - Spawn de emparejamiento simultáneo + selección aleatoria de La Bestia
   - Bots entrenados cooperativos (sigilo, distracción, interruptores, baúles y caza)
   - Bosque tenebroso, túneles, cuevas, ruinas, trampas, camino secreto y Base con baúles
   - Armas de la Base: Espada Rúnica, Arco con flechas 3D, Botiquín y Stamina
   ============================================================================ */
(function initBeastKillMode() {
  const BANK_KEY = "flako_economy_bank_v1";
  const PRESENCE_KEY = "thrax_beastkill_room_v1";
  const PLAYER_UID = "u_" + Math.random().toString(36).slice(2, 9);
  const HALF = 32; // Territorio 64m x 64m

  const E = () => window.__flakoEngine || {};
  const gSt = () => (E().getState ? E().getState() : (typeof state !== "undefined" ? state : null));
  const gWorld = () => (E().getWorldGroup ? E().getWorldGroup() : (typeof worldGroup !== "undefined" ? worldGroup : null));
  const gCam = () => (E().getCamera ? E().getCamera() : (typeof camera !== "undefined" ? camera : null));
  const gScene = () => (E().getScene ? E().getScene() : (typeof scene !== "undefined" ? scene : null));
  const gRig = () => (E().getPlayerRig ? E().getPlayerRig() : (typeof playerRig !== "undefined" ? playerRig : null));
  const gToast = (m, ms) => { if (E().showToast) E().showToast(m, ms); };

  // ==================== 1. AUDIO SINTETIZADO DE CAZA Y SIGILO ====================
  let bkAudio = null;
  function playBkSfx(kind) {
    try {
      if (!bkAudio) { const AC = window.AudioContext || window.webkitAudioContext; if (AC) bkAudio = new AC(); }
      if (!bkAudio) return;
      if (bkAudio.state === "suspended") bkAudio.resume();
      const t0 = bkAudio.currentTime;
      const osc = bkAudio.createOscillator(), g = bkAudio.createGain();
      if (kind === "roar") {
        osc.type = "sawtooth"; osc.frequency.setValueAtTime(140, t0); osc.frequency.exponentialRampToValueAtTime(42, t0 + 0.55);
        g.gain.setValueAtTime(0.28, t0); g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.58);
        osc.connect(g); g.connect(bkAudio.destination); osc.start(t0); osc.stop(t0 + 0.60);
      } else if (kind === "slash") {
        osc.type = "triangle"; osc.frequency.setValueAtTime(520, t0); osc.frequency.exponentialRampToValueAtTime(120, t0 + 0.14);
        g.gain.setValueAtTime(0.20, t0); g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.15);
        osc.connect(g); g.connect(bkAudio.destination); osc.start(t0); osc.stop(t0 + 0.16);
      } else if (kind === "bow") {
        osc.type = "sine"; osc.frequency.setValueAtTime(680, t0); osc.frequency.exponentialRampToValueAtTime(220, t0 + 0.11);
        g.gain.setValueAtTime(0.18, t0); g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.12);
        osc.connect(g); g.connect(bkAudio.destination); osc.start(t0); osc.stop(t0 + 0.13);
      } else if (kind === "trap") {
        osc.type = "square"; osc.frequency.setValueAtTime(320, t0); osc.frequency.exponentialRampToValueAtTime(75, t0 + 0.16);
        g.gain.setValueAtTime(0.24, t0); g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.17);
        osc.connect(g); g.connect(bkAudio.destination); osc.start(t0); osc.stop(t0 + 0.18);
      } else if (kind === "switch" || kind === "chest") {
        osc.type = "sine"; osc.frequency.setValueAtTime(kind === "chest" ? 440 : 340, t0);
        osc.frequency.exponentialRampToValueAtTime(kind === "chest" ? 920 : 760, t0 + 0.24);
        g.gain.setValueAtTime(0.20, t0); g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.26);
        osc.connect(g); g.connect(bkAudio.destination); osc.start(t0); osc.stop(t0 + 0.27);
      } else if (kind === "heart") {
        osc.type = "sine"; osc.frequency.setValueAtTime(62, t0); osc.frequency.exponentialRampToValueAtTime(36, t0 + 0.16);
        g.gain.setValueAtTime(0.20, t0); g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.18);
        osc.connect(g); g.connect(bkAudio.destination); osc.start(t0); osc.stop(t0 + 0.19);
      }
    } catch (_) {}
  }

  function addCoins(amt) {
    try {
      const b = JSON.parse(localStorage.getItem(BANK_KEY) || "{}");
      b.coins = Math.floor((b.coins || 0) + amt);
      localStorage.setItem(BANK_KEY, JSON.stringify(b));
      if (window.FlakoEconomy && window.FlakoEconomy.refreshUI) window.FlakoEconomy.refreshUI();
    } catch (_) {}
  }

  function getPlayerDisplayName() {
    try {
      const p = JSON.parse(localStorage.getItem("flako_player_profile_v1") || "null");
      if (p && p.name) return String(p.name).slice(0, 14);
    } catch (_) {}
    return "Superviviente";
  }

  // ==================== 2. ESTADO DEL MODO BEASTKILL ====================
  const BK = {
    active: false,
    phase: "IDLE", // IDLE | SPAWN | REVEAL | PLAYING | ENDED
    playerRole: "survivor", // survivor | beast
    playerAlive: true,
    playerSpecIdx: 0,
    spawnTimer: 12.0,
    revealTimer: 0,
    matchElapsed: 0,
    beastName: "LA BESTIA",
    beastHp: 1400,
    beastMaxHp: 1400,
    playerHp: 100,
    playerMaxHp: 100,
    crouching: false,
    hiddenInBush: false,
    noiseLevel: 0,
    trappedTimer: 0,
    speedBoostT: 0,
    medkits: 0,
    staminaPacks: 0,
    hasSword: false,
    hasBow: false,
    arrows: 0,
    activeSlot: 0, // 0=desarmado, 1=espada, 2=arco, 9=garras bestia
    fireCd: 0,
    lungeCd: 0,
    lungeActiveT: 0,
    trapPlaceCd: 0,
    flashlightOn: true,
    baseUnlocked: false,
    switchesDone: 0,
    secretCrackProg: 0,
    heartTimer: 0,
    lastPos: new THREE.Vector3(),
    hasLastPos: false,
    savedBg: null,
    savedFog: null,
    savedWeapons: null,
    // Entidades de escena
    colliders: [],
    bushes: [],
    switches: [],
    chests: [],
    traps: [],
    arrows3D: [],
    soundPings: [],
    bots: [],
    beastBot: null,
    spawnPuppets: [],
    gateLeft: null,
    gateRight: null,
    gateOpenProg: 0,
    gateCollider: null,
    secretWallMesh: null,
    secretWallCol: null,
    rootGroup: null, hiddenSceneObjs: [],
    flashLight: null,
    flashTarget: null,
    officialPortalPos: { x: 4.0, z: -14.0 }, nearOfficialPortal: false,
    channel: null,
    remotePeers: {},
    lastHeartbeat: 0,
    lastNoiseBroadcast: 0
  };

  // ==================== 3. INTERFAZ TÁCTICA DE BEASTKILL ====================
  function injectUI() {
    if (document.getElementById("bk-ui-root")) return;
    const style = document.createElement("style");
    style.id = "bk-css";
    style.textContent = `
      #bk-top-hud {
        position: fixed; top: 10px; left: 50%; transform: translateX(-50%);
        z-index: 64; min-width: min(360px, 82vw); max-width: 520px;
        padding: 5px 14px; background: rgba(8, 10, 18, 0.92);
        border: 1px solid rgba(239, 68, 68, 0.58); border-top: 2.5px solid #ef4444;
        box-shadow: 0 8px 28px rgba(0, 0, 0, 0.72); backdrop-filter: blur(8px);
        color: #f8fafc; text-align: center; pointer-events: none; user-select: none;
      }
      #bk-top-hud.hidden { display: none !important; }
      #bk-role-tag { font-family: ui-monospace, Menlo, monospace; font-size: 10px; font-weight: 900; letter-spacing: 0.16em; color: #f87171; text-transform: uppercase; }
      #bk-obj-txt { font-size: 12px; font-weight: 800; color: #ffffff; margin-top: 2px; }
      #bk-boss-wrap { margin-top: 5px; }
      #bk-boss-wrap.hidden { display: none !important; }
      .bk-bar-track { width: 100%; height: 6px; background: rgba(30, 41, 59, 0.95); overflow: hidden; margin-top: 3px; }
      #bk-boss-fill { height: 100%; width: 100%; background: linear-gradient(90deg, #991b1b, #ef4444, #f97316); transition: width 0.12s linear; }

      /* Medidor de Ruido y Sigilo */
      #bk-stealth-hud {
        position: fixed; left: 14px; top: 56px; z-index: 60;
        width: 175px; padding: 7px 10px; background: rgba(7, 11, 22, 0.86);
        border: 1px solid rgba(148, 163, 184, 0.34); border-left: 3px solid #38bdf8;
        color: #f8fafc; pointer-events: none; user-select: none;
      }
      #bk-stealth-hud.hidden { display: none !important; }
      #bk-noise-fill { height: 100%; width: 0%; background: linear-gradient(90deg, #22c55e, #facc15, #ef4444); transition: width 0.1s linear; }

      /* Botones de accion BeastKill (PC + Celular) */
      #bk-action-dock {
        position: fixed; right: 14px; bottom: 118px; z-index: 65;
        display: grid; grid-template-columns: repeat(2, auto); justify-items: end; gap: 6px;
        user-select: none;
      }
      #bk-action-dock.hidden { display: none !important; }
      .bk-act-btn {
        min-width: 68px; height: 34px; padding: 0 10px;
        background: rgba(11, 16, 30, 0.88); border: 1.5px solid rgba(148, 163, 184, 0.48);
        color: #f8fafc; font-family: ui-monospace, Menlo, monospace; font-size: 10.5px; font-weight: 900;
        cursor: pointer; touch-action: manipulation; display: inline-flex; align-items: center; justify-content: center; gap: 4px;
      }
      .bk-act-btn.is-on { background: rgba(56, 189, 248, 0.28); border-color: #38bdf8; color: #e0f2fe; }
      .bk-act-btn.is-red { border-color: #ef4444; color: #fecaca; }
      .bk-act-btn.is-green { border-color: #22c55e; color: #dcfce7; }
      .bk-act-btn.is-amber { border-color: #f59e0b; color: #fef3c7; }
      .bk-act-btn.hidden { display: none !important; }

      /* Panel de Emparejamiento en el Spawn */
      #bk-spawn-panel {
        position: fixed; left: 16px; top: 68px; z-index: 70;
        width: min(300px, 84vw); padding: 12px 14px;
        background: rgba(7, 10, 18, 0.90); border: 1px solid rgba(239, 68, 68, 0.55);
        border-left: 3px solid #ef4444; backdrop-filter: blur(8px);
        color: #f8fafc; user-select: none;
      }
      #bk-spawn-panel.hidden { display: none !important; }
      .bk-roster-row {
        display: flex; align-items: center; justify-content: space-between;
        padding: 4px 7px; background: rgba(15, 23, 42, 0.78);
        border: 1px solid rgba(71, 85, 105, 0.35); font-size: 11px; font-family: ui-monospace, Menlo, monospace;
      }

      /* Overlay de Sorteo de la Bestia y Resultado Final */
      #bk-fullscreen-banner {
        position: fixed; inset: 0; z-index: 148;
        background: radial-gradient(circle at 50% 45%, rgba(30, 8, 12, 0.92), rgba(4, 6, 12, 0.97));
        display: flex; flex-direction: column; align-items: center; justify-content: center;
        padding: 20px; text-align: center; color: #f8fafc; user-select: none;
      }
      #bk-fullscreen-banner.hidden { display: none !important; }
      #bk-vignette-danger {
        position: fixed; inset: 0; z-index: 42; pointer-events: none;
        box-shadow: inset 0 0 120px rgba(220, 38, 38, 0.0); transition: box-shadow 0.2s ease;
      }
      #bk-vignette-danger.hidden { display: none !important; }

      body.thrax-bk-active #hud-tower-banner,
      body.thrax-bk-active #hud-combat-stats { display: none !important; }
      body.thrax-bk-active #interact-prompt { bottom: 144px !important; z-index: 66 !important; }
      body.thrax-bk-active #thrax-global-combat-btns,
      body.thrax-bk-active #thrax-inj-hotbar,
      body.thrax-bk-active #thrax-inj-hand-hud,
      body.thrax-bk-active #beedrhokp-hud,
      body.thrax-bk-active #beedrhokp-gear-top,
      body.thrax-bk-active #bd-aim-card,
      body.thrax-bk-active #btn-medkit, body.thrax-bk-active #hud-medkit-btn, body.thrax-bk-active #thrax-medkit-actions, body.thrax-bk-active #thrax-medkit-btn, body.thrax-bk-active #thrax-medkit-dock, body.thrax-bk-active #thrax-medkit-hud, body.thrax-bk-active #thrax-medkit-sub, body.thrax-bk-active #thrax-medkit-title { display: none !important; }
    `;
    document.head.appendChild(style);

    const root = document.createElement("div");
    root.id = "bk-ui-root";
    root.innerHTML = `
      <div id="bk-vignette-danger" class="hidden"></div>

      <div id="bk-top-hud" class="hidden">
        <div id="bk-role-tag">BEASTKILL // EMPAREJAMIENTO</div>
        <div id="bk-obj-txt">Esperando inicio de la cacería...</div>
        <div id="bk-boss-wrap" class="hidden">
          <div class="flex items-center justify-between text-[10px] font-mono text-red-300">
            <span id="bk-boss-label">🩸 LA BESTIA</span>
            <span id="bk-boss-hp">1400 / 1400</span>
          </div>
          <div class="bk-bar-track"><div id="bk-boss-fill"></div></div>
        </div>
      </div>

      <div id="bk-stealth-hud" class="hidden">
        <div class="flex items-center justify-between text-[10px] font-mono">
          <span id="bk-stealth-state" class="font-black text-sky-300">DETECCIÓN / RUIDO</span>
          <span id="bk-noise-pct" class="text-slate-200 font-bold">0%</span>
        </div>
        <div class="bk-bar-track"><div id="bk-noise-fill"></div></div>
        <div id="bk-surv-count" class="text-[10px] font-mono text-slate-300 mt-1.5">Supervivientes vivos: 4 / 4</div>
      </div>

      <div id="bk-spawn-panel" class="hidden">
        <div class="flex items-center justify-between gap-2 mb-2">
          <div>
            <div class="text-[9.5px] font-mono font-black tracking-widest text-red-400">SPAWN · EMPAREJAMIENTO</div>
            <div class="text-sm font-black text-white">BEASTKILL (5/5)</div>
          </div>
          <div id="bk-spawn-cd" class="px-2.5 py-1 bg-red-600/25 border border-red-500 text-red-200 font-mono font-black text-sm">12s</div>
        </div>
        <div id="bk-spawn-roster" class="space-y-1 mb-2.5"></div>
        <div class="text-[10.5px] text-slate-300 mb-2.5">Uno será elegido <b>al azar como La Bestia</b>. Los bots entrenados cumplen la misma misión.</div>
        <div class="flex items-center gap-2">
          <button id="bk-btn-start-now" type="button" class="flex-1 py-1.5 bg-gradient-to-r from-red-600 to-orange-500 text-white text-[11px] font-mono font-black cursor-pointer">⚡ INICIAR YA</button>
          <button id="bk-btn-leave-spawn" type="button" class="px-2.5 py-1.5 bg-slate-800 border border-slate-700 text-slate-300 text-[11px] font-mono font-bold cursor-pointer">Lobby</button>
        </div>
      </div>

      <div id="bk-action-dock" class="hidden">
        <button id="bk-act-crouch" type="button" class="bk-act-btn">🥷 Sigilo [C]</button>
        <button id="bk-act-flash"  type="button" class="bk-act-btn is-on">🔦 Luz [F]</button>
        <button id="bk-act-med"    type="button" class="bk-act-btn is-green hidden">🩹 Cura [H]</button>
        <button id="bk-act-stam"   type="button" class="bk-act-btn is-amber hidden">⚡ Stam [X]</button>
        <button id="bk-act-lunge"  type="button" class="bk-act-btn is-red hidden">🩸 Embestir [G]</button>
        <button id="bk-act-trap"   type="button" class="bk-act-btn is-amber hidden">🪤 Trampa [V]</button>
        <button id="bk-act-spec"   type="button" class="bk-act-btn hidden">👁️ Cambiar Cam</button>
      </div>

      <div id="bk-fullscreen-banner" class="hidden">
        <div id="bk-ban-tag" class="text-xs font-mono font-black tracking-widest text-red-400 mb-2">BEASTKILL</div>
        <h2 id="bk-ban-title" class="text-3xl font-black text-white tracking-wider mb-3">SELECCIONANDO A LA BESTIA...</h2>
        <p id="bk-ban-desc" class="max-w-lg text-sm text-slate-300 mb-5 leading-relaxed"></p>
        <div id="bk-ban-btns" class="flex items-center justify-center gap-3 flex-wrap"></div>
      </div>
    `;
    document.body.appendChild(root);

    document.getElementById("bk-btn-start-now").addEventListener("click", (e) => {
      e.stopPropagation();
      if (BK.active && BK.phase === "SPAWN") BK.spawnTimer = 0.05;
    });
    document.getElementById("bk-btn-leave-spawn").addEventListener("click", (e) => {
      e.stopPropagation();
      returnToLobby();
    });
    document.getElementById("bk-act-crouch").addEventListener("click", (e) => { e.stopPropagation(); toggleCrouch(); });
    document.getElementById("bk-act-flash").addEventListener("click", (e) => { e.stopPropagation(); toggleFlashlight(); });
    document.getElementById("bk-act-med").addEventListener("click", (e) => { e.stopPropagation(); useMedkit(); });
    document.getElementById("bk-act-stam").addEventListener("click", (e) => { e.stopPropagation(); useStaminaPack(); });
    document.getElementById("bk-act-lunge").addEventListener("click", (e) => { e.stopPropagation(); triggerBeastLunge(); });
    document.getElementById("bk-act-trap").addEventListener("click", (e) => { e.stopPropagation(); placeBeastTrapByPlayer(); });
    document.getElementById("bk-act-spec").addEventListener("click", (e) => { e.stopPropagation(); BK.playerSpecIdx += 1; });
  }

  // ==================== 4. COLISIONES Y NAVEGACIÓN ====================
  function addCol(x, z, w, d, tag) {
    const c = { xMin: x - w * 0.5, xMax: x + w * 0.5, zMin: z - d * 0.5, zMax: z + d * 0.5, active: true, tag: tag || "" };
    BK.colliders.push(c);
    return c;
  }

  function resolveCols(pos, rad) {
    const lim = (BK.phase === "SPAWN" ? 13.5 : HALF - 1.0);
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
    const steps = Math.min(28, Math.max(4, Math.ceil(dist / 1.1)));
    for (let i = 1; i < steps; i++) {
      const t = i / steps;
      if (isBlocked(x1 + (x2 - x1) * t, z1 + (z2 - z1) * t, 0.12)) return false;
    }
    return true;
  }

  function steer(ent, dx, dz) {
    if (!isBlocked(ent.pos.x + dx * 1.4, ent.pos.z + dz * 1.4, 0.55)) return [dx, dz];
    const base = Math.atan2(dz, dx), sgn = ent.avoidSign || 1;
    const angles = [0.65 * sgn, -0.65 * sgn, 1.3 * sgn, -1.3 * sgn, 2.0 * sgn];
    for (let i = 0; i < angles.length; i++) {
      const cx = Math.cos(base + angles[i]), cz = Math.sin(base + angles[i]);
      if (!isBlocked(ent.pos.x + cx * 1.4, ent.pos.z + cz * 1.4, 0.50)) {
        ent.avoidSign = angles[i] >= 0 ? 1 : -1;
        return [cx, cz];
      }
    }
    return [-dz * sgn, dx * sgn];
  }

  // ==================== 5. MODELOS 3D: LA BESTIA, BOTS, BAÚLES, TRAMPAS ====================
  function makeBeast3DMesh() {
    const g = new THREE.Group();
    const furM   = new THREE.MeshStandardMaterial({ color: 0x140a0e, roughness: 0.78, metalness: 0.15 });
    const boneM  = new THREE.MeshStandardMaterial({ color: 0xd6d3d1, roughness: 0.55 });
    const bloodM = new THREE.MeshStandardMaterial({ color: 0x7f1d1d, roughness: 0.45, emissive: 0x3b0707 });
    const eyeM   = new THREE.MeshBasicMaterial({ color: 0xef4444 });

    const makeLeg = (sx) => {
      const hip = new THREE.Group(); hip.position.set(sx, 1.15, 0);
      const th = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.14, 0.62, 10), furM); th.position.y = -0.31;
      const sh = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.10, 0.56, 10), furM); sh.position.set(0, -0.86, -0.08); sh.rotation.x = 0.25;
      const paw = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.14, 0.42), bloodM); paw.position.set(0, -1.10, 0.08);
      hip.add(th, sh, paw); return hip;
    };
    const legL = makeLeg(-0.28), legR = makeLeg(0.28);

    const upper = new THREE.Group(); upper.position.y = 1.18;
    const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.30, 0.96, 12), furM); torso.position.y = 0.48; torso.scale.set(1.22, 1.0, 0.85);
    const rib   = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.48, 0.16), bloodM); rib.position.set(0, 0.52, 0.36);
    upper.add(torso, rib);

    // Espinas dorsales afiladas
    for (let s = 0; s < 4; s++) {
      const sp = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.40, 6), boneM);
      sp.position.set(0, 0.35 + s * 0.22, -0.36); sp.rotation.x = -0.85;
      upper.add(sp);
    }

    // Cabeza depredadora con cuernos curvos y ojos carmesi brillantes
    const head = new THREE.Group(); head.position.set(0, 1.12, 0.26);
    const skull = new THREE.Mesh(new THREE.SphereGeometry(0.32, 12, 10), furM); skull.scale.set(0.95, 0.92, 1.25);
    const snout = new THREE.Mesh(new THREE.BoxGeometry(0.30, 0.22, 0.38), furM); snout.position.set(0, -0.06, 0.32);
    const jaw   = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.10, 0.34), bloodM); jaw.position.set(0, -0.18, 0.30);
    [-0.12, 0.12].forEach(ex => {
      const ey = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 8), eyeM); ey.position.set(ex, 0.06, 0.36); head.add(ey);
      const horn = new THREE.Mesh(new THREE.ConeGeometry(0.065, 0.58, 8), boneM);
      horn.position.set(ex * 2.0, 0.32, -0.04); horn.rotation.set(-0.55, 0, ex > 0 ? -0.45 : 0.45); head.add(horn);
    });
    head.add(skull, snout, jaw);
    upper.add(head);

    // Brazos largos con garras de hueso
    const makeArm = (sx) => {
      const sh = new THREE.Group(); sh.position.set(sx, 0.85, 0.10);
      const ua = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.11, 0.65, 10), furM); ua.position.y = -0.32;
      const fa = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.08, 0.62, 10), furM); fa.position.set(0, -0.88, 0.16); fa.rotation.x = -0.45;
      for (let c = -1; c <= 1; c++) {
        const cl = new THREE.Mesh(new THREE.ConeGeometry(0.032, 0.42, 6), boneM);
        cl.rotation.x = Math.PI + 0.35; cl.position.set(c * 0.06, -1.24, 0.32); sh.add(cl);
      }
      sh.add(ua, fa); return sh;
    };
    const armL = makeArm(-0.58), armR = makeArm(0.58);
    upper.add(armL, armR);

    const aura = new THREE.PointLight(0xdc2626, 1.5, 12); aura.position.set(0, 1.8, 0.4);
    g.add(legL, legR, upper, aura);
    g.userData.parts = { legL, legR, upper, armL, armR, head };
    return g;
  }

  function makeSurvivorBotMesh(name, shirtHex, accentCss) {
    const g = new THREE.Group();
    const sM = new THREE.MeshStandardMaterial({ color: shirtHex, roughness: 0.65 });
    const pM = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.78 });
    const skinM = new THREE.MeshStandardMaterial({ color: 0xeab992, roughness: 0.6 });
    const darkM = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.6 });

    const legL = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.075, 0.82, 10), pM); legL.position.set(-0.14, 0.41, 0);
    const legR = legL.clone(); legR.position.x = 0.14;
    const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.20, 0.62, 12), sM); torso.position.y = 1.15; torso.scale.set(1.15, 1, 0.72);
    const vest  = new THREE.Mesh(new THREE.BoxGeometry(0.40, 0.44, 0.34), darkM); vest.position.y = 1.18;
    const head  = new THREE.Mesh(new THREE.SphereGeometry(0.19, 12, 10), skinM); head.position.y = 1.72;
    const hair  = new THREE.Mesh(new THREE.SphereGeometry(0.205, 12, 10, 0, Math.PI * 2, 0, Math.PI * 0.6), darkM); hair.position.y = 1.76;
    const armL  = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.054, 0.58, 8), sM); armL.position.set(-0.34, 1.18, 0.08);
    const armR  = armL.clone(); armR.position.x = 0.34;

    // Arma visible en mano cuando recoge Espada o Arco en la Base
    const swordMesh = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.09, 1.15), new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0284c7, metalness: 0.8 }));
    swordMesh.position.set(0.36, 1.15, 0.65); swordMesh.visible = false;
    const bowMesh = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.035, 6, 14, Math.PI), new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.5 }));
    bowMesh.rotation.y = Math.PI / 2; bowMesh.position.set(-0.36, 1.20, 0.45); bowMesh.visible = false;

    const c = document.createElement("canvas"); c.width = 256; c.height = 64;
    const ctx = c.getContext("2d");
    const tex = new THREE.CanvasTexture(c);
    const spr = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true }));
    spr.scale.set(0.95, 0.24, 1); spr.position.set(0, 2.28, 0);

    g.add(legL, legR, torso, vest, head, hair, armL, armR, swordMesh, bowMesh, spr);
    g.userData.parts = { legL, legR, armL, armR, swordMesh, bowMesh, ctx, tex, spr, css: accentCss, name };
    return g;
  }

  function refreshBotTag(bot) {
    const p = bot.mesh.userData.parts;
    if (!p || !p.ctx) return;
    const sig = Math.round(bot.hp / 10) + "_" + (bot.alive ? 1 : 0) + "_" + (bot.weapon || "");
    if (bot._tagSig === sig) return;
    bot._tagSig = sig;
    const x = p.ctx;
    x.clearRect(0, 0, 256, 64);
    x.fillStyle = "rgba(8,12,24,0.86)"; x.fillRect(6, 4, 244, 56);
    x.strokeStyle = bot.alive ? p.css : "#ef4444"; x.lineWidth = 4; x.strokeRect(6, 4, 244, 56);
    x.fillStyle = "#f8fafc"; x.font = "900 20px sans-serif"; x.textAlign = "center";
    const ico = !bot.alive ? "☠️ " : (bot.weapon === "sword" ? "⚔️ " : (bot.weapon === "bow" ? "🏹 " : "🔦 "));
    x.fillText(ico + bot.name, 128, 30);
    x.fillStyle = "#1e293b"; x.fillRect(24, 40, 208, 10);
    x.fillStyle = bot.hp > 50 ? "#22c55e" : (bot.hp > 25 ? "#f59e0b" : "#ef4444");
    x.fillRect(24, 40, Math.round(208 * Math.max(0, bot.hp / bot.maxHp)), 10);
    p.tex.needsUpdate = true;
  }

  function makeChest3D(wg, x, z, kind, label, colHex) {
    const g = new THREE.Group(); g.position.set(x, 0, z);
    const woodM  = new THREE.MeshStandardMaterial({ color: 0x3f2e1d, roughness: 0.72 });
    const metalM = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.82, roughness: 0.34 });
    const glowM  = new THREE.MeshBasicMaterial({ color: colHex });

    const base = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.68, 1.02), woodM); base.position.y = 0.34;
    const lidPivot = new THREE.Group(); lidPivot.position.set(0, 0.68, -0.50);
    const lid = new THREE.Mesh(new THREE.BoxGeometry(1.80, 0.24, 1.05), woodM); lid.position.set(0, 0.12, 0.50);
    const trim = new THREE.Mesh(new THREE.BoxGeometry(1.84, 0.08, 1.08), metalM); trim.position.set(0, 0.04, 0.50);
    lidPivot.add(lid, trim);

    const strip = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.07, 0.06), glowM); strip.position.set(0, 0.56, 0.52);
    const light = new THREE.PointLight(colHex, 1.2, 8); light.position.set(0, 1.4, 0.3);

    // Letrero flotante sobre el baul
    const c = document.createElement("canvas"); c.width = 256; c.height = 68;
    const cx = c.getContext("2d");
    cx.fillStyle = "rgba(8,12,24,0.9)"; cx.fillRect(4, 4, 248, 60);
    cx.strokeStyle = "#" + colHex.toString(16).padStart(6, "0"); cx.lineWidth = 5; cx.strokeRect(4, 4, 248, 60);
    cx.fillStyle = "#ffffff"; cx.font = "900 22px sans-serif"; cx.textAlign = "center";
    cx.fillText(label, 128, 42);
    const spr = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), transparent: true }));
    spr.scale.set(1.9, 0.52, 1); spr.position.set(0, 1.85, 0);

    g.add(base, lidPivot, strip, light, spr);
    wg.add(g);
    addCol(x, z, 1.85, 1.15);
    BK.chests.push({ kind, label, x, z, lidPivot, opened: false, openProg: 0 });
  }

  function spawnTrap3D(x, z) {
    const wg = ensureBkRootGroup(); if (!wg) return;
    const g = new THREE.Group(); g.position.set(x, 0.04, z);
    const ironM = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.85, roughness: 0.38 });
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.06, 6, 14), ironM); ring.rotation.x = Math.PI / 2;
    const core = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.06, 8), new THREE.MeshBasicMaterial({ color: 0xef4444 }));
    g.add(ring, core);
    wg.add(g);
    BK.traps.push({ x, z, mesh: g, active: true });
    if (BK.traps.length > 8) {
      const old = BK.traps.shift();
      try { wg.remove(old.mesh); } catch (_) {}
    }
  }

  function emitSoundPing(x, z, strength, colHex) {
    const wg = ensureBkRootGroup(); if (!wg) return;
    const mat = new THREE.MeshBasicMaterial({ color: colHex || 0xef4444, transparent: true, opacity: 0.78, side: THREE.DoubleSide, depthWrite: false });
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.35, 0.62, 20), mat);
    ring.rotation.x = -Math.PI / 2; ring.position.set(x, 0.14, z);
    wg.add(ring);
    BK.soundPings.push({ mesh: ring, mat, x, z, age: 0, maxAge: 1.6, maxScale: 4.5 + strength * 4.5 });
    // Alertar a la Bestia IA si existe
    if (BK.beastBot && BK.beastBot.alive && strength >= 0.42) {
      const d = Math.hypot(BK.beastBot.pos.x - x, BK.beastBot.pos.z - z);
      if (d < 36) {
        BK.beastBot.investigatePos = new THREE.Vector3(x, 0, z);
        BK.beastBot.investigateT = 6.5;
      }
    }
  }

  // ==================== 6. CONSTRUIR SPAWN DE EMPAREJAMIENTO ====================
  function containsNode(parent, target) {
    let cur = target;
    while (cur) {
      if (cur === parent) return true;
      cur = cur.parent;
    }
    return false;
  }

  function ensureBkRootGroup() {
    const sc = gScene();
    if (!BK.rootGroup) {
      BK.rootGroup = new THREE.Group();
      BK.rootGroup.name = "THRAX_BEASTKILL_WORLD";
    }
    if (sc && BK.rootGroup.parent !== sc) sc.add(BK.rootGroup);
    BK.rootGroup.visible = true;
    return BK.rootGroup;
  }

  function hideNonBeastSceneBranches() {
    const sc = gScene(), rig = gRig(), cam = gCam();
    if (!sc) return;
    const hideBranch = (container) => {
      if (!container || !container.children) return;
      container.children.forEach(ch => {
        if (!ch || ch === BK.rootGroup || ch === rig || ch === cam) return;
        if (ch.userData && (ch.userData._isThraxHeldWeapon || ch.userData._isBkTemp)) return;
        if (rig && containsNode(ch, rig)) {
          hideBranch(ch);
          return;
        }
        if (cam && containsNode(ch, cam)) {
          hideBranch(ch);
          return;
        }
        if (!BK.hiddenSceneObjs.some(h => h.obj === ch)) {
          BK.hiddenSceneObjs.push({ obj: ch, prevVis: ch.visible });
        }
        ch.visible = false;
      });
    };
    hideBranch(sc);
  }

  function restoreNonBeastSceneBranches() {
    BK.hiddenSceneObjs.forEach(h => {
      try { if (h.obj) h.obj.visible = h.prevVis; } catch (_) {}
    });
    BK.hiddenSceneObjs = [];
  }

  function clearSceneData() {
    const root = ensureBkRootGroup();
    while (root.children.length) root.remove(root.children[0]);
    const lbl = E().getLabelsLayer ? E().getLabelsLayer() : null;
    if (lbl) lbl.innerHTML = "";
    BK.colliders = []; BK.bushes = []; BK.switches = []; BK.chests = [];
    BK.traps = []; BK.arrows3D = []; BK.soundPings = []; BK.bots = [];
    BK.beastBot = null; BK.spawnPuppets = [];
    BK.gateLeft = null; BK.gateRight = null; BK.gateCollider = null;
    BK.secretWallMesh = null; BK.secretWallCol = null;
  }

  function buildSpawnArena() {
    const wg = ensureBkRootGroup(), sc = gScene(); hideNonBeastSceneBranches();
    clearSceneData();
    if (sc) { sc.background = new THREE.Color(0x090b12); sc.fog = new THREE.FogExp2(0x090b12, 0.026); }

    const amb = new THREE.HemisphereLight(0x94a3b8, 0x0f172a, 0.95);
    const dir = new THREE.DirectionalLight(0xfca5a5, 0.75); dir.position.set(10, 26, 8);
    wg.add(amb, dir);

    const floor = new THREE.Mesh(
      new THREE.CylinderGeometry(15.5, 15.8, 0.4, 24),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.85 })
    );
    floor.position.y = -0.2;
    const centerRing = new THREE.Mesh(
      new THREE.RingGeometry(4.2, 4.65, 32),
      new THREE.MeshBasicMaterial({ color: 0xef4444, side: THREE.DoubleSide })
    );
    centerRing.rotation.x = -Math.PI / 2; centerRing.position.y = 0.04;
    wg.add(floor, centerRing);

    // 8 pilares con antorchas carmesi rodeando la sala de espera
    const stoneM = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.88 });
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const px = Math.cos(a) * 13.8, pz = Math.sin(a) * 13.8;
      const pil = new THREE.Mesh(new THREE.BoxGeometry(1.5, 5.2, 1.5), stoneM); pil.position.set(px, 2.6, pz);
      const flame = new THREE.Mesh(new THREE.SphereGeometry(0.32, 8, 8), new THREE.MeshBasicMaterial({ color: 0xf97316 }));
      flame.position.set(px, 5.45, pz);
      const pl = new THREE.PointLight(0xef4444, 0.95, 14); pl.position.set(px, 5.5, pz);
      wg.add(pil, flame, pl);
    }

    // Holograma central de La Bestia girando como advertencia
    const statue = makeBeast3DMesh();
    statue.position.set(0, 0.4, -7.5);
    statue.scale.setScalar(1.2);
    wg.add(statue);

    // 4 bots entrenados esperando en el Spawn contigo
    const botSpecs = [
      { name: "Valkiria", shirt: 0x0284c7, css: "#38bdf8", x: -4.2, z: -1.8 },
      { name: "Sombra",   shirt: 0x7c3aed, css: "#c084fc", x:  4.2, z: -1.8 },
      { name: "Ragnar",   shirt: 0x059669, css: "#34d399", x: -3.2, z:  3.4 },
      { name: "Nyx",      shirt: 0xd97706, css: "#fb923c", x:  3.2, z:  3.4 }
    ];
    botSpecs.forEach((b, i) => {
      const m = makeSurvivorBotMesh(b.name, b.shirt, b.css);
      m.position.set(b.x, 0, b.z);
      m.rotation.y = Math.atan2(-b.x, -b.z);
      wg.add(m);
      const rec = { name: b.name, shirt: b.shirt, css: b.css, mesh: m, hp: 100, maxHp: 100, alive: true, weapon: "", phase: i * 1.4 };
      refreshBotTag(rec);
      BK.spawnPuppets.push(rec);
    });
  }

  // ==================== 7. CONSTRUIR EL TERRITORIO OSCURO + BASE ====================
  function makeGroundTex() {
const c = document.createElement("canvas"); c.width = 64; c.height = 64;
const x = c.getContext("2d");
x.fillStyle = "#2b3f33"; x.fillRect(0, 0, 64, 64);
x.fillStyle = "#24362b"; x.fillRect(0, 0, 32, 32); x.fillRect(32, 32, 32, 32);
for (let i = 0; i < 140; i++) {
x.fillStyle = i % 3 === 0 ? "rgba(18,28,22,0.45)" : (i % 3 === 1 ? "rgba(74,104,80,0.42)" : "rgba(92,76,56,0.36)");
x.fillRect((i * 19 + 5) % 62, (i * 31 + 7) % 62, 3, 3);
}
const t = new THREE.CanvasTexture(c);
t.wrapS = THREE.RepeatWrapping; t.wrapT = THREE.RepeatWrapping; t.repeat.set(22, 22);
return t;
}

function addPathLantern(wg, x, z, colHex) {
const postM = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.65, roughness: 0.45 });
const post = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.11, 3.2, 8), postM); post.position.set(x, 1.6, z);
const cap  = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.25, 6), postM); cap.position.set(x, 3.35, z);
const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.18, 8, 8), new THREE.MeshBasicMaterial({ color: colHex || 0xfde68a })); bulb.position.set(x, 3.12, z);
const pl   = new THREE.PointLight(colHex || 0xfde68a, 1.45, 16, 1.2); pl.position.set(x, 3.0, z);
wg.add(post, cap, bulb, pl);
}

function buildBeastTerritory() {
const wg = gWorld(), sc = gScene();
clearSceneData();
if (wg) wg.visible = true;

const isBeastView = (BK.playerRole === "beast");
const bgCol = isBeastView ? 0x220c12 : 0x152238;
if (sc) {
sc.background = new THREE.Color(bgCol);
sc.fog = new THREE.FogExp2(bgCol, isBeastView ? 0.012 : 0.015);
}

// Iluminacion lunar clara (mantiene ambiente nocturno tenso con visibilidad completa)
const amb = new THREE.HemisphereLight(isBeastView ? 0xfca5a5 : 0xcbd5e1, 0x283548, isBeastView ? 1.45 : 1.32);
const moon = new THREE.DirectionalLight(isBeastView ? 0xf87171 : 0xe2e8f0, isBeastView ? 1.05 : 1.02);
moon.position.set(-18, 38, 22);
BK.flashLight = new THREE.SpotLight(0xfffbeb, isBeastView ? 0 : 5.2, 42, Math.PI * 0.28, 0.45, 0.65);
BK.flashTarget = new THREE.Object3D();
wg.add(amb, moon, BK.flashLight, BK.flashTarget);
BK.flashLight.target = BK.flashTarget;

// Suelo solido de bosque lunar + senderos de piedra hacia los objetivos
const ground = new THREE.Mesh(
new THREE.BoxGeometry(HALF * 2, 0.4, HALF * 2),
new THREE.MeshStandardMaterial({ map: makeGroundTex(), roughness: 0.90 })
);
ground.position.y = -0.2;
wg.add(ground);

const pathM = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.88 });
const mainRoad = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.05, 44), pathM); mainRoad.position.set(0, 0.02, 4);
const westRoad = new THREE.Mesh(new THREE.BoxGeometry(24, 0.05, 3.6), pathM); westRoad.position.set(-12, 0.02, -3);
const eastRoad = new THREE.Mesh(new THREE.BoxGeometry(24, 0.05, 3.6), pathM); eastRoad.position.set(12, 0.02, -5);
wg.add(mainRoad, westRoad, eastRoad);

// Faroles guia a lo largo de los senderos (referencia visual inmediata al aparecer)
addPathLantern(wg, -3.5, 21.5, 0xfde68a);
addPathLantern(wg,  3.5, 13.5, 0xfde68a);
addPathLantern(wg, -11.5, -0.5, 0xfca5a5);
addPathLantern(wg,  11.5, -2.5, 0x7dd3fc);
addPathLantern(wg, -4.5, -16.2, 0x4ade80);
addPathLantern(wg,  4.5, -16.2, 0x4ade80);

// Muros perimetrales de roca y acero
const wallM = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.86 });
const wN = new THREE.Mesh(new THREE.BoxGeometry(HALF * 2, 7.5, 1.2), wallM); wN.position.set(0, 3.75, -HALF);
const wS = wN.clone(); wS.position.z = HALF;
const wW = new THREE.Mesh(new THREE.BoxGeometry(1.2, 7.5, HALF * 2), wallM); wW.position.set(-HALF, 3.75, 0);
const wE = wW.clone(); wE.position.x = HALF;
wg.add(wN, wS, wW, wE);

// 1. BOSQUE TENEBROSO (arboles con contraste real + arbustos de sigilo)
const trunkM = new THREE.MeshStandardMaterial({ color: 0x4a3222, roughness: 0.90 });
const leafM  = new THREE.MeshStandardMaterial({ color: 0x1e4d34, roughness: 0.86 });
const bushM  = new THREE.MeshStandardMaterial({ color: 0x266341, roughness: 0.88, transparent: true, opacity: 0.92 });
const trees = [
[-18, 22], [-10, 18], [-5, 23], [6, 20], [16, 22], [22, 14],
[-22, 10], [-12, 8], [12, 10], [20, 4], [-14, -8], [14, -9], [-8, 12], [8, 15]
];
trees.forEach(([tx, tz]) => {
const tr = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.52, 5.2, 8), trunkM); tr.position.set(tx, 2.6, tz);
const top1 = new THREE.Mesh(new THREE.ConeGeometry(2.3, 4.2, 7), leafM); top1.position.set(tx, 5.6, tz);
const top2 = new THREE.Mesh(new THREE.ConeGeometry(1.7, 3.2, 7), leafM); top2.position.set(tx, 7.4, tz);
wg.add(tr, top1, top2);
addCol(tx, tz, 1.15, 1.15);
});

const bushPts = [[-14, 20], [-3.2, 16], [10, 18], [-18, 4], [16, 0], [-6, -2], [6, 6], [-20, -10], [18, -11]];
bushPts.forEach(([bx, bz]) => {
const b = new THREE.Mesh(new THREE.DodecahedronGeometry(1.55, 1), bushM);
b.scale.set(1.2, 0.85, 1.2); b.position.set(bx, 0.95, bz);
wg.add(b);
BK.bushes.push({ x: bx, z: bz, rad: 1.85 });
});

// 2. TUNELES ABANDONADOS (Oeste)
const concM = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.82 });
const tunRoof = new THREE.Mesh(new THREE.BoxGeometry(8.5, 0.5, 22), concM); tunRoof.position.set(-22, 4.6, -3);
const tunWallIn = new THREE.Mesh(new THREE.BoxGeometry(0.7, 4.6, 15), concM); tunWallIn.position.set(-17.8, 2.3, -3);
const tunLight = new THREE.PointLight(0xef4444, 1.8, 18, 1.1); tunLight.position.set(-22, 3.8, -3);
wg.add(tunRoof, tunWallIn, tunLight);
addCol(-17.8, -3, 0.9, 15);

// 3. CUEVAS DE PIEDRA (Este)
const rockM = new THREE.MeshStandardMaterial({ color: 0x44403c, roughness: 0.90 });
[[18, -6], [22, -12], [26, -2], [19, 4], [25, 6]].forEach(([rx, rz]) => {
const rk = new THREE.Mesh(new THREE.DodecahedronGeometry(2.6, 0), rockM);
rk.scale.set(1.1, 1.4, 1.0); rk.position.set(rx, 2.2, rz);
wg.add(rk); addCol(rx, rz, 3.6, 3.4);
});
const caveGlow = new THREE.PointLight(0x38bdf8, 1.8, 18, 1.1); caveGlow.position.set(22, 3.2, -5); wg.add(caveGlow);

// 4. RUINAS CENTRALES
[[-4.2, 4, 4.2, 0.8], [4.2, -4, 4.2, 0.8], [0, 0, 1.6, 1.6]].forEach(([rx, rz, rw, rd]) => {
const ru = new THREE.Mesh(new THREE.BoxGeometry(rw, 3.6, rd), concM); ru.position.set(rx, 1.8, rz);
wg.add(ru); addCol(rx, rz, rw + 0.1, rd + 0.1);
});

// 5. LOS 3 INTERRUPTORES CON BALIZAS LUMINOSAS VERTICALES VISIBLES A DISTANCIA
const swSpecs = [
{ id: "sw_tunnel", name: "Generador del Túnel", x: -23.5, z: -3.0 },
{ id: "sw_cave",   name: "Relé de la Cueva",    x:  23.2, z: -6.0 },
{ id: "sw_ruins",  name: "Consola de Ruinas",   x:   0.0, z:  2.2 }
];
swSpecs.forEach(s => {
const box = new THREE.Mesh(new THREE.BoxGeometry(0.95, 1.75, 0.75), concM); box.position.set(s.x, 0.88, s.z);
const ledMat = new THREE.MeshBasicMaterial({ color: 0xf59e0b });
const led = new THREE.Mesh(new THREE.SphereGeometry(0.28, 10, 10), ledMat); led.position.set(s.x, 1.98, s.z);
const beamMat = new THREE.MeshBasicMaterial({ color: 0xf59e0b, transparent: true, opacity: 0.22, depthWrite: false });
const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.35, 12, 8, 1, true), beamMat); beam.position.set(s.x, 6.2, s.z);
const pl  = new THREE.PointLight(0xf59e0b, 1.8, 14, 1.1); pl.position.set(s.x, 2.4, s.z);
wg.add(box, led, beam, pl);
addCol(s.x, s.z, 1.1, 0.9);
BK.switches.push({ id: s.id, name: s.name, x: s.x, z: s.z, done: false, ledMat, beamMat, light: pl });
});

// 6. LA BASE DE ARMAMENTO (Zona Norte) + CARTEL + PORTON + CAMINO SECRETO
const baseWallM = new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.55, roughness: 0.48 });
const baseFloor = new THREE.Mesh(new THREE.BoxGeometry(24, 0.08, 13), new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.72 }));
baseFloor.position.set(0, 0.04, -24.5); wg.add(baseFloor);

const bWL = new THREE.Mesh(new THREE.BoxGeometry(9.0, 5.2, 0.8), baseWallM); bWL.position.set(-7.5, 2.6, -18);
const bWR = bWL.clone(); bWR.position.x = 7.5;
const bSideE = new THREE.Mesh(new THREE.BoxGeometry(0.8, 5.2, 13.5), baseWallM); bSideE.position.set(12, 2.6, -24.5);
const bSideW1 = new THREE.Mesh(new THREE.BoxGeometry(0.8, 5.2, 6.2), baseWallM); bSideW1.position.set(-12, 2.6, -28.0);
const bSideW2 = new THREE.Mesh(new THREE.BoxGeometry(0.8, 5.2, 3.2), baseWallM); bSideW2.position.set(-12, 2.6, -19.6);
wg.add(bWL, bWR, bSideE, bSideW1, bSideW2);
addCol(-7.5, -18, 9.2, 1.0); addCol(7.5, -18, 9.2, 1.0);
addCol(12, -24.5, 1.0, 13.6); addCol(-12, -28.0, 1.0, 6.3); addCol(-12, -19.6, 1.0, 3.3);

// Cartel luminoso sobre el porton de la Base
const scCanvas = document.createElement("canvas"); scCanvas.width = 512; scCanvas.height = 96;
const scx = scCanvas.getContext("2d");
scx.fillStyle = "#090d16"; scx.fillRect(0, 0, 512, 96);
scx.strokeStyle = "#22c55e"; scx.lineWidth = 6; scx.strokeRect(4, 4, 504, 88);
scx.fillStyle = "#4ade80"; scx.font = "900 42px sans-serif"; scx.textAlign = "center";
scx.fillText("BASE DE ARMAMENTO", 256, 63);
const signBoard = new THREE.Mesh(new THREE.BoxGeometry(6.8, 1.15, 0.25), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(scCanvas) }));
signBoard.position.set(0, 5.4, -17.8); wg.add(signBoard);

BK.secretWallMesh = new THREE.Mesh(new THREE.BoxGeometry(0.95, 4.4, 3.6), new THREE.MeshStandardMaterial({ color: 0x57534e, roughness: 0.92 }));
BK.secretWallMesh.position.set(-12, 2.2, -23.1);
wg.add(BK.secretWallMesh);
BK.secretWallCol = addCol(-12, -23.1, 1.1, 3.7, "secret");

const gateM = new THREE.MeshStandardMaterial({ color: 0x991b1b, metalness: 0.72, roughness: 0.35 });
BK.gateLeft  = new THREE.Mesh(new THREE.BoxGeometry(3.0, 4.8, 0.55), gateM); BK.gateLeft.position.set(-1.5, 2.4, -18);
BK.gateRight = new THREE.Mesh(new THREE.BoxGeometry(3.0, 4.8, 0.55), gateM); BK.gateRight.position.set( 1.5, 2.4, -18);
const baseLight = new THREE.PointLight(0x4ade80, 2.2, 24, 1.0); baseLight.position.set(0, 4.2, -24.5);
wg.add(BK.gateLeft, BK.gateRight, baseLight);
BK.gateCollider = addCol(0, -18, 6.2, 1.0, "gate");

makeChest3D(wg, -6.5, -26.5, "sword",   "⚔️ BAÚL DE ESPADAS",  0x38bdf8);
makeChest3D(wg, -2.2, -27.5, "bow",     "🏹 ARCOS Y FLECHAS",  0xf59e0b);
makeChest3D(wg,  2.2, -27.5, "medkit",  "🩹 BOTIQUÍN 100%",    0x22c55e);
makeChest3D(wg,  6.5, -26.5, "stamina", "⚡ STAMINA RÁPIDA",   0xa855f7);

[[-14, 10], [10, 8], [-15, -10], [12, -10]].forEach(([tx, tz]) => spawnTrap3D(tx, tz));

const survSpawns = [[-5, 24], [5, 24], [-8, 21], [8, 21]];
const botRoster = [
{ name: "Valkiria", shirt: 0x0284c7, css: "#38bdf8", roleAI: "objective" },
{ name: "Sombra",   shirt: 0x7c3aed, css: "#c084fc", roleAI: "distract"  },
{ name: "Ragnar",   shirt: 0x059669, css: "#34d399", roleAI: "objective" },
{ name: "Nyx",      shirt: 0xd97706, css: "#fb923c", roleAI: "support"   }
];

if (BK.playerRole === "beast") {
botRoster.forEach((b, i) => {
const [sx, sz] = survSpawns[i];
const m = makeSurvivorBotMesh(b.name, b.shirt, b.css);
m.position.set(sx, 0, sz); wg.add(m);
const bot = {
name: b.name, roleAI: b.roleAI, alive: true, hp: 100, maxHp: 100,
pos: new THREE.Vector3(sx, 0, sz), mesh: m,
weapon: "", arrows: 24, attackCd: 0, trappedT: 0, avoidSign: i % 2 ? 1 : -1,
animPhase: i * 1.5, hidden: false, pingCd: 0
};
refreshBotTag(bot);
BK.bots.push(bot);
});
} else {
const beastIdx = Math.max(0, botRoster.findIndex(b => b.name === BK.beastName));
let sIdx = 0;
botRoster.forEach((b, i) => {
if (i === beastIdx) return;
const [sx, sz] = survSpawns[sIdx++];
const m = makeSurvivorBotMesh(b.name, b.shirt, b.css);
m.position.set(sx, 0, sz); wg.add(m);
const bot = {
name: b.name, roleAI: b.roleAI, alive: true, hp: 100, maxHp: 100,
pos: new THREE.Vector3(sx, 0, sz), mesh: m,
weapon: "", arrows: 24, attackCd: 0, trappedT: 0, avoidSign: sIdx % 2 ? 1 : -1,
animPhase: sIdx * 1.5, hidden: false, pingCd: 0
};
refreshBotTag(bot);
BK.bots.push(bot);
});

const bMesh = makeBeast3DMesh();
bMesh.position.set(0, 0, -8); wg.add(bMesh);
BK.beastBot = {
name: BK.beastName, alive: true, hp: BK.beastMaxHp, maxHp: BK.beastMaxHp,
pos: new THREE.Vector3(0, 0, -8), mesh: bMesh,
speed: 6.4, attackCd: 0, trapCd: 11, roarCd: 14,
patrolIdx: 0, investigatePos: null, investigateT: 0,
avoidSign: 1, animPhase: 0, hitFlash: 0
};
}
}

// ==================== 8. FLUJO DE PARTIDA: SPAWN -> SORTEO -> CACERÍA -> LOBBY ====================
  function restoreMobileTouchHUD() {
    const isTouch = ("ontouchstart" in window) || (navigator.maxTouchPoints > 0) || (window.innerWidth <= 1024);
    if (!isTouch) return;
    document.querySelectorAll("button").forEach(b => {
      const t = (b.textContent || "").toUpperCase();
      if (t.includes("ATACAR") || t.includes("SALTAR")) {
        let cur = b;
        for (let k = 0; k < 4 && cur && cur !== document.body; k++) {
          if (!/modal/i.test(cur.id || "")) { cur.classList.remove("hidden"); if (cur.style.display === "none") cur.style.display = ""; }
          cur = cur.parentElement;
        }
      }
    });
    ["mobile-controls", "touch-controls", "joy-zone", "joystick-zone"].forEach(id => {
      const el = document.getElementById(id);
      if (el) { el.classList.remove("hidden"); if (el.style.display === "none") el.style.display = ""; }
    });
  }

  function setupSyncChannel() {
    try {
      if (!BK.channel && typeof BroadcastChannel !== "undefined") {
        BK.channel = new BroadcastChannel("thrax_beastkill_mp_v1");
        BK.channel.onmessage = (ev) => {
          const d = ev.data;
          if (!d || d.uid === PLAYER_UID) return;
          if (d.type === "presence") {
            BK.remotePeers[d.uid] = { name: d.name || "Jugador", ts: Date.now() };
          } else if (d.type === "start_sync" && BK.active && BK.phase === "SPAWN") {
            BK.spawnTimer = Math.min(BK.spawnTimer, 0.2);
          }
        };
      }
    } catch (_) {}
  }

  function enterSpawn() {
    injectUI();
    setupSyncChannel();
    const st = gSt();
    if (!st) return;

    if (window.BeedrhokpCampaign && window.BeedrhokpCampaign.isActive && window.BeedrhokpCampaign.isActive()) {
      window.BeedrhokpCampaign.cleanup();
    }

    const sc = gScene();
    if (sc && !BK.savedBg && sc.background) BK.savedBg = sc.background.clone();
    if (sc && !BK.savedFog) BK.savedFog = sc.fog;
    const weps = E().getWeapons ? E().getWeapons() : null;
    if (weps && !BK.savedWeapons) BK.savedWeapons = weps.map(w => Object.assign({}, w));

    BK.active = true;
    BK.phase = "SPAWN";
    BK.spawnTimer = 12.0;
    BK.playerAlive = true;
    BK.playerHp = 100;
    BK.playerMaxHp = 100;
    BK.beastHp = BK.beastMaxHp;
    BK.crouching = false;
    BK.hiddenInBush = false;
    BK.noiseLevel = 0;
    BK.trappedTimer = 0;
    BK.speedBoostT = 0;
    BK.medkits = 0;
    BK.staminaPacks = 0;
    BK.hasSword = false;
    BK.hasBow = false;
    BK.arrows = 0;
    BK.activeSlot = 0;
    BK.baseUnlocked = false;
    BK.switchesDone = 0;
    BK.secretCrackProg = 0;
    BK.gateOpenProg = 0;
    BK.hasLastPos = false;

    st.mode = "PLAYING";
    st.modalOpen = false;
    st.paused = false;
    st.monsters = [{ alive: true, activeTurn: false, boss: false, height: 1, hp: 999999, pos: new THREE.Vector3(9999, -999, 9999) }];
    st.pickups = [];
    if (Array.isArray(st.obstacles)) st.obstacles = [];

    buildSpawnArena();
    st.arenaBound = 14.5;

    if (st.player) {
      st.player.hp = 100;
      st.player.pos.set(0, 0, 7.5);
      if (st.player.vel && st.player.vel.set) st.player.vel.set(0, 0, 0);
      st.player.yaw = 0; st.player.pitch = 0; st.player.onGround = true;
    }
    if (weps) { weps.length = 0; if (E().renderWeaponsHUD) E().renderWeaponsHUD(); }

    document.body.classList.add("thrax-bk-active");
    try { if (E().updateHUDMode) E().updateHUDMode(); } catch (_) {}
    restoreMobileTouchHUD();

    const zt = document.getElementById("hud-zone-title"); if (zt) zt.textContent = "BEASTKILL · SPAWN";
    const zs = document.getElementById("hud-zone-sub"); if (zs) zs.textContent = "Emparejamiento en curso";
    document.getElementById("bk-top-hud").classList.remove("hidden");
    document.getElementById("bk-spawn-panel").classList.remove("hidden");
    document.getElementById("bk-stealth-hud").classList.add("hidden");
    document.getElementById("bk-action-dock").classList.add("hidden");
    document.getElementById("bk-boss-wrap").classList.add("hidden");
    document.getElementById("bk-fullscreen-banner").classList.add("hidden");
    ["bk-act-spec", "bk-act-med", "bk-act-stam"].forEach(id => { const el = document.getElementById(id); if (el) el.classList.add("hidden"); });
    updateSpawnRosterUI();
    gToast("🩸 Bienvenido al Spawn de BEASTKILL. Emparejando supervivientes...", 3000);
  }

  function updateSpawnRosterUI() {
    const rEl = document.getElementById("bk-spawn-roster");
    const cdEl = document.getElementById("bk-spawn-cd");
    if (cdEl) cdEl.textContent = Math.max(0, Math.ceil(BK.spawnTimer)) + "s";
    if (!rEl) return;

    const now = Date.now();
    const humans = [{ name: getPlayerDisplayName(), tag: "TÚ" }];
    Object.keys(BK.remotePeers).forEach(uid => {
      if (now - BK.remotePeers[uid].ts < 5000 && humans.length < 5) {
        humans.push({ name: BK.remotePeers[uid].name, tag: "ONLINE" });
      }
    });
    const list = humans.slice();
    BK.spawnPuppets.forEach(p => { if (list.length < 5) list.push({ name: p.name, tag: "BOT PRO" }); });

    rEl.innerHTML = list.map(item => `
      <div class="bk-roster-row">
        <span class="text-white font-bold">${item.name}</span>
        <span class="text-[9.5px] px-1.5 py-0.5 ${item.tag === "TÚ" ? "bg-sky-500/20 text-sky-300" : (item.tag === "ONLINE" ? "bg-emerald-500/20 text-emerald-300" : "bg-slate-800 text-slate-400")}">${item.tag}</span>
      </div>`).join("");
  }

  function startRoleRevealAndMatch() {
    BK.phase = "REVEAL";
    BK.revealTimer = 3.0;
    document.getElementById("bk-spawn-panel").classList.add("hidden");
    if (BK.channel) { try { BK.channel.postMessage({ type: "start_sync", uid: PLAYER_UID }); } catch (_) {} }

    // Seleccion 100% al azar entre los 5 participantes (20% cada uno)
    const names = [getPlayerDisplayName(), "Valkiria", "Sombra", "Ragnar", "Nyx"];
    const pickIdx = Math.floor(Math.random() * names.length);
    BK.playerRole = (pickIdx === 0) ? "beast" : "survivor";
    BK.beastName  = names[pickIdx];

    const ban = document.getElementById("bk-fullscreen-banner");
    const tag = document.getElementById("bk-ban-tag");
    const tit = document.getElementById("bk-ban-title");
    const des = document.getElementById("bk-ban-desc");
    const bts = document.getElementById("bk-ban-btns");
    if (bts) bts.innerHTML = "";
    if (ban) ban.classList.remove("hidden");

    playBkSfx("roar");
    if (BK.playerRole === "beast") {
      if (tag) tag.textContent = "ROL ASIGNADO AL AZAR // DEPREDADOR";
      if (tit) tit.textContent = "🩸 ERES LA BESTIA";
      if (des) des.textContent = "Escucha los ruidos, coloca trampas [V], usa tu embestida [G] y atrapa a los 4 supervivientes antes de que abran la Base de armamento.";
    } else {
      if (tag) tag.textContent = "ROL ASIGNADO AL AZAR // SUPERVIVIENTE";
      if (tit) tit.textContent = "🛡️ SOBREVIVE Y ESCAPA A LA BASE";
      if (des) des.textContent = "La Bestia es " + BK.beastName + ". Evita hacer ruido, escóndete en arbustos, activa los 3 interruptores (o el paso secreto) para abrir la Base, equipa Espadas y Arcos en los baúles y acaba con ella.";
    }
  }

  function launchHuntArena() {
    const st = gSt(); if (!st) return;
    BK.phase = "PLAYING";
    BK.matchElapsed = 0;
    document.getElementById("bk-fullscreen-banner").classList.add("hidden");
    document.getElementById("bk-stealth-hud").classList.remove("hidden");
    document.getElementById("bk-action-dock").classList.remove("hidden");
    document.getElementById("bk-boss-wrap").classList.remove("hidden");
    document.getElementById("bk-vignette-danger").classList.remove("hidden");

    buildBeastTerritory();
    st.arenaBound = HALF;

    if (BK.playerRole === "beast") {
      BK.playerHp = BK.beastMaxHp; BK.playerMaxHp = BK.beastMaxHp;
      BK.activeSlot = 9; // Garras
      if (st.player) { st.player.hp = 100; st.player.pos.set(0, 0, -8); st.player.yaw = Math.PI; }
      document.getElementById("bk-act-crouch").classList.add("hidden");
      document.getElementById("bk-act-flash").classList.add("hidden");
      document.getElementById("bk-act-lunge").classList.remove("hidden");
      document.getElementById("bk-act-trap").classList.remove("hidden");
    } else {
      BK.playerHp = 100; BK.playerMaxHp = 100;
      BK.activeSlot = 0; // Desarmado al inicio
      if (st.player) { st.player.hp = 100; st.player.pos.set(0, 0, 25); st.player.yaw = 0; if (st.player.vel && st.player.vel.set) st.player.vel.set(0, 0, 0); } BK.hasLastPos = false;
      document.getElementById("bk-act-crouch").classList.remove("hidden");
      document.getElementById("bk-act-flash").classList.remove("hidden");
      document.getElementById("bk-act-lunge").classList.add("hidden");
      document.getElementById("bk-act-trap").classList.add("hidden");
    }
    syncWeaponHUDForBeastKill();
    restoreMobileTouchHUD();
    const zt = document.getElementById("hud-zone-title"); if (zt) zt.textContent = "BEASTKILL";
    const zs = document.getElementById("hud-zone-sub"); if (zs) zs.textContent = BK.playerRole === "beast" ? "Caza a los supervivientes" : "Llega a la Base y derrota a La Bestia";
  }

  function finishMatch(victory, title, desc, coinsReward) {
    if (BK.phase === "ENDED") return;
    BK.phase = "ENDED";
    if (coinsReward > 0) addCoins(coinsReward);

    const ban = document.getElementById("bk-fullscreen-banner");
    const tag = document.getElementById("bk-ban-tag");
    const tit = document.getElementById("bk-ban-title");
    const des = document.getElementById("bk-ban-desc");
    const bts = document.getElementById("bk-ban-btns");

    if (tag) { tag.textContent = victory ? "BEASTKILL // VICTORIA" : "BEASTKILL // DERROTA"; tag.style.color = victory ? "#4ade80" : "#ef4444"; }
    if (tit) tit.textContent = title;
    if (des) des.textContent = desc + (coinsReward > 0 ? (" (+" + coinsReward + " 🪙)") : "");
    if (bts) {
      bts.innerHTML = "";
      const bLob = document.createElement("button");
      bLob.className = "px-5 py-2.5 bg-gradient-to-r from-sky-500 to-blue-600 text-slate-950 font-black text-sm cursor-pointer";
      bLob.textContent = "🏛️ VOLVER AL LOBBY";
      bLob.addEventListener("click", returnToLobby);
      const bAg = document.createElement("button");
      bAg.className = "px-4 py-2.5 bg-slate-800 border border-slate-600 text-white font-bold text-sm cursor-pointer";
      bAg.textContent = "🔄 Jugar Otra Vez (Spawn)";
      bAg.addEventListener("click", () => enterSpawn());
      bts.appendChild(bLob); bts.appendChild(bAg);
    }
    const st = gSt(); if (st) st.modalOpen = true;
    try { if (document.pointerLockElement) document.exitPointerLock(); } catch (_) {}
    if (ban) ban.classList.remove("hidden");

    // Si perdieron todos, devolver automaticamente al Lobby tras 7 segundos si no pulsaron antes
    if (!victory) {
      setTimeout(() => { if (BK.active && BK.phase === "ENDED") returnToLobby(); }, 7000);
    }
  }

  function returnToLobby() {
    cleanup();
    if (E().buildLobby) E().buildLobby();
  }

  function cleanup() {
    if (!BK.active) return;
    BK.active = false; BK.phase = "IDLE";
    clearSceneData();
    if (BK.rootGroup && BK.rootGroup.parent) BK.rootGroup.parent.remove(BK.rootGroup);
    restoreNonBeastSceneBranches();
    document.body.classList.remove("thrax-bk-active");
    const sc = gScene();
    if (sc) { if (BK.savedBg) sc.background = BK.savedBg.clone(); if (BK.savedFog) sc.fog = BK.savedFog; }
    const weps = E().getWeapons ? E().getWeapons() : null;
    if (weps && BK.savedWeapons) {
      weps.length = 0;
      BK.savedWeapons.forEach(w => weps.push(Object.assign({}, w)));
      BK.savedWeapons = null;
      if (E().renderWeaponsHUD) E().renderWeaponsHUD();
    }
    ["bk-top-hud", "bk-stealth-hud", "bk-spawn-panel", "bk-action-dock", "bk-fullscreen-banner", "bk-vignette-danger"].forEach(id => {
      const el = document.getElementById(id); if (el) el.classList.add("hidden");
    });
  }

  // ==================== 9. ARMAS DE LA BASE, SIGILO Y HABILIDADES ====================
  function syncWeaponHUDForBeastKill() {
    const weps = E().getWeapons ? E().getWeapons() : null;
    const st = gSt();
    if (!weps || !st) return;
    weps.length = 0;
    if (BK.playerRole === "beast") {
      weps.push({ id: "knife", bkWeapon: "claws", key: "1", name: "Garras de la Bestia", damage: 42, cooldown: 0.55, melee: true, unlocked: true, ammo: Infinity });
      st.player.activeWeaponIdx = 0;
    } else {
      if (BK.hasSword) weps.push({ id: "knife", bkWeapon: "sword", key: "1", name: "Espada Rúnica", damage: 78, cooldown: 0.42, melee: true, unlocked: true, ammo: Infinity });
      if (BK.hasBow)   weps.push({ id: "rifle", bkWeapon: "bow", key: BK.hasSword ? "2" : "1", name: "Arco de Caza", damage: 72, cooldown: 0.48, melee: false, unlocked: true, ammo: BK.arrows });
      if (st.player.activeWeaponIdx >= weps.length) st.player.activeWeaponIdx = Math.max(0, weps.length - 1);
    }
    if (E().renderWeaponsHUD) E().renderWeaponsHUD();

    const mBtn = document.getElementById("bk-act-med");
    const sBtn = document.getElementById("bk-act-stam");
    if (mBtn) { mBtn.classList.toggle("hidden", BK.medkits <= 0 || BK.playerRole === "beast"); mBtn.textContent = "🩹 Cura ×" + BK.medkits; }
    if (sBtn) { sBtn.classList.toggle("hidden", BK.staminaPacks <= 0 || BK.playerRole === "beast"); sBtn.textContent = "⚡ Stam ×" + BK.staminaPacks; }
  }

  function toggleCrouch() {
    if (!BK.active || BK.phase !== "PLAYING" || BK.playerRole !== "survivor") return;
    BK.crouching = !BK.crouching;
    const b = document.getElementById("bk-act-crouch");
    if (b) b.classList.toggle("is-on", BK.crouching);
  }
  function toggleFlashlight() {
    if (!BK.active || BK.phase !== "PLAYING" || BK.playerRole !== "survivor") return;
    BK.flashlightOn = !BK.flashlightOn;
    if (BK.flashLight) BK.flashLight.intensity = BK.flashlightOn ? 4.2 : 0;
    const b = document.getElementById("bk-act-flash");
    if (b) b.classList.toggle("is-on", BK.flashlightOn);
  }
  function useMedkit() {
    if (!BK.active || BK.playerRole !== "survivor" || !BK.playerAlive || BK.medkits <= 0) return;
    BK.medkits -= 1; BK.playerHp = 100;
    const st = gSt(); if (st && st.player) st.player.hp = 100;
    const hb = document.getElementById("hud-hp-bar"), ht = document.getElementById("hud-hp-text");
    if (hb) hb.style.width = "100%"; if (ht) ht.textContent = "100 / 100";
    playBkSfx("chest"); gToast("🩹 Botiquín usado: Salud restaurada al 100%.", 2000);
    syncWeaponHUDForBeastKill();
  }
  function useStaminaPack() {
    if (!BK.active || BK.playerRole !== "survivor" || !BK.playerAlive || BK.staminaPacks <= 0) return;
    BK.staminaPacks -= 1; BK.speedBoostT = 45.0;
    const st = gSt(); if (st && st.player) { st.player.stamina = 100; st.player.staminaExhausted = false; }
    playBkSfx("chest"); gToast("⚡ Stamina Rápida activa durante 45 segundos.", 2200);
    syncWeaponHUDForBeastKill();
  }
  function triggerBeastLunge() {
    if (!BK.active || BK.playerRole !== "beast" || BK.lungeCd > 0) return;
    BK.lungeCd = 10.0; BK.lungeActiveT = 3.2;
    playBkSfx("roar"); gToast("🩸 ¡EMBESTIDA DEPREDADORA ACTIVA!", 1800);
  }
  function placeBeastTrapByPlayer() {
    const st = gSt();
    if (!BK.active || BK.playerRole !== "beast" || !st || !st.player || BK.trapPlaceCd > 0) return;
    BK.trapPlaceCd = 7.5;
    spawnTrap3D(st.player.pos.x, st.player.pos.z);
    playBkSfx("trap"); gToast("🪤 Trampa oculta colocada en el terreno.", 1800);
  }

  function unlockBaseGate(reason) {
    if (BK.baseUnlocked) return;
    BK.baseUnlocked = true;
    if (BK.gateCollider) BK.gateCollider.active = false;
    playBkSfx("switch");
    gToast("🔓 ¡PORTÓN DE LA BASE DESBLOQUEADO! (" + reason + ") ¡Corre a los baúles por Espadas y Arcos!", 4200);
  }

  function openChest(ch) {
    if (!BK.playerAlive || BK.playerRole !== "survivor") return;
    ch.opened = true;
    playBkSfx("chest");
    if (ch.kind === "sword") {
      BK.hasSword = true; BK.activeSlot = 1;
      gToast("⚔️ ¡Equipaste la ESPADA RÚNICA! Ataca a La Bestia cuerpo a cuerpo.", 2800);
    } else if (ch.kind === "bow") {
      BK.hasBow = true; BK.arrows = 28; BK.activeSlot = 2;
      gToast("🏹 ¡Equipaste el ARCO DE CAZA con 28 flechas!", 2800);
    } else if (ch.kind === "medkit") {
      BK.medkits = Math.min(3, BK.medkits + 1);
      gToast("🩹 Recogiste un Botiquín (pulsa [H] o botón Cura).", 2400);
    } else if (ch.kind === "stamina") {
      BK.staminaPacks = Math.min(3, BK.staminaPacks + 1);
      gToast("⚡ Recogiste Stamina Rápida (pulsa [X] o botón Stam).", 2400);
    }
    syncWeaponHUDForBeastKill();
  }

  function damageBeastEntity(dmg, pushVec, fromPlayer) {
    if (BK.playerRole === "beast") {
      BK.playerHp = Math.max(0, BK.playerHp - dmg);
      BK.beastHp = BK.playerHp;
      const st = gSt();
      if (st && st.player) {
        st.player.hp = Math.ceil((BK.playerHp / BK.beastMaxHp) * 100);
        st.player.hurtTimer = 0.25; st.cameraShake = Math.max(st.cameraShake || 0, 0.24);
      }
      if (BK.playerHp <= 0) {
        finishMatch(false, "DERROTA — LOS SUPERVIVIENTES TE CAZARON", "El escuadrón logró armarse en la Base y acabar con La Bestia.", 120);
      }
      return;
    }
    const b = BK.beastBot;
    if (!b || !b.alive) return;
    b.hp = Math.max(0, b.hp - dmg);
    BK.beastHp = b.hp;
    b.hitFlash = 0.14;
    if (pushVec) { b.pos.x += pushVec.x; b.pos.z += pushVec.z; resolveCols(b.pos, 0.72); }
    if (fromPlayer && E().spawnExplosion) E().spawnExplosion(b.pos.clone().add(new THREE.Vector3(0, 1.5, 0)), 0xef4444, 1.6);
    if (b.hp <= 0) {
      b.alive = false;
      if (E().spawnExplosion) E().spawnExplosion(b.pos.clone().add(new THREE.Vector3(0, 1.4, 0)), 0xf97316, 5.2);
      playBkSfx("roar");
      finishMatch(true, "🏆 ¡LA BESTIA HA CAÍDO!", "El equipo cooperó, desbloqueó la Base y cazó a La Bestia con el armamento de los cofres.", 750);
    }
  }

  function damageSurvivorPlayer(dmg) {
    if (!BK.playerAlive || BK.playerRole !== "survivor") return;
    BK.playerHp = Math.max(0, BK.playerHp - dmg);
    const st = gSt();
    if (st && st.player) {
      st.player.hp = Math.ceil(BK.playerHp);
      st.player.hurtTimer = 0.30; st.cameraShake = Math.max(st.cameraShake || 0, 0.32);
    }
    const hb = document.getElementById("hud-hp-bar"), ht = document.getElementById("hud-hp-text");
    if (hb) hb.style.width = Math.ceil(BK.playerHp) + "%";
    if (ht) ht.textContent = Math.ceil(BK.playerHp) + " / 100";

    if (BK.playerHp <= 0) {
      BK.playerAlive = false;
      document.getElementById("bk-act-spec").classList.remove("hidden");
      gToast("☠️ La Bestia te atrapó. Observando a los supervivientes restantes...", 3600);
      checkAllSurvivorsDead();
    }
  }

  function checkAllSurvivorsDead() {
    const aliveBots = BK.bots.filter(b => b.alive).length;
    const aliveTotal = aliveBots + (BK.playerRole === "survivor" && BK.playerAlive ? 1 : 0);
    if (aliveTotal <= 0) {
      if (BK.playerRole === "beast") {
        finishMatch(true, "🩸 VICTORIA DEPREDADORA", "Has cazado a todos los supervivientes antes de que pudieran derrotarte.", 650);
      } else {
        finishMatch(false, "☠️ TODOS LOS SUPERVIVIENTES CAYERON", "La Bestia dominó el territorio. Regresando al Lobby...", 80);
      }
    }
  }

  // ==================== 10. ATAQUES: ESPADA, ARCO CON FLECHAS 3D Y GARRAS ====================
  function fireArrow3D(origin, dir, fromBeastTeam, dmg) {
    const wg = ensureBkRootGroup(); if (!wg) return;
    const g = new THREE.Group();
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.85, 6), new THREE.MeshBasicMaterial({ color: 0xfef08a }));
    shaft.rotation.x = Math.PI / 2;
    const tip = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.18, 6), new THREE.MeshBasicMaterial({ color: 0x38bdf8 }));
    tip.rotation.x = Math.PI / 2; tip.position.z = 0.48;
    g.add(shaft, tip);
    g.position.copy(origin);
    g.lookAt(origin.clone().add(dir));
    wg.add(g);
    BK.arrows3D.push({ mesh: g, vel: dir.clone().multiplyScalar(36), dmg: dmg || 72, age: 0, fromPlayer: !fromBeastTeam });
  }

  function interceptFire() {
    if (!BK.active) return false;
    if (BK.phase !== "PLAYING" || !BK.playerAlive) return true;
    const st = gSt(), cam = gCam();
    if (!st || !cam || BK.fireCd > 0) return true;

    const origin = new THREE.Vector3(), fwd = new THREE.Vector3();
    cam.getWorldPosition(origin); cam.getWorldDirection(fwd);

    if (BK.playerRole === "beast") {
      BK.fireCd = 0.55; st.player.recoil = 0.24;
      playBkSfx("slash");
      let hit = false;
      BK.bots.forEach(bot => {
        if (!bot.alive) return;
        const d = Math.hypot(bot.pos.x - st.player.pos.x, bot.pos.z - st.player.pos.z);
        if (d < 3.4) {
          const toB = new THREE.Vector3(bot.pos.x - st.player.pos.x, 0, bot.pos.z - st.player.pos.z).normalize();
          const fFlat = fwd.clone().setY(0).normalize();
          if (toB.dot(fFlat) > 0.25 || d < 1.6) {
            hit = true;
            bot.hp = Math.max(0, bot.hp - 42);
            refreshBotTag(bot);
            if (E().spawnExplosion) E().spawnExplosion(bot.pos.clone().add(new THREE.Vector3(0, 1.1, 0)), 0xef4444, 1.5);
            if (bot.hp <= 0) {
              bot.alive = false; bot.mesh.rotation.x = Math.PI * 0.48; refreshBotTag(bot);
              gToast("🩸 ¡Atrapaste a " + bot.name + "!", 2200);
              checkAllSurvivorsDead();
            }
          }
        }
      });
      if (!hit) emitSoundPing(st.player.pos.x, st.player.pos.z, 0.5, 0xef4444);
      return true;
    }

    // Superviviente: desarmado no puede atacar hasta abrir baules en la Base
    const weps = E().getWeapons ? E().getWeapons() : [];
    const curW = weps[st.player.activeWeaponIdx] || null;
    if (!curW || !curW.bkWeapon) {
      gToast("🔓 Estás desarmado: llega a la Base y abre los baúles de Espadas o Arcos.", 2200);
      return true;
    }

    if (curW.bkWeapon === "sword") {
      BK.fireCd = 0.42; st.player.recoil = 0.22;
      playBkSfx("slash");
      BK.noiseLevel = Math.min(100, BK.noiseLevel + 28);
      if (BK.beastBot && BK.beastBot.alive) {
        const d = Math.hypot(BK.beastBot.pos.x - st.player.pos.x, BK.beastBot.pos.z - st.player.pos.z);
        if (d < 4.2) {
          const push = fwd.clone().setY(0).normalize().multiplyScalar(1.8);
          damageBeastEntity(78, push, true);
          gToast("⚔️ ¡Corte directo a La Bestia (-78 HP)!", 1200);
        }
      }
      return true;
    }

    if (curW.bkWeapon === "bow") {
      if (BK.arrows <= 0) { gToast("🏹 Sin flechas — recarga en el Baúl de Arcos de la Base.", 1800); return true; }
      BK.fireCd = 0.46; BK.arrows -= 1; curW.ammo = BK.arrows; st.player.recoil = 0.16;
      playBkSfx("bow");
      BK.noiseLevel = Math.min(100, BK.noiseLevel + 16);
      const start = new THREE.Vector3(st.player.pos.x, st.player.pos.y + 1.48, st.player.pos.z).addScaledVector(fwd, 0.7);
      fireArrow3D(start, fwd, false, 72);
      if (E().renderWeaponsHUD) E().renderWeaponsHUD();
      return true;
    }
    return true;
  }

  // ==================== 11. BUCLE PRINCIPAL DE BEASTKILL (PORTAL VERDE OFICIAL) ====================
  function findOfficialBeastPortalPos(st, wg) {
    if (BK.officialPortalPos) return BK.officialPortalPos;

    if (st && typeof st === "object") {
      const vals = Object.values(st);
      for (let i = 0; i < vals.length; i++) {
        const arr = vals[i];
        if (!Array.isArray(arr) || arr.length > 30) continue;
        for (let j = 0; j < arr.length; j++) {
          const it = arr[j];
          if (!it || typeof it !== "object") continue;
          const raw = ((it.id || "") + " " + (it.key || "") + " " + (it.name || "") + " " + (it.title || "") + " " + (it.label || "") + " " + (it.sub || "")).toLowerCase();
          if (raw.includes("beast")) {
            if (typeof it.x === "number" && typeof it.z === "number") { BK.officialPortalPos = { x: it.x, z: it.z }; return BK.officialPortalPos; }
            if (it.pos && typeof it.pos.x === "number") { BK.officialPortalPos = { x: it.pos.x, z: it.pos.z }; return BK.officialPortalPos; }
            if (it.mesh && it.mesh.position) { BK.officialPortalPos = { x: it.mesh.position.x, z: it.mesh.position.z }; return BK.officialPortalPos; }
          }
        }
      }
    }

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

  function hideResidualBeastPadlock(wg, pPos) {
    if (!wg || !pPos || !wg.traverse) return;
    const box = new THREE.Box3(), sz = new THREE.Vector3(), ctr = new THREE.Vector3();
    wg.traverse(obj => {
      if (!obj || !obj.isMesh || !obj.visible) return;
      if (obj.material && obj.material.map) return; // Conservar textos/letreros
      box.setFromObject(obj);
      box.getSize(sz); box.getCenter(ctr);
      // Candado 3D: malla compacta (< 1.5m) flotando en el centro del portal verde (y entre 1.5 y 3.6)
      if (Math.hypot(ctr.x - pPos.x, ctr.z - pPos.z) < 1.55 && ctr.y > 1.35 && ctr.y < 4.55) {
        if (sz.x < 1.85 && sz.y < 1.85 && sz.z < 1.85) {
          obj.visible = false;
        }
      }
    });
  }

  function postUpdatePlayer(dt) {
    const st = gSt(), wg = gWorld(), cam = gCam();
    if (!st || !st.player) return;

    if (st.mode === "LOBBY") {
      if (BK.active) cleanup();
      const pPos = findOfficialBeastPortalPos(st, wg);
      if (pPos) {
        hideResidualBeastPadlock(wg, pPos);
        const d = Math.hypot(st.player.pos.x - pPos.x, st.player.pos.z - pPos.z);
        BK.nearOfficialPortal = (d < 4.6);
        if (BK.nearOfficialPortal && E().setInteractPrompt) {
          E().setInteractPrompt("Entrar al Spawn de BEASTKILL [E]", enterSpawn);
        }
      } else {
        BK.nearOfficialPortal = false;
      }
      return;
    }

    BK.nearOfficialPortal = false;
    if (!BK.active) return;
    const bkWg = ensureBkRootGroup();
    hideNonBeastSceneBranches();
    if (st.mode !== "PLAYING") { cleanup(); return; }

    const p = st.player;
    const nowSec = performance.now() * 0.001;

    // 2. Fase SPAWN de emparejamiento
    if (BK.phase === "SPAWN") {
      resolveCols(p.pos, 0.5);
      p.pos.y = 0;
      const rig = gRig(); if (rig) rig.position.copy(p.pos);

      BK.spawnTimer -= dt;
      if (nowSec - BK.lastHeartbeat > 1.2) {
        BK.lastHeartbeat = nowSec;
        if (BK.channel) { try { BK.channel.postMessage({ type: "presence", uid: PLAYER_UID, name: getPlayerDisplayName() }); } catch (_) {} }
      }
      BK.spawnPuppets.forEach(sp => {
        sp.mesh.position.y = Math.abs(Math.sin(nowSec * 2 + sp.phase)) * 0.04;
      });
      updateSpawnRosterUI();
      const obj = document.getElementById("bk-obj-txt");
      if (obj) obj.textContent = "Emparejamiento en el Spawn · Sorteo de La Bestia en " + Math.max(0, Math.ceil(BK.spawnTimer)) + "s";
      if (BK.spawnTimer <= 0) startRoleRevealAndMatch();
      return;
    }

    // 3. Fase REVEAL (anuncio de rol)
    if (BK.phase === "REVEAL") {
      BK.revealTimer -= dt;
      if (BK.revealTimer <= 0) launchHuntArena();
      return;
    }

    if (BK.phase !== "PLAYING") return;

    // 4. Fase PLAYING: Fisicas, ruido, sigilo, IA entrenada y combate
    BK.matchElapsed += dt;
    if (BK.fireCd > 0) BK.fireCd = Math.max(0, BK.fireCd - dt);
    if (BK.lungeCd > 0) BK.lungeCd = Math.max(0, BK.lungeCd - dt);
    if (BK.lungeActiveT > 0) BK.lungeActiveT = Math.max(0, BK.lungeActiveT - dt);
    if (BK.trapPlaceCd > 0) BK.trapPlaceCd = Math.max(0, BK.trapPlaceCd - dt);
    if (BK.speedBoostT > 0) {
      BK.speedBoostT = Math.max(0, BK.speedBoostT - dt);
      p.stamina = 100; p.staminaExhausted = false;
    }

    // Desplazamiento ajustado por rol / trampa / sigilo / embestida
    let moveDist = 0;
    if (BK.hasLastPos && BK.playerAlive) {
      const dx = p.pos.x - BK.lastPos.x, dz = p.pos.z - BK.lastPos.z;
      moveDist = Math.hypot(dx, dz);
      if (BK.trappedTimer > 0) {
        BK.trappedTimer = Math.max(0, BK.trappedTimer - dt);
        p.pos.x = BK.lastPos.x; p.pos.z = BK.lastPos.z;
      } else if (BK.playerRole === "beast") {
        const mult = BK.lungeActiveT > 0 ? 0.65 : 0.28;
        p.pos.x += dx * mult; p.pos.z += dz * mult;
      } else if (BK.crouching) {
        p.pos.x = BK.lastPos.x + dx * 0.56; p.pos.z = BK.lastPos.z + dz * 0.56;
      } else if (BK.speedBoostT > 0) {
        p.pos.x += dx * 0.42; p.pos.z += dz * 0.42;
      }
    }

    if (BK.playerAlive) {
      resolveCols(p.pos, 0.52);
      p.pos.y = 0;
      const rig = gRig();
      if (rig) { rig.position.copy(p.pos); rig.scale.y = BK.crouching ? 0.72 : 1.0; }
    } else {
      // Camara espectador siguiendo a los bots sobrevivientes vivos
      const aliveBots = BK.bots.filter(b => b.alive);
      if (aliveBots.length > 0) {
        const tgt = aliveBots[BK.playerSpecIdx % aliveBots.length];
        p.pos.set(tgt.pos.x, 2.2, tgt.pos.z + 4.0);
      }
    }
    BK.lastPos.copy(p.pos); BK.hasLastPos = true;

    // Linterna del jugador
    if (BK.flashLight && cam) {
      const fwd = new THREE.Vector3(); cam.getWorldDirection(fwd);
      BK.flashLight.position.set(p.pos.x, p.pos.y + 1.5, p.pos.z);
      BK.flashTarget.position.set(BK.flashLight.position.x + fwd.x * 14, Math.max(0.15, BK.flashLight.position.y + (fwd.y - 0.14) * 14), BK.flashLight.position.z + fwd.z * 14);
    }

    // Ruido y ocultacion en arbustos (si eres superviviente)
    if (BK.playerRole === "survivor" && BK.playerAlive) {
      BK.hiddenInBush = BK.bushes.some(b => Math.hypot(p.pos.x - b.x, p.pos.z - b.z) < b.rad) && (BK.crouching || moveDist < 0.04);
      const spd = moveDist / Math.max(dt, 0.008);
      const targetNoise = BK.hiddenInBush ? 0 : (BK.crouching ? spd * 3 : spd * 14);
      BK.noiseLevel = Math.max(0, Math.min(100, BK.noiseLevel + (targetNoise - BK.noiseLevel) * Math.min(1, dt * 4.5)));
      if (BK.noiseLevel > 58 && nowSec - BK.lastNoiseBroadcast > 1.3) {
        BK.lastNoiseBroadcast = nowSec;
        emitSoundPing(p.pos.x, p.pos.z, BK.noiseLevel / 100, 0xfacc15);
      }
      // Trampas de la Bestia
      BK.traps.forEach(tr => {
        if (tr.active && Math.hypot(p.pos.x - tr.x, p.pos.z - tr.z) < 0.85) {
          tr.active = false; tr.mesh.visible = false;
          BK.trappedTimer = 2.6;
          damageSurvivorPlayer(15);
          playBkSfx("trap");
          emitSoundPing(p.pos.x, p.pos.z, 1.0, 0xef4444);
          gToast("🪤 ¡Caíste en una trampa de La Bestia! Inmovilizado 2.6s (ella escuchó el golpe).", 2800);
        }
      });
    }

    // Animar apertura de porton de la Base y tapas de baules
    if (BK.baseUnlocked && BK.gateOpenProg < 1 && BK.gateLeft && BK.gateRight) {
      BK.gateOpenProg = Math.min(1, BK.gateOpenProg + dt * 0.75);
      BK.gateLeft.position.x  = -1.5 - BK.gateOpenProg * 3.1;
      BK.gateRight.position.x =  1.5 + BK.gateOpenProg * 3.1;
    }
    BK.chests.forEach(ch => {
      if (ch.opened && ch.openProg < 1) {
        ch.openProg = Math.min(1, ch.openProg + dt * 3.5);
        ch.lidPivot.rotation.x = -ch.openProg * 1.35;
      }
    });

    // Interacciones [E] del jugador superviviente (Interruptores, Camino Secreto, Baules)
    let promptTxt = null, promptFn = null;
    if (BK.playerRole === "survivor" && BK.playerAlive) {
      for (let i = 0; i < BK.switches.length; i++) {
        const sw = BK.switches[i];
        if (!sw.done && Math.hypot(p.pos.x - sw.x, p.pos.z - sw.z) < 2.9) {
          promptTxt = "Activar " + sw.name + " [E]";
          promptFn = () => {
            sw.done = true; sw.ledMat.color.setHex(0x22c55e); if (sw.beamMat) sw.beamMat.color.setHex(0x22c55e); sw.light.color.setHex(0x22c55e);
            BK.switchesDone += 1;
            playBkSfx("switch");
            emitSoundPing(sw.x, sw.z, 0.9, 0x38bdf8);
            gToast("⚡ Interruptor " + BK.switchesDone + "/3 activado (" + sw.name + ").", 2400);
            if (BK.switchesDone >= 3) unlockBaseGate("3/3 Interruptores");
          };
          break;
        }
      }
      if (!promptTxt && BK.secretWallCol && BK.secretWallCol.active && Math.hypot(p.pos.x - (-12.8), p.pos.z - (-23.1)) < 2.8) {
        promptTxt = "Forzar Camino Secreto a la Base [E]";
        promptFn = () => {
          BK.secretWallCol.active = false;
          if (BK.secretWallMesh) BK.secretWallMesh.visible = false;
          playBkSfx("switch");
          unlockBaseGate("Camino Secreto descubierto");
        };
      }
      if (!promptTxt) {
        for (let i = 0; i < BK.chests.length; i++) {
          const ch = BK.chests[i];
          if (Math.hypot(p.pos.x - ch.x, p.pos.z - ch.z) < 2.7) {
            promptTxt = "Abrir " + ch.label + " [E]";
            promptFn = () => openChest(ch);
            break;
          }
        }
      }
    }
    if (E().setInteractPrompt) E().setInteractPrompt(promptTxt, promptFn);

    // Actualizar flechas 3D en vuelo
    for (let i = BK.arrows3D.length - 1; i >= 0; i--) {
      const ar = BK.arrows3D[i];
      ar.age += dt;
      ar.vel.y -= 6.5 * dt;
      ar.mesh.position.addScaledVector(ar.vel, dt);
      let hit = isBlocked(ar.mesh.position.x, ar.mesh.position.z, 0.12) || ar.mesh.position.y < 0.05;
      if (!hit) {
        const bPos = BK.playerRole === "beast" ? p.pos : (BK.beastBot && BK.beastBot.alive ? BK.beastBot.pos : null);
        if (bPos && Math.hypot(ar.mesh.position.x - bPos.x, ar.mesh.position.z - bPos.z) < 1.15 && ar.mesh.position.y < 2.6) {
          const isHead = ar.mesh.position.y > 1.9;
          damageBeastEntity(isHead ? Math.round(ar.dmg * 1.6) : ar.dmg, ar.vel.clone().setY(0).normalize().multiplyScalar(0.6), ar.fromPlayer);
          hit = true;
        }
      }
      if (hit || ar.age > 2.2) { try { bkWg.remove(ar.mesh); } catch (_) {} BK.arrows3D.splice(i, 1); }
    }

    // Ondas de sonido 3D (visibles especialmente para La Bestia)
    for (let i = BK.soundPings.length - 1; i >= 0; i--) {
      const sp = BK.soundPings[i];
      sp.age += dt;
      const t = sp.age / sp.maxAge;
      sp.mesh.scale.setScalar(1 + t * sp.maxScale);
      sp.mat.opacity = (1 - t) * (BK.playerRole === "beast" ? 0.90 : 0.45);
      if (sp.age >= sp.maxAge) { try { bkWg.remove(sp.mesh); sp.mat.dispose(); } catch (_) {} BK.soundPings.splice(i, 1); }
    }

    // ---- IA DE LOS BOTS SUPERVIVIENTES ALTAMENTE ENTRENADOS ----
    const beastPos = (BK.playerRole === "beast") ? p.pos : (BK.beastBot && BK.beastBot.alive ? BK.beastBot.pos : null);
    BK.bots.forEach((bot, idx) => {
      if (!bot.alive) return;
      if (bot.trappedT > 0) { bot.trappedT = Math.max(0, bot.trappedT - dt); return; }
      if (bot.attackCd > 0) bot.attackCd -= dt;
      if (bot.pingCd > 0) bot.pingCd -= dt;

      // Comprobar trampas
      BK.traps.forEach(tr => {
        if (tr.active && Math.hypot(bot.pos.x - tr.x, bot.pos.z - tr.z) < 0.85) {
          tr.active = false; tr.mesh.visible = false;
          bot.trappedT = 2.4; bot.hp = Math.max(1, bot.hp - 14);
          refreshBotTag(bot);
          emitSoundPing(bot.pos.x, bot.pos.z, 1.0, 0xef4444);
        }
      });

      const dBeast = beastPos ? Math.hypot(beastPos.x - bot.pos.x, beastPos.z - bot.pos.z) : 999;
      let goalX = 0, goalZ = 0, spd = 4.6, wantGoal = false;
      bot.hidden = false;

      if (BK.baseUnlocked && !bot.weapon) {
        // Prioridad: entrar a la Base y equipar Espada o Arco de los baules
        const chest = BK.chests[idx % 2]; // Alternan entre Espada y Arco
        goalX = chest.x; goalZ = chest.z + 1.2; spd = 5.4; wantGoal = true;
        if (Math.hypot(bot.pos.x - chest.x, bot.pos.z - chest.z) < 2.6) {
          chest.opened = true;
          bot.weapon = (idx % 2 === 0) ? "sword" : "bow";
          bot.hp = Math.min(bot.maxHp, bot.hp + 45);
          const pts = bot.mesh.userData.parts;
          if (pts) { pts.swordMesh.visible = (bot.weapon === "sword"); pts.bowMesh.visible = (bot.weapon === "bow"); }
          refreshBotTag(bot);
          gToast("⚔️ " + bot.name + " abrió un baúl en la Base y equipó " + (bot.weapon === "sword" ? "Espada Rúnica" : "Arco de Caza") + ".", 2200);
        }
      } else if (bot.weapon && beastPos) {
        // Contraataque coordinado contra La Bestia
        const idealDist = bot.weapon === "bow" ? 11.5 : 2.3;
        if (dBeast > idealDist) { goalX = beastPos.x; goalZ = beastPos.z; spd = 5.2; wantGoal = true; }
        else if (bot.weapon === "bow" && dBeast < 7.5) {
          goalX = bot.pos.x + (bot.pos.x - beastPos.x); goalZ = bot.pos.z + (bot.pos.z - beastPos.z); spd = 4.9; wantGoal = true;
        }
        bot.mesh.rotation.y = Math.atan2(beastPos.x - bot.pos.x, beastPos.z - bot.pos.z);
        if (bot.attackCd <= 0) {
          if (bot.weapon === "sword" && dBeast < 3.4) {
            bot.attackCd = 0.72;
            damageBeastEntity(48, new THREE.Vector3(), false);
            playBkSfx("slash");
          } else if (bot.weapon === "bow" && dBeast < 24 && hasLOS(bot.pos.x, bot.pos.z, beastPos.x, beastPos.z)) {
            bot.attackCd = 1.15;
            const dir = new THREE.Vector3(beastPos.x - bot.pos.x, 0.35, beastPos.z - bot.pos.z).normalize();
            fireArrow3D(new THREE.Vector3(bot.pos.x, 1.4, bot.pos.z), dir, true, 46);
            playBkSfx("bow");
          }
        }
      } else {
        // Fase sigilo / exploracion / distraccion antes de abrir la Base
        if (dBeast < 10.5 && bot.roleAI !== "distract") {
          // Evadir hacia arbusto cercano o alejarse
          const bush = BK.bushes.find(b => Math.hypot(b.x - bot.pos.x, b.z - bot.pos.z) < 8 && Math.hypot(b.x - beastPos.x, b.z - beastPos.z) > 6.5);
          if (bush && Math.hypot(bush.x - bot.pos.x, bush.z - bot.pos.z) < 1.6) {
            bot.hidden = true; spd = 0;
          } else {
            goalX = bot.pos.x + (bot.pos.x - beastPos.x); goalZ = bot.pos.z + (bot.pos.z - beastPos.z); spd = 5.5; wantGoal = true;
          }
        } else {
          const pendSw = BK.switches.find(s => !s.done);
          if (pendSw) {
            goalX = pendSw.x; goalZ = pendSw.z + 1.2; spd = 4.7; wantGoal = true;
            if (Math.hypot(bot.pos.x - pendSw.x, bot.pos.z - pendSw.z) < 2.6) {
              pendSw.done = true; pendSw.ledMat.color.setHex(0x22c55e); if (pendSw.beamMat) pendSw.beamMat.color.setHex(0x22c55e); pendSw.light.color.setHex(0x22c55e);
              BK.switchesDone += 1;
              playBkSfx("switch");
              emitSoundPing(pendSw.x, pendSw.z, 0.9, 0x38bdf8);
              gToast("⚡ " + bot.name + " activó " + pendSw.name + " (" + BK.switchesDone + "/3).", 2400);
              if (BK.switchesDone >= 3) unlockBaseGate("3/3 Interruptores");
            }
          }
        }
      }

      if (wantGoal && spd > 0.1) {
        const dx = goalX - bot.pos.x, dz = goalZ - bot.pos.z, dl = Math.hypot(dx, dz) || 1;
        const [sx, sz] = steer(bot, dx / dl, dz / dl);
        bot.pos.x += sx * spd * dt; bot.pos.z += sz * spd * dt;
        resolveCols(bot.pos, 0.48);
        bot.mesh.rotation.y = Math.atan2(sx, sz);
        bot.animPhase += dt * spd * 2.2;
        const pts = bot.mesh.userData.parts;
        if (pts) { const sw = Math.sin(bot.animPhase) * 0.6; pts.legL.rotation.x = sw; pts.legR.rotation.x = -sw; }
        // Emitir ping de ruido si corre cerca de la Bestia
        if (spd > 5.0 && bot.pingCd <= 0) {
          bot.pingCd = 2.4;
          emitSoundPing(bot.pos.x, bot.pos.z, 0.7, 0xfacc15);
        }
      }
      bot.mesh.position.copy(bot.pos);
    });

    // ---- IA DE LA BESTIA (CUANDO ES BOT) ----
    if (BK.beastBot && BK.beastBot.alive) {
      const bb = BK.beastBot;
      if (bb.attackCd > 0) bb.attackCd -= dt;
      if (bb.trapCd > 0) bb.trapCd -= dt;
      if (bb.roarCd > 0) bb.roarCd -= dt;

      // Buscar presa visible o audible
      const targets = [];
      if (BK.playerRole === "survivor" && BK.playerAlive) {
        const dp = Math.hypot(p.pos.x - bb.pos.x, p.pos.z - bb.pos.z);
        const vis = (!BK.hiddenInBush || dp < 3.0) && dp < (BK.flashlightOn ? 24 : 16) && hasLOS(bb.pos.x, bb.pos.z, p.pos.x, p.pos.z);
        const heard = BK.noiseLevel > 48 && dp < 28;
        if (vis || heard) targets.push({ isP: true, pos: p.pos, d: dp });
      }
      BK.bots.forEach(bot => {
        if (!bot.alive) return;
        const db = Math.hypot(bot.pos.x - bb.pos.x, bot.pos.z - bb.pos.z);
        if ((!bot.hidden || db < 3.0) && db < 22 && hasLOS(bb.pos.x, bb.pos.z, bot.pos.x, bot.pos.z)) {
          targets.push({ isP: false, bot, pos: bot.pos, d: db });
        }
      });
      targets.sort((a, b) => a.d - b.d);

      const patrolPts = [[-20, -3], [20, -5], [0, 4], [-10, 18], [10, 16], [0, -14]];
      let tx = 0, tz = 0, spd = bb.speed;

      if (targets.length > 0) {
        const prey = targets[0];
        tx = prey.pos.x; tz = prey.pos.z;
        spd = 6.9; // Caza frenetica
        if (bb.roarCd <= 0 && prey.d < 15) { bb.roarCd = 13; playBkSfx("roar"); }
        if (prey.d < 2.25 && bb.attackCd <= 0) {
          bb.attackCd = 0.85;
          playBkSfx("slash");
          if (prey.isP) damageSurvivorPlayer(34);
          else {
            prey.bot.hp = Math.max(0, prey.bot.hp - 34);
            refreshBotTag(prey.bot);
            if (prey.bot.hp <= 0) {
              prey.bot.alive = false; prey.bot.mesh.rotation.x = Math.PI * 0.48; refreshBotTag(prey.bot);
              gToast("☠️ La Bestia atrapó a " + prey.bot.name + ".", 2400);
              checkAllSurvivorsDead();
            }
          }
        }
      } else if (bb.investigatePos && bb.investigateT > 0) {
        bb.investigateT -= dt;
        tx = bb.investigatePos.x; tz = bb.investigatePos.z; spd = 6.1;
        if (Math.hypot(tx - bb.pos.x, tz - bb.pos.z) < 2.2) bb.investigateT = 0;
      } else {
        const wp = patrolPts[bb.patrolIdx % patrolPts.length];
        tx = wp[0]; tz = wp[1]; spd = 5.0;
        if (Math.hypot(tx - bb.pos.x, tz - bb.pos.z) < 2.5) bb.patrolIdx += 1;
      }

      if (bb.trapCd <= 0 && BK.traps.length < 7) {
        bb.trapCd = 14.0;
        spawnTrap3D(bb.pos.x, bb.pos.z);
      }

      const dx = tx - bb.pos.x, dz = tz - bb.pos.z, dl = Math.hypot(dx, dz) || 1;
      if (dl > 1.5) {
        const [sx, sz] = steer(bb, dx / dl, dz / dl);
        bb.pos.x += sx * spd * dt; bb.pos.z += sz * spd * dt;
        resolveCols(bb.pos, 0.72);
        bb.mesh.rotation.y = Math.atan2(sx, sz);
        bb.animPhase += dt * spd * 1.9;
        const pts = bb.mesh.userData.parts;
        if (pts) {
          const sw = Math.sin(bb.animPhase) * 0.72;
          pts.legL.rotation.x = sw; pts.legR.rotation.x = -sw;
          pts.armL.rotation.x = -0.85 - sw * 0.45; pts.armR.rotation.x = -0.85 + sw * 0.45;
          pts.upper.rotation.x = 0.28 + Math.abs(sw) * 0.08;
        }
      }
      bb.mesh.position.copy(bb.pos);

      // Latido cardiaco y viñeta roja cuando La Bestia esta cerca del superviviente
      if (BK.playerRole === "survivor" && BK.playerAlive) {
        const dp = Math.hypot(bb.pos.x - p.pos.x, bb.pos.z - p.pos.z);
        const vig = document.getElementById("bk-vignette-danger");
        if (vig) {
          const intens = dp < 16 ? Math.min(0.75, (1 - dp / 16) * 0.85) : 0;
          vig.style.boxShadow = "inset 0 0 120px rgba(220, 38, 38, " + intens.toFixed(2) + ")";
        }
        if (dp < 15) {
          BK.heartTimer -= dt;
          if (BK.heartTimer <= 0) { BK.heartTimer = Math.max(0.32, (dp / 15) * 0.95); playBkSfx("heart"); }
        }
      }
    }

    // ---- ACTUALIZAR HUD EN VIVO ----
    const roleEl = document.getElementById("bk-role-tag");
    const objEl  = document.getElementById("bk-obj-txt");
    const bHpEl  = document.getElementById("bk-boss-hp");
    const bFill  = document.getElementById("bk-boss-fill");
    const stStat = document.getElementById("bk-stealth-state");
    const nPct   = document.getElementById("bk-noise-pct");
    const nFill  = document.getElementById("bk-noise-fill");
    const sCnt   = document.getElementById("bk-surv-count");

    const aliveSurvs = BK.bots.filter(b => b.alive).length + (BK.playerRole === "survivor" && BK.playerAlive ? 1 : 0);
    if (sCnt) sCnt.textContent = "Supervivientes vivos: " + aliveSurvs + " / 4";
    if (bHpEl) bHpEl.textContent = Math.ceil(BK.beastHp) + " / " + BK.beastMaxHp;
    if (bFill) bFill.style.width = Math.max(0, Math.min(100, (BK.beastHp / BK.beastMaxHp) * 100)) + "%";

    if (BK.playerRole === "beast") {
      if (roleEl) roleEl.textContent = "BEASTKILL // ROL: LA BESTIA";
      if (objEl)  objEl.textContent  = BK.baseUnlocked ? "¡LA BASE ESTÁ ABIERTA! Caza a los supervivientes antes de que te abatan." : ("Caza a los supervivientes (" + aliveSurvs + " vivos) · Interruptores: " + BK.switchesDone + "/3");
      if (stStat) stStat.textContent = BK.lungeActiveT > 0 ? "🩸 EMBESTIDA ACTIVA" : "RADAR DE RUIDO";
      if (nPct)   nPct.textContent   = BK.lungeCd > 0 ? ("CD " + Math.ceil(BK.lungeCd) + "s") : "LISTO";
      if (nFill)  nFill.style.width  = (BK.lungeCd > 0 ? Math.max(0, 100 - (BK.lungeCd / 10) * 100) : 100) + "%";
    } else {
      if (roleEl) roleEl.textContent = "BEASTKILL // SUPERVIVIENTE · BESTIA: " + BK.beastName.toUpperCase();
      if (objEl)  objEl.textContent  = !BK.baseUnlocked
        ? ("Activa interruptores (" + BK.switchesDone + "/3) o halla el Camino Secreto para abrir la Base Norte.")
        : ((!BK.hasSword && !BK.hasBow) ? "¡BASE ABIERTA! Abre los baúles de Espada y Arco en la Base Norte." : "¡Armado! Coopera con los bots y acaba con La Bestia.");
      if (stStat) stStat.textContent = BK.hiddenInBush ? "🌿 OCULTO EN ARBUSTO" : (BK.crouching ? "🥷 MODO SIGILO" : "NIVEL DE RUIDO");
      if (nPct)   nPct.textContent   = Math.round(BK.noiseLevel) + "%";
      if (nFill)  nFill.style.width  = Math.round(BK.noiseLevel) + "%";
    }
  }

  function getHeldSpec() {
    if (!BK.active) return null;
    if (BK.phase !== "PLAYING" || !BK.playerAlive) return { hidden: true };
    if (BK.playerRole === "beast") return { sig: "bk_claws", cls: "claws", id: "bk_claws", col: "#ef4444", reloading: false };
    const st = gSt(), weps = E().getWeapons ? E().getWeapons() : [];
    const w = weps[st && st.player ? st.player.activeWeaponIdx : 0];
    if (!w || !w.bkWeapon) return { hidden: true }; // Desarmado al inicio
    if (w.bkWeapon === "sword") return { sig: "bk_sword", cls: "melee", id: "bk_sword", col: "#38bdf8", reloading: false };
    if (w.bkWeapon === "bow")   return { sig: "bk_bow",   cls: "bow",   id: "bk_bow",   col: "#f59e0b", reloading: false };
    return { hidden: true };
  }

  // Atajos de teclado globales en BeastKill
  window.addEventListener("keydown", (e) => {
    const stNow = gSt();
    if (stNow && stNow.mode === "LOBBY" && !stNow.modalOpen && BK.nearOfficialPortal && e.code === "KeyE") {
      e.preventDefault(); e.stopImmediatePropagation();
      enterSpawn();
      return;
    }
    if (!BK.active || BK.phase !== "PLAYING") return;
    const tag = (document.activeElement && document.activeElement.tagName || "").toLowerCase();
    if (tag === "input" || tag === "textarea") return;
    if (e.code === "ControlLeft" || e.code === "KeyC") toggleCrouch();
    else if (e.code === "KeyF") toggleFlashlight();
    else if (e.code === "KeyH") useMedkit();
    else if (e.code === "KeyX") useStaminaPack();
    else if (e.code === "KeyG") triggerBeastLunge();
    else if (e.code === "KeyV") placeBeastTrapByPlayer();
  }, true);

  window.BeastKillMode = {
    isActive: () => BK.active,
    isPlayerBeast: () => BK.active && BK.playerRole === "beast",
    isNearOfficialPortal: () => !!BK.nearOfficialPortal,
    enterSpawn,
    cleanup,
    postUpdatePlayer,
    interceptFire,
    getHeldSpec
  };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", injectUI);
  else injectUI();
})();
