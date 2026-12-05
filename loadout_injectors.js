/* ============================================================================
   THRAXDEB — ARMAMENTO EXCLUSIVO DE LOBBY (SOLO SÍMBOLOS), INYECCIONES Y TIENDA 3D
   ============================================================================ */
(function initThraxLoadoutAndInjectorsV7() {
  const STORE_KEY = "thrax_loadout_injectors_v1";
  const BANK_KEY  = "flako_economy_bank_v1";
  const BOOST_SEC = 120;

  const INJECTORS = [
    {
      id: "inj_life", key: "4", name: "Cura de Vida", short: "VIDA 100%",
      tag: "CURACIÓN TOTAL", price: 450, css: "#ef4444", hex: 0xef4444,
      desc: "Consumible de 1 uso. Restaura el 100% de la vida (Clic Izq: tú · Clic Der: compañero enfrente)."
    },
    {
      id: "inj_stamina", key: "5", name: "Stamina Rápida", short: "STAMINA 2M",
      tag: "VELOCIDAD + BARRA AZUL", price: 550, css: "#38bdf8", hex: 0x38bdf8,
      desc: "Consumible de 1 uso. Stamina al 100% + barra azul de velocidad rápida por 2:00 minutos."
    },
    {
      id: "inj_dual", key: "6", name: "Bio-Inyección Verde", short: "VIDA + STAMINA",
      tag: "DOBLE EFECTO · ÉLITE", price: 950, css: "#4ade80", hex: 0x4ade80,
      desc: "Consumible de 1 uso. Aplica Vida al 100% y Stamina Rápida (barra azul 2 min) al mismo tiempo."
    }
  ];

  // Armas base permanentes + catalogo ampliable con armas compradas en la Tienda Oficial
  const PRIMARY_CATALOG = [
    { id: "std_smg", name: "Metralleta Táctica Pro", cls: "lmg", cal: "5.56mm Estándar", dmg: 28, cd: 0.095, mag: 36, mags: 5, spread: 0.026, pellets: 1, range: 62, col: "#38bdf8", recoil: 0.095, baseOwned: true, desc: "Metralleta profesional permanente de dotación estándar." },
    { id: "ak103",   name: "AK-103 7.62",            cls: "rifle", cal: "7.62x39mm",     dmg: 38, cd: 0.12,  mag: 30, mags: 4, spread: 0.022, pellets: 1, range: 68, col: "#f59e0b", recoil: 0.12,  unlockCh: 2, desc: "Desbloqueada al superar el Capítulo 1 de Beedrhokp." },
    { id: "scarh",   name: "SCAR-H Mk17",            cls: "rifle", cal: "7.62 NATO",     dmg: 48, cd: 0.14,  mag: 24, mags: 4, spread: 0.016, pellets: 1, range: 72, col: "#eab308", recoil: 0.14,  unlockCh: 3, desc: "Desbloqueada al superar el Capítulo 2 de Beedrhokp." },
    { id: "spas12",  name: "SPAS-12 Táctica",        cls: "shotgun", cal: "Cal. 12 Mag", dmg: 24, cd: 0.44,  mag: 8,  mags: 5, spread: 0.080, pellets: 7, range: 28, col: "#ef4444", recoil: 0.25,  unlockCh: 4, desc: "Desbloqueada al superar el Capítulo 3 de Beedrhokp." }
  ];

  const SECONDARY_CATALOG = [
    { id: "std_pistol", name: "Pistola Táctica 9mm Pro", cls: "pistol", cal: "9x19mm Pro", dmg: 34, cd: 0.20, mag: 15, mags: 6, spread: 0.014, pellets: 1, range: 52, col: "#e2e8f0", recoil: 0.11, baseOwned: true, desc: "Pistola secundaria profesional permanente de precisión." },
    { id: "deagle",     name: "Desert Eagle .50",        cls: "pistol", cal: ".50 AE",     dmg: 72, cd: 0.26, mag: 8,  mags: 5, spread: 0.014, pellets: 1, range: 56, col: "#facc15", recoil: 0.22, unlockCh: 2, desc: "Desbloqueada al superar el Capítulo 1 de Beedrhokp." }
  ];

  const SPRITE_CACHE = {};
  function drawInjectorPixelArt(id) {
    if (SPRITE_CACHE[id]) return SPRITE_CACHE[id];
    const c = document.createElement("canvas"); c.width = 64; c.height = 30;
    const x = c.getContext("2d"); x.imageSmoothingEnabled = false;
    const px = (gx, gy, gw, gh, col) => { x.fillStyle = col; x.fillRect(gx, gy, gw, gh); };

    const isRed = id === "inj_life", isBlue = id === "inj_stamina", isGreen = id === "inj_dual";
    const frameDark = isRed ? "#6b1515" : (isBlue ? "#164e63" : "#1f3a1c");
    const frameMid  = isRed ? "#b91c1c" : (isBlue ? "#0e7490" : "#3f6212");
    const frameHi   = isRed ? "#ef4444" : (isBlue ? "#38bdf8" : "#65a30d");
    const liqDark   = isRed ? "#991b1b" : (isBlue ? "#0284c7" : "#16a34a");
    const liqMid    = isRed ? "#ef4444" : (isBlue ? "#38bdf8" : "#22c55e");
    const liqHi     = isRed ? "#fda4af" : (isBlue ? "#bae6fd" : "#bef264");
    const pipeCol   = isGreen ? "#365314" : "#b45309";
    const pipeHi    = isGreen ? "#4d7c0f" : "#f59e0b";

    px(10, 16, 8, 12, "#1c1917"); px(8, 22, 7, 7, "#1c1917");
    px(11, 17, 6, 10, "#7c2d12"); px(9, 23, 5, 5, "#7c2d12");
    px(12, 18, 4, 8, "#9a3412");  px(10, 23, 3, 4, "#9a3412");

    if (isRed) { px(10, 21, 5, 5, "#f8fafc"); px(12, 22, 1, 3, "#dc2626"); px(11, 23, 3, 1, "#dc2626"); }
    else if (isGreen) { px(11, 22, 1, 4, "#0f172a"); px(12, 22, 2, 1, "#0f172a"); px(12, 25, 2, 1, "#0f172a"); px(14, 23, 1, 2, "#0f172a"); }
    else { px(12, 21, 2, 2, "#0f172a"); px(11, 25, 2, 1, "#cbd5e1"); }

    px(17, 16, 7, 5, "#18181b"); px(18, 17, 5, 3, "#090d16"); px(20, 17, 2, 2, "#94a3b8");
    px(2, 7, 3, 10, "#18181b");  px(3, 8, 1, 8, "#e2e8f0");   px(5, 11, 7, 3, "#64748b"); px(5, 11, 7, 1, "#cbd5e1");
    px(11, 6, 12, 11, "#18181b"); px(12, 7, 10, 9, frameDark); px(12, 7, 10, 2, frameHi); px(13, 9, 8, 5, frameMid);
    px(15, 10, 5, 3, "#475569"); px(16, 11, 3, 1, "#cbd5e1");
    px(23, 5, 20, 13, "#18181b"); px(24, 6, 18, 11, "#334155"); px(25, 7, 16, 9, "#64748b");
    px(25, 7, 3, 9, "#1e293b"); px(26, 8, 1, 7, "#94a3b8");
    px(28, 7, 13, 9, liqDark); px(28, 8, 13, 6, liqMid); px(29, 8, 11, 2, liqHi);
    px(26, 6, 15, 1, "rgba(255,255,255,0.65)"); px(29, 14, 10, 1, "rgba(0,0,0,0.28)");
    px(14, 4, 30, 2, pipeCol); px(15, 4, 28, 1, pipeHi); px(22, 17, 22, 2, pipeCol); px(23, 17, 20, 1, pipeHi);
    px(42, 5, 3, 13, frameDark); px(43, 6, 1, 11, frameHi);
    px(45, 8, 4, 7, "#334155"); px(46, 9, 2, 5, "#94a3b8");
    px(49, 10, 13, 3, "#475569"); px(49, 10, 12, 1, "#f8fafc"); px(61, 11, 2, 1, "#e2e8f0");

    if (isGreen) {
      [[15,5],[16,6],[17,7],[18,8],[22,5],[23,6],[24,8],[25,10],[26,12],[27,14],[28,16],
       [33,5],[34,6],[35,7],[38,16],[39,15],[41,13],[43,10],[46,9],[48,10],[50,11],[52,10],[54,12],[57,11]]
        .forEach(([vx, vy], i) => px(vx, vy, 2, 2, i % 2 === 0 ? "#14532d" : "#4d7c0f"));
      px(17, 3, 2, 2, "#84cc16"); px(24, 3, 3, 2, "#4ade80"); px(51, 8, 1, 2, "#84cc16"); px(55, 13, 1, 2, "#65a30d"); px(58, 9, 1, 2, "#84cc16");
    }
    const url = c.toDataURL("image/png");
    SPRITE_CACHE[id] = url;
    return url;
  }

  function loadState() {
    const def = {
      giftClaimed: false,
      primaryId: "std_smg",
      secondaryId: "std_pistol",
      stock: { inj_life: 0, inj_stamina: 0, inj_dual: 0 },
      equippedInjectors: []
    };
    try {
      const raw = JSON.parse(localStorage.getItem(STORE_KEY) || "null");
      if (!raw || typeof raw !== "object") return def;
      return {
        giftClaimed: !!raw.giftClaimed,
        primaryId: raw.primaryId || "std_smg",
        secondaryId: raw.secondaryId || "std_pistol",
        stock: Object.assign({ inj_life: 0, inj_stamina: 0, inj_dual: 0 }, raw.stock || {}),
        equippedInjectors: Array.isArray(raw.equippedInjectors) ? raw.equippedInjectors : []
      };
    } catch (_) { return def; }
  }
  function saveState(st) { try { localStorage.setItem(STORE_KEY, JSON.stringify(st)); } catch (_) {} }
  function readBank() { try { return JSON.parse(localStorage.getItem(BANK_KEY) || "{}"); } catch (_) { return {}; } }
  function readCoins() { return Math.floor(readBank().coins || 0); }
  function getUnlockedCh() { try { return Math.max(1, parseInt(localStorage.getItem("beedrhokp_unlocked_ch_v1") || "1", 10) || 1); } catch (_) { return 1; } }

  function isWeaponOwned(w) {
    if (w.baseOwned) return true;
    if (w.unlockCh && getUnlockedCh() >= w.unlockCh) return true;
    const ownedShop = readBank().ownedWeapons || [];
    return Array.isArray(ownedShop) && ownedShop.includes(w.id);
  }

  function spendCoins(price) {
    try {
      const b = readBank();
      const cur = Math.floor(b.coins || 0);
      if (cur < price) return false;
      b.coins = cur - price;
      localStorage.setItem(BANK_KEY, JSON.stringify(b));
      if (window.FlakoEconomy && window.FlakoEconomy.refreshUI) window.FlakoEconomy.refreshUI();
      return true;
    } catch (_) { return false; }
  }

  let data = loadState();
  const runtime = {
    heldInjectorId: null,
    boostTimeLeft: 0,
    lastPos: new THREE.Vector3(),
    hasLastPos: false,
    matchAppliedMode: "",
    shopStandsMounted: false,
    shopStands: []
  };

  const E = () => window.__flakoEngine || {};
  const gSt = () => (E().getState ? E().getState() : (typeof state !== "undefined" ? state : null));
  const gCam = () => (E().getCamera ? E().getCamera() : (typeof camera !== "undefined" ? camera : null));
  const gWorld = () => (E().getWorldGroup ? E().getWorldGroup() : (typeof worldGroup !== "undefined" ? worldGroup : null));
  const gToast = (m, ms) => { if (E().showToast) E().showToast(m, ms); };

  let sCtx = null;
  function playInjectSound(id) {
    try {
      if (!sCtx) { const AC = window.AudioContext || window.webkitAudioContext; if (AC) sCtx = new AC(); }
      if (!sCtx) return;
      if (sCtx.state === "suspended") sCtx.resume();
      const now = sCtx.currentTime;
      const osc = sCtx.createOscillator(), g = sCtx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(id === "inj_life" ? 420 : (id === "inj_stamina" ? 520 : 380), now);
      osc.frequency.exponentialRampToValueAtTime(id === "inj_life" ? 880 : (id === "inj_stamina" ? 1240 : 1380), now + 0.25);
      g.gain.setValueAtTime(0.20, now); g.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
      osc.connect(g); g.connect(sCtx.destination);
      osc.start(now); osc.stop(now + 0.30);
    } catch (_) {}
  }

  // ==================== INTERFAZ: SOLO ICONOS EN LOBBY ====================
  function mountUI() {
    if (document.getElementById("thrax-inj-ui-root")) return;
    const st = document.createElement("style");
    st.id = "thrax-inj-css";
    st.textContent = `
      /* Dock de iconos exclusivo del Lobby: solo simbolos (🎒 y 🎁), sin texto */
      #thrax-lobby-icon-dock {
        position: fixed; left: 16px; bottom: 88px; z-index: 64;
        display: flex; flex-direction: row; align-items: center; gap: 10px;
        user-select: none;
      }
      #thrax-lobby-icon-dock.hidden { display: none !important; }
      .thrax-sym-btn {
        position: relative; width: 48px; height: 48px;
        display: flex; align-items: center; justify-content: center;
        background: linear-gradient(145deg, rgba(11, 17, 30, 0.94), rgba(24, 34, 54, 0.92));
        border: 1.5px solid rgba(148, 163, 184, 0.42);
        box-shadow: 0 8px 22px rgba(0, 0, 0, 0.58);
        font-size: 22px; line-height: 1; cursor: pointer; touch-action: manipulation;
        clip-path: polygon(0 0, calc(100% - 9px) 0, 100% 9px, 100% 100%, 9px 100%, 0 calc(100% - 9px));
        transition: transform 0.1s ease, border-color 0.15s ease, box-shadow 0.15s ease;
      }
      .thrax-sym-btn:hover { border-color: #f97316; transform: translateY(-2px); box-shadow: 0 10px 24px rgba(249, 115, 22, 0.28); }
      .thrax-sym-btn:active { transform: scale(0.93); }
      .thrax-sym-btn.is-gift-ready { border-color: rgba(250, 204, 21, 0.90); }
      .thrax-sym-dot {
        position: absolute; top: 5px; right: 6px; width: 9px; height: 9px; border-radius: 50%;
        background: #ef4444; box-shadow: 0 0 10px #ef4444;
        animation: thraxDotBeat 1.5s infinite;
      }
      .thrax-sym-dot.hidden { display: none !important; }
      @keyframes thraxDotBeat { 0%, 100% { transform: scale(1); opacity: 1; } 50% { transform: scale(0.72); opacity: 0.55; } }

      .thrax-pro-modal {
        position: fixed; inset: 0; z-index: 145;
        background: rgba(4, 8, 18, 0.88); backdrop-filter: blur(8px);
        display: flex; align-items: center; justify-content: center;
        padding: 14px; user-select: none;
      }
      .thrax-pro-modal.hidden { display: none !important; }
      .thrax-pro-box {
        width: 100%; max-width: 820px; max-height: 90vh;
        display: flex; flex-direction: column; overflow: hidden;
        background: linear-gradient(180deg, #0b1222 0%, #060a14 100%);
        border: 1.5px solid rgba(56, 189, 248, 0.55);
        box-shadow: 0 0 50px rgba(0, 0, 0, 0.88); color: #f8fafc;
      }
      .thrax-arm-sec-title {
        font-family: ui-monospace, Menlo, monospace; font-size: 10.5px; font-weight: 900;
        letter-spacing: 0.14em; text-transform: uppercase; color: #38bdf8; margin-bottom: 8px;
      }
      .thrax-arm-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 9px; }
      .thrax-arm-card {
        padding: 10px 12px; background: rgba(15, 23, 42, 0.88);
        border: 1.5px solid rgba(71, 85, 105, 0.55);
        display: flex; flex-direction: column; gap: 6px; cursor: pointer;
        transition: border-color 0.14s ease, transform 0.08s ease;
      }
      .thrax-arm-card:hover { border-color: rgba(56, 189, 248, 0.85); }
      .thrax-arm-card.is-eq {
        border-color: #facc15;
        background: linear-gradient(135deg, rgba(161, 98, 7, 0.26), rgba(15, 23, 42, 0.94));
      }
      .thrax-arm-card.is-locked { opacity: 0.48; cursor: not-allowed; }
      .thrax-px-img { image-rendering: pixelated; image-rendering: crisp-edges; object-fit: contain; }

      #thrax-boost-stamina-wrap {
        position: fixed; bottom: 92px; left: 50%; transform: translateX(-50%);
        z-index: 66; width: min(260px, 64vw); padding: 4px 10px 5px; border-radius: 10px;
        background: rgba(6, 18, 38, 0.90); border: 1.5px solid rgba(56, 189, 248, 0.92);
        box-shadow: 0 0 18px rgba(56, 189, 248, 0.48); pointer-events: none; user-select: none;
      }
      #thrax-boost-stamina-wrap.hidden { display: none !important; }
      .thrax-boost-track { width: 100%; height: 7px; border-radius: 99px; background: rgba(15, 23, 42, 0.95); overflow: hidden; margin-top: 3px; }
      #thrax-boost-fill { height: 100%; width: 100%; background: linear-gradient(90deg, #0284c7, #38bdf8, #bae6fd); }

      /* Barra de inyecciones: aparece SOLO cuando hay inyecciones equipadas con stock > 0 */
      #thrax-inj-hotbar {
        position: fixed; left: 12px; top: 50px; z-index: 59;
        display: flex; flex-direction: row; align-items: center; gap: 5px; user-select: none;
      }
      #thrax-inj-hotbar.hidden { display: none !important; }
      .thrax-inj-slot {
        display: flex; align-items: center; gap: 5px; padding: 3px 7px; border-radius: 8px;
        background: rgba(9, 14, 28, 0.84); border: 1.5px solid rgba(100, 116, 139, 0.55);
        color: #f8fafc; cursor: pointer; touch-action: manipulation;
      }
      .thrax-inj-slot.is-active { border-color: #facc15; box-shadow: 0 0 12px rgba(250, 204, 21, 0.45); }

      #thrax-inj-hand-hud {
        position: fixed; bottom: 132px; left: 50%; transform: translateX(-50%);
        z-index: 71; width: min(390px, 90vw); padding: 9px 13px; border-radius: 14px;
        background: rgba(7, 12, 26, 0.94); border: 1.5px solid rgba(56, 189, 248, 0.88);
        color: #f8fafc; text-align: center; user-select: none;
      }
      #thrax-inj-hand-hud.hidden { display: none !important; }
      #thrax-shop-injectors-sec { margin-top: 14px; padding-top: 12px; border-top: 1px solid rgba(71, 85, 105, 0.55); }
    `;
    document.head.appendChild(st);

    const root = document.createElement("div");
    root.id = "thrax-inj-ui-root";
    root.innerHTML = `
      <!-- Solo emoticones/simbolos en el Lobby: Armamento y Casillero de Regalos -->
      <div id="thrax-lobby-icon-dock" class="hidden">
        <button id="btn-lobby-armamento" type="button" class="thrax-sym-btn" title="Armamento e Inventario">🎒</button>
        <button id="btn-lobby-gift" type="button" class="thrax-sym-btn" title="Regalos">
          <span>🎁</span>
          <span id="thrax-gift-dot" class="thrax-sym-dot hidden"></span>
        </button>
      </div>

      <!-- Modal de Casillero de Regalos -->
      <div id="modal-thrax-gift" class="thrax-pro-modal hidden">
        <div class="thrax-pro-box" style="max-width:560px;border-color:rgba(250,204,21,0.75);">
          <div class="px-5 py-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
            <div class="flex items-center gap-2.5">
              <span class="text-2xl">🎁</span>
              <div>
                <div class="text-[10px] font-mono font-black tracking-widest text-amber-400">CASILLERO DE REGALOS</div>
                <h2 class="text-lg font-black text-white">Inyecciones Tácticas</h2>
              </div>
            </div>
            <button id="btn-gift-close" type="button" class="px-2.5 py-1 rounded bg-slate-800 text-slate-300 text-xs font-bold cursor-pointer">✕</button>
          </div>
          <div class="p-4 space-y-3">
            <div id="thrax-gift-preview" class="grid grid-cols-1 sm:grid-cols-3 gap-2.5"></div>
            <button id="btn-gift-claim" type="button" class="w-full py-2.5 bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950 font-black text-sm cursor-pointer">
              🎁 RECLAMAR LAS 3 INYECCIONES (×1 C/U)
            </button>
          </div>
        </div>
      </div>

      <!-- Menú Específico de Armamento del Lobby -->
      <div id="modal-thrax-armamento" class="thrax-pro-modal hidden">
        <div class="thrax-pro-box">
          <div class="px-5 py-3.5 bg-slate-950 border-b border-slate-800 flex items-center justify-between gap-2 flex-wrap">
            <div>
              <div class="text-[10px] font-mono font-black tracking-widest text-sky-400">INVENTARIO DE BATALLA // SOLO LOBBY</div>
              <h2 class="text-lg font-black text-white">🎒 ARMAMENTO DEL SOBREVIVIENTE</h2>
            </div>
            <div class="flex items-center gap-2">
              <span id="arm-coins-badge" class="px-3 py-1 bg-amber-500/15 border border-amber-400/60 text-amber-300 text-xs font-mono font-black">0 🪙</span>
              <button id="btn-arm-close" type="button" class="px-4 py-1.5 bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs font-black cursor-pointer">✓ GUARDAR</button>
            </div>
          </div>
          <div id="arm-body" class="p-4 space-y-4 overflow-y-auto"></div>
        </div>
      </div>

      <div id="thrax-boost-stamina-wrap" class="hidden">
        <div class="flex items-center justify-between text-[10.5px] font-black text-sky-300">
          <span>⚡ STAMINA RÁPIDA</span>
          <span id="thrax-boost-timer" class="text-white">02:00</span>
        </div>
        <div class="thrax-boost-track"><div id="thrax-boost-fill"></div></div>
      </div>

      <div id="thrax-inj-hotbar" class="hidden"></div>

      <div id="thrax-inj-hand-hud" class="hidden">
        <div class="flex items-center justify-center gap-3">
          <img id="thrax-inj-hand-img" class="thrax-px-img w-20 h-10" alt="Inyección" />
          <div class="text-left">
            <div id="thrax-inj-hand-name" class="text-xs font-black text-white">Cura de Vida</div>
            <div class="text-[10.5px] text-slate-300"><b>Clic Izq:</b> En ti · <b>Clic Der:</b> Compañero enfrente</div>
          </div>
        </div>
        <div class="flex items-center justify-center gap-2 mt-2">
          <button id="btn-inj-use-self" type="button" class="px-3 py-1 rounded bg-emerald-500 text-slate-950 text-[11px] font-black cursor-pointer">💉 Aplicarme</button>
          <button id="btn-inj-use-ally" type="button" class="px-3 py-1 rounded bg-sky-500 text-slate-950 text-[11px] font-black cursor-pointer">🤝 Compañero</button>
          <button id="btn-inj-putaway"  type="button" class="px-2.5 py-1 rounded bg-slate-800 text-slate-300 text-[11px] font-bold cursor-pointer">Guardar</button>
        </div>
      </div>
    `;
    document.body.appendChild(root);
  }

  // ==================== PEDESTALES FÍSICOS 3D CON PRECIOS VISIBLES EN LA TIENDA ====================
  function makePhysicalPricePlaque(title, priceStr, accentCss) {
    const c = document.createElement("canvas"); c.width = 320; c.height = 112;
    const x = c.getContext("2d");
    x.fillStyle = "rgba(7, 11, 22, 0.92)"; x.fillRect(4, 4, 312, 104);
    x.strokeStyle = accentCss || "#facc15"; x.lineWidth = 6; x.strokeRect(4, 4, 312, 104);
    x.fillStyle = "#e2e8f0"; x.font = "900 22px sans-serif"; x.textAlign = "center";
    x.fillText(title.toUpperCase().slice(0, 22), 160, 40);
    x.fillStyle = "#facc15"; x.font = "900 34px monospace";
    x.fillText(priceStr, 160, 86);
    const tex = new THREE.CanvasTexture(c);
    const spr = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true }));
    spr.scale.set(2.35, 0.82, 1);
    return spr;
  }

  function mountShop3DInjectorPedestals() {
    const wg = gWorld(); if (!wg) return;
    runtime.shopStands = [];
    const xs = [-4.2, 0.0, 4.2];
    const pz = 8.4;

    INJECTORS.forEach((inj, idx) => {
      const px = xs[idx];
      const grp = new THREE.Group(); grp.position.set(px, 0, pz);

      const base = new THREE.Mesh(
        new THREE.CylinderGeometry(0.95, 1.15, 1.05, 16),
        new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.72, roughness: 0.35 })
      );
      base.position.y = 0.525;
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(0.98, 0.05, 8, 24),
        new THREE.MeshBasicMaterial({ color: inj.hex })
      );
      ring.rotation.x = Math.PI / 2; ring.position.y = 1.06;

      // Sprite pixel-art 3D flotante de la pistola-jeringa
      const img = new Image();
      img.src = drawInjectorPixelArt(inj.id);
      const tex = new THREE.Texture(img);
      tex.magFilter = THREE.NearestFilter; tex.minFilter = THREE.NearestFilter;
      img.onload = () => { tex.needsUpdate = true; };
      const gunSpr = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true }));
      gunSpr.scale.set(2.1, 1.0, 1); gunSpr.position.y = 1.95;

      // Letrero físico 3D del precio visible a primera vista
      const pricePlaque = makePhysicalPricePlaque(inj.name, inj.price + " 🪙", inj.css);
      pricePlaque.position.y = 3.05;

      const light = new THREE.PointLight(inj.hex, 1.1, 8); light.position.y = 2.1;
      grp.add(base, ring, gunSpr, pricePlaque, light);
      wg.add(grp);
      runtime.shopStands.push({ inj, x: px, z: pz, grp, gunSpr });
    });
    runtime.shopStandsMounted = true;
  }

  // ==================== REGALOS, TIENDA Y ARMAMENTO ====================
  function openGiftModal() {
    const mod = document.getElementById("modal-thrax-gift");
    const prev = document.getElementById("thrax-gift-preview");
    const claimBtn = document.getElementById("btn-gift-claim");
    if (!mod || !prev) return;
    prev.innerHTML = "";
    INJECTORS.forEach(inj => {
      const card = document.createElement("div");
      card.className = "p-2.5 bg-slate-900/90 border text-center flex flex-col items-center gap-1.5";
      card.style.borderColor = inj.css;
      card.innerHTML = `
        <img src="${drawInjectorPixelArt(inj.id)}" class="thrax-px-img w-24 h-12" alt="${inj.name}" />
        <div class="text-xs font-black text-white">${inj.name}</div>
        <div class="text-[10px] font-mono font-bold" style="color:${inj.css}">${inj.short} · ×1</div>`;
      prev.appendChild(card);
    });
    if (claimBtn) {
      if (data.giftClaimed) {
        claimBtn.textContent = "✓ REGALO YA RECLAMADO";
        claimBtn.disabled = true;
        claimBtn.style.opacity = "0.5";
      } else {
        claimBtn.textContent = "🎁 RECLAMAR LAS 3 INYECCIONES (×1 C/U)";
        claimBtn.disabled = false;
        claimBtn.style.opacity = "1";
      }
    }
    mod.classList.remove("hidden");
    const st = gSt(); if (st) st.modalOpen = true;
    try { if (document.pointerLockElement) document.exitPointerLock(); } catch (_) {}
  }

  function claimWelcomeGift() {
    if (data.giftClaimed) return;
    data.giftClaimed = true;
    INJECTORS.forEach(inj => { data.stock[inj.id] = (data.stock[inj.id] || 0) + 1; });
    saveState(data);
    const mod = document.getElementById("modal-thrax-gift"); if (mod) mod.classList.add("hidden");
    const st = gSt(); if (st) st.modalOpen = false;
    playInjectSound("inj_dual");
    gToast("🎁 +1 de cada inyección agregada. Equípalas en 🎒 antes de ir a batalla.", 3400);
    renderHotbar();
  }

  function buyInjectorUnit(id) {
    const inj = INJECTORS.find(i => i.id === id);
    if (!inj) return false;
    if (!spendCoins(inj.price)) {
      gToast("⚠️ Necesitas " + inj.price + " 🪙 para " + inj.name + " (tienes " + readCoins() + " 🪙).", 2400);
      return false;
    }
    data.stock[id] = (data.stock[id] || 0) + 1;
    saveState(data);
    if (E().playClick) E().playClick();
    gToast("✅ Compraste ×1 " + inj.name + " (Inventario: ×" + data.stock[id] + "). Equípala en 🎒.", 2400);
    renderArmamentoBody();
    injectIntoShopModal(true);
    renderHotbar();
    return true;
  }

  function renderArmamentoBody() {
    const body = document.getElementById("arm-body");
    const cBadge = document.getElementById("arm-coins-badge");
    if (!body) return;
    if (cBadge) cBadge.textContent = readCoins() + " 🪙";
    body.innerHTML = "";

    const renderWeaponSection = (title, list, currentKey, slotLabel) => {
      const sec = document.createElement("div");
      sec.innerHTML = `<div class="thrax-arm-sec-title">${title}</div><div class="thrax-arm-grid"></div>`;
      const grid = sec.querySelector(".thrax-arm-grid");
      list.forEach(w => {
        const owned = isWeaponOwned(w);
        const eq = owned && data[currentKey] === w.id;
        const c = document.createElement("div");
        c.className = "thrax-arm-card" + (eq ? " is-eq" : "") + (!owned ? " is-locked" : "");
        c.innerHTML = `
          <div class="flex items-center justify-between gap-2">
            <div>
              <div class="text-xs font-black text-white">${w.name}</div>
              <div class="text-[10px] font-mono font-bold" style="color:${w.col}">${w.cal} · Daño ${w.dmg}${w.pellets > 1 ? "×" + w.pellets : ""}</div>
            </div>
            <span class="px-2 py-0.5 text-[9.5px] font-mono font-black ${owned ? "bg-sky-500/15 text-sky-300 border border-sky-400/40" : "bg-slate-800 text-slate-400"}">${owned ? "EN PROPIEDAD" : "🔒 BLOQUEADA"}</span>
          </div>
          <div class="text-[10.5px] text-slate-300">${w.desc}</div>
          <div class="text-[10px] font-mono font-black text-right ${eq ? "text-amber-300" : (owned ? "text-slate-400" : "text-slate-500")}">${eq ? "✓ EQUIPADA (" + slotLabel + ")" : (owned ? "Clic para equipar" : "No adquirida")}</div>`;
        if (owned) {
          c.addEventListener("click", () => {
            data[currentKey] = w.id; saveState(data);
            if (E().playClick) E().playClick();
            renderArmamentoBody();
          });
        }
        grid.appendChild(c);
      });
      body.appendChild(sec);
    };

    renderWeaponSection("🔫 1. ARMA PRIMARIA (PERMANENTE · ARMAS QUE POSEES)", PRIMARY_CATALOG, "primaryId", "RANURA 1");
    renderWeaponSection("🔫 2. ARMA SECUNDARIA (PERMANENTE · ARMAS QUE POSEES)", SECONDARY_CATALOG, "secondaryId", "RANURA 2");

    const sec3 = document.createElement("div");
    sec3.innerHTML = `<div class="thrax-arm-sec-title">💉 3. INYECCIONES TÁCTICAS (SOLO APARECEN EN BATALLA SI LAS EQUIPAS)</div><div class="thrax-arm-grid"></div>`;
    const gInj = sec3.querySelector(".thrax-arm-grid");
    INJECTORS.forEach(inj => {
      const qty = data.stock[inj.id] || 0;
      const eq = qty > 0 && data.equippedInjectors.includes(inj.id);
      const c = document.createElement("div");
      c.className = "thrax-arm-card" + (eq ? " is-eq" : "") + (qty <= 0 ? " is-locked" : "");
      c.innerHTML = `
        <div class="flex items-center justify-between gap-2">
          <img src="${drawInjectorPixelArt(inj.id)}" class="thrax-px-img w-24 h-11" alt="${inj.name}" />
          <span class="px-2 py-0.5 text-[10px] font-mono font-black ${qty > 0 ? "bg-emerald-500/20 text-emerald-300 border border-emerald-400/50" : "bg-slate-800 text-slate-400"}">STOCK: ×${qty}</span>
        </div>
        <div class="text-xs font-black text-white">${inj.name} <span class="text-[10px]" style="color:${inj.css}">[${inj.key}]</span></div>
        <div class="text-[10.5px] text-slate-300 leading-snug">${inj.desc}</div>
        <div class="flex items-center justify-between gap-2 mt-1">
          <button type="button" data-buy="${inj.id}" class="px-2.5 py-1 bg-amber-500/20 hover:bg-amber-500/35 border border-amber-400/70 text-amber-300 text-[10.5px] font-mono font-black cursor-pointer">+ ${inj.price} 🪙</button>
          <span class="text-[10px] font-mono font-black ${eq ? "text-amber-300" : "text-slate-400"}">${qty <= 0 ? "Sin unidades" : (eq ? "✓ EQUIPADA" : "Clic para equipar")}</span>
        </div>`;
      c.addEventListener("click", (e) => {
        if (e.target && e.target.getAttribute && e.target.getAttribute("data-buy")) {
          e.stopPropagation(); buyInjectorUnit(e.target.getAttribute("data-buy")); return;
        }
        if (qty <= 0) { gToast("Compra al menos 1 unidad o reclama tu regalo 🎁 para equiparla.", 2000); return; }
        const iIdx = data.equippedInjectors.indexOf(inj.id);
        if (iIdx !== -1) data.equippedInjectors.splice(iIdx, 1);
        else data.equippedInjectors.push(inj.id);
        saveState(data);
        if (E().playClick) E().playClick();
        renderArmamentoBody();
      });
      gInj.appendChild(c);
    });
    body.appendChild(sec3);
  }

  function openArmamentoModal() {
    const st = gSt();
    if (!st || st.mode !== "LOBBY") return; // Exclusivo del Lobby
    renderArmamentoBody();
    const mod = document.getElementById("modal-thrax-armamento");
    if (mod) mod.classList.remove("hidden");
    st.modalOpen = true;
    try { if (document.pointerLockElement) document.exitPointerLock(); } catch (_) {}
  }

  function closeArmamentoModal() {
    const mod = document.getElementById("modal-thrax-armamento");
    if (mod) mod.classList.add("hidden");
    const st = gSt(); if (st) st.modalOpen = false;
  }

  function injectIntoShopModal(forceRefresh) {
    const shopMod = document.getElementById("modal-flako-shop");
    if (!shopMod) return;
    if (shopMod.classList.contains("hidden") && !forceRefresh) return;
    const scrollBox = shopMod.querySelector(".overflow-y-auto") || shopMod.firstElementChild;
    if (!scrollBox) return;

    let sec = document.getElementById("thrax-shop-injectors-sec");
    if (!sec) { sec = document.createElement("div"); sec.id = "thrax-shop-injectors-sec"; scrollBox.appendChild(sec); }
    else if (!forceRefresh && sec.dataset.sig === readCoins() + "_" + JSON.stringify(data.stock)) return;
    sec.dataset.sig = readCoins() + "_" + JSON.stringify(data.stock);

    sec.innerHTML = `
      <div class="flex items-center justify-between gap-2 mb-2 px-1">
        <div>
          <div class="text-[10px] font-mono font-black tracking-widest text-emerald-400">CONSUMIBLES TÁCTICOS (1 USO)</div>
          <h3 class="text-sm font-black text-white">💉 Pistolas-Jeringa Globales</h3>
        </div>
        <span class="text-xs font-mono font-black text-amber-300">Saldo: ${readCoins()} 🪙</span>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5"></div>`;
    const grid = sec.querySelector(".grid");
    INJECTORS.forEach(inj => {
      const qty = data.stock[inj.id] || 0;
      const canBuy = readCoins() >= inj.price;
      const card = document.createElement("div");
      card.className = "p-3 bg-slate-900/95 border flex flex-col justify-between gap-2";
      card.style.borderColor = inj.css;
      card.innerHTML = `
        <div>
          <div class="flex items-center justify-between gap-1 mb-1.5">
            <span class="text-[9.5px] font-mono font-black px-2 py-0.5 bg-slate-800" style="color:${inj.css}">${inj.tag}</span>
            <span class="text-[10px] font-mono font-black text-emerald-300">×${qty}</span>
          </div>
          <div class="flex justify-center py-1.5 bg-slate-950/75 mb-2">
            <img src="${drawInjectorPixelArt(inj.id)}" class="thrax-px-img w-32 h-14" alt="${inj.name}" />
          </div>
          <div class="text-xs font-black text-white">${inj.name}</div>
          <div class="text-[10.5px] text-slate-300 mt-0.5 leading-snug">${inj.desc}</div>
        </div>
        <button type="button" class="w-full py-1.5 text-xs font-mono font-black cursor-pointer ${canBuy ? "bg-amber-400 hover:bg-amber-300 text-slate-950" : "bg-slate-800 text-slate-400"}">
          COMPRAR ×1 · ${inj.price} 🪙
        </button>`;
      card.querySelector("button").addEventListener("click", (e) => { e.stopPropagation(); buyInjectorUnit(inj.id); });
      grid.appendChild(card);
    });
  }

  // ==================== HOTBAR DE INYECCIONES (SOLO SI EQUIPO ALGUNA CON STOCK > 0) ====================
  function renderHotbar() {
    const bar = document.getElementById("thrax-inj-hotbar");
    const st = gSt();
    if (!bar) return;
    const inFight = !!(st && st.mode === "PLAYING" && !st.modalOpen);
    const activeInjs = INJECTORS.filter(inj => data.equippedInjectors.includes(inj.id) && (data.stock[inj.id] || 0) > 0);
    if (!inFight || activeInjs.length === 0) {
      bar.classList.add("hidden");
      bar.innerHTML = "";
      return;
    }
    bar.classList.remove("hidden");
    bar.innerHTML = "";
    activeInjs.forEach(inj => {
      const qty = data.stock[inj.id] || 0;
      const active = runtime.heldInjectorId === inj.id;
      const slot = document.createElement("button");
      slot.type = "button";
      slot.className = "thrax-inj-slot" + (active ? " is-active" : "");
      slot.innerHTML = `
        <span class="text-[10px] font-mono font-black text-slate-400">[${inj.key}]</span>
        <img src="${drawInjectorPixelArt(inj.id)}" class="thrax-px-img w-8 h-4" alt="${inj.name}" />
        <span class="text-[11px] font-mono font-black" style="color:${inj.css}">×${qty}</span>`;
      slot.addEventListener("click", (e) => { e.stopPropagation(); toggleInjectorInHand(inj.id); });
      bar.appendChild(slot);
    });
  }

  function syncHandHUD() {
    const box = document.getElementById("thrax-inj-hand-hud");
    const st = gSt();
    if (!box) return;
    const show = !!(runtime.heldInjectorId && st && st.mode === "PLAYING" && !st.modalOpen);
    box.classList.toggle("hidden", !show);
    if (show) {
      const inj = INJECTORS.find(i => i.id === runtime.heldInjectorId);
      const img = document.getElementById("thrax-inj-hand-img"), nm = document.getElementById("thrax-inj-hand-name");
      if (inj) {
        if (img) img.src = drawInjectorPixelArt(inj.id);
        if (nm) { nm.textContent = inj.name + " (×" + (data.stock[inj.id] || 0) + ")"; nm.style.color = inj.css; }
        box.style.borderColor = inj.css;
      }
    }
    renderHotbar();
  }

  function toggleInjectorInHand(id) {
    const st = gSt();
    if (!st || st.mode !== "PLAYING" || st.modalOpen) return;
    if (!data.equippedInjectors.includes(id) || (data.stock[id] || 0) <= 0) return;
    if (window.ThraxSurvivalSys && window.ThraxSurvivalSys.isDowned && window.ThraxSurvivalSys.isDowned()) return;
    runtime.heldInjectorId = (runtime.heldInjectorId === id) ? null : id;
    syncHandHUD();
  }

  function findFrontAlly() {
    const st = gSt(), cam = gCam();
    if (!st || !st.player || !cam) return null;
    const fwd = new THREE.Vector3(); cam.getWorldDirection(fwd); fwd.y = 0;
    if (fwd.lengthSq() < 0.001) fwd.set(0, 0, -1); else fwd.normalize();
    const list = [];
    if (window.BeedrhokpCampaign && window.BeedrhokpCampaign.isActive() && window.BeedrhokpCampaign.getAllAllies) {
      window.BeedrhokpCampaign.getAllAllies().forEach(a => list.push({ kind: "bd", name: a.name, pos: a.pos, ref: a.ref, alive: a.alive }));
    }
    let best = null, bestSc = 999;
    list.forEach(c => {
      if (Math.abs(c.pos.y - st.player.pos.y) > 2.8) return;
      const dx = c.pos.x - st.player.pos.x, dz = c.pos.z - st.player.pos.z, d = Math.hypot(dx, dz);
      if (d > 5.5 || d < 0.1) return;
      const dot = (dx / d) * fwd.x + (dz / d) * fwd.z;
      if (dot < 0.38) return;
      const sc = d - dot * 2.2 - (c.alive ? 0 : 2.5);
      if (sc < bestSc) { bestSc = sc; best = c; }
    });
    return best;
  }

  function applyInjectorEffect(targetMode) {
    const id = runtime.heldInjectorId, st = gSt();
    if (!id || !st || !st.player || st.mode !== "PLAYING") return false;
    if ((data.stock[id] || 0) <= 0) { runtime.heldInjectorId = null; syncHandHUD(); return false; }

    const doesLife = (id === "inj_life" || id === "inj_dual");
    const doesStam = (id === "inj_stamina" || id === "inj_dual");

    if (targetMode === "self") {
      if (doesLife) {
        st.player.hp = 100;
        const bar = document.getElementById("hud-hp-bar"), txt = document.getElementById("hud-hp-text");
        if (bar) bar.style.width = "100%";
        if (txt) txt.textContent = "100 / 100";
      }
      if (doesStam) { st.player.stamina = 100; st.player.staminaExhausted = false; runtime.boostTimeLeft = BOOST_SEC; }
      data.stock[id] = Math.max(0, (data.stock[id] || 1) - 1);
      saveState(data);
      runtime.heldInjectorId = null;
      playInjectSound(id);
      gToast(id === "inj_life" ? "❤️ Vida al 100%." : (id === "inj_stamina" ? "⚡ Stamina Rápida 2:00 min." : "💚 Vida 100% + Stamina Rápida 2:00 min."), 2400);
      syncHandHUD();
      return true;
    }
    if (targetMode === "ally") {
      const ally = findFrontAlly();
      if (!ally) { gToast("🤝 Apunta de frente a un compañero para inyectarlo.", 2000); return false; }
      if (ally.kind === "bd" && window.BeedrhokpCampaign && window.BeedrhokpCampaign.healAlly && doesLife) window.BeedrhokpCampaign.healAlly(ally.ref);
      data.stock[id] = Math.max(0, (data.stock[id] || 1) - 1);
      saveState(data);
      runtime.heldInjectorId = null;
      playInjectSound(id);
      gToast("💉 Inyectaste a " + ally.name + ".", 2200);
      syncHandHUD();
      return true;
    }
    return false;
  }

  function buildPermanentWeapon(cfg, slot) {
    return {
      id: cfg.cls === "shotgun" ? "shotgun" : (cfg.cls === "pistol" ? "pistol" : "rifle"),
      kfArsenalId: cfg.id, kfCls: cfg.cls, kfColor: cfg.col, kfCfg: cfg,
      key: String(slot), name: cfg.name, damage: cfg.dmg, cooldown: cfg.cd,
      range: cfg.range, melee: false, unlocked: true,
      magAmmo: cfg.mag, magSize: cfg.mag, reserveMags: Math.max(2, cfg.mags - 1),
      reloadTimer: 0, ammo: cfg.mag * cfg.mags
    };
  }

  function getEquippedLoadoutConfigs() {
    const p = PRIMARY_CATALOG.find(w => w.id === data.primaryId && isWeaponOwned(w)) || PRIMARY_CATALOG[0];
    const s = SECONDARY_CATALOG.find(w => w.id === data.secondaryId && isWeaponOwned(w)) || SECONDARY_CATALOG[0];
    return [p, s];
  }

  function ensureDefaultWeaponsInMatch() {
    const st = gSt(), weps = E().getWeapons ? E().getWeapons() : null;
    if (!st || !weps || st.mode !== "PLAYING") return;
    const [pCfg, sCfg] = getEquippedLoadoutConfigs();
    let shopWep = weps.find(w => w && w.shopWeaponId) || null;
    weps.length = 0;
    weps.push(buildPermanentWeapon(pCfg, 1));
    weps.push(buildPermanentWeapon(sCfg, 2));
    if (shopWep) { shopWep.key = "3"; weps.push(shopWep); }
    if (st.player) st.player.activeWeaponIdx = 0;
    if (E().renderWeaponsHUD) E().renderWeaponsHUD();
  }

  function updateBoostBarUI() {
    const wrap = document.getElementById("thrax-boost-stamina-wrap");
    const fill = document.getElementById("thrax-boost-fill");
    const tmr  = document.getElementById("thrax-boost-timer");
    const st = gSt();
    const active = !!(runtime.boostTimeLeft > 0 && st && (st.mode === "PLAYING" || st.mode === "LOBBY"));
    if (wrap) wrap.classList.toggle("hidden", !active);
    if (!active) return;
    if (fill) fill.style.width = Math.max(0, Math.min(100, (runtime.boostTimeLeft / BOOST_SEC) * 100)).toFixed(1) + "%";
    if (tmr) {
      const sec = Math.ceil(runtime.boostTimeLeft);
      tmr.textContent = String(Math.floor(sec / 60)).padStart(2, "0") + ":" + String(sec % 60).padStart(2, "0");
    }
  }

  window.ThraxInjectors = {
    getEquippedLoadoutConfigs,
    ensureDefaultWeaponsInMatch,
    openArmamentoModal,
    makePhysicalPricePlaque,
    isHoldingInjector: () => !!runtime.heldInjectorId,
    interceptFire: () => {
      if (!runtime.heldInjectorId) return false;
      applyInjectorEffect("self");
      return true;
    },
    postUpdatePlayer: (dt) => {
      const st = gSt();
      if (!st || !st.player) return;

      // Pedestales fisicos 3D de inyecciones dentro de la Tienda Oficial
      if (st.mode === "SHOP") {
        if (!runtime.shopStandsMounted) mountShop3DInjectorPedestals();
        const now = performance.now() * 0.002;
        let nearStand = null, bestD = 3.2;
        runtime.shopStands.forEach((s, i) => {
          if (s.gunSpr) s.gunSpr.position.y = 1.95 + Math.sin(now + i) * 0.12;
          const d = Math.hypot(st.player.pos.x - s.x, st.player.pos.z - s.z);
          if (d < bestD) { bestD = d; nearStand = s; }
        });
        if (nearStand && E().setInteractPrompt) {
          E().setInteractPrompt("Comprar " + nearStand.inj.name + " (" + nearStand.inj.price + " 🪙) [E]", () => buyInjectorUnit(nearStand.inj.id));
        }
        return;
      } else if (runtime.shopStandsMounted) {
        runtime.shopStandsMounted = false;
        runtime.shopStands = [];
      }

      if (st.mode === "LOBBY" || st.mode === "MENU" || st.mode === "VICTORY" || st.mode === "DEFEAT") {
        if (runtime.heldInjectorId) { runtime.heldInjectorId = null; syncHandHUD(); }
        if (st.mode !== "LOBBY" && runtime.boostTimeLeft > 0) { runtime.boostTimeLeft = 0; updateBoostBarUI(); }
        runtime.hasLastPos = false;
        runtime.matchAppliedMode = st.mode;
        return;
      }

      if (st.mode === "PLAYING" && runtime.matchAppliedMode !== "PLAYING") {
        runtime.matchAppliedMode = "PLAYING";
        ensureDefaultWeaponsInMatch();
        renderHotbar();
      }

      if (runtime.boostTimeLeft > 0 && st.mode === "PLAYING") {
        runtime.boostTimeLeft = Math.max(0, runtime.boostTimeLeft - dt);
        st.player.stamina = 100; st.player.staminaExhausted = false;
        if (runtime.hasLastPos) {
          st.player.pos.x += (st.player.pos.x - runtime.lastPos.x) * 0.45;
          st.player.pos.z += (st.player.pos.z - runtime.lastPos.z) * 0.45;
        }
        updateBoostBarUI();
      }
      runtime.lastPos.copy(st.player.pos);
      runtime.hasLastPos = true;
    }
  };

  function bindAll() {
    mountUI();
    document.getElementById("btn-lobby-armamento").addEventListener("click", (e) => { e.stopPropagation(); openArmamentoModal(); });
    document.getElementById("btn-lobby-gift").addEventListener("click", (e) => { e.stopPropagation(); openGiftModal(); });
    document.getElementById("btn-arm-close").addEventListener("click", closeArmamentoModal);
    document.getElementById("btn-gift-close").addEventListener("click", () => {
      document.getElementById("modal-thrax-gift").classList.add("hidden");
      const st = gSt(); if (st) st.modalOpen = false;
    });
    document.getElementById("btn-gift-claim").addEventListener("click", claimWelcomeGift);
    document.getElementById("btn-inj-use-self").addEventListener("click", (e) => { e.stopPropagation(); applyInjectorEffect("self"); });
    document.getElementById("btn-inj-use-ally").addEventListener("click", (e) => { e.stopPropagation(); applyInjectorEffect("ally"); });
    document.getElementById("btn-inj-putaway").addEventListener("click", (e) => { e.stopPropagation(); runtime.heldInjectorId = null; syncHandHUD(); });

    window.addEventListener("contextmenu", (e) => {
      const st = gSt();
      if (st && st.mode === "PLAYING" && runtime.heldInjectorId) e.preventDefault();
    });
    window.addEventListener("mousedown", (e) => {
      const st = gSt();
      if (!st || st.mode !== "PLAYING" || st.modalOpen || !runtime.heldInjectorId) return;
      if (e.button === 2) { e.preventDefault(); applyInjectorEffect("ally"); }
    });

    window.addEventListener("keydown", (e) => {
      const tag = (document.activeElement && document.activeElement.tagName || "").toLowerCase();
      if (tag === "input" || tag === "textarea") return;
      const st = gSt();
      if (!st || st.mode !== "PLAYING" || st.modalOpen) return;
      if (e.code === "Digit4") { toggleInjectorInHand("inj_life"); e.stopImmediatePropagation(); }
      else if (e.code === "Digit5") { toggleInjectorInHand("inj_stamina"); e.stopImmediatePropagation(); }
      else if (e.code === "Digit6") { toggleInjectorInHand("inj_dual"); e.stopImmediatePropagation(); }
      else if ((e.code === "Digit1" || e.code === "Digit2" || e.code === "Digit3") && runtime.heldInjectorId) {
        runtime.heldInjectorId = null; syncHandHUD();
      }
    }, true);

    setInterval(() => {
      const st = gSt();
      const inLobby = !!(st && st.mode === "LOBBY");
      const dock = document.getElementById("thrax-lobby-icon-dock");
      const gBtn = document.getElementById("btn-lobby-gift");
      const gDot = document.getElementById("thrax-gift-dot");
      if (dock) dock.classList.toggle("hidden", !inLobby);
      if (gBtn) gBtn.classList.toggle("is-gift-ready", !data.giftClaimed);
      if (gDot) gDot.classList.toggle("hidden", data.giftClaimed);
      if (!inLobby) {
        const armMod = document.getElementById("modal-thrax-armamento");
        if (armMod && !armMod.classList.contains("hidden")) armMod.classList.add("hidden");
      }
      renderHotbar();
      injectIntoShopModal(false);
      updateBoostBarUI();
    }, 280);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bindAll);
  else bindAll();
})();
