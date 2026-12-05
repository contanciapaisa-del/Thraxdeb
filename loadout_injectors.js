/* ============================================================================
   THRAXDEB — SISTEMA GLOBAL DE ARMAMENTO, INYECCIONES TÁCTICAS Y REGALO
   - 3 Pistolas-Jeringa pixel-art (Vida 100%, Stamina Rápida 2min, Verde Dual)
   - Integración en Tienda Oficial (consumibles de 1 uso)
   - Notificación de Regalo (🎁 1 unidad de cada inyección)
   - Menú Profesional de Armamento en el Lobby (Metralleta Pro + Pistola Pro permanentes)
   ============================================================================ */
(function initThraxLoadoutAndInjectors() {
  const STORE_KEY = "thrax_loadout_injectors_v1";
  const BANK_KEY  = "flako_economy_bank_v1";
  const BOOST_SEC = 120; // 2 minutos exactos de Stamina Rápida

  // ==================== 1. CATÁLOGOS ====================
  const INJECTORS = [
    {
      id: "inj_life",
      key: "4",
      name: "Cura de Vida",
      short: "VIDA 100%",
      tag: "CURACIÓN TOTAL",
      price: 450,
      css: "#ef4444",
      glow: "rgba(239, 68, 68, 0.45)",
      desc: "Pistola-jeringa médica de un solo uso. Restaura el 100% de la vida instantáneamente (propia o del compañero de enfrente)."
    },
    {
      id: "inj_stamina",
      key: "5",
      name: "Stamina Rápida",
      short: "STAMINA 2M",
      tag: "VELOCIDAD + BARRA AZUL",
      price: 550,
      css: "#38bdf8",
      glow: "rgba(56, 189, 248, 0.45)",
      desc: "Inyección azul de un solo uso. Rellena la stamina al 100% y activa una barra azul de velocidad rápida durante 2 minutos."
    },
    {
      id: "inj_dual",
      key: "6",
      name: "Bio-Inyección Verde",
      short: "VIDA + STAMINA",
      tag: "DOBLE EFECTO · ÉLITE",
      price: 950,
      css: "#4ade80",
      glow: "rgba(74, 222, 128, 0.48)",
      desc: "Pistola-jeringa orgánica de un solo uso. Aplica Vida al 100% y Stamina Rápida (barra azul 2 min) simultáneamente."
    }
  ];

  // Armas permanentes de equipamiento base (siempre tuyas, nunca se consumen)
  const DEFAULT_PRIMARIES = [
    {
      id: "std_smg",
      name: "Metralleta Táctica Pro",
      cls: "lmg",
      cal: "5.56mm Estándar",
      dmg: 28, cd: 0.095, mag: 36, mags: 5, spread: 0.026, pellets: 1, range: 62,
      col: "#38bdf8", recoil: 0.095,
      desc: "Metralleta profesional equilibrada de dotación estándar. Permanente en tu arsenal."
    },
    {
      id: "ak103",
      name: "AK-103 7.62",
      cls: "rifle",
      cal: "7.62x39mm",
      dmg: 38, cd: 0.12, mag: 30, mags: 4, spread: 0.022, pellets: 1, range: 68,
      col: "#f59e0b", recoil: 0.12,
      desc: "Fusil de asalto de alto impacto. Permanente en tu arsenal."
    },
    {
      id: "scarh",
      name: "SCAR-H Mk17",
      cls: "rifle",
      cal: "7.62 NATO",
      dmg: 48, cd: 0.14, mag: 24, mags: 4, spread: 0.016, pellets: 1, range: 72,
      col: "#eab308", recoil: 0.14,
      desc: "Fusil táctico de precisión pesada. Permanente en tu arsenal."
    },
    {
      id: "spas12",
      name: "SPAS-12 Táctica",
      cls: "shotgun",
      cal: "Cal. 12 Mag",
      dmg: 24, cd: 0.44, mag: 8, mags: 5, spread: 0.080, pellets: 7, range: 28,
      col: "#ef4444", recoil: 0.25,
      desc: "Escopeta de combate cercano con 7 perdigones. Permanente en tu arsenal."
    }
  ];

  const DEFAULT_SECONDARIES = [
    {
      id: "std_pistol",
      name: "Pistola Táctica 9mm Pro",
      cls: "pistol",
      cal: "9x19mm Pro",
      dmg: 34, cd: 0.20, mag: 15, mags: 6, spread: 0.014, pellets: 1, range: 52,
      col: "#e2e8f0", recoil: 0.11,
      desc: "Pistola secundaria profesional de precisión y recarga veloz. Permanente en tu arsenal."
    },
    {
      id: "deagle",
      name: "Desert Eagle .50",
      cls: "pistol",
      cal: ".50 AE",
      dmg: 72, cd: 0.26, mag: 8, mags: 5, spread: 0.014, pellets: 1, range: 56,
      col: "#facc15", recoil: 0.22,
      desc: "Pistola de gran calibre con enorme poder de detención. Permanente en tu arsenal."
    }
  ];

  // ==================== 2. SPRITES PIXEL-ART FIELES A LA REFERENCIA ====================
  const SPRITE_CACHE = {};

  function drawInjectorPixelArt(id) {
    if (SPRITE_CACHE[id]) return SPRITE_CACHE[id];
    const c = document.createElement("canvas");
    c.width = 64;
    c.height = 30;
    const x = c.getContext("2d");
    x.imageSmoothingEnabled = false;
    const px = (gx, gy, gw, gh, col) => { x.fillStyle = col; x.fillRect(gx, gy, gw, gh); };

    const isRed = id === "inj_life";
    const isBlue = id === "inj_stamina";
    const isGreen = id === "inj_dual";

    const frameDark = isRed ? "#6b1515" : (isBlue ? "#164e63" : "#1f3a1c");
    const frameMid  = isRed ? "#b91c1c" : (isBlue ? "#0e7490" : "#3f6212");
    const frameHi   = isRed ? "#ef4444" : (isBlue ? "#38bdf8" : "#65a30d");
    const liqDark   = isRed ? "#991b1b" : (isBlue ? "#0284c7" : "#16a34a");
    const liqMid    = isRed ? "#ef4444" : (isBlue ? "#38bdf8" : "#22c55e");
    const liqHi     = isRed ? "#fda4af" : (isBlue ? "#bae6fd" : "#bef264");
    const pipeCol   = isGreen ? "#365314" : "#b45309";
    const pipeHi    = isGreen ? "#4d7c0f" : "#f59e0b";

    // Contorno y empuñadura de madera con detalle
    px(10, 16, 8, 12, "#1c1917");
    px(8, 22, 7, 7, "#1c1917");
    px(11, 17, 6, 10, "#7c2d12");
    px(9, 23, 5, 5, "#7c2d12");
    px(12, 18, 4, 8, "#9a3412");
    px(10, 23, 3, 4, "#9a3412");

    // Emblema en empuñadura (Cruz blanca/roja en la Roja, letra "D" en la Verde)
    if (isRed) {
      px(10, 21, 5, 5, "#f8fafc");
      px(12, 22, 1, 3, "#dc2626");
      px(11, 23, 3, 1, "#dc2626");
    } else if (isGreen) {
      px(11, 22, 1, 4, "#0f172a");
      px(12, 22, 2, 1, "#0f172a");
      px(12, 25, 2, 1, "#0f172a");
      px(14, 23, 1, 2, "#0f172a");
    } else {
      px(12, 21, 2, 2, "#0f172a");
      px(11, 25, 2, 1, "#cbd5e1");
    }

    // Gatillo y guardamonte
    px(17, 16, 7, 5, "#18181b");
    px(18, 17, 5, 3, "#090d16");
    px(20, 17, 2, 2, "#94a3b8");

    // Émbolo trasero metálico
    px(2, 7, 3, 10, "#18181b");
    px(3, 8, 1, 8, "#e2e8f0");
    px(5, 11, 7, 3, "#64748b");
    px(5, 11, 7, 1, "#cbd5e1");

    // Armazón trasero y mecanismo central
    px(11, 6, 12, 11, "#18181b");
    px(12, 7, 10, 9, frameDark);
    px(12, 7, 10, 2, frameHi);
    px(13, 9, 8, 5, frameMid);
    px(15, 10, 5, 3, "#475569");
    px(16, 11, 3, 1, "#cbd5e1");

    // Cilindro de vidrio + líquido brillante
    px(23, 5, 20, 13, "#18181b");
    px(24, 6, 18, 11, "#334155");
    px(25, 7, 16, 9, "#64748b");
    // Tope del émbolo interno
    px(25, 7, 3, 9, "#1e293b");
    px(26, 8, 1, 7, "#94a3b8");
    // Líquido interior
    px(28, 7, 13, 9, liqDark);
    px(28, 8, 13, 6, liqMid);
    px(29, 8, 11, 2, liqHi);
    // Reflejo de vidrio superior
    px(26, 6, 15, 1, "rgba(255,255,255,0.65)");
    px(29, 14, 10, 1, "rgba(0,0,0,0.28)");

    // Tubos conductores arriba y abajo del cilindro (cobre / lianas)
    px(14, 4, 30, 2, pipeCol);
    px(15, 4, 28, 1, pipeHi);
    px(22, 17, 22, 2, pipeCol);
    px(23, 17, 20, 1, pipeHi);
    px(42, 5, 3, 13, frameDark);
    px(43, 6, 1, 11, frameHi);

    // Boquilla y aguja metálica delantera
    px(45, 8, 4, 7, "#334155");
    px(46, 9, 2, 5, "#94a3b8");
    px(49, 10, 13, 3, "#475569");
    px(49, 10, 12, 1, "#f8fafc");
    px(61, 11, 2, 1, "#e2e8f0");

    // Detalles orgánicos exclusivos de la Pistola Verde (enredaderas, hojas y espinas en la aguja)
    if (isGreen) {
      const vinePts = [
        [15,5],[16,6],[17,7],[18,8],[22,5],[23,6],[24,8],[25,10],[26,12],[27,14],[28,16],
        [33,5],[34,6],[35,7],[38,16],[39,15],[41,13],[43,10],[46,9],[48,10],[50,11],[52,10],[54,12],[57,11]
      ];
      vinePts.forEach(([vx, vy], i) => {
        px(vx, vy, 2, 2, i % 2 === 0 ? "#14532d" : "#4d7c0f");
      });
      // Hojitas y espinas sobresalientes
      px(17, 3, 2, 2, "#84cc16");
      px(24, 3, 3, 2, "#4ade80");
      px(51, 8, 1, 2, "#84cc16");
      px(55, 13, 1, 2, "#65a30d");
      px(58, 9, 1, 2, "#84cc16");
    }

    const url = c.toDataURL("image/png");
    SPRITE_CACHE[id] = url;
    return url;
  }

  // ==================== 3. PERSISTENCIA DE INVENTARIO Y LOADOUT ====================
  function loadState() {
    const def = {
      giftClaimed: false,
      primaryId: "std_smg",
      secondaryId: "std_pistol",
      ownedPrimaries: ["std_smg", "ak103", "scarh", "spas12"],
      ownedSecondaries: ["std_pistol", "deagle"],
      stock: { inj_life: 0, inj_stamina: 0, inj_dual: 0 },
      equippedInjectors: ["inj_life", "inj_stamina", "inj_dual"]
    };
    try {
      const raw = JSON.parse(localStorage.getItem(STORE_KEY) || "null");
      if (!raw || typeof raw !== "object") return def;
      return {
        giftClaimed: !!raw.giftClaimed,
        primaryId: raw.primaryId || "std_smg",
        secondaryId: raw.secondaryId || "std_pistol",
        ownedPrimaries: Array.isArray(raw.ownedPrimaries) ? raw.ownedPrimaries : def.ownedPrimaries,
        ownedSecondaries: Array.isArray(raw.ownedSecondaries) ? raw.ownedSecondaries : def.ownedSecondaries,
        stock: Object.assign({ inj_life: 0, inj_stamina: 0, inj_dual: 0 }, raw.stock || {}),
        equippedInjectors: Array.isArray(raw.equippedInjectors) ? raw.equippedInjectors : def.equippedInjectors
      };
    } catch (_) { return def; }
  }

  function saveState(st) {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(st)); } catch (_) {}
  }

  function readCoins() {
    try { return Math.floor(JSON.parse(localStorage.getItem(BANK_KEY) || "{}").coins || 0); }
    catch (_) { return 0; }
  }

  function spendCoins(price) {
    try {
      const b = JSON.parse(localStorage.getItem(BANK_KEY) || "{}");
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
    heldInjectorId: null, // "inj_life" | "inj_stamina" | "inj_dual" | null
    boostTimeLeft: 0,     // segundos restantes de la barra azul (max 120)
    lastPos: new THREE.Vector3(),
    hasLastPos: false,
    lastTs: performance.now(),
    matchAppliedMode: ""
  };

  const E = () => window.__flakoEngine || {};
  const gSt = () => (E().getState ? E().getState() : (typeof state !== "undefined" ? state : null));
  const gCam = () => (E().getCamera ? E().getCamera() : (typeof camera !== "undefined" ? camera : null));
  const gToast = (m, ms) => { if (E().showToast) E().showToast(m, ms); };

  // ==================== 4. SONIDO DE INYECCIÓN TÁCTICA ====================
  let sCtx = null;
  function playInjectSound(id) {
    try {
      if (!sCtx) { const AC = window.AudioContext || window.webkitAudioContext; if (AC) sCtx = new AC(); }
      if (!sCtx) return;
      if (sCtx.state === "suspended") sCtx.resume();
      const now = sCtx.currentTime;
      const osc = sCtx.createOscillator(), g = sCtx.createGain();
      osc.type = "sine";
      if (id === "inj_life") {
        osc.frequency.setValueAtTime(420, now); osc.frequency.exponentialRampToValueAtTime(880, now + 0.22);
      } else if (id === "inj_stamina") {
        osc.frequency.setValueAtTime(520, now); osc.frequency.exponentialRampToValueAtTime(1240, now + 0.25);
      } else {
        osc.frequency.setValueAtTime(380, now); osc.frequency.exponentialRampToValueAtTime(1380, now + 0.30);
      }
      g.gain.setValueAtTime(0.22, now); g.gain.exponentialRampToValueAtTime(0.001, now + 0.32);
      osc.connect(g); g.connect(sCtx.destination);
      osc.start(now); osc.stop(now + 0.33);
    } catch (_) {}
  }

  // ==================== 5. INTERFAZ PROFESIONAL (CSS + HTML) ====================
  function mountUI() {
    if (document.getElementById("thrax-inj-ui-root")) return;

    const st = document.createElement("style");
    st.id = "thrax-inj-css";
    st.textContent = `
      /* Botón de Menú de Armamento en el Lobby */
      #btn-lobby-armamento {
        position: fixed; left: 16px; bottom: 86px; z-index: 64;
        display: inline-flex; align-items: center; gap: 8px;
        padding: 9px 15px; border-radius: 14px;
        background: linear-gradient(135deg, rgba(15, 23, 42, 0.94), rgba(30, 41, 59, 0.92));
        border: 1.5px solid rgba(56, 189, 248, 0.80);
        box-shadow: 0 6px 24px rgba(0, 0, 0, 0.55), 0 0 18px rgba(56, 189, 248, 0.24);
        color: #f8fafc; font-size: 12px; font-weight: 900; letter-spacing: 0.06em;
        cursor: pointer; user-select: none; transition: transform 0.1s ease, border-color 0.15s ease;
      }
      #btn-lobby-armamento:hover { border-color: #facc15; transform: translateY(-1px); }
      #btn-lobby-armamento:active { transform: scale(0.95); }
      #btn-lobby-armamento.hidden { display: none !important; }

      /* Notificación de Regalo con ícono 🎁 */
      #thrax-gift-notif {
        position: fixed; top: 68px; right: 16px; z-index: 95;
        display: flex; align-items: center; gap: 10px;
        padding: 10px 14px; border-radius: 16px;
        background: linear-gradient(135deg, rgba(15, 23, 42, 0.96), rgba(30, 27, 75, 0.96));
        border: 1.5px solid rgba(250, 204, 21, 0.90);
        box-shadow: 0 8px 28px rgba(0, 0, 0, 0.72), 0 0 22px rgba(250, 204, 21, 0.28);
        color: #f8fafc; cursor: pointer; user-select: none;
        animation: thraxGiftPulse 2s ease-in-out infinite;
      }
      #thrax-gift-notif.hidden { display: none !important; }
      .thrax-gift-icon {
        width: 38px; height: 38px; border-radius: 12px;
        background: linear-gradient(135deg, #f59e0b, #ef4444);
        display: flex; align-items: center; justify-content: center;
        font-size: 20px; box-shadow: 0 0 14px rgba(245, 158, 11, 0.55);
      }
      @keyframes thraxGiftPulse {
        0%, 100% { transform: translateY(0); }
        50% { transform: translateY(-3px); }
      }

      /* Modales Profesionales (Regalo y Armamento del Lobby) */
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
        border-radius: 18px; background: linear-gradient(180deg, #0b1222 0%, #060a14 100%);
        border: 1.5px solid rgba(56, 189, 248, 0.65);
        box-shadow: 0 0 50px rgba(0, 0, 0, 0.88); color: #f8fafc;
      }
      .thrax-arm-sec-title {
        font-size: 10.5px; font-weight: 900; letter-spacing: 0.12em;
        text-transform: uppercase; color: #38bdf8; margin-bottom: 8px;
      }
      .thrax-arm-grid {
        display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
        gap: 9px;
      }
      .thrax-arm-card {
        padding: 10px 12px; border-radius: 13px;
        background: rgba(15, 23, 42, 0.88); border: 1.5px solid rgba(71, 85, 105, 0.55);
        display: flex; flex-direction: column; gap: 6px; cursor: pointer;
        transition: border-color 0.14s ease, transform 0.08s ease;
      }
      .thrax-arm-card:hover { border-color: rgba(56, 189, 248, 0.85); }
      .thrax-arm-card.is-eq {
        border-color: #facc15;
        background: linear-gradient(135deg, rgba(161, 98, 7, 0.25), rgba(15, 23, 42, 0.94));
        box-shadow: 0 0 16px rgba(250, 204, 21, 0.22);
      }
      .thrax-px-img {
        image-rendering: pixelated; image-rendering: crisp-edges;
        object-fit: contain;
      }

      /* Barra Azul de Stamina Rápida (2 minutos) ENCIMA de la barra de stamina */
      #thrax-boost-stamina-wrap {
        position: fixed; bottom: 92px; left: 50%; transform: translateX(-50%);
        z-index: 66; width: min(260px, 64vw);
        padding: 4px 10px 5px; border-radius: 10px;
        background: rgba(6, 18, 38, 0.90);
        border: 1.5px solid rgba(56, 189, 248, 0.92);
        box-shadow: 0 0 18px rgba(56, 189, 248, 0.48);
        pointer-events: none; user-select: none;
      }
      #thrax-boost-stamina-wrap.hidden { display: none !important; }
      .thrax-boost-track {
        width: 100%; height: 7px; border-radius: 99px;
        background: rgba(15, 23, 42, 0.95); overflow: hidden; margin-top: 3px;
      }
      #thrax-boost-fill {
        height: 100%; width: 100%;
        background: linear-gradient(90deg, #0284c7, #38bdf8, #bae6fd);
        box-shadow: 0 0 10px #38bdf8;
      }

      /* Barra rápida de Inyecciones en batalla (Ranuras [4] [5] [6]) */
      #thrax-inj-hotbar {
        position: fixed; left: 12px; top: 50px; z-index: 59;
        display: flex; flex-direction: row; align-items: center; gap: 5px; user-select: none;
      }
      #thrax-inj-hotbar.hidden { display: none !important; }
      .thrax-inj-slot {
        display: flex; align-items: center; gap: 7px;
        padding: 3px 6px; border-radius: 8px;
        background: rgba(9, 14, 28, 0.80);
        border: 1.5px solid rgba(100, 116, 139, 0.55);
        color: #f8fafc; cursor: pointer; touch-action: manipulation;
        transition: transform 0.08s ease, border-color 0.14s ease;
      }
      .thrax-inj-slot:active { transform: scale(0.94); }
      .thrax-inj-slot.is-active {
        border-color: #facc15;
        background: rgba(30, 41, 59, 0.95);
        box-shadow: 0 0 14px rgba(250, 204, 21, 0.45);
      }
      .thrax-inj-slot.is-empty { opacity: 0.40; }

      /* Panel de Jeringa en mano (Clic Izq: en ti | Clic Der: compañero enfrente) */
      #thrax-inj-hand-hud {
        position: fixed; bottom: 132px; left: 50%; transform: translateX(-50%);
        z-index: 71; width: min(390px, 90vw);
        padding: 9px 13px; border-radius: 15px;
        background: rgba(7, 12, 26, 0.94);
        border: 1.5px solid rgba(56, 189, 248, 0.88);
        box-shadow: 0 8px 28px rgba(0, 0, 0, 0.72);
        color: #f8fafc; text-align: center; user-select: none;
      }
      #thrax-inj-hand-hud.hidden { display: none !important; }

      /* Sección de Inyecciones inyectada en el Catálogo de la Tienda Oficial */
      #thrax-shop-injectors-sec {
        margin-top: 14px; padding-top: 12px;
        border-top: 1px solid rgba(71, 85, 105, 0.55);
      }
    `;
    document.head.appendChild(st);

    const root = document.createElement("div");
    root.id = "thrax-inj-ui-root";
    root.innerHTML = `
      <!-- Botón de Armamento exclusivo del Lobby -->
      <button id="btn-lobby-armamento" type="button" class="hidden">
        <span>🎒 ARMAMENTO</span>
        <span class="px-1.5 py-0.5 rounded-md bg-sky-500/20 border border-sky-400/60 text-sky-300 text-[10px]">BATALLA</span>
      </button>

      <!-- Notificación de Regalo (🎁) -->
      <div id="thrax-gift-notif" class="hidden" title="Haz clic para abrir tu regalo oficial">
        <div class="thrax-gift-icon">🎁</div>
        <div>
          <div class="text-xs font-black text-amber-300">¡REGALO DE ARMAMENTO!</div>
          <div class="text-[11px] text-slate-200">3 Inyecciones Tácticas (×1 c/u) · Clic para reclamar</div>
        </div>
      </div>

      <!-- Modal para reclamar el Regalo -->
      <div id="modal-thrax-gift" class="thrax-pro-modal hidden">
        <div class="thrax-pro-box" style="max-width:560px;border-color:rgba(250,204,21,0.82);">
          <div class="px-5 py-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
            <div class="flex items-center gap-2.5">
              <span class="text-2xl">🎁</span>
              <div>
                <div class="text-[10px] font-black uppercase tracking-widest text-amber-400">RECOMPENSA OFICIAL · THRAXDEB</div>
                <h2 class="text-lg font-black text-white">Paquete de Inyecciones Tácticas</h2>
              </div>
            </div>
            <button id="btn-gift-close" type="button" class="px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300 text-xs font-bold cursor-pointer">✕</button>
          </div>
          <div class="p-4 space-y-3">
            <p class="text-xs text-slate-300">Recibe <b class="text-amber-300">1 unidad gratuita</b> de cada pistola-jeringa consumible (equípalas desde <b>🎒 ARMAMENTO</b> en el Lobby):</p>
            <div id="thrax-gift-preview" class="grid grid-cols-1 sm:grid-cols-3 gap-2.5"></div>
            <div class="text-[11px] text-sky-200 bg-slate-900/80 border border-sky-500/30 rounded-xl p-2.5">
              <b>Activación en batalla:</b> Clic Izquierdo = aplicarte la inyección a ti mismo · Clic Derecho = inyectar al compañero de enfrente (1 solo uso por unidad).
            </div>
            <button id="btn-gift-claim" type="button" class="w-full py-2.5 rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 hover:from-amber-300 hover:to-orange-400 text-slate-950 font-black text-sm cursor-pointer">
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
              <div class="text-[10px] font-black uppercase tracking-widest text-sky-400">EQUIPAMIENTO GLOBAL DE BATALLA</div>
              <h2 class="text-lg font-black text-white">🎒 ARMAMENTO DEL SOBREVIVIENTE</h2>
            </div>
            <div class="flex items-center gap-2">
              <span id="arm-coins-badge" class="px-3 py-1 rounded-full bg-amber-500/15 border border-amber-400/60 text-amber-300 text-xs font-black">0 🪙</span>
              <button id="btn-arm-close" type="button" class="px-4 py-1.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs font-black cursor-pointer">✓ Listo para Batalla</button>
            </div>
          </div>
          <div id="arm-body" class="p-4 space-y-4 overflow-y-auto"></div>
        </div>
      </div>

      <!-- Barra Azul de Stamina Rápida (2 minutos) -->
      <div id="thrax-boost-stamina-wrap" class="hidden">
        <div class="flex items-center justify-between text-[10.5px] font-black text-sky-300">
          <span>⚡ STAMINA RÁPIDA ACTIVA</span>
          <span id="thrax-boost-timer" class="text-white">02:00</span>
        </div>
        <div class="thrax-boost-track"><div id="thrax-boost-fill"></div></div>
      </div>

      <!-- Barra rápida de Inyecciones en batalla ([4] [5] [6]) -->
      <div id="thrax-inj-hotbar" class="hidden"></div>

      <!-- Panel cuando llevas una Inyección en mano -->
      <div id="thrax-inj-hand-hud" class="hidden">
        <div class="flex items-center justify-center gap-3">
          <img id="thrax-inj-hand-img" class="thrax-px-img w-20 h-10" alt="Inyección" />
          <div class="text-left">
            <div id="thrax-inj-hand-name" class="text-xs font-black text-white">Cura de Vida</div>
            <div class="text-[10.5px] text-slate-300"><b>Clic Izq:</b> En ti mismo · <b>Clic Der:</b> Compañero enfrente</div>
          </div>
        </div>
        <div class="flex items-center justify-center gap-2 mt-2">
          <button id="btn-inj-use-self" type="button" class="px-3 py-1 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-[11px] font-black cursor-pointer">💉 Aplicarme (Clic Izq)</button>
          <button id="btn-inj-use-ally" type="button" class="px-3 py-1 rounded-lg bg-sky-500 hover:bg-sky-400 text-slate-950 text-[11px] font-black cursor-pointer">🤝 Compañero (Clic Der)</button>
          <button id="btn-inj-putaway"  type="button" class="px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300 text-[11px] font-bold cursor-pointer">Guardar</button>
        </div>
      </div>
    `;
    document.body.appendChild(root);
  }

  // ==================== 6. LÓGICA DE REGALO, TIENDA Y ARMAMENTO ====================
  function openGiftModal() {
    const mod = document.getElementById("modal-thrax-gift");
    const prev = document.getElementById("thrax-gift-preview");
    if (!mod || !prev) return;
    prev.innerHTML = "";
    INJECTORS.forEach(inj => {
      const card = document.createElement("div");
      card.className = "p-2.5 rounded-xl bg-slate-900/90 border border-slate-700 text-center flex flex-col items-center gap-1.5";
      card.style.borderColor = inj.css;
      card.innerHTML = `
        <img src="${drawInjectorPixelArt(inj.id)}" class="thrax-px-img w-24 h-12" alt="${inj.name}" />
        <div class="text-xs font-black text-white">${inj.name}</div>
        <div class="text-[10px] font-bold" style="color:${inj.css}">${inj.short} · ×1</div>`;
      prev.appendChild(card);
    });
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
    const notif = document.getElementById("thrax-gift-notif"); if (notif) notif.classList.add("hidden");
    const st = gSt(); if (st) st.modalOpen = false;
    playInjectSound("inj_dual");
    gToast("🎁 ¡Regalo reclamado! +1 Cura de Vida, +1 Stamina Rápida y +1 Bio-Inyección Verde en tu Armamento.", 3800);
    renderHotbar();
  }

  function buyInjectorUnit(id) {
    const inj = INJECTORS.find(i => i.id === id);
    if (!inj) return false;
    if (!spendCoins(inj.price)) {
      gToast("⚠️ Necesitas " + inj.price + " 🪙 para comprar " + inj.name + " (tienes " + readCoins() + " 🪙).", 2400);
      return false;
    }
    data.stock[id] = (data.stock[id] || 0) + 1;
    if (!data.equippedInjectors.includes(id)) data.equippedInjectors.push(id);
    saveState(data);
    if (E().playClick) E().playClick();
    gToast("✅ Compraste ×1 " + inj.name + " (Total en inventario: ×" + data.stock[id] + ").", 2200);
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

    // Sección 1: Arma Primaria (Permanente)
    const sec1 = document.createElement("div");
    sec1.innerHTML = `<div class="thrax-arm-sec-title">🔫 1. ARMA PRIMARIA (PERMANENTE · NUNCA SE CONSUME)</div><div class="thrax-arm-grid" id="arm-grid-prim"></div>`;
    body.appendChild(sec1);
    const gPrim = sec1.querySelector("#arm-grid-prim");
    DEFAULT_PRIMARIES.forEach(w => {
      const eq = data.primaryId === w.id;
      const c = document.createElement("div");
      c.className = "thrax-arm-card" + (eq ? " is-eq" : "");
      c.innerHTML = `
        <div class="flex items-center justify-between gap-2">
          <div>
            <div class="text-xs font-black text-white">${w.name}</div>
            <div class="text-[10px] font-bold" style="color:${w.col}">${w.cal} · Daño ${w.dmg}${w.pellets > 1 ? "×" + w.pellets : ""}</div>
          </div>
          <span class="px-2 py-0.5 rounded-full text-[9.5px] font-black bg-sky-500/15 text-sky-300 border border-sky-400/40">PERMANENTE</span>
        </div>
        <div class="text-[10.5px] text-slate-300">${w.desc}</div>
        <div class="text-[10px] font-black text-right ${eq ? "text-amber-300" : "text-slate-400"}">${eq ? "✓ EQUIPADA (RANURA 1)" : "Clic para equipar"}</div>`;
      c.addEventListener("click", () => {
        data.primaryId = w.id; saveState(data);
        if (E().playClick) E().playClick();
        renderArmamentoBody();
      });
      gPrim.appendChild(c);
    });

    // Sección 2: Arma Secundaria (Permanente)
    const sec2 = document.createElement("div");
    sec2.innerHTML = `<div class="thrax-arm-sec-title">🔫 2. ARMA SECUNDARIA (PERMANENTE · NUNCA SE CONSUME)</div><div class="thrax-arm-grid" id="arm-grid-sec"></div>`;
    body.appendChild(sec2);
    const gSec = sec2.querySelector("#arm-grid-sec");
    DEFAULT_SECONDARIES.forEach(w => {
      const eq = data.secondaryId === w.id;
      const c = document.createElement("div");
      c.className = "thrax-arm-card" + (eq ? " is-eq" : "");
      c.innerHTML = `
        <div class="flex items-center justify-between gap-2">
          <div>
            <div class="text-xs font-black text-white">${w.name}</div>
            <div class="text-[10px] font-bold" style="color:${w.col}">${w.cal} · Daño ${w.dmg}</div>
          </div>
          <span class="px-2 py-0.5 rounded-full text-[9.5px] font-black bg-sky-500/15 text-sky-300 border border-sky-400/40">PERMANENTE</span>
        </div>
        <div class="text-[10.5px] text-slate-300">${w.desc}</div>
        <div class="text-[10px] font-black text-right ${eq ? "text-amber-300" : "text-slate-400"}">${eq ? "✓ EQUIPADA (RANURA 2)" : "Clic para equipar"}</div>`;
      c.addEventListener("click", () => {
        data.secondaryId = w.id; saveState(data);
        if (E().playClick) E().playClick();
        renderArmamentoBody();
      });
      gSec.appendChild(c);
    });

    // Sección 3: Inyecciones Tácticas (Consumibles de un solo uso)
    const sec3 = document.createElement("div");
    sec3.innerHTML = `<div class="thrax-arm-sec-title">💉 3. INYECCIONES TÁCTICAS (CONSUMIBLES · UN SOLO USO POR UNIDAD)</div><div class="thrax-arm-grid" id="arm-grid-inj"></div>`;
    body.appendChild(sec3);
    const gInj = sec3.querySelector("#arm-grid-inj");
    INJECTORS.forEach(inj => {
      const qty = data.stock[inj.id] || 0;
      const eq = data.equippedInjectors.includes(inj.id);
      const c = document.createElement("div");
      c.className = "thrax-arm-card" + (eq && qty > 0 ? " is-eq" : "");
      c.innerHTML = `
        <div class="flex items-center justify-between gap-2">
          <img src="${drawInjectorPixelArt(inj.id)}" class="thrax-px-img w-24 h-11" alt="${inj.name}" />
          <span class="px-2 py-0.5 rounded-full text-[10px] font-black ${qty > 0 ? "bg-emerald-500/20 text-emerald-300 border border-emerald-400/50" : "bg-slate-800 text-slate-400"}">STOCK: ×${qty}</span>
        </div>
        <div class="text-xs font-black text-white">${inj.name} <span class="text-[10px]" style="color:${inj.css}">[${inj.key}]</span></div>
        <div class="text-[10.5px] text-slate-300 leading-snug">${inj.desc}</div>
        <div class="flex items-center justify-between gap-2 mt-1">
          <button type="button" data-buy="${inj.id}" class="px-2.5 py-1 rounded-lg bg-amber-500/20 hover:bg-amber-500/35 border border-amber-400/70 text-amber-300 text-[10.5px] font-black cursor-pointer">+ Comprar (${inj.price} 🪙)</button>
          <span class="text-[10px] font-black ${eq ? "text-amber-300" : "text-slate-400"}">${eq ? "✓ LLEVAR A BATALLA" : "En reserva"}</span>
        </div>`;
      c.addEventListener("click", (e) => {
        if (e.target && e.target.getAttribute && e.target.getAttribute("data-buy")) {
          e.stopPropagation();
          buyInjectorUnit(e.target.getAttribute("data-buy"));
          return;
        }
        const iIdx = data.equippedInjectors.indexOf(inj.id);
        if (iIdx !== -1) data.equippedInjectors.splice(iIdx, 1);
        else data.equippedInjectors.push(inj.id);
        saveState(data);
        if (E().playClick) E().playClick();
        renderArmamentoBody();
      });
      gInj.appendChild(c);
    });
  }

  function openArmamentoModal() {
    renderArmamentoBody();
    const mod = document.getElementById("modal-thrax-armamento");
    if (mod) mod.classList.remove("hidden");
    const st = gSt(); if (st) st.modalOpen = true;
    try { if (document.pointerLockElement) document.exitPointerLock(); } catch (_) {}
  }

  function closeArmamentoModal() {
    const mod = document.getElementById("modal-thrax-armamento");
    if (mod) mod.classList.add("hidden");
    const st = gSt(); if (st) st.modalOpen = false;
  }

  // Inyectar las 3 pistolas-jeringa dentro del Catálogo de la Tienda Oficial
  function injectIntoShopModal(forceRefresh) {
    const shopMod = document.getElementById("modal-flako-shop");
    if (!shopMod) return;
    if (shopMod.classList.contains("hidden") && !forceRefresh) return;
    const scrollBox = shopMod.querySelector(".overflow-y-auto") || shopMod.querySelector("#shop-catalog-grid")?.parentElement || shopMod.firstElementChild;
    if (!scrollBox) return;

    let sec = document.getElementById("thrax-shop-injectors-sec");
    if (!sec) {
      sec = document.createElement("div");
      sec.id = "thrax-shop-injectors-sec";
      scrollBox.appendChild(sec);
    } else if (!forceRefresh && sec.dataset.coins === String(readCoins()) && sec.dataset.stock === JSON.stringify(data.stock)) {
      return;
    }
    sec.dataset.coins = String(readCoins());
    sec.dataset.stock = JSON.stringify(data.stock);

    sec.innerHTML = `
      <div class="flex items-center justify-between gap-2 mb-2 px-1">
        <div>
          <div class="text-[10px] font-black uppercase tracking-widest text-emerald-400">NUEVO · CONSUMIBLES TÁCTICOS (1 USO)</div>
          <h3 class="text-sm font-black text-white">💉 Pistolas-Jeringa Globales</h3>
        </div>
        <span class="text-xs font-black text-amber-300">Saldo: ${readCoins()} 🪙</span>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5"></div>`;

    const grid = sec.querySelector(".grid");
    INJECTORS.forEach(inj => {
      const qty = data.stock[inj.id] || 0;
      const canBuy = readCoins() >= inj.price;
      const card = document.createElement("div");
      card.className = "p-3 rounded-xl bg-slate-900/95 border flex flex-col justify-between gap-2";
      card.style.borderColor = inj.css;
      card.innerHTML = `
        <div>
          <div class="flex items-center justify-between gap-1 mb-1.5">
            <span class="text-[9.5px] font-black px-2 py-0.5 rounded-full bg-slate-800" style="color:${inj.css}">${inj.tag}</span>
            <span class="text-[10px] font-black text-emerald-300">Tienes: ×${qty}</span>
          </div>
          <div class="flex justify-center py-1.5 bg-slate-950/75 rounded-lg mb-2">
            <img src="${drawInjectorPixelArt(inj.id)}" class="thrax-px-img w-32 h-14" alt="${inj.name}" />
          </div>
          <div class="text-xs font-black text-white">${inj.name}</div>
          <div class="text-[10.5px] text-slate-300 mt-0.5 leading-snug">${inj.desc}</div>
        </div>
        <button type="button" class="w-full py-1.5 rounded-lg text-xs font-black cursor-pointer ${canBuy ? "bg-amber-400 hover:bg-amber-300 text-slate-950" : "bg-slate-800 text-slate-400"}">
          Comprar ×1 · ${inj.price} 🪙
        </button>`;
      card.querySelector("button").addEventListener("click", (e) => {
        e.stopPropagation();
        buyInjectorUnit(inj.id);
      });
      grid.appendChild(card);
    });
  }

  // ==================== 7. USO EN BATALLA (CLIC IZQ = PROPIO | CLIC DER = COMPAÑERO) ====================
  function renderHotbar() {
    const bar = document.getElementById("thrax-inj-hotbar");
    const st = gSt();
    if (!bar) return;
    const inFight = !!(st && st.mode === "PLAYING" && !st.modalOpen);
    bar.classList.toggle("hidden", !inFight);
    if (!inFight) return;

    bar.innerHTML = "";
    INJECTORS.forEach(inj => {
      if (!data.equippedInjectors.includes(inj.id)) return;
      const qty = data.stock[inj.id] || 0;
      const active = runtime.heldInjectorId === inj.id;
      const slot = document.createElement("button");
      slot.type = "button";
      slot.className = "thrax-inj-slot" + (active ? " is-active" : "") + (qty <= 0 ? " is-empty" : "");
      slot.innerHTML = `
        <span class="text-[10px] font-black text-slate-400">[${inj.key}]</span>
        <img src="${drawInjectorPixelArt(inj.id)}" class="thrax-px-img w-8 h-4" alt="${inj.name}" />
        <span class="text-[11px] font-black" style="color:${inj.css}">×${qty}</span>`;
      slot.addEventListener("click", (e) => {
        e.stopPropagation();
        toggleInjectorInHand(inj.id);
      });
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
      const img = document.getElementById("thrax-inj-hand-img");
      const nm = document.getElementById("thrax-inj-hand-name");
      if (inj) {
        if (img) img.src = drawInjectorPixelArt(inj.id);
        if (nm) { nm.textContent = inj.name + " (×" + (data.stock[inj.id] || 0) + " · 1 uso)"; nm.style.color = inj.css; }
        box.style.borderColor = inj.css;
      }
    }
    renderHotbar();
  }

  function toggleInjectorInHand(id) {
    const st = gSt();
    if (!st || st.mode !== "PLAYING" || st.modalOpen) return;
    if (window.ThraxSurvivalSys && window.ThraxSurvivalSys.isDowned && window.ThraxSurvivalSys.isDowned()) {
      gToast("🩸 Herido en el suelo solo puedes usar la pistola de emergencia.", 1800);
      return;
    }
    if (runtime.heldInjectorId === id) {
      runtime.heldInjectorId = null;
      syncHandHUD();
      return;
    }
    if ((data.stock[id] || 0) <= 0) {
      const inj = INJECTORS.find(i => i.id === id);
      gToast("⚠️ No tienes unidades de " + (inj ? inj.name : "esta inyección") + ". Compra más en la Tienda Oficial.", 2200);
      return;
    }
    runtime.heldInjectorId = id;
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
    if (window.FlakoSquad && window.FlakoSquad.getLivingTargets) {
      try {
        (window.FlakoSquad.getLivingTargets() || []).forEach(t => {
          const pPos = t.pos || (t.mesh && t.mesh.position);
          if (pPos) list.push({ kind: "sq", name: t.apodo || t.name || "Compañero", pos: pPos, ref: t, alive: true });
        });
      } catch (_) {}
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
    const id = runtime.heldInjectorId;
    const st = gSt();
    if (!id || !st || !st.player || st.mode !== "PLAYING") return false;
    if ((data.stock[id] || 0) <= 0) {
      runtime.heldInjectorId = null; syncHandHUD(); return false;
    }

    const doesLife = (id === "inj_life" || id === "inj_dual");
    const doesStam = (id === "inj_stamina" || id === "inj_dual");

    if (targetMode === "self") {
      if (doesLife) {
        st.player.hp = 100;
        const bar = document.getElementById("hud-hp-bar"), txt = document.getElementById("hud-hp-text");
        if (bar) bar.style.width = "100%";
        if (txt) txt.textContent = "100 / 100";
      }
      if (doesStam) {
        st.player.stamina = 100;
        st.player.staminaExhausted = false;
        runtime.boostTimeLeft = BOOST_SEC; // 2 minutos exactos
      }
      data.stock[id] = Math.max(0, (data.stock[id] || 1) - 1);
      saveState(data);
      runtime.heldInjectorId = null;
      playInjectSound(id);
      if (id === "inj_life") gToast("❤️ ¡Cura de Vida aplicada! Salud al 100% (1 unidad usada).", 2500);
      else if (id === "inj_stamina") gToast("⚡ ¡Stamina Rápida activada! Barra azul + velocidad por 2:00 min.", 2600);
      else gToast("💚 ¡Bio-Inyección Verde aplicada! Vida 100% + Stamina Rápida por 2:00 min.", 2800);
      syncHandHUD();
      return true;
    }

    if (targetMode === "ally") {
      const ally = findFrontAlly();
      if (!ally) {
        gToast("🤝 Apunta de frente y acércate a un compañero para inyectarlo (Clic Izq te inyecta a ti).", 2300);
        return false;
      }
      if (ally.kind === "bd" && window.BeedrhokpCampaign && window.BeedrhokpCampaign.healAlly) {
        if (doesLife) window.BeedrhokpCampaign.healAlly(ally.ref);
      } else if (ally.kind === "sq" && ally.ref) {
        if (doesLife) ally.ref.hp = ally.ref.maxHp || 100;
      }
      data.stock[id] = Math.max(0, (data.stock[id] || 1) - 1);
      saveState(data);
      runtime.heldInjectorId = null;
      playInjectSound(id);
      gToast("💉 ¡Inyectaste " + INJECTORS.find(i => i.id === id).name + " a " + ally.name + "! (1 unidad usada).", 2600);
      syncHandHUD();
      return true;
    }
    return false;
  }

  // ==================== 8. APLICAR METRALLETA PRO + PISTOLA PRO POR DEFECTO EN BATALLA ====================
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
    const p = DEFAULT_PRIMARIES.find(w => w.id === data.primaryId) || DEFAULT_PRIMARIES[0];
    const s = DEFAULT_SECONDARIES.find(w => w.id === data.secondaryId) || DEFAULT_SECONDARIES[0];
    return [p, s];
  }

  function ensureDefaultWeaponsInMatch() {
    const st = gSt(), weps = E().getWeapons ? E().getWeapons() : null;
    if (!st || !weps || st.mode !== "PLAYING") return;
    // Si ya tiene armas kfArsenalId puestas (ej. elegidas en la mesa de Beedrhokp), respetamos;
    // al arrancar una partida nueva aplicamos siempre Metralleta Pro + Pistola Pro del Armamento
    const [pCfg, sCfg] = getEquippedLoadoutConfigs();
    let shopWep = weps.find(w => w && w.shopWeaponId) || null;
    weps.length = 0;
    weps.push(buildPermanentWeapon(pCfg, 1));
    weps.push(buildPermanentWeapon(sCfg, 2));
    if (shopWep) { shopWep.key = "3"; weps.push(shopWep); }
    if (st.player) st.player.activeWeaponIdx = 0;
    if (E().renderWeaponsHUD) E().renderWeaponsHUD();
  }

  // ==================== 9. BARRA AZUL DE STAMINA RÁPIDA (2 MINUTOS) + VELOCIDAD ====================
  function updateBoostBarUI() {
    const wrap = document.getElementById("thrax-boost-stamina-wrap");
    const fill = document.getElementById("thrax-boost-fill");
    const tmr  = document.getElementById("thrax-boost-timer");
    const st = gSt();
    const active = !!(runtime.boostTimeLeft > 0 && st && (st.mode === "PLAYING" || st.mode === "LOBBY"));
    if (wrap) wrap.classList.toggle("hidden", !active);
    if (!active) return;
    const pct = Math.max(0, Math.min(100, (runtime.boostTimeLeft / BOOST_SEC) * 100));
    if (fill) fill.style.width = pct.toFixed(1) + "%";
    if (tmr) {
      const sec = Math.ceil(runtime.boostTimeLeft);
      const mm = String(Math.floor(sec / 60)).padStart(2, "0");
      const ss = String(sec % 60).padStart(2, "0");
      tmr.textContent = mm + ":" + ss;
    }
  }

  // ==================== 10. API PÚBLICA Y EVENTOS ====================
  window.ThraxInjectors = {
    getEquippedLoadoutConfigs,
    ensureDefaultWeaponsInMatch,
    openArmamentoModal,
    isHoldingInjector: () => !!runtime.heldInjectorId,

    interceptFire: () => {
      if (!runtime.heldInjectorId) return false;
      applyInjectorEffect("self"); // Clic izquierdo = usar en sí mismo
      return true;
    },

    postUpdatePlayer: (dt) => {
      const st = gSt();
      if (!st || !st.player) return;

      // Reset limpio al salir al Lobby/Menú
      if (st.mode === "LOBBY" || st.mode === "MENU" || st.mode === "VICTORY" || st.mode === "DEFEAT") {
        if (runtime.heldInjectorId) { runtime.heldInjectorId = null; syncHandHUD(); }
        if (st.mode !== "LOBBY" && runtime.boostTimeLeft > 0) { runtime.boostTimeLeft = 0; updateBoostBarUI(); }
        runtime.hasLastPos = false;
        runtime.matchAppliedMode = st.mode;
        return;
      }

      // Al iniciar cualquier partida nueva globalmente, asegurar Metralleta Pro + Pistola Pro del Armamento
      if (st.mode === "PLAYING" && runtime.matchAppliedMode !== "PLAYING") {
        runtime.matchAppliedMode = "PLAYING";
        ensureDefaultWeaponsInMatch();
        renderHotbar();
      }

      // Impulso de velocidad rápida + stamina infinita mientras dure la barra azul de 2 minutos
      if (runtime.boostTimeLeft > 0 && st.mode === "PLAYING") {
        runtime.boostTimeLeft = Math.max(0, runtime.boostTimeLeft - dt);
        st.player.stamina = 100;
        st.player.staminaExhausted = false;
        if (runtime.hasLastPos) {
          const dx = st.player.pos.x - runtime.lastPos.x;
          const dz = st.player.pos.z - runtime.lastPos.z;
          // +45% velocidad real extra en desplazamiento horizontal
          st.player.pos.x += dx * 0.45;
          st.player.pos.z += dz * 0.45;
        }
        updateBoostBarUI();
        if (runtime.boostTimeLeft === 0) gToast("⚡ El efecto de Stamina Rápida terminó.", 2000);
      }

      runtime.lastPos.copy(st.player.pos);
      runtime.hasLastPos = true;
    }
  };

  function bindAll() {
    mountUI();

    document.getElementById("btn-lobby-armamento").addEventListener("click", (e) => { e.stopPropagation(); openArmamentoModal(); });
    document.getElementById("btn-arm-close").addEventListener("click", closeArmamentoModal);
    document.getElementById("thrax-gift-notif").addEventListener("click", (e) => { e.stopPropagation(); openGiftModal(); });
    document.getElementById("btn-gift-close").addEventListener("click", () => {
      document.getElementById("modal-thrax-gift").classList.add("hidden");
      const st = gSt(); if (st) st.modalOpen = false;
    });
    document.getElementById("btn-gift-claim").addEventListener("click", claimWelcomeGift);

    document.getElementById("btn-inj-use-self").addEventListener("click", (e) => { e.stopPropagation(); applyInjectorEffect("self"); });
    document.getElementById("btn-inj-use-ally").addEventListener("click", (e) => { e.stopPropagation(); applyInjectorEffect("ally"); });
    document.getElementById("btn-inj-putaway").addEventListener("click", (e) => { e.stopPropagation(); runtime.heldInjectorId = null; syncHandHUD(); });

    // Clic derecho = curar/inyectar al compañero de enfrente cuando tienes una inyección en mano
    window.addEventListener("contextmenu", (e) => {
      const st = gSt();
      if (st && st.mode === "PLAYING" && runtime.heldInjectorId) e.preventDefault();
    });
    window.addEventListener("mousedown", (e) => {
      const st = gSt();
      if (!st || st.mode !== "PLAYING" || st.modalOpen || !runtime.heldInjectorId) return;
      if (e.button === 2) {
        e.preventDefault();
        applyInjectorEffect("ally");
      }
    });

    // Teclas [4] Roja, [5] Azul, [6] Verde y guardar al cambiar a [1]/[2]/[3]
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

    // Ciclo ligero para mostrar botón de Armamento y Regalo en el Lobby + inyectar Tienda
    setInterval(() => {
      const st = gSt();
      const mode = st ? st.mode : "MENU";
      const inLobby = (mode === "LOBBY");
      const armBtn = document.getElementById("btn-lobby-armamento");
      const giftNotif = document.getElementById("thrax-gift-notif");
      if (armBtn) armBtn.classList.toggle("hidden", !inLobby);
      if (giftNotif) giftNotif.classList.toggle("hidden", !(inLobby && !data.giftClaimed));
      injectIntoShopModal(false);
      updateBoostBarUI();
    }, 300);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bindAll);
  else bindAll();
})();
