/* ============================================================================
   THRAXDEB v12 — PANTALLA PRINCIPAL CORPORATIVA Y TÁCTICA (ARMAS EQUIPADAS)
   ============================================================================ */
(function initThraxCorporateMenuV12() {
  const PROG_KEY = "beedrhokp_unlocked_ch_v1";
  const BANK_KEY = "flako_economy_bank_v1";
  const LOAD_KEY = "thrax_loadout_injectors_v1";

  const FALLBACK_PRIM = [
    { id: "std_smg", name: "Metralleta Táctica Pro", cls: "lmg",     cal: "5.56mm Estándar", dmg: 28, pellets: 1, col: "#38bdf8" },
    { id: "ak103",   name: "AK-103 7.62",            cls: "rifle",   cal: "7.62x39mm",       dmg: 38, pellets: 1, col: "#f59e0b" },
    { id: "scarh",   name: "SCAR-H Mk17",            cls: "rifle",   cal: "7.62 NATO",       dmg: 48, pellets: 1, col: "#eab308" },
    { id: "spas12",  name: "SPAS-12 Táctica",        cls: "shotgun", cal: "Cal. 12 Mag",     dmg: 24, pellets: 7, col: "#ef4444" }
  ];
  const FALLBACK_SEC = [
    { id: "std_pistol", name: "Pistola Táctica 9mm Pro", cls: "pistol", cal: "9x19mm Pro", dmg: 34, pellets: 1, col: "#e2e8f0" },
    { id: "deagle",     name: "Desert Eagle .50",        cls: "pistol", cal: ".50 AE",     dmg: 72, pellets: 1, col: "#facc15" }
  ];

  function readLiveTelemetry() {
    let unlocked = 1, coins = 0, injTotal = 0;
    let primary = FALLBACK_PRIM[0], secondary = FALLBACK_SEC[0];
    let stock = { inj_life: 0, inj_stamina: 0, inj_dual: 0 };

    try { unlocked = Math.max(1, Math.min(7, parseInt(localStorage.getItem(PROG_KEY) || "1", 10) || 1)); } catch (_) {}
    try { coins = Math.floor((JSON.parse(localStorage.getItem(BANK_KEY) || "{}")).coins || 0); } catch (_) {}

    if (window.ThraxInjectors && window.ThraxInjectors.getEquippedLoadoutConfigs) {
      const pair = window.ThraxInjectors.getEquippedLoadoutConfigs();
      if (pair && pair[0]) primary = pair[0];
      if (pair && pair[1]) secondary = pair[1];
      if (window.ThraxInjectors.getStock) stock = window.ThraxInjectors.getStock();
    } else {
      try {
        const l = JSON.parse(localStorage.getItem(LOAD_KEY) || "{}");
        primary   = FALLBACK_PRIM.find(w => w.id === l.primaryId) || FALLBACK_PRIM[0];
        secondary = FALLBACK_SEC.find(w => w.id === l.secondaryId) || FALLBACK_SEC[0];
        if (l.stock) stock = Object.assign(stock, l.stock);
      } catch (_) {}
    }
    injTotal = (stock.inj_life || 0) + (stock.inj_stamina || 0) + (stock.inj_dual || 0);
    return { unlocked, coins, primary, secondary, stock, injTotal };
  }

  function getWeaponArtHTML(w) {
    if (window.ThraxInjectors && window.ThraxInjectors.drawWeaponPixelArt) {
      const url = window.ThraxInjectors.drawWeaponPixelArt(w);
      return `<img src="${url}" class="tc-wep-img" alt="${w.name}" />`;
    }
    const c = w.col || "#38bdf8";
    if (w.cls === "pistol") {
      return `<svg viewBox="0 0 64 26" class="tc-wep-svg"><path d="M16 22 L19 12 H48 V6 H22 L17 11 Z" fill="#e2e8f0"/><rect x="28" y="6" width="17" height="3" fill="${c}"/></svg>`;
    }
    return `<svg viewBox="0 0 64 26" class="tc-wep-svg"><path d="M4 18 L14 11 H58 V14 H28 L25 22 H20 L21 14 H14 L7 19 Z" fill="#e2e8f0"/><rect x="27" y="14" width="5" height="8" fill="${c}"/></svg>`;
  }

  function injectStyles() {
    if (document.getElementById("thrax-corp-menu-css")) return;
    const style = document.createElement("style");
    style.id = "thrax-corp-menu-css";
    style.textContent = `
      .thrax-orig-menu-hidden { display: none !important; }
      .thrax-corp-overlay-host {
        padding: 0 !important; align-items: stretch !important; justify-content: stretch !important;
      }

      #thrax-corp-menu {
        position: relative; width: 100%; height: 100%; min-height: 100vh;
        display: flex; flex-direction: column; justify-content: space-between;
        overflow-y: auto; overflow-x: hidden; color: #f1f5f9;
        font-family: "Inter", "Segoe UI", system-ui, -apple-system, sans-serif;
        background:
          linear-gradient(102deg, rgba(4, 7, 14, 0.96) 0%, rgba(7, 12, 22, 0.88) 48%, rgba(5, 9, 18, 0.52) 100%),
          radial-gradient(circle at 78% 22%, rgba(234, 88, 12, 0.16), transparent 44%),
          radial-gradient(circle at 16% 82%, rgba(56, 189, 248, 0.12), transparent 46%);
        user-select: none;
      }
      #thrax-corp-menu::before {
        content: ""; position: fixed; inset: 0; pointer-events: none;
        background-image:
          linear-gradient(rgba(148, 163, 184, 0.04) 1px, transparent 1px),
          linear-gradient(90deg, rgba(148, 163, 184, 0.04) 1px, transparent 1px);
        background-size: 40px 40px;
      }

      /* Barra superior libre a la derecha para evitar solapamiento con Cuenta/Entrar y SALIR */
      .tc-topbar {
        position: relative; z-index: 2;
        display: flex; align-items: center; justify-content: flex-start; flex-wrap: wrap; gap: 14px;
        padding: 12px clamp(210px, 28vw, 290px) 12px clamp(18px, 4vw, 44px);
        border-bottom: 1px solid rgba(148, 163, 184, 0.16);
        background: linear-gradient(90deg, rgba(6, 10, 20, 0.88), rgba(6, 10, 20, 0.55));
        backdrop-filter: blur(8px);
        font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 10.5px; letter-spacing: 0.14em; color: #94a3b8;
      }
      .tc-brand-tag { display: inline-flex; align-items: center; gap: 9px; font-weight: 900; color: #f8fafc; }
      .tc-status-pill {
        display: inline-flex; align-items: center; gap: 7px; padding: 3px 9px;
        border: 1px solid rgba(16, 185, 129, 0.48); background: rgba(6, 78, 59, 0.30);
        color: #6ee7b7; font-size: 9.5px; font-weight: 900; letter-spacing: 0.12em;
      }
      .tc-dot-live {
        width: 6.5px; height: 6.5px; border-radius: 50%; background: #10b981;
        box-shadow: 0 0 10px #10b981; animation: tcPulse 1.8s infinite;
      }
      @keyframes tcPulse { 0%, 100% { opacity: 1; transform: scale(1); } 50% { opacity: 0.45; transform: scale(0.8); } }

      .tc-main {
        position: relative; z-index: 2; flex: 1;
        display: grid; grid-template-columns: minmax(290px, 490px) minmax(290px, 430px);
        align-items: center; justify-content: space-between; gap: 26px;
        padding: clamp(16px, 3.5vh, 36px) clamp(18px, 4.5vw, 54px);
      }

      .tc-hero { display: flex; flex-direction: column; gap: 16px; }
      .tc-eyebrow {
        display: inline-flex; align-items: center; gap: 10px;
        font-family: ui-monospace, Menlo, monospace; font-size: 10.5px; font-weight: 900;
        letter-spacing: 0.20em; color: #f97316; text-transform: uppercase;
      }
      .tc-eyebrow::before { content: ""; width: 22px; height: 2px; background: #f97316; }

      .tc-title-row { display: flex; align-items: center; gap: 15px; }
      .tc-monogram { width: 54px; height: 54px; flex-shrink: 0; filter: drop-shadow(0 0 18px rgba(234, 88, 12, 0.35)); }
      .tc-title {
        margin: 0; font-size: clamp(32px, 5vw, 56px); font-weight: 900; line-height: 0.96;
        letter-spacing: 0.13em; text-transform: uppercase;
        background: linear-gradient(180deg, #ffffff 12%, #cbd5e1 78%, #64748b 100%);
        -webkit-background-clip: text; -webkit-text-fill-color: transparent;
      }
      .tc-subtitle {
        margin: 0; font-size: 13px; line-height: 1.5; color: #cbd5e1; max-width: 440px;
        border-left: 2.5px solid #38bdf8; padding-left: 12px;
      }

      .tc-actions { display: flex; flex-direction: column; gap: 10px; max-width: 420px; margin-top: 2px; }
      .tc-btn-primary {
        position: relative; overflow: hidden; width: 100%; padding: 14px 20px; border: none;
        background: linear-gradient(100deg, #dc2626 0%, #ea580c 54%, #f59e0b 100%);
        color: #ffffff; cursor: pointer; display: flex; align-items: center; justify-content: space-between; gap: 12px;
        clip-path: polygon(0 0, calc(100% - 15px) 0, 100% 15px, 100% 100%, 15px 100%, 0 calc(100% - 15px));
        box-shadow: 0 12px 32px rgba(220, 38, 38, 0.38);
        transition: transform 0.12s ease, filter 0.15s ease, box-shadow 0.15s ease;
      }
      .tc-btn-primary::after {
        content: ""; position: absolute; top: 0; left: -120%; width: 65%; height: 100%;
        background: linear-gradient(110deg, transparent 10%, rgba(255,255,255,0.34) 50%, transparent 90%);
        transition: left 0.45s ease;
      }
      .tc-btn-primary:hover { filter: brightness(1.08); transform: translateY(-1px); box-shadow: 0 16px 38px rgba(234, 88, 12, 0.50); }
      .tc-btn-primary:hover::after { left: 140%; }
      .tc-btn-primary:active { transform: scale(0.985); }
      .tc-btn-primary-label { font-size: 15px; font-weight: 900; letter-spacing: 0.14em; text-transform: uppercase; }
      .tc-btn-primary-sub { font-family: ui-monospace, Menlo, monospace; font-size: 9.5px; letter-spacing: 0.11em; color: rgba(255,255,255,0.88); margin-top: 2px; }
      .tc-btn-arrow {
        width: 34px; height: 34px; display: flex; align-items: center; justify-content: center;
        background: rgba(9, 13, 22, 0.35); border: 1px solid rgba(255,255,255,0.30); font-size: 14px; font-weight: 900;
      }

      .tc-btn-secondary {
        width: 100%; padding: 11px 16px; background: rgba(10, 16, 28, 0.88);
        border: 1px solid rgba(148, 163, 184, 0.30); border-left: 3px solid #38bdf8;
        color: #e2e8f0; cursor: pointer; display: flex; align-items: center; justify-content: space-between; gap: 10px;
        backdrop-filter: blur(8px); transition: background 0.14s ease, border-color 0.14s ease, transform 0.1s ease;
      }
      .tc-btn-secondary:hover { background: rgba(18, 28, 46, 0.95); border-color: rgba(56, 189, 248, 0.72); transform: translateX(3px); }
      .tc-btn-sec-left { display: inline-flex; align-items: center; gap: 9px; font-size: 12px; font-weight: 800; letter-spacing: 0.11em; text-transform: uppercase; }
      .tc-badge-live {
        font-family: ui-monospace, Menlo, monospace; font-size: 9.5px; font-weight: 900; letter-spacing: 0.1em;
        padding: 3px 8px; background: rgba(56, 189, 248, 0.14); border: 1px solid rgba(56, 189, 248, 0.50); color: #7dd3fc;
      }

      /* Panel Derecho: Expediente Corporativo con Armas Equipadas en Físico */
      .tc-dossier {
        position: relative; padding: 16px 18px;
        background: linear-gradient(170deg, rgba(9, 14, 26, 0.92), rgba(5, 9, 18, 0.90));
        border: 1px solid rgba(148, 163, 184, 0.24);
        backdrop-filter: blur(12px);
        box-shadow: 0 20px 48px rgba(0, 0, 0, 0.65), inset 0 1px 0 rgba(255,255,255,0.06);
        display: flex; flex-direction: column; gap: 12px;
      }
      .tc-dossier::before, .tc-dossier::after {
        content: ""; position: absolute; width: 13px; height: 13px; border-color: #f97316; border-style: solid;
      }
      .tc-dossier::before { top: -1px; left: -1px; border-width: 2px 0 0 2px; }
      .tc-dossier::after  { bottom: -1px; right: -1px; border-width: 0 2px 2px 0; }

      .tc-dos-head {
        display: flex; align-items: center; justify-content: space-between;
        border-bottom: 1px solid rgba(148, 163, 184, 0.16); padding-bottom: 9px;
      }
      .tc-dos-code { font-family: ui-monospace, Menlo, monospace; font-size: 9.5px; font-weight: 800; letter-spacing: 0.16em; color: #94a3b8; }
      .tc-dos-op { font-size: 15px; font-weight: 900; letter-spacing: 0.08em; color: #ffffff; margin-top: 2px; }
      .tc-dos-tag {
        font-family: ui-monospace, Menlo, monospace; font-size: 9.5px; font-weight: 900;
        padding: 3px 8px; background: rgba(234, 88, 12, 0.20); border: 1px solid rgba(249, 115, 22, 0.65); color: #fdba74;
      }

      .tc-prog-segments { display: grid; grid-template-columns: repeat(7, 1fr); gap: 4px; margin-top: 5px; }
      .tc-seg { height: 5px; background: rgba(51, 65, 85, 0.65); }
      .tc-seg.is-on { background: linear-gradient(90deg, #f97316, #facc15); box-shadow: 0 0 8px rgba(249, 115, 22, 0.55); }

      /* Tarjetas visuales de Arma Primaria y Secundaria equipadas */
      .tc-loadout-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 9px; }
      .tc-wep-card {
        padding: 8px 10px; background: rgba(12, 19, 34, 0.88);
        border: 1px solid rgba(71, 85, 105, 0.42); border-top: 2px solid #38bdf8;
        display: flex; flex-direction: column; gap: 5px;
      }
      .tc-wep-bay {
        height: 48px; display: flex; align-items: center; justify-content: center;
        background:
          radial-gradient(circle at 50% 50%, rgba(56, 189, 248, 0.12), rgba(5, 8, 16, 0.94)),
          linear-gradient(rgba(148,163,184,0.05) 1px, transparent 1px),
          linear-gradient(90deg, rgba(148,163,184,0.05) 1px, transparent 1px);
        background-size: 100% 100%, 14px 14px, 14px 14px;
        border: 1px solid rgba(51, 65, 85, 0.55);
      }
      .tc-wep-img { width: 108px; height: 40px; image-rendering: pixelated; image-rendering: crisp-edges; object-fit: contain; }
      .tc-wep-svg { width: 96px; height: 36px; }
      .tc-wep-k { font-family: ui-monospace, Menlo, monospace; font-size: 9px; letter-spacing: 0.12em; color: #94a3b8; display: flex; justify-content: space-between; }
      .tc-wep-name { font-size: 11.5px; font-weight: 900; color: #f8fafc; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      .tc-wep-meta { font-family: ui-monospace, Menlo, monospace; font-size: 9.5px; color: #cbd5e1; }

      .tc-stat-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 9px; }
      .tc-stat-cell { padding: 8px 10px; background: rgba(15, 23, 42, 0.72); border: 1px solid rgba(71, 85, 105, 0.35); }
      .tc-stat-k { font-family: ui-monospace, Menlo, monospace; font-size: 9px; letter-spacing: 0.12em; color: #94a3b8; text-transform: uppercase; }
      .tc-stat-v { font-size: 13px; font-weight: 900; color: #f8fafc; margin-top: 2px; }

      .tc-footer {
        position: relative; z-index: 2;
        display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 8px;
        padding: 9px clamp(18px, 4vw, 44px);
        border-top: 1px solid rgba(148, 163, 184, 0.16);
        background: rgba(5, 9, 17, 0.82); backdrop-filter: blur(8px);
      }
      .tc-keys { display: flex; align-items: center; flex-wrap: wrap; gap: 11px; font-size: 10.5px; color: #94a3b8; }
      .tc-key-item { display: inline-flex; align-items: center; gap: 5px; }
      .tc-kbd {
        font-family: ui-monospace, Menlo, monospace; font-size: 9.5px; font-weight: 800;
        padding: 2px 6px; background: rgba(30, 41, 59, 0.9); border: 1px solid rgba(148, 163, 184, 0.38); color: #f8fafc;
      }
      .tc-ver { font-family: ui-monospace, Menlo, monospace; font-size: 9.5px; letter-spacing: 0.14em; color: #64748b; }

      @media (max-width: 860px) {
        .tc-main { grid-template-columns: 1fr; align-content: center; gap: 14px; padding: 12px 18px; }
        .tc-dossier { max-width: 460px; }
      }
      @media (max-height: 520px) {
        .tc-topbar { padding: 7px 215px 7px 16px; font-size: 9.5px; gap: 10px; }
        .tc-main { grid-template-columns: 1.02fr 0.98fr; gap: 14px; padding: 8px 16px; }
        .tc-hero { gap: 9px; }
        .tc-monogram { width: 40px; height: 40px; }
        .tc-title { font-size: 28px; }
        .tc-subtitle { font-size: 11px; line-height: 1.35; }
        .tc-btn-primary { padding: 9px 14px; }
        .tc-btn-primary-label { font-size: 13px; }
        .tc-btn-secondary { padding: 7px 12px; }
        .tc-dossier { padding: 10px 12px; gap: 8px; }
        .tc-wep-bay { height: 38px; }
        .tc-wep-img { width: 88px; height: 32px; }
        .tc-stat-cell { padding: 6px 8px; }
        .tc-footer { padding: 5px 16px; }
        .tc-keys { gap: 7px; font-size: 9.5px; }
      }
    `;
    document.head.appendChild(style);
  }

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

  function findOriginalMenuControls() {
    const buttons = Array.from(document.querySelectorAll("button"));
    const enterBtn = buttons.find(b => /ENTRAR AL LOBBY/i.test((b.textContent || "").trim()));
    if (!enterBtn) return null;
    const propBtn = buttons.find(b => /PROPUESTAS Y REPORTES/i.test((b.textContent || "").trim())) || null;

    let el = enterBtn.parentElement, overlay = null;
    while (el && el !== document.body) {
      const cs = window.getComputedStyle(el);
      if (cs.position === "fixed" || (el.id && /menu|start|title|intro/i.test(el.id))) { overlay = el; break; }
      el = el.parentElement;
    }
    return overlay ? { overlay, enterBtn, propBtn } : null;
  }

  function refreshDossierData(root) {
    if (!root) return;
    const t = readLiveTelemetry();
    const chEl  = root.querySelector("#tc-ch-count");
    const segs  = root.querySelector("#tc-ch-segs");
    const cEl   = root.querySelector("#tc-coins-val");
    const iEl   = root.querySelector("#tc-inj-val");
    const pCard = root.querySelector("#tc-prim-card");
    const sCard = root.querySelector("#tc-sec-card");
    const clk   = root.querySelector("#tc-clock");

    if (chEl) chEl.textContent = "0" + t.unlocked + " / 07";
    if (segs) {
      let h = "";
      for (let i = 1; i <= 7; i++) h += `<div class="tc-seg ${i <= t.unlocked ? "is-on" : ""}"></div>`;
      segs.innerHTML = h;
    }
    if (cEl) cEl.textContent = t.coins.toLocaleString() + " 🪙";
    if (iEl) iEl.textContent = t.injTotal + " UNIDADES";

    const fillWepCard = (cardEl, slotLabel, w) => {
      if (!cardEl || !w) return;
      const sig = w.id + "_" + (window.ThraxInjectors ? "1" : "0");
      if (cardEl.dataset.sig === sig) return;
      cardEl.dataset.sig = sig;
      cardEl.style.borderTopColor = w.col || "#38bdf8";
      cardEl.innerHTML = `
        <div class="tc-wep-k"><span>${slotLabel}</span><span style="color:${w.col || "#38bdf8"}">${w.dmg}${w.pellets > 1 ? "×" + w.pellets : ""} DMG</span></div>
        <div class="tc-wep-bay">${getWeaponArtHTML(w)}</div>
        <div class="tc-wep-name">${w.name}</div>
        <div class="tc-wep-meta">${w.cal}</div>`;
    };
    fillWepCard(pCard, "PRIMARIA [1]", t.primary);
    fillWepCard(sCard, "SECUNDARIA [2]", t.secondary);

    if (clk) clk.textContent = new Date().toTimeString().slice(0, 8);
  }

  function mountCorporateMenu() {
    if (document.getElementById("thrax-corp-menu")) return true;
    const found = findOriginalMenuControls();
    if (!found) return false;

    injectStyles();
    const { overlay, enterBtn, propBtn } = found;
    overlay.classList.add("thrax-corp-overlay-host");

    Array.from(overlay.children).forEach(ch => {
      if (ch.id !== "thrax-corp-menu") ch.classList.add("thrax-orig-menu-hidden");
    });

    const panel = document.createElement("div");
    panel.id = "thrax-corp-menu";
    panel.innerHTML = `
      <header class="tc-topbar">
        <div class="tc-brand-tag">
          <span>THRAXDEB TACTICAL</span>
          <span style="color:#475569;">//</span>
          <span style="color:#38bdf8;">BEEDRHOKP</span>
        </div>
        <span class="tc-status-pill"><span class="tc-dot-live"></span>OPERATIVO</span>
        <span id="tc-clock" style="color:#cbd5e1;font-weight:800;">--:--:--</span>
      </header>

      <main class="tc-main">
        <section class="tc-hero">
          <div class="tc-eyebrow">PROTOCOLO DE COMBATE · ESCUADRÓN DE 5</div>
          <div class="tc-title-row">
            ${buildLogoSVG()}
            <h1 class="tc-title">THRAXDEB</h1>
          </div>
          <p class="tc-subtitle">
            Despliegue cooperativo en 7 capítulos progresivos. Configura tu armamento permanente en el Lobby, equipa tus inyecciones tácticas y asegura el Refugio Final.
          </p>

          <div class="tc-actions">
            <button id="tc-btn-enter" type="button" class="tc-btn-primary">
              <span style="display:flex;flex-direction:column;align-items:flex-start;text-align:left;">
                <span class="tc-btn-primary-label">DESPLEGAR AL LOBBY</span>
                <span class="tc-btn-primary-sub">ARMAMENTO · TIENDA 3D · OPERACIÓN BEEDRHOKP</span>
              </span>
              <span class="tc-btn-arrow">▶</span>
            </button>

            <button id="tc-btn-proposals" type="button" class="tc-btn-secondary">
              <span class="tc-btn-sec-left">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" stroke-width="2.2">
                  <path d="M4 5h16v11H7l-3 3V5z"/><path d="M8 9h8M8 12h5"/>
                </svg>
                <span>PROPUESTAS Y REPORTES</span>
              </span>
              <span class="tc-badge-live">CANAL ACTIVO</span>
            </button>
          </div>
        </section>

        <aside class="tc-dossier" aria-label="Expediente de campaña">
          <div class="tc-dos-head">
            <div>
              <div class="tc-dos-code">EXPEDIENTE // EQUIPAMIENTO ACTUAL</div>
              <div class="tc-dos-op">OPERACIÓN BEEDRHOKP</div>
            </div>
            <span class="tc-dos-tag">ACTIVA</span>
          </div>

          <div>
            <div style="display:flex;justify-content:space-between;align-items:center;font-family:ui-monospace,monospace;font-size:10px;">
              <span style="color:#94a3b8;letter-spacing:0.1em;">PROGRESO DE CAPÍTULOS</span>
              <span id="tc-ch-count" style="color:#facc15;font-weight:900;">01 / 07</span>
            </div>
            <div id="tc-ch-segs" class="tc-prog-segments"></div>
          </div>

          <div class="tc-loadout-grid">
            <div id="tc-prim-card" class="tc-wep-card"></div>
            <div id="tc-sec-card" class="tc-wep-card"></div>
          </div>

          <div class="tc-stat-grid">
            <div class="tc-stat-cell">
              <div class="tc-stat-k">FONDOS TÁCTICOS</div>
              <div id="tc-coins-val" class="tc-stat-v" style="color:#fbbf24;">0 🪙</div>
            </div>
            <div class="tc-stat-cell">
              <div class="tc-stat-k">INYECCIONES EN STOCK</div>
              <div id="tc-inj-val" class="tc-stat-v" style="color:#4ade80;">0 UNIDADES</div>
            </div>
          </div>
        </aside>
      </main>

      <footer class="tc-footer">
        <div class="tc-keys">
          <span class="tc-key-item"><span class="tc-kbd">WASD</span> Mover</span>
          <span class="tc-key-item"><span class="tc-kbd">RATÓN / TOUCH</span> Disparar</span>
          <span class="tc-key-item"><span class="tc-kbd">R</span> Recargar</span>
          <span class="tc-key-item"><span class="tc-kbd">4·5·6</span> Inyecciones</span>
          <span class="tc-key-item"><span class="tc-kbd">E</span> Interactuar</span>
        </div>
        <div class="tc-ver">THRAXDEB OS v12 // ONLINE</div>
      </footer>
    `;

    overlay.appendChild(panel);
    refreshDossierData(panel);

    panel.querySelector("#tc-btn-enter").addEventListener("click", (e) => {
      e.stopPropagation();
      enterBtn.click();
    });
    const pBtn = panel.querySelector("#tc-btn-proposals");
    if (propBtn) {
      pBtn.addEventListener("click", (e) => { e.stopPropagation(); propBtn.click(); });
    } else {
      pBtn.style.display = "none";
    }

    setInterval(() => {
      if (!overlay.classList.contains("hidden") && overlay.style.display !== "none") {
        refreshDossierData(panel);
      }
    }, 900);

    return true;
  }

  function boot() {
    if (mountCorporateMenu()) return;
    let tries = 0;
    const iv = setInterval(() => {
      tries += 1;
      if (mountCorporateMenu() || tries > 40) clearInterval(iv);
    }, 150);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
