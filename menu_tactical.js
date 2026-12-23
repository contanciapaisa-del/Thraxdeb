/* ============================================================================
   THRAXDEB — PANEL DE INICIO TÁCTICO OFICIAL (3 COLUMNAS + ARTE HD EN VIVO)
   - Reutiliza el emblema oficial del robot del juego en cabecera, panel y monedas
   - Carrusel de 4 diapositivas con arte táctico Canvas/SVG integrado
   - Anuncio EVENTO: DOBLE MONEY DEB con tipografía gamer (no clicable por ahora)
   - Novedades actuales sin menciones a versiones ni parches anteriores
   ============================================================================ */
(function initThraxTacticalHomeMenu() {
  const PROG_KEY = "beedrhokp_unlocked_ch_v1";
  const BANK_KEY = "flako_economy_bank_v1";
  const LOAD_KEY = "thrax_loadout_injectors_v1";

  const E = () => window.__flakoEngine || {};
  const gSt = () => (E().getState ? E().getState() : (typeof state !== "undefined" ? state : null));

  function buildLogoSVG() {
    return `
      <svg class="tc-monogram" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <polygon points="32,3 58,15 58,43 32,61 6,43 6,15" fill="rgba(15,23,42,0.92)" stroke="#f97316" stroke-width="2.2"/>
        <polygon points="32,9 52,18 52,40 32,54 12,40 12,18" fill="none" stroke="rgba(148,163,184,0.35)" stroke-width="1"/>
        <path d="M18 22H46V28H35.5V47H28.5V28H18V22Z" fill="#f8fafc"/>
        <rect x="28.5" y="15" width="7" height="3.5" fill="#f97316"/>
        <path d="M12 32H17M47 32H52" stroke="#38bdf8" stroke-width="2"/>
      </svg>
    `;
  }

  function getLogoMarkup(sizePx, tintGold) {
    const raw = buildLogoSVG();
    const filterCss = tintGold
      ? "drop-shadow(0 0 10px rgba(250,204,21,0.55))"
      : "drop-shadow(0 0 8px rgba(56,189,248,0.35))";
    return `<span class="txh-logo-wrap" style="width:${sizePx}px;height:${sizePx}px;filter:${filterCss};">${raw}</span>`;
  }

  function buildDogTagsSVG() {
    return `<svg viewBox="0 0 42 46" width="34" height="38" fill="none" aria-hidden="true">
      <path d="M18 0v8M25 0v11" stroke="#94a3b8" stroke-width="1.6" stroke-dasharray="2 2"/>
      <g transform="rotate(-10 18 22)">
        <rect x="8" y="9" width="16" height="24" rx="5" fill="#475569" stroke="#cbd5e1" stroke-width="1.5"/>
        <circle cx="16" cy="13" r="1.6" fill="#0b1324"/>
        <path d="M12 19h8M12 23h6M12 27h7" stroke="#94a3b8" stroke-width="1.3"/>
      </g>
      <g transform="rotate(8 26 26)">
        <rect x="17" y="13" width="16" height="24" rx="5" fill="#cbd5e1" stroke="#f8fafc" stroke-width="1.5"/>
        <circle cx="25" cy="17" r="1.6" fill="#0b1324"/>
        <path d="M21 23h8M21 27h6M21 31h7" stroke="#334155" stroke-width="1.4"/>
      </g>
    </svg>`;
  }

  function buildRankEmblemSVG() {
    return `<svg viewBox="0 0 36 36" width="32" height="32" fill="none" aria-hidden="true">
      <path d="M6 10l12-6 12 6v10c0 6.5-5.2 10.6-12 13C11.2 30.6 6 26.5 6 20V10z" fill="rgba(245,158,11,0.18)" stroke="#f59e0b" stroke-width="2"/>
      <path d="M10 13l8-4 8 4v7c0 4.2-3.4 7-8 8.8-4.6-1.8-8-4.6-8-8.8v-7z" fill="rgba(250,204,21,0.22)"/>
      <polygon points="18,11.5 19.9,15.6 24.4,16.1 21,19.1 22,23.5 18,21.2 14,23.5 15,19.1 11.6,16.1 16.1,15.6" fill="#facc15"/>
    </svg>`;
  }

  function buildCoinChipSVG(sz) {
    const s = sz || 15;
    return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="10" fill="#d97706" stroke="#fde047" stroke-width="2"/>
      <circle cx="12" cy="12" r="7" fill="#f59e0b" stroke="#fef08a" stroke-width="1"/>
      <rect x="8.5" y="9" width="7" height="6" rx="1.6" fill="#451a03"/>
      <circle cx="10.6" cy="12" r="1.1" fill="#fef08a"/>
      <circle cx="13.4" cy="12" r="1.1" fill="#fef08a"/>
    </svg>`;
  }

  function buildSyringeSVG() {
    return `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#4ade80" stroke-width="2" stroke-linecap="square" aria-hidden="true">
      <path d="M17.5 3.5l3 3M15.5 5.5l3 3M6.5 14.5l8-8 3 3-8 8-3-3Z" fill="rgba(74,222,128,0.20)"/>
      <path d="M6.5 14.5L3 21l6.5-3.5M10.5 10.5l2 2"/>
    </svg>`;
  }

  function buildGearSVG() {
    return `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#cbd5e1" stroke-width="2" aria-hidden="true">
      <circle cx="12" cy="12" r="3.2"/>
      <path d="M19.4 15a1.6 1.6 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.6 1.6 0 0 0-1.8-.3 1.6 1.6 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.6 1.6 0 0 0-1-1.5 1.6 1.6 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.6 1.6 0 0 0 .3-1.8 1.6 1.6 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.6 1.6 0 0 0 1.5-1 1.6 1.6 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.6 1.6 0 0 0 1.8.3h.1a1.6 1.6 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.6 1.6 0 0 0 1 1.5 1.6 1.6 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.6 1.6 0 0 0-.3 1.8v.1a1.6 1.6 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.6 1.6 0 0 0-1.5 1z"/>
    </svg>`;
  }

  function buildWeaponFallbackSVG(isPrimary) {
    if (isPrimary) {
      return `<svg viewBox="0 0 140 52" width="118" height="44" fill="none" aria-hidden="true">
        <path d="M12 22h18l6-5h48l8 5h32v5H92l-6 4H66l-5 14h-9l3-14H40l-4 10H26l3-10H12v-9z" fill="#64748b" stroke="#cbd5e1" stroke-width="1.6"/>
        <rect x="48" y="10" width="24" height="6" rx="1.5" fill="#475569" stroke="#94a3b8" stroke-width="1.2"/>
        <rect x="74" y="29" width="10" height="16" rx="1.5" transform="rotate(10 74 29)" fill="#334155" stroke="#94a3b8" stroke-width="1.2"/>
      </svg>`;
    }
    return `<svg viewBox="0 0 110 52" width="96" height="44" fill="none" aria-hidden="true">
      <path d="M22 14h62l5 5v7H50l-6 18H30l5-18H22V14z" fill="#64748b" stroke="#cbd5e1" stroke-width="1.6"/>
      <path d="M46 26h12v7H44" stroke="#94a3b8" stroke-width="1.4"/>
    </svg>`;
  }

  // ==================== 1. LECTURA DE TELEMETRIA REAL EN VIVO ====================
  function readPlayerIdentity() {
    let name = "Operador";
    let level = 1;
    try {
      const btns = Array.from(document.querySelectorAll("button, span, div"));
      for (let i = 0; i < btns.length; i++) {
        const el = btns[i];
        if (el.closest && el.closest("#thrax-corp-menu")) continue;
        const txt = (el.textContent || "").replace(/[^ -~ÁÉÍÓÚáéíóúÑñ·•]+/g, " ").replace(/  +/g, " ").trim();
        const m = txt.match(/^([A-Za-z0-9_.-]{3,20})[ ]*[·•-][ ]*Nv[.]?[ ]*([0-9]+)$/i);
        if (m) { name = m[1]; level = parseInt(m[2], 10) || 1; break; }
      }
      if (name === "Operador") {
        for (let i = 0; i < localStorage.length; i++) {
          const k = localStorage.key(i);
          if (!k || !/profile|user|account|player/i.test(k)) continue;
          try {
            const v = JSON.parse(localStorage.getItem(k) || "null");
            if (v && typeof v === "object") {
              if (v.username || v.name || v.nick) name = String(v.username || v.name || v.nick);
              if (v.level || v.nv) level = Math.max(level, parseInt(v.level || v.nv, 10) || 1);
            }
          } catch (_) {}
        }
      }
    } catch (_) {}
    return { name, level };
  }

  function sanitizeCaliber(raw, isPrimary) {
    const s = String(raw || "").trim();
    if (!s || /5[.]50mm|extensor/i.test(s)) return isPrimary ? "5.56mm Táctico" : ".50 AE";
    return s;
  }

  function readLiveTelemetry() {
    let unlocked = 1, coins = 0, stockTotal = 0;
    let prim = { id: "default_smg", name: "Metralleta Táctica Pro", dmg: 28, cal: "5.56mm Táctico", fireRate: 78, control: 72 };
    let sec  = { id: "default_deagle", name: "Desert Eagle .50", dmg: 72, cal: ".50 AE", fireRate: 46, control: 68 };

    try { unlocked = Math.max(1, Math.min(7, parseInt(localStorage.getItem(PROG_KEY) || "1", 10) || 1)); } catch (_) {}
    try { coins = Math.floor((JSON.parse(localStorage.getItem(BANK_KEY) || "{}")).coins || 0); } catch (_) {}
    try {
      if (window.ThraxInjectors && window.ThraxInjectors.getEquippedLoadoutConfigs) {
        const pair = window.ThraxInjectors.getEquippedLoadoutConfigs();
        if (pair && pair.primary) {
          prim = Object.assign({}, prim, pair.primary, {
            dmg: Math.round(pair.primary.dmg || pair.primary.damage || 28),
            cal: sanitizeCaliber(pair.primary.cal || pair.primary.caliber || pair.primary.ammoType, true)
          });
        }
        if (pair && pair.secondary) {
          sec = Object.assign({}, sec, pair.secondary, {
            dmg: Math.round(pair.secondary.dmg || pair.secondary.damage || 72),
            cal: sanitizeCaliber(pair.secondary.cal || pair.secondary.caliber || pair.secondary.ammoType, false)
          });
        }
      } else {
        const l = JSON.parse(localStorage.getItem(LOAD_KEY) || "{}");
        if (l && l.primary && l.primary.name) prim = Object.assign({}, prim, l.primary);
        if (l && l.secondary && l.secondary.name) sec = Object.assign({}, sec, l.secondary);
      }
    } catch (_) {}
    try {
      if (window.ThraxInjectors && window.ThraxInjectors.getStock) {
        const st = window.ThraxInjectors.getStock();
        if (typeof st === "number") stockTotal = st;
        else if (st && typeof st === "object") {
          Object.keys(st).forEach(k => { stockTotal += Math.max(0, Number(st[k]) || 0); });
        }
      }
    } catch (_) {}
    const ident = readPlayerIdentity();
    return { unlocked, coins, stockTotal, prim, sec, name: ident.name, level: ident.level };
  }

  function getWeaponArtHTML(w, isPrimary) {
    try {
      if (window.ThraxInjectors && window.ThraxInjectors.drawWeaponPixelArt) {
        const url = window.ThraxInjectors.drawWeaponPixelArt(w);
        if (url) return `<img src="${url}" alt="${w.name}" class="txh-wep-img" />`;
      }
    } catch (_) {}
    return buildWeaponFallbackSVG(isPrimary);
  }

  // ==================== 2. ARTE TÁCTICO HD EN CANVAS (CARRUSEL Y TARJETAS) ====================
  const SLIDES = [
    {
      id: "beedrhokp",
      badge: "OPERACIÓN ACTIVA",
      badgeCol: "#a855f7",
      title: "OPERACIÓN BEEDRHOKP",
      sub: "7 CAPÍTULOS PROGRESIVOS, ARMAMENTO Y RECOMPENSAS",
      themeA: "#16122c", themeB: "#090f1d", accent: "#f59e0b"
    },
    {
      id: "killflako",
      badge: "REFORMA ACTIVA",
      badgeCol: "#ef4444",
      title: "KILL FLAKO // LOS 10 ZOMBS",
      sub: "NUEVA HORDA PIXEL-ART HD CON HABILIDADES ÚNICAS EN ESCENARIO 1",
      themeA: "#240d14", themeB: "#0a0e18", accent: "#ef4444"
    },
    {
      id: "beastkill",
      badge: "CAMPO ABIERTO",
      badgeCol: "#22c55e",
      title: "BEASTKILL // CAMPO ABIERTO",
      sub: "TORRE DE VIGILANCIA, CONTENEDORES EXPLOSIVOS, PUENTE Y 20 USUARIOS",
      themeA: "#0c221d", themeB: "#080e1a", accent: "#38bdf8"
    },
    {
      id: "armory",
      badge: "ARSENAL PERMANENTE",
      badgeCol: "#38bdf8",
      title: "ARMAMENTO Y TIENDA 3D",
      sub: "INSPECCIÓN 360°, EQUIPAMIENTO TÁCTICO E INYECCIONES DE COMBATE",
      themeA: "#0f1c32", themeB: "#080d18", accent: "#facc15"
    }
  ];

  function paintHeroCanvas(canvas, slideIdx, tSec) {
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const W = canvas.width, H = canvas.height;
    const sl = SLIDES[slideIdx % SLIDES.length];
    ctx.clearRect(0, 0, W, H);

    // Fondo atmosferico tactico con luz focal
    const bg = ctx.createRadialGradient(W * 0.52, H * 0.44, 18, W * 0.5, H * 0.5, W * 0.72);
    bg.addColorStop(0, sl.themeA);
    bg.addColorStop(1, sl.themeB);
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // Cuadricula tactica sutil en perspectiva
    ctx.strokeStyle = "rgba(148,163,184,0.08)";
    ctx.lineWidth = 1;
    for (let gx = 0; gx < W; gx += 34) { ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, H); ctx.stroke(); }
    for (let gy = 0; gy < H; gy += 34) { ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(W, gy); ctx.stroke(); }

    // Bruma/humo ambiental animado
    for (let i = 0; i < 6; i++) {
      const sx = ((i * 135 + tSec * (14 + i * 3)) % (W + 160)) - 80;
      const sy = H * (0.28 + (i % 3) * 0.16) + Math.sin(tSec * 0.8 + i) * 14;
      const sg = ctx.createRadialGradient(sx, sy, 6, sx, sy, 95);
      sg.addColorStop(0, "rgba(148,163,184,0.13)");
      sg.addColorStop(1, "rgba(148,163,184,0)");
      ctx.fillStyle = sg; ctx.beginPath(); ctx.arc(sx, sy, 95, 0, Math.PI * 2); ctx.fill();
    }

    // Arte principal segun diapositiva
    ctx.save();
    if (sl.id === "beedrhokp" || sl.id === "armory") {
      // Suelo de mesa de arsenal + brillo dorado
      const glow = ctx.createRadialGradient(W * 0.34, H * 0.45, 8, W * 0.34, H * 0.45, 165);
      glow.addColorStop(0, "rgba(245,158,11,0.34)"); glow.addColorStop(1, "rgba(245,158,11,0)");
      ctx.fillStyle = glow; ctx.fillRect(0, 0, W, H);

      // Rifle tactico M4 detallado en diagonal
      ctx.save();
      ctx.translate(W * 0.44, H * 0.44);
      ctx.rotate(-0.24);
      ctx.fillStyle = "#111827"; ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-165, -8); ctx.lineTo(-105, -14); ctx.lineTo(45, -14); ctx.lineTo(68, -6);
      ctx.lineTo(158, -6); ctx.lineTo(158, 4); ctx.lineTo(68, 4); ctx.lineTo(54, 16);
      ctx.lineTo(14, 16); ctx.lineTo(2, 54); ctx.lineTo(-16, 52); ctx.lineTo(-6, 16);
      ctx.lineTo(-68, 16); ctx.lineTo(-82, 46); ctx.lineTo(-98, 44); ctx.lineTo(-88, 16);
      ctx.lineTo(-165, 18); ctx.closePath(); ctx.fill(); ctx.stroke();
      // Mira optica y cargador
      ctx.fillStyle = "#1e293b"; ctx.fillRect(-52, -32, 62, 16); ctx.strokeRect(-52, -32, 62, 16);
      ctx.fillStyle = "#38bdf8"; ctx.fillRect(6, -28, 4, 8);
      ctx.fillStyle = "#f59e0b"; ctx.fillRect(-20, -4, 34, 3);
      ctx.restore();

      // Chaleco portaplacas tactico a la derecha
      ctx.save();
      ctx.translate(W * 0.75, H * 0.47);
      ctx.rotate(0.14);
      ctx.fillStyle = "#1f2937"; ctx.strokeStyle = "#64748b"; ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-48, -68); ctx.lineTo(-24, -68); ctx.lineTo(-16, -44); ctx.lineTo(16, -44);
      ctx.lineTo(24, -68); ctx.lineTo(48, -68); ctx.lineTo(58, 66); ctx.lineTo(-58, 66); ctx.closePath();
      ctx.fill(); ctx.stroke();
      for (let py = -14; py <= 38; py += 16) {
        ctx.fillStyle = "#111827"; ctx.fillRect(-40, py, 80, 9);
      }
      ctx.fillStyle = "#f59e0b";
      ctx.beginPath(); ctx.moveTo(0, -34); ctx.lineTo(14, -22); ctx.lineTo(0, -10); ctx.lineTo(-14, -22); ctx.closePath(); ctx.fill();
      ctx.restore();
    } else if (sl.id === "killflako") {
      const rg = ctx.createRadialGradient(W * 0.5, H * 0.42, 10, W * 0.5, H * 0.42, 220);
      rg.addColorStop(0, "rgba(239,68,68,0.34)"); rg.addColorStop(1, "rgba(239,68,68,0)");
      ctx.fillStyle = rg; ctx.fillRect(0, 0, W, H);
      // Siluetas de horda Zombs pixeladas con ojos brillantes y llamas del Zomb #5
      [-150, -78, 0, 82, 155].forEach((ox, idx) => {
        const sc = idx === 2 ? 1.18 : 0.92;
        const bx = W * 0.5 + ox, by = H * 0.58;
        ctx.fillStyle = idx === 2 ? "#2b1218" : "#151b28";
        ctx.fillRect(bx - 22 * sc, by - 64 * sc, 44 * sc, 64 * sc);
        ctx.fillRect(bx - 16 * sc, by - 96 * sc, 32 * sc, 30 * sc);
        ctx.fillStyle = idx === 3 ? "#f97316" : "#ef4444";
        ctx.fillRect(bx - 9 * sc, by - 84 * sc, 6 * sc, 5 * sc);
        ctx.fillRect(bx + 3 * sc, by - 84 * sc, 6 * sc, 5 * sc);
      });
    } else if (sl.id === "beastkill") {
      const bg2 = ctx.createRadialGradient(W * 0.5, H * 0.4, 15, W * 0.5, H * 0.4, 240);
      bg2.addColorStop(0, "rgba(56,189,248,0.28)"); bg2.addColorStop(1, "rgba(56,189,248,0)");
      ctx.fillStyle = bg2; ctx.fillRect(0, 0, W, H);
      // Torre de vigilancia + Contenedor rojo explosivo + Puente tactico
      ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 2;
      ctx.strokeRect(W * 0.20, H * 0.22, 68, 120);
      ctx.fillStyle = "rgba(56,189,248,0.16)"; ctx.fillRect(W * 0.18, H * 0.22, 82, 16);
      // Contenedor rojo
      ctx.fillStyle = "#b91c1c"; ctx.fillRect(W * 0.56, H * 0.44, 138, 62);
      ctx.strokeStyle = "#facc15"; ctx.lineWidth = 3; ctx.strokeRect(W * 0.56, H * 0.44, 138, 62);
      ctx.fillStyle = "#facc15"; ctx.fillRect(W * 0.56, H * 0.58, 138, 6);
    }

    // Chispas flotantes sutiles
    for (let k = 0; k < 14; k++) {
      const px = ((k * 73 + tSec * 22) % W);
      const py = H - ((k * 41 + tSec * (26 + (k % 4) * 8)) % H);
      ctx.fillStyle = sl.accent;
      ctx.globalAlpha = 0.55;
      ctx.fillRect(px, py, 2.5, 2.5);
    }
    ctx.restore();

    // Gradiente inferior oscuro para legibilidad total del texto
    const vig = ctx.createLinearGradient(0, H * 0.38, 0, H);
    vig.addColorStop(0, "rgba(6,10,20,0)");
    vig.addColorStop(1, "rgba(6,10,20,0.96)");
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, W, H);
  }

  // ==================== 3. ESTILOS TÁCTICOS PROFESIONALES ====================
  function injectStyles() {
    if (document.getElementById("thrax-home-v35-css")) return;
    const st = document.createElement("style");
    st.id = "thrax-home-v35-css";
    st.textContent = `
      #thrax-corp-menu {
        position: fixed; inset: 0; z-index: 120;
        display: flex; flex-direction: column; justify-content: space-between;
        background:
          radial-gradient(circle at 50% 18%, rgba(30, 58, 110, 0.34), rgba(6, 10, 20, 0.98) 70%),
          linear-gradient(180deg, #090f1e 0%, #050811 100%);
        color: #f8fafc;
        font-family: "Inter", "Segoe UI", system-ui, sans-serif;
        user-select: none; overflow: hidden;
      }
      #thrax-corp-menu.txh-hidden { display: none !important; }

      .txh-logo-wrap { display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0; }
      .txh-logo-wrap svg { width: 100%; height: 100%; display: block; }

      /* Cabecera superior */
      .txh-topbar {
        display: flex; align-items: center; justify-content: space-between; gap: 12px;
        padding: 10px 20px;
        background: linear-gradient(180deg, rgba(11,17,32,0.96), rgba(8,13,25,0.88));
        border-bottom: 1.5px solid rgba(71, 85, 105, 0.45);
        position: relative; flex-shrink: 0;
      }
      .txh-topbar::after {
        content: ""; position: absolute; left: 26%; right: 26%; bottom: -1.5px; height: 2px;
        background: linear-gradient(90deg, transparent, #f59e0b 20%, #f59e0b 80%, transparent);
        opacity: 0.72;
      }
      .txh-brand-row { display: flex; align-items: center; gap: 11px; }
      .txh-brand-name { font-size: 20px; font-weight: 900; letter-spacing: 0.10em; color: #ffffff; line-height: 1; }
      .txh-brand-sub { font-family: ui-monospace, Menlo, monospace; font-size: 10px; color: #94a3b8; letter-spacing: 0.12em; margin-top: 3px; }
      .txh-online-pill {
        display: inline-block; margin-top: 4px; padding: 2px 7px;
        background: rgba(14, 165, 233, 0.16); border: 1px solid rgba(56, 189, 248, 0.55);
        color: #7dd3fc; font-family: ui-monospace, Menlo, monospace; font-size: 9px; font-weight: 900; letter-spacing: 0.12em;
      }

      /* Tarjeta de perfil superior derecha + Dog Tags */
      .txh-profile-card {
        position: relative; display: flex; align-items: center; gap: 11px;
        padding: 7px 14px 7px 10px; min-width: 225px;
        background: rgba(13, 20, 36, 0.94); border: 1px solid rgba(100, 116, 139, 0.50);
        box-shadow: inset 0 1px 0 rgba(255,255,255,0.06);
      }
      .txh-dogtags { position: absolute; right: 10px; top: -10px; pointer-events: none; opacity: 0.95; }
      .txh-prof-name { font-size: 13px; font-weight: 900; color: #f8fafc; letter-spacing: 0.02em; }
      .txh-prof-coins {
        display: flex; align-items: center; gap: 5px; margin-top: 3px;
        font-family: ui-monospace, Menlo, monospace; font-size: 11px; font-weight: 800; color: #facc15;
      }
      .txh-gear-btn {
        margin-left: auto; width: 28px; height: 28px; display: inline-flex; align-items: center; justify-content: center;
        background: rgba(30, 41, 59, 0.85); border: 1px solid rgba(100, 116, 139, 0.5); cursor: pointer;
        transition: border-color 0.15s ease, transform 0.15s ease;
      }
      .txh-gear-btn:hover { border-color: #38bdf8; transform: rotate(25deg); }

      /* Grid principal 3 columnas */
      .txh-main {
        flex: 1; min-height: 0;
        display: grid; grid-template-columns: minmax(235px, 0.88fr) minmax(380px, 1.56fr) minmax(245px, 0.94fr);
        align-items: center; gap: 16px; padding: 14px 20px; overflow-y: auto;
      }
      .txh-panel {
        background: linear-gradient(180deg, rgba(15, 23, 42, 0.94), rgba(9, 14, 27, 0.96));
        border: 1px solid rgba(100, 116, 139, 0.45);
        box-shadow: 0 18px 46px rgba(0, 0, 0, 0.68), inset 0 1px 0 rgba(255,255,255,0.06);
        position: relative;
      }
      .txh-panel::before {
        content: ""; position: absolute; left: 20%; right: 20%; top: -1px; height: 2px;
        background: linear-gradient(90deg, transparent, rgba(245,158,11,0.75), transparent);
      }

      /* Columna izquierda: Despliegue y Reportes */
      .txh-left { padding: 18px 16px; display: flex; flex-direction: column; gap: 13px; }
      .txh-proto-tag {
        text-align: center; font-family: ui-monospace, Menlo, monospace; font-size: 9.5px;
        letter-spacing: 0.14em; color: #94a3b8; font-weight: 800;
      }
      .txh-left-hero { display: flex; align-items: center; justify-content: center; gap: 10px; }
      .txh-left-title { font-size: 27px; font-weight: 900; letter-spacing: 0.08em; color: #ffffff; }
      .txh-left-desc { font-size: 12px; color: #cbd5e1; line-height: 1.48; text-align: center; margin: 0; }
      .txh-btn-deploy {
        width: 100%; padding: 13px 14px; cursor: pointer;
        display: flex; align-items: center; justify-content: space-between; gap: 10px;
        background: linear-gradient(95deg, rgba(180,83,9,0.42), rgba(245,158,11,0.22));
        border: 1.5px solid #f59e0b; color: #ffffff; text-align: left;
        box-shadow: 0 0 22px rgba(245, 158, 11, 0.25), inset 0 0 14px rgba(245, 158, 11, 0.14);
        transition: transform 0.12s ease, box-shadow 0.15s ease, background 0.15s ease;
      }
      .txh-btn-deploy:hover {
        transform: translateY(-1px);
        background: linear-gradient(95deg, rgba(217,119,6,0.58), rgba(245,158,11,0.34));
        box-shadow: 0 0 30px rgba(245, 158, 11, 0.42);
      }
      .txh-btn-deploy-main { font-size: 15px; font-weight: 900; letter-spacing: 0.06em; color: #fef08a; }
      .txh-btn-deploy-sub { font-family: ui-monospace, Menlo, monospace; font-size: 9px; color: #fde68a; opacity: 0.88; margin-top: 2px; }
      .txh-btn-prop {
        width: 100%; padding: 10px 12px; cursor: pointer;
        display: flex; align-items: center; justify-content: space-between; gap: 8px;
        background: rgba(15, 23, 42, 0.90); border: 1px solid rgba(100, 116, 139, 0.55);
        color: #e2e8f0; font-size: 11px; font-weight: 800; letter-spacing: 0.06em;
        transition: border-color 0.15s ease;
      }
      .txh-btn-prop:hover { border-color: #38bdf8; color: #ffffff; }
      .txh-pill-cyan {
        padding: 2px 7px; background: rgba(14,165,233,0.18); border: 1px solid rgba(56,189,248,0.65);
        color: #7dd3fc; font-family: ui-monospace, Menlo, monospace; font-size: 9px; font-weight: 900;
      }

      /* Columna central: Anuncios y Eventos */
      .txh-center { padding: 0; display: flex; flex-direction: column; overflow: hidden; }
      .txh-sec-head {
        padding: 9px 14px; font-size: 12px; font-weight: 900; letter-spacing: 0.12em; color: #e2e8f0;
        background: rgba(15, 23, 42, 0.85); border-bottom: 1px solid rgba(100,116,139,0.35);
      }
      .txh-hero-wrap {
        position: relative; margin: 12px 12px 10px; height: clamp(190px, 34vh, 285px);
        border: 1px solid rgba(100,116,139,0.45); overflow: hidden; background: #070c18;
      }
      .txh-hero-wrap canvas { width: 100%; height: 100%; display: block; }
      .txh-hero-overlay {
        position: absolute; inset: 0; padding: 14px 16px;
        display: flex; flex-direction: column; justify-content: flex-end; pointer-events: none;
      }
      .txh-hero-badge {
        align-self: flex-start; padding: 3px 8px; margin-bottom: 6px;
        font-family: ui-monospace, Menlo, monospace; font-size: 9.5px; font-weight: 900; letter-spacing: 0.12em;
        color: #ffffff; border: 1px solid rgba(255,255,255,0.35);
      }
      .txh-hero-title { font-size: clamp(16px, 2.2vw, 23px); font-weight: 900; letter-spacing: 0.04em; color: #ffffff; text-shadow: 0 2px 10px rgba(0,0,0,0.85); }
      .txh-hero-sub { font-size: 11px; color: #cbd5e1; letter-spacing: 0.06em; margin-top: 2px; }
      .txh-arrow {
        position: absolute; top: 50%; transform: translateY(-50%); width: 32px; height: 42px;
        background: rgba(7, 11, 22, 0.72); border: 1px solid rgba(148,163,184,0.45);
        color: #f8fafc; font-size: 18px; font-weight: 900; cursor: pointer; z-index: 4;
      }
      .txh-arrow:hover { border-color: #f59e0b; color: #facc15; }
      .txh-arrow-l { left: 8px; } .txh-arrow-r { right: 8px; }
      .txh-dots { display: flex; justify-content: center; gap: 7px; margin-top: 8px; pointer-events: auto; }
      .txh-dot { width: 7px; height: 7px; border-radius: 50%; background: rgba(148,163,184,0.4); border: none; padding: 0; cursor: pointer; }
      .txh-dot.is-on { background: #facc15; box-shadow: 0 0 8px #facc15; }

      /* Tarjetas inferiores del centro */
      .txh-subcards { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; padding: 0 12px 12px; }

      /* Tarjeta EVENTO: DOBLE MONEY DEB (ANUNCIO con tipografia gamer, NO boton) */
      .txh-announce-card {
        position: relative; min-height: 108px; padding: 11px 12px; cursor: default;
        display: flex; flex-direction: column; justify-content: space-between; overflow: hidden;
        background:
          radial-gradient(circle at 72% 35%, rgba(245,158,11,0.34), rgba(14,20,34,0.96) 72%),
          linear-gradient(135deg, #1b160c 0%, #0b1120 100%);
        border: 1.5px solid rgba(250, 204, 21, 0.62);
      }
      .txh-coins-art {
        position: absolute; right: 8px; top: 8px; display: flex; align-items: center; gap: -6px;
        opacity: 0.92; pointer-events: none;
      }
      .txh-coin-medallion {
        width: 44px; height: 44px; border-radius: 50%;
        background: radial-gradient(circle at 32% 30%, #fef08a, #f59e0b 58%, #92400e 100%);
        border: 2px solid #fde047; box-shadow: 0 4px 14px rgba(0,0,0,0.65);
        display: flex; align-items: center; justify-content: center; padding: 6px;
      }
      .txh-coin-sm { width: 30px; height: 30px; margin-right: -10px; opacity: 0.78; transform: translateY(8px); }
      .txh-gamer-eyebrow {
        font-family: ui-monospace, Menlo, monospace; font-size: 9px; font-weight: 900;
        letter-spacing: 0.16em; color: #fde047; text-transform: uppercase;
      }
      .txh-gamer-title {
        font-family: "Orbitron", "Rajdhani", "Impact", "Arial Black", system-ui, sans-serif;
        font-size: clamp(13px, 1.5vw, 17px); font-weight: 900; font-style: italic;
        letter-spacing: 0.08em; line-height: 1.08; display: inline-block;
        transform: skewX(-9deg);
        background: linear-gradient(95deg, #fef08a 0%, #f59e0b 48%, #38bdf8 100%);
        -webkit-background-clip: text; background-clip: text; color: transparent;
        filter: drop-shadow(0 0 8px rgba(245, 158, 11, 0.55));
        margin: 4px 0 6px;
      }
      .txh-card-foot { display: flex; align-items: center; justify-content: space-between; gap: 6px; position: relative; z-index: 2; }
      .txh-tag-amber {
        padding: 2px 7px; background: rgba(245,158,11,0.20); border: 1px solid #f59e0b;
        color: #fde047; font-family: ui-monospace, Menlo, monospace; font-size: 9px; font-weight: 900; letter-spacing: 0.10em;
      }

      /* Tarjeta NOVEDADES DEL JUEGO (sin parches antiguos) */
      .txh-news-card {
        position: relative; min-height: 108px; padding: 11px 12px; cursor: pointer;
        display: flex; flex-direction: column; justify-content: space-between; overflow: hidden;
        background:
          radial-gradient(circle at 75% 32%, rgba(56,189,248,0.22), rgba(11,17,32,0.96) 72%),
          linear-gradient(135deg, #0d1b2d 0%, #090e1c 100%);
        border: 1px solid rgba(100, 116, 139, 0.55); text-align: left;
        transition: border-color 0.15s ease;
      }
      .txh-news-card:hover { border-color: #38bdf8; }

      /* Columna derecha: Expediente y Equipamiento Actual */
      .txh-right { padding: 14px 15px; display: flex; flex-direction: column; gap: 11px; }
      .txh-exp-top { display: flex; align-items: flex-start; justify-content: space-between; gap: 8px; }
      .txh-exp-sub { font-family: ui-monospace, Menlo, monospace; font-size: 9px; color: #94a3b8; letter-spacing: 0.12em; }
      .txh-exp-title { font-size: 14px; font-weight: 900; color: #ffffff; letter-spacing: 0.05em; margin-top: 2px; }
      .txh-prog-head { display: flex; justify-content: space-between; font-family: ui-monospace, Menlo, monospace; font-size: 10px; font-weight: 800; color: #94a3b8; margin-bottom: 5px; }
      .txh-prog-bars { display: grid; grid-template-columns: repeat(7, 1fr); gap: 4px; }
      .txh-prog-seg { height: 6px; background: rgba(51, 65, 85, 0.72); border-radius: 1px; }
      .txh-prog-seg.is-on { background: linear-gradient(90deg, #d97706, #facc15); box-shadow: 0 0 8px rgba(250,204,21,0.45); }

      .txh-weps-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
      .txh-wep-box {
        padding: 8px 9px; background: rgba(11, 17, 32, 0.90);
        border: 1px solid rgba(71, 85, 105, 0.55); display: flex; flex-direction: column; gap: 5px;
      }
      .txh-wep-head { display: flex; justify-content: space-between; font-family: ui-monospace, Menlo, monospace; font-size: 9px; font-weight: 900; }
      .txh-wep-art { height: 48px; display: flex; align-items: center; justify-content: center; overflow: hidden; }
      .txh-wep-img { max-width: 100%; max-height: 44px; object-fit: contain; image-rendering: pixelated; }
      .txh-wep-name { font-size: 11px; font-weight: 900; color: #f8fafc; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      .txh-wep-cal { font-family: ui-monospace, Menlo, monospace; font-size: 9px; color: #94a3b8; }
      .txh-stat-line { height: 3px; background: rgba(51,65,85,0.8); overflow: hidden; margin-top: 2px; }
      .txh-stat-fill { height: 100%; background: #94a3b8; }

      .txh-stats-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
      .txh-stat-box {
        padding: 8px 10px; background: rgba(11, 17, 32, 0.88);
        border: 1px solid rgba(71, 85, 105, 0.45);
      }
      .txh-stat-k { font-family: ui-monospace, Menlo, monospace; font-size: 8.5px; color: #94a3b8; letter-spacing: 0.08em; }
      .txh-stat-v { display: flex; align-items: center; gap: 5px; margin-top: 4px; font-family: ui-monospace, Menlo, monospace; font-size: 13px; font-weight: 900; }

      /* Barra inferior de controles */
      .txh-foot {
        display: flex; align-items: center; justify-content: space-between; gap: 10px;
        padding: 7px 20px; background: rgba(6, 10, 20, 0.94);
        border-top: 1px solid rgba(71, 85, 105, 0.35);
        font-family: ui-monospace, Menlo, monospace; font-size: 10px; color: #94a3b8; flex-shrink: 0;
      }
      .txh-foot b { color: #e2e8f0; }

      /* Modal limpio de Novedades Actuales */
      #txh-news-modal {
        position: fixed; inset: 0; z-index: 260; background: rgba(4,8,18,0.88); backdrop-filter: blur(8px);
        display: flex; align-items: center; justify-content: center; padding: 14px;
      }
      #txh-news-modal.txh-hidden { display: none !important; }
      .txh-news-dialog {
        width: 100%; max-width: 540px; background: #091020;
        border: 1.5px solid rgba(56,189,248,0.65); padding: 18px 20px; color: #f8fafc;
        box-shadow: 0 24px 64px rgba(0,0,0,0.88);
      }

      /* Responsivo para celular horizontal y pantallas pequenas */
      @media (max-width: 980px), (max-height: 540px) {
        .txh-topbar { padding: 6px 12px; }
        .txh-brand-name { font-size: 16px; }
        .txh-profile-card { padding: 5px 10px; min-width: 185px; }
        .txh-dogtags { transform: scale(0.75); top: -8px; right: 4px; }
        .txh-main { grid-template-columns: minmax(195px, 0.92fr) minmax(260px, 1.42fr) minmax(205px, 0.95fr); gap: 10px; padding: 8px 12px; }
        .txh-left { padding: 10px 10px; gap: 8px; }
        .txh-left-title { font-size: 20px; }
        .txh-left-desc { font-size: 10.5px; }
        .txh-btn-deploy { padding: 9px 10px; }
        .txh-btn-deploy-main { font-size: 12.5px; }
        .txh-hero-wrap { height: 132px; margin: 8px 8px 6px; }
        .txh-subcards { gap: 7px; padding: 0 8px 8px; }
        .txh-announce-card, .txh-news-card { min-height: 76px; padding: 7px 9px; }
        .txh-coin-medallion { width: 32px; height: 32px; padding: 4px; }
        .txh-coin-sm { width: 22px; height: 22px; }
        .txh-right { padding: 9px 10px; gap: 7px; }
        .txh-wep-art { height: 34px; }
        .txh-foot { padding: 4px 12px; font-size: 9px; }
      }
      @media (max-width: 660px) {
        .txh-main { grid-template-columns: 1fr; align-items: start; }
      }
    `;
    document.head.appendChild(st);
  }

  // ==================== 4. ENLACE CON CONTROLES NATIVOS DEL JUEGO ====================
  function findOriginalControls() {
    const btns = Array.from(document.querySelectorAll("button")).filter(b => !b.closest("#thrax-corp-menu"));
    const propBtn = btns.find(b => /PROPUESTAS Y REPORTES|REPORTAR/i.test((b.textContent || "").trim())) || null;
    const startBtn = btns.find(b => /ENTRAR AL LOBBY/i.test((b.textContent || "").trim()))
      || btns.find(b => /DESPLEGAR AL LOBBY|JUGAR AHORA/i.test((b.textContent || "").trim()))
      || null;
    const gearBtn = btns.find(b => {
      const id = (b.id || "").toLowerCase();
      const ti = (b.title || "").toLowerCase();
      return id.includes("setting") || id.includes("config") || ti.includes("ajuste") || ti.includes("config");
    }) || null;
    return { propBtn, startBtn, gearBtn };
  }

  function isElementTrulyVisible(el) {
    if (!el || !el.isConnected) return false;
    let cur = el;
    while (cur && cur !== document.body && cur !== document.documentElement) {
      if (cur.classList && cur.classList.contains("hidden")) return false;
      const cs = window.getComputedStyle(cur);
      if (cs.display === "none" || cs.visibility === "hidden" || parseFloat(cs.opacity) <= 0.04) return false;
      cur = cur.parentElement;
    }
    const r = el.getBoundingClientRect();
    return r.width > 4 && r.height > 4;
  }

  function isStartMenuActive() {
    if (window.BeastKillMode && window.BeastKillMode.isActive && window.BeastKillMode.isActive()) return false;
    const st = gSt();
    if (st && st.mode === "PLAYING") return false;
    const { startBtn } = findOriginalControls();
    if (startBtn) return isElementTrulyVisible(startBtn);
    const startScr = document.getElementById("start-screen") || document.getElementById("menu-screen") || document.getElementById("menu-overlay");
    if (startScr) return isElementTrulyVisible(startScr);
    return false;
  }

  // ==================== 5. MONTAJE DEL PANEL DE INICIO ====================
  let curSlide = 0, slideTimer = 0, heroRaf = 0, hoverHero = false;

  function updateHeroText(root) {
    const sl = SLIDES[curSlide % SLIDES.length];
    const bd = root.querySelector("#txh-hero-badge");
    const ti = root.querySelector("#txh-hero-title");
    const sb = root.querySelector("#txh-hero-sub");
    if (bd) { bd.textContent = sl.badge; bd.style.background = sl.badgeCol; }
    if (ti) ti.textContent = sl.title;
    if (sb) sb.textContent = sl.sub;
    root.querySelectorAll(".txh-dot").forEach((d, idx) => d.classList.toggle("is-on", idx === curSlide));
  }

  function refreshLiveData(root) {
    if (!root) return;
    const tel = readLiveTelemetry();
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, "0");
    const mm = String(now.getMinutes()).padStart(2, "0");
    const ss = String(now.getSeconds()).padStart(2, "0");
    const clk = root.querySelector("#txh-clock");
    if (clk) clk.textContent = hh + ":" + mm + ":" + ss;

    const pName = root.querySelector("#txh-prof-name");
    if (pName) pName.textContent = tel.name + " · Nv. " + tel.level;
    const pCoins = root.querySelector("#txh-prof-coins-val");
    if (pCoins) pCoins.textContent = tel.coins.toLocaleString("es-PE");

    const chTxt = root.querySelector("#txh-ch-count");
    if (chTxt) chTxt.textContent = String(tel.unlocked).padStart(2, "0") + " / 07";
    const segs = root.querySelector("#txh-ch-segs");
    if (segs) {
      let sHtml = "";
      for (let i = 1; i <= 7; i++) sHtml += `<div class="txh-prog-seg ${i <= tel.unlocked ? "is-on" : ""}"></div>`;
      segs.innerHTML = sHtml;
    }

    const coinVal = root.querySelector("#txh-stat-coins");
    if (coinVal) coinVal.textContent = tel.coins.toLocaleString("es-PE");
    const injVal = root.querySelector("#txh-stat-inj");
    if (injVal) injVal.textContent = tel.stockTotal + " UNIDADES";

    const pCard = root.querySelector("#txh-prim-card");
    const pSig = tel.prim.id + "_" + tel.prim.dmg + "_" + (window.ThraxInjectors ? "1" : "0");
    if (pCard && pCard.dataset.sig !== pSig) {
      pCard.dataset.sig = pSig;
      pCard.innerHTML = `
        <div class="txh-wep-head"><span style="color:#94a3b8;">PRIMARIA [1]</span><span style="color:#f59e0b;">${tel.prim.dmg} DMG</span></div>
        <div class="txh-wep-art">${getWeaponArtHTML(tel.prim, true)}</div>
        <div class="txh-wep-name">${tel.prim.name}</div>
        <div class="txh-wep-cal">${tel.prim.cal}</div>
        <div class="txh-stat-line"><div class="txh-stat-fill" style="width:${Math.min(100, Math.round(tel.prim.dmg * 1.6))}%;background:#f59e0b;"></div></div>
        <div class="txh-stat-line"><div class="txh-stat-fill" style="width:${tel.prim.control || 74}%;"></div></div>`;
    }

    const sCard = root.querySelector("#txh-sec-card");
    const sSig = tel.sec.id + "_" + tel.sec.dmg + "_" + (window.ThraxInjectors ? "1" : "0");
    if (sCard && sCard.dataset.sig !== sSig) {
      sCard.dataset.sig = sSig;
      sCard.innerHTML = `
        <div class="txh-wep-head"><span style="color:#94a3b8;">SECUNDARIA [2]</span><span style="color:#f59e0b;">${tel.sec.dmg} DMG</span></div>
        <div class="txh-wep-art">${getWeaponArtHTML(tel.sec, false)}</div>
        <div class="txh-wep-name">${tel.sec.name}</div>
        <div class="txh-wep-cal">${tel.sec.cal}</div>
        <div class="txh-stat-line"><div class="txh-stat-fill" style="width:${Math.min(100, Math.round(tel.sec.dmg * 1.15))}%;background:#38bdf8;"></div></div>
        <div class="txh-stat-line"><div class="txh-stat-fill" style="width:${tel.sec.control || 68}%;"></div></div>`;
    }
  }

  function mountTacticalHome() {
    injectStyles();
    const prev = document.getElementById("thrax-corp-menu");
    if (prev) prev.remove();

    const root = document.createElement("div");
    root.id = "thrax-corp-menu";
    root.innerHTML = `
      <header class="txh-topbar">
        <div class="txh-brand-row">
          ${getLogoMarkup(42, false)}
          <div>
            <div class="txh-brand-name">THRAXDEB</div>
            <div class="txh-brand-sub">// LOBBY // OPERATIVO // <span id="txh-clock" style="color:#cbd5e1;font-weight:800;">--:--:--</span></div>
            <span class="txh-online-pill">CANAL ACTIVO // ONLINE</span>
          </div>
        </div>
        <div class="txh-profile-card">
          <div class="txh-dogtags">${buildDogTagsSVG()}</div>
          ${buildRankEmblemSVG()}
          <div>
            <div id="txh-prof-name" class="txh-prof-name">Operador · Nv. 1</div>
            <div class="txh-prof-coins"><span>Money Deb:</span> <span id="txh-prof-coins-val">0</span> ${buildCoinChipSVG(14)}</div>
          </div>
          <button id="txh-btn-gear" type="button" class="txh-gear-btn" title="Configuración">${buildGearSVG()}</button>
        </div>
      </header>

      <main class="txh-main">
        <!-- COLUMNA IZQUIERDA -->
        <section class="txh-panel txh-left">
          <div class="txh-proto-tag">— PROTOCOLO DE COMBATE // ESCUADRÓN DE 5 —</div>
          <div class="txh-left-hero">
            ${getLogoMarkup(40, true)}
            <div class="txh-left-title">THRAXDEB</div>
          </div>
          <p class="txh-left-desc">
            Despliega en cooperativo, enfrenta a los 10 Zombs en Kill Flako o entra a BeastKill en campo abierto. Configura tu armamento permanente e inyecciones tácticas en el Lobby.
          </p>
          <button id="txh-btn-deploy" type="button" class="txh-btn-deploy">
            <div>
              <div class="txh-btn-deploy-main">DESPLEGAR AL LOBBY</div>
              <div class="txh-btn-deploy-sub">ARMAMENTO · TIENDA 3D · OPERACIÓN BEEDRHOKP</div>
            </div>
            <span style="font-size:20px;color:#f59e0b;">▶</span>
          </button>
          <button id="txh-btn-proposals" type="button" class="txh-btn-prop">
            <span>PROPUESTAS Y REPORTES</span>
            <span class="txh-pill-cyan">CANAL ACTIVO</span>
          </button>
        </section>

        <!-- COLUMNA CENTRAL -->
        <section class="txh-panel txh-center">
          <div class="txh-sec-head">ANUNCIOS Y EVENTOS</div>
          <div id="txh-hero-box" class="txh-hero-wrap">
            <canvas id="txh-hero-canvas" width="640" height="320"></canvas>
            <button id="txh-prev-slide" type="button" class="txh-arrow txh-arrow-l" aria-label="Anterior">‹</button>
            <button id="txh-next-slide" type="button" class="txh-arrow txh-arrow-r" aria-label="Siguiente">›</button>
            <div class="txh-hero-overlay">
              <span id="txh-hero-badge" class="txh-hero-badge">OPERACIÓN ACTIVA</span>
              <div id="txh-hero-title" class="txh-hero-title">OPERACIÓN BEEDRHOKP</div>
              <div id="txh-hero-sub" class="txh-hero-sub">7 CAPÍTULOS PROGRESIVOS, ARMAMENTO Y RECOMPENSAS</div>
              <div class="txh-dots">
                <button type="button" class="txh-dot is-on" data-si="0"></button>
                <button type="button" class="txh-dot" data-si="1"></button>
                <button type="button" class="txh-dot" data-si="2"></button>
                <button type="button" class="txh-dot" data-si="3"></button>
              </div>
            </div>
          </div>

          <div class="txh-subcards">
            <!-- ANUNCIO (NO BOTON) EVENTO: DOBLE MONEY DEB CON EMBLEMA OFICIAL Y LETRAS GAMER -->
            <div class="txh-announce-card" role="region" aria-label="Anuncio Evento Doble Money Deb">
              <div class="txh-coins-art">
                <div class="txh-coin-medallion txh-coin-sm">${getLogoMarkup(18, true)}</div>
                <div class="txh-coin-medallion">${getLogoMarkup(26, true)}</div>
              </div>
              <div style="position:relative;z-index:2;max-width:74%;">
                <div class="txh-gamer-eyebrow">EVENTO ESPECIAL</div>
                <div class="txh-gamer-title">DOBLE MONEY DEB</div>
              </div>
              <div class="txh-card-foot">
                <span style="font-size:10px;color:#cbd5e1;">Anuncio oficial de recompensas</span>
                <span class="txh-tag-amber">ANUNCIO</span>
              </div>
            </div>

            <!-- NOVEDADES DEL JUEGO (SOLO CONTENIDO ACTIVO, CERO PARCHES ANTERIORES) -->
            <button id="txh-btn-news" type="button" class="txh-news-card">
              <div>
                <div class="txh-gamer-eyebrow" style="color:#7dd3fc;">RESUMEN OPERATIVO</div>
                <div style="font-size:14px;font-weight:900;color:#ffffff;margin-top:4px;letter-spacing:0.04em;">NOVEDADES DEL JUEGO</div>
                <div style="font-size:10.5px;color:#94a3b8;margin-top:3px;">Modalidades activas, horda Zombs y arsenal 3D</div>
              </div>
              <div class="txh-card-foot">
                <span style="font-size:10px;color:#7dd3fc;">Detalles actuales</span>
                <span class="txh-pill-cyan">VER MÁS</span>
              </div>
            </button>
          </div>
        </section>

        <!-- COLUMNA DERECHA: EXPEDIENTE EN VIVO -->
        <section class="txh-panel txh-right">
          <div class="txh-exp-top">
            <div>
              <div class="txh-exp-sub">EXPEDIENTE // EQUIPAMIENTO ACTUAL</div>
              <div class="txh-exp-title">OPERACIÓN BEEDRHOKP</div>
            </div>
            <span class="txh-tag-amber">ACTIVA</span>
          </div>
          <div>
            <div class="txh-prog-head"><span>PROGRESO DE CAPÍTULOS</span><span id="txh-ch-count" style="color:#facc15;">01 / 07</span></div>
            <div id="txh-ch-segs" class="txh-prog-bars"></div>
          </div>
          <div class="txh-weps-grid">
            <div id="txh-prim-card" class="txh-wep-box"></div>
            <div id="txh-sec-card" class="txh-wep-box"></div>
          </div>
          <div class="txh-stats-grid">
            <div class="txh-stat-box">
              <div class="txh-stat-k">FONDOS TÁCTICOS</div>
              <div class="txh-stat-v" style="color:#facc15;"><span id="txh-stat-coins">0</span> ${buildCoinChipSVG(14)}</div>
            </div>
            <div class="txh-stat-box">
              <div class="txh-stat-k">INYECCIONES EN STOCK</div>
              <div class="txh-stat-v" style="color:#4ade80;">${buildSyringeSVG()} <span id="txh-stat-inj">0 UNIDADES</span></div>
            </div>
          </div>
        </section>
      </main>

      <footer class="txh-foot">
        <div><b>MOUSE:</b> Mover &nbsp;|&nbsp; <b>RATÓN / TOUCH:</b> Disparar &nbsp;|&nbsp; <b>R:</b> Recargar &nbsp;|&nbsp; <b>4-5-6:</b> Inyecciones &nbsp;|&nbsp; <b>F:</b> Interactuar &nbsp;|&nbsp; <b>M:</b> Config</div>
        <div style="color:#7dd3fc;font-weight:800;">THRAXDEB // ONLINE</div>
      </footer>
    `;
    document.body.appendChild(root);

    // Modal limpio de Novedades del Juego (cero historial de parches ni numeros de version)
    let newsMod = document.getElementById("txh-news-modal");
    if (!newsMod) {
      newsMod = document.createElement("div");
      newsMod.id = "txh-news-modal";
      newsMod.className = "txh-hidden";
      newsMod.innerHTML = `<div class="txh-news-dialog">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;border-bottom:1px solid rgba(148,163,184,0.22);padding-bottom:10px;">
          <div style="display:flex;align-items:center;gap:10px;">
            ${getLogoMarkup(30, true)}
            <div>
              <div style="font-family:ui-monospace,monospace;font-size:10px;color:#38bdf8;font-weight:900;letter-spacing:0.14em;">THRAXDEB // ACTIVO AHORA</div>
              <div style="font-size:16px;font-weight:900;">NOVEDADES DEL JUEGO</div>
            </div>
          </div>
          <button id="txh-news-close" type="button" style="padding:6px 14px;border:none;background:#38bdf8;color:#060a14;font-family:ui-monospace,monospace;font-size:11px;font-weight:900;cursor:pointer;">CERRAR</button>
        </div>
        <ul style="margin:14px 0 4px;padding-left:18px;display:flex;flex-direction:column;gap:9px;font-size:12.5px;color:#cbd5e1;line-height:1.45;">
          <li><b style="color:#facc15;">Kill Flako · Los 10 Zombs:</b> Horda renovada en Pixel-Art HD con brazos, dedos, pies y habilidades únicas en el primer escenario.</li>
          <li><b style="color:#38bdf8;">BeastKill · Campo Abierto:</b> Mapa amplio con torre de vigilancia con escalas, puente con río y fauna, contenedores rojos explosivos y 20 usuarios entrenables.</li>
          <li><b style="color:#4ade80;">Armamento y Tienda 3D:</b> Inspección 360°, equipamiento permanente de armas e inyecciones tácticas de combate.</li>
          <li><b style="color:#f472b6;">Avatares 3D y Efectos Tácticos:</b> Modelos esculpidos, casquillos metálicos 3D, headshots y configuración de cámara y calidad desde Ajustes o tecla [M].</li>
        </ul>
      </div>`;
      document.body.appendChild(newsMod);
      newsMod.querySelector("#txh-news-close").onclick = () => newsMod.classList.add("txh-hidden");
      newsMod.onclick = (ev) => { if (ev.target === newsMod) newsMod.classList.add("txh-hidden"); };
    }

    // Eventos de botones
    root.querySelector("#txh-btn-deploy").onclick = () => {
      if (E().playClick) E().playClick();
      const { startBtn } = findOriginalControls();
      if (startBtn) { startBtn.click(); return; }
      if (typeof window.triggerStartNow === "function") window.triggerStartNow();
    };

    root.querySelector("#txh-btn-proposals").onclick = () => {
      if (E().playClick) E().playClick();
      const { propBtn } = findOriginalControls();
      if (propBtn) propBtn.click();
      setTimeout(() => {
        const rm = document.getElementById("report-message");
        const rep = (rm && rm.closest(".fixed, [id*=modal], [id*=report]")) || document.getElementById("modal-report") || document.getElementById("report-modal");
        if (rep) { rep.classList.remove("hidden"); rep.style.zIndex = "260"; }
      }, 30);
    };

    root.querySelector("#txh-btn-gear").onclick = () => {
      if (E().playClick) E().playClick();
      if (window.ThraxConfig && window.ThraxConfig.openModal) { window.ThraxConfig.openModal(); return; }
      const { gearBtn } = findOriginalControls();
      if (gearBtn) gearBtn.click();
    };

    root.querySelector("#txh-btn-news").onclick = () => {
      if (E().playClick) E().playClick();
      newsMod.classList.remove("txh-hidden");
    };

    root.querySelector("#txh-prev-slide").onclick = () => { curSlide = (curSlide + SLIDES.length - 1) % SLIDES.length; updateHeroText(root); };
    root.querySelector("#txh-next-slide").onclick = () => { curSlide = (curSlide + 1) % SLIDES.length; updateHeroText(root); };
    root.querySelectorAll(".txh-dot").forEach(d => {
      d.onclick = () => { curSlide = parseInt(d.dataset.si, 10) || 0; updateHeroText(root); };
    });

    const heroBox = root.querySelector("#txh-hero-box");
    heroBox.onmouseenter = () => { hoverHero = true; };
    heroBox.onmouseleave = () => { hoverHero = false; };

    updateHeroText(root);
    refreshLiveData(root);

    // Rotacion automatica del carrusel + animacion suave del arte tactico
    clearInterval(slideTimer);
    slideTimer = setInterval(() => {
      if (!hoverHero && !root.classList.contains("txh-hidden")) {
        curSlide = (curSlide + 1) % SLIDES.length;
        updateHeroText(root);
      }
    }, 6500);

    const canvas = root.querySelector("#txh-hero-canvas");
    const drawLoop = () => {
      heroRaf = requestAnimationFrame(drawLoop);
      const vis = isStartMenuActive();
      root.classList.toggle("txh-hidden", !vis);
      if (!vis) return;
      paintHeroCanvas(canvas, curSlide, performance.now() * 0.001);
    };
    cancelAnimationFrame(heroRaf);
    drawLoop();

    setInterval(() => {
      if (!root.classList.contains("txh-hidden")) refreshLiveData(root);
    }, 800);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mountTacticalHome);
  else mountTacticalHome();
})();
