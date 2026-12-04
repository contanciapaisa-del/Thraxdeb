/* ============================================================================
   THRAXDEB — PANTALLA PRINCIPAL CORPORATIVA Y TÁCTICA (AAA COMMAND HUD)
   ============================================================================ */
(function initThraxCorporateMenu() {
  const PROG_KEY  = "beedrhokp_unlocked_ch_v1";
  const BANK_KEY  = "flako_economy_bank_v1";
  const LOAD_KEY  = "thrax_loadout_injectors_v1";

  const WEAPON_LABELS = {
    std_smg: "Metralleta Táctica Pro",
    ak103: "AK-103 7.62",
    scarh: "SCAR-H Mk17",
    spas12: "SPAS-12 Táctica",
    std_pistol: "Pistola Táctica 9mm Pro",
    deagle: "Desert Eagle .50"
  };

  function readLiveTelemetry() {
    let unlocked = 1;
    let coins = 0;
    let primary = "Metralleta Táctica Pro";
    let secondary = "Pistola Táctica 9mm Pro";
    let injTotal = 0;

    try {
      unlocked = Math.max(1, Math.min(7, parseInt(localStorage.getItem(PROG_KEY) || "1", 10) || 1));
    } catch (_) {}
    try {
      const b = JSON.parse(localStorage.getItem(BANK_KEY) || "{}");
      coins = Math.floor(b.coins || 0);
    } catch (_) {}
    try {
      const l = JSON.parse(localStorage.getItem(LOAD_KEY) || "{}");
      if (l.primaryId && WEAPON_LABELS[l.primaryId]) primary = WEAPON_LABELS[l.primaryId];
      if (l.secondaryId && WEAPON_LABELS[l.secondaryId]) secondary = WEAPON_LABELS[l.secondaryId];
      if (l.stock) {
        injTotal = (l.stock.inj_life || 0) + (l.stock.inj_stamina || 0) + (l.stock.inj_dual || 0);
      }
    } catch (_) {}
    return { unlocked, coins, primary, secondary, injTotal };
  }

  function injectStyles() {
    if (document.getElementById("thrax-corp-menu-css")) return;
    const style = document.createElement("style");
    style.id = "thrax-corp-menu-css";
    style.textContent = `
      .thrax-orig-menu-hidden { display: none !important; }
      .thrax-corp-overlay-host {
        padding: 0 !important;
        align-items: stretch !important;
        justify-content: stretch !important;
      }

      #thrax-corp-menu {
        position: relative;
        width: 100%;
        height: 100%;
        min-height: 100vh;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        overflow-y: auto;
        overflow-x: hidden;
        color: #f1f5f9;
        font-family: "Inter", "Segoe UI", system-ui, -apple-system, sans-serif;
        background:
          linear-gradient(96deg, rgba(5, 8, 15, 0.95) 0%, rgba(7, 11, 20, 0.84) 44%, rgba(6, 10, 18, 0.34) 100%),
          radial-gradient(circle at 82% 28%, rgba(234, 88, 12, 0.14), transparent 46%),
          radial-gradient(circle at 14% 85%, rgba(14, 165, 233, 0.10), transparent 45%);
        user-select: none;
      }

      /* Retícula táctica de precisión de fondo */
      #thrax-corp-menu::before {
        content: "";
        position: fixed;
        inset: 0;
        pointer-events: none;
        background-image:
          linear-gradient(rgba(148, 163, 184, 0.045) 1px, transparent 1px),
          linear-gradient(90deg, rgba(148, 163, 184, 0.045) 1px, transparent 1px);
        background-size: 48px 48px;
        mask-image: linear-gradient(90deg, rgba(0,0,0,0.9), rgba(0,0,0,0.18));
      }

      /* Barra superior de telemetría corporativa */
      .tc-topbar {
        position: relative;
        z-index: 2;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        padding: 14px clamp(18px, 4vw, 44px);
        border-bottom: 1px solid rgba(148, 163, 184, 0.16);
        background: rgba(5, 9, 17, 0.65);
        backdrop-filter: blur(8px);
        font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
        font-size: 11px;
        letter-spacing: 0.14em;
        color: #94a3b8;
      }
      .tc-brand-tag {
        display: inline-flex;
        align-items: center;
        gap: 10px;
        font-weight: 800;
        color: #e2e8f0;
      }
      .tc-status-pill {
        display: inline-flex;
        align-items: center;
        gap: 7px;
        padding: 4px 10px;
        border: 1px solid rgba(16, 185, 129, 0.42);
        background: rgba(6, 78, 59, 0.28);
        color: #6ee7b7;
        font-size: 10px;
        font-weight: 800;
        letter-spacing: 0.12em;
      }
      .tc-dot-live {
        width: 7px;
        height: 7px;
        border-radius: 50%;
        background: #10b981;
        box-shadow: 0 0 10px #10b981;
        animation: tcPulse 1.8s infinite;
      }
      @keyframes tcPulse {
        0%, 100% { opacity: 1; transform: scale(1); }
        50% { opacity: 0.45; transform: scale(0.82); }
      }

      /* Cuerpo principal asimétrico */
      .tc-main {
        position: relative;
        z-index: 2;
        flex: 1;
        display: grid;
        grid-template-columns: minmax(300px, 520px) minmax(260px, 370px);
        align-items: center;
        justify-content: space-between;
        gap: 28px;
        padding: clamp(20px, 4vh, 42px) clamp(18px, 4.5vw, 56px);
      }

      /* Columna izquierda: Identidad + Acciones */
      .tc-hero {
        display: flex;
        flex-direction: column;
        gap: 18px;
        animation: tcFadeUp 0.45s cubic-bezier(0.16, 1, 0.3, 1) both;
      }
      @keyframes tcFadeUp {
        from { opacity: 0; transform: translateY(14px); }
        to   { opacity: 1; transform: translateY(0); }
      }

      .tc-eyebrow {
        display: inline-flex;
        align-items: center;
        gap: 10px;
        font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
        font-size: 11px;
        font-weight: 800;
        letter-spacing: 0.22em;
        color: #f97316;
        text-transform: uppercase;
      }
      .tc-eyebrow::before {
        content: "";
        width: 24px;
        height: 2px;
        background: #f97316;
      }

      .tc-title-row {
        display: flex;
        align-items: center;
        gap: 16px;
      }
      .tc-monogram {
        width: 58px;
        height: 58px;
        flex-shrink: 0;
        filter: drop-shadow(0 0 18px rgba(234, 88, 12, 0.32));
      }
      .tc-title {
        margin: 0;
        font-size: clamp(34px, 5.2vw, 60px);
        font-weight: 900;
        line-height: 0.96;
        letter-spacing: 0.12em;
        text-transform: uppercase;
        background: linear-gradient(180deg, #ffffff 10%, #cbd5e1 75%, #94a3b8 100%);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        text-shadow: 0 10px 30px rgba(0, 0, 0, 0.45);
      }
      .tc-subtitle {
        margin: 0;
        font-size: 13.5px;
        line-height: 1.5;
        color: #cbd5e1;
        max-width: 460px;
        border-left: 2px solid rgba(56, 189, 248, 0.65);
        padding-left: 12px;
      }

      /* Botones de acción táctico-corporativos */
      .tc-actions {
        display: flex;
        flex-direction: column;
        gap: 11px;
        margin-top: 4px;
        max-width: 430px;
      }

      .tc-btn-primary {
        position: relative;
        overflow: hidden;
        width: 100%;
        padding: 15px 22px;
        border: none;
        background: linear-gradient(100deg, #dc2626 0%, #ea580c 55%, #f59e0b 100%);
        color: #ffffff;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        clip-path: polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 16px 100%, 0 calc(100% - 16px));
        box-shadow: 0 12px 32px rgba(220, 38, 38, 0.36);
        transition: transform 0.12s ease, filter 0.16s ease, box-shadow 0.16s ease;
      }
      .tc-btn-primary::after {
        content: "";
        position: absolute;
        top: 0;
        left: -120%;
        width: 70%;
        height: 100%;
        background: linear-gradient(110deg, transparent 10%, rgba(255,255,255,0.34) 50%, transparent 90%);
        transition: left 0.48s ease;
      }
      .tc-btn-primary:hover {
        filter: brightness(1.08);
        transform: translateY(-1px);
        box-shadow: 0 16px 38px rgba(234, 88, 12, 0.48);
      }
      .tc-btn-primary:hover::after { left: 140%; }
      .tc-btn-primary:active { transform: scale(0.985); }

      .tc-btn-primary-main {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        text-align: left;
      }
      .tc-btn-primary-label {
        font-size: 16px;
        font-weight: 900;
        letter-spacing: 0.14em;
        text-transform: uppercase;
      }
      .tc-btn-primary-sub {
        font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
        font-size: 10px;
        letter-spacing: 0.12em;
        color: rgba(255, 255, 255, 0.86);
        margin-top: 2px;
      }
      .tc-btn-arrow {
        width: 34px;
        height: 34px;
        display: flex;
        align-items: center;
        justify-content: center;
        background: rgba(9, 13, 22, 0.34);
        border: 1px solid rgba(255, 255, 255, 0.28);
        font-size: 15px;
        font-weight: 900;
      }

      .tc-btn-secondary {
        width: 100%;
        padding: 12px 18px;
        background: rgba(11, 17, 29, 0.86);
        border: 1px solid rgba(148, 163, 184, 0.32);
        border-left: 3px solid #38bdf8;
        color: #e2e8f0;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        backdrop-filter: blur(8px);
        transition: background 0.14s ease, border-color 0.14s ease, transform 0.1s ease;
      }
      .tc-btn-secondary:hover {
        background: rgba(18, 28, 46, 0.94);
        border-color: rgba(56, 189, 248, 0.72);
        transform: translateX(3px);
      }
      .tc-btn-secondary:active { transform: scale(0.99); }
      .tc-btn-sec-left {
        display: inline-flex;
        align-items: center;
        gap: 10px;
        font-size: 12.5px;
        font-weight: 800;
        letter-spacing: 0.11em;
        text-transform: uppercase;
      }
      .tc-badge-live {
        font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
        font-size: 10px;
        font-weight: 800;
        letter-spacing: 0.1em;
        padding: 3px 8px;
        background: rgba(56, 189, 248, 0.14);
        border: 1px solid rgba(56, 189, 248, 0.50);
        color: #7dd3fc;
      }

      /* Panel derecho: Expediente Táctico en Vivo */
      .tc-dossier {
        position: relative;
        padding: 18px 20px;
        background: rgba(8, 13, 24, 0.84);
        border: 1px solid rgba(148, 163, 184, 0.22);
        backdrop-filter: blur(10px);
        box-shadow: 0 18px 42px rgba(0, 0, 0, 0.55);
        display: flex;
        flex-direction: column;
        gap: 14px;
        animation: tcFadeUp 0.55s cubic-bezier(0.16, 1, 0.3, 1) 0.08s both;
      }
      .tc-dossier::before, .tc-dossier::after {
        content: "";
        position: absolute;
        width: 12px;
        height: 12px;
        border-color: #f97316;
        border-style: solid;
      }
      .tc-dossier::before { top: -1px; left: -1px; border-width: 2px 0 0 2px; }
      .tc-dossier::after  { bottom: -1px; right: -1px; border-width: 0 2px 2px 0; }

      .tc-dos-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        border-bottom: 1px solid rgba(148, 163, 184, 0.16);
        padding-bottom: 10px;
      }
      .tc-dos-code {
        font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
        font-size: 10px;
        font-weight: 800;
        letter-spacing: 0.16em;
        color: #94a3b8;
      }
      .tc-dos-op {
        font-size: 15px;
        font-weight: 900;
        letter-spacing: 0.08em;
        color: #ffffff;
        margin-top: 2px;
      }
      .tc-dos-tag {
        font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
        font-size: 10px;
        font-weight: 900;
        padding: 3px 8px;
        background: rgba(234, 88, 12, 0.20);
        border: 1px solid rgba(249, 115, 22, 0.65);
        color: #fdba74;
      }

      .tc-prog-segments {
        display: grid;
        grid-template-columns: repeat(7, 1fr);
        gap: 4px;
        margin-top: 6px;
      }
      .tc-seg {
        height: 5px;
        background: rgba(51, 65, 85, 0.65);
      }
      .tc-seg.is-on {
        background: linear-gradient(90deg, #f97316, #facc15);
        box-shadow: 0 0 8px rgba(249, 115, 22, 0.55);
      }

      .tc-stat-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 8px;
      }
      .tc-stat-cell {
        padding: 9px 10px;
        background: rgba(15, 23, 42, 0.72);
        border: 1px solid rgba(71, 85, 105, 0.35);
      }
      .tc-stat-k {
        font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
        font-size: 9.5px;
        letter-spacing: 0.12em;
        color: #94a3b8;
        text-transform: uppercase;
      }
      .tc-stat-v {
        font-size: 13px;
        font-weight: 900;
        color: #f8fafc;
        margin-top: 3px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      /* Barra inferior de controles tácticos */
      .tc-footer {
        position: relative;
        z-index: 2;
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-wrap: wrap;
        gap: 10px;
        padding: 11px clamp(18px, 4vw, 44px);
        border-top: 1px solid rgba(148, 163, 184, 0.16);
        background: rgba(5, 9, 17, 0.78);
        backdrop-filter: blur(8px);
      }
      .tc-keys {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 12px;
        font-size: 11px;
        color: #94a3b8;
      }
      .tc-key-item {
        display: inline-flex;
        align-items: center;
        gap: 5px;
      }
      .tc-kbd {
        font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
        font-size: 10px;
        font-weight: 800;
        padding: 2px 6px;
        background: rgba(30, 41, 59, 0.9);
        border: 1px solid rgba(148, 163, 184, 0.38);
        color: #f8fafc;
      }
      .tc-ver {
        font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
        font-size: 10px;
        letter-spacing: 0.14em;
        color: #64748b;
      }

      /* Adaptación limpia a celulares (vertical y horizontal) */
      @media (max-width: 860px) {
        .tc-main {
          grid-template-columns: 1fr;
          align-content: center;
          gap: 16px;
          padding: 16px 20px;
        }
        .tc-dossier { max-width: 430px; padding: 12px 14px; gap: 10px; }
      }
      @media (max-height: 520px) {
        .tc-topbar { padding: 7px 18px; font-size: 10px; }
        .tc-main {
          grid-template-columns: 1.15fr 0.85fr;
          gap: 14px;
          padding: 10px 18px;
        }
        .tc-hero { gap: 10px; }
        .tc-monogram { width: 42px; height: 42px; }
        .tc-title { font-size: 30px; }
        .tc-subtitle { font-size: 11.5px; }
        .tc-btn-primary { padding: 10px 16px; }
        .tc-btn-primary-label { font-size: 13.5px; }
        .tc-btn-secondary { padding: 8px 14px; }
        .tc-dossier { padding: 10px 12px; gap: 8px; }
        .tc-footer { padding: 6px 18px; }
        .tc-keys { gap: 8px; font-size: 10px; }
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

    let el = enterBtn.parentElement;
    let overlay = null;
    while (el && el !== document.body) {
      const cs = window.getComputedStyle(el);
      if (cs.position === "fixed" || (el.id && /menu|start|title|intro/i.test(el.id))) {
        overlay = el;
        break;
      }
      el = el.parentElement;
    }
    if (!overlay) return null;
    return { overlay, enterBtn, propBtn };
  }

  function refreshDossierData(root) {
    if (!root) return;
    const t = readLiveTelemetry();
    const chEl = root.querySelector("#tc-ch-count");
    const segs = root.querySelector("#tc-ch-segs");
    const cEl  = root.querySelector("#tc-coins-val");
    const pEl  = root.querySelector("#tc-prim-val");
    const sEl  = root.querySelector("#tc-sec-val");
    const iEl  = root.querySelector("#tc-inj-val");
    const clk  = root.querySelector("#tc-clock");

    if (chEl) chEl.textContent = "0" + t.unlocked + " / 07";
    if (segs) {
      let h = "";
      for (let i = 1; i <= 7; i++) h += `<div class="tc-seg ${i <= t.unlocked ? "is-on" : ""}"></div>`;
      segs.innerHTML = h;
    }
    if (cEl) cEl.textContent = t.coins.toLocaleString() + " CR";
    if (pEl) pEl.textContent = t.primary;
    if (sEl) sEl.textContent = t.secondary;
    if (iEl) iEl.textContent = t.injTotal + " UNIDADES";
    if (clk) {
      const d = new Date();
      clk.textContent = d.toTimeString().slice(0, 8);
    }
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
          <span>THRAXDEB TACTICAL SYSTEMS</span>
          <span style="color:#475569;">//</span>
          <span style="color:#38bdf8;">DIVISIÓN BEEDRHOKP</span>
        </div>
        <div style="display:flex;align-items:center;gap:14px;">
          <span class="tc-status-pill"><span class="tc-dot-live"></span>SERVIDOR OPERATIVO</span>
          <span id="tc-clock" style="color:#cbd5e1;font-weight:700;">--:--:--</span>
        </div>
      </header>

      <main class="tc-main">
        <section class="tc-hero">
          <div class="tc-eyebrow">PROTOCOLO DE COMBATE ACTIVO · ESCUADRÓN DE 5</div>
          <div class="tc-title-row">
            ${buildLogoSVG()}
            <h1 class="tc-title">THRAXDEB</h1>
          </div>
          <p class="tc-subtitle">
            Despliegue táctico cooperativo en 7 capítulos progresivos. Equipa tu arsenal permanente, coordina con tu escuadrón y asegura el Refugio Final.
          </p>

          <div class="tc-actions">
            <button id="tc-btn-enter" type="button" class="tc-btn-primary">
              <span class="tc-btn-primary-main">
                <span class="tc-btn-primary-label">DESPLEGAR AL LOBBY</span>
                <span class="tc-btn-primary-sub">ACCEDER A ARMAMENTO, TIENDA Y OPERACIONES</span>
              </span>
              <span class="tc-btn-arrow">▶</span>
            </button>

            <button id="tc-btn-proposals" type="button" class="tc-btn-secondary">
              <span class="tc-btn-sec-left">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" stroke-width="2.2">
                  <path d="M4 5h16v11H7l-3 3V5z"/>
                  <path d="M8 9h8M8 12h5"/>
                </svg>
                <span>PROPUESTAS Y REPORTES</span>
              </span>
              <span class="tc-badge-live">CANAL ACTIVO</span>
            </button>
          </div>
        </section>

        <aside class="tc-dossier" aria-label="Resumen de operación">
          <div class="tc-dos-head">
            <div>
              <div class="tc-dos-code">EXPEDIENTE DE CAMPAÑA // 01</div>
              <div class="tc-dos-op">OPERACIÓN BEEDRHOKP</div>
            </div>
            <span class="tc-dos-tag">ACTIVA</span>
          </div>

          <div>
            <div style="display:flex;justify-content:space-between;align-items:center;font-family:ui-monospace,monospace;font-size:10.5px;">
              <span style="color:#94a3b8;letter-spacing:0.1em;">PROGRESO DE CAPÍTULOS</span>
              <span id="tc-ch-count" style="color:#facc15;font-weight:900;">01 / 07</span>
            </div>
            <div id="tc-ch-segs" class="tc-prog-segments"></div>
          </div>

          <div class="tc-stat-grid">
            <div class="tc-stat-cell">
              <div class="tc-stat-k">ARMA PRIMARIA</div>
              <div id="tc-prim-val" class="tc-stat-v">Metralleta Táctica Pro</div>
            </div>
            <div class="tc-stat-cell">
              <div class="tc-stat-k">SECUNDARIA</div>
              <div id="tc-sec-val" class="tc-stat-v">Pistola Táctica 9mm Pro</div>
            </div>
            <div class="tc-stat-cell">
              <div class="tc-stat-k">FONDOS TÁCTICOS</div>
              <div id="tc-coins-val" class="tc-stat-v" style="color:#fbbf24;">0 CR</div>
            </div>
            <div class="tc-stat-cell">
              <div class="tc-stat-k">INYECCIONES</div>
              <div id="tc-inj-val" class="tc-stat-v" style="color:#4ade80;">0 UNIDADES</div>
            </div>
          </div>
        </aside>
      </main>

      <footer class="tc-footer">
        <div class="tc-keys">
          <span class="tc-key-item"><span class="tc-kbd">WASD</span> Mover</span>
          <span class="tc-key-item"><span class="tc-kbd">RATÓN / TOUCH</span> Apuntar y Disparar</span>
          <span class="tc-key-item"><span class="tc-kbd">R</span> Recargar</span>
          <span class="tc-key-item"><span class="tc-kbd">4·5·6</span> Inyecciones</span>
          <span class="tc-key-item"><span class="tc-kbd">E</span> Interactuar</span>
          <span class="tc-key-item"><span class="tc-kbd">F5 / V</span> Cámara</span>
        </div>
        <div class="tc-ver">SYS.BUILD 4.5 // ENGINE ONLINE</div>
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
      pBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        propBtn.click();
      });
    } else {
      pBtn.style.display = "none";
    }

    setInterval(() => {
      if (!overlay.classList.contains("hidden") && overlay.style.display !== "none") {
        refreshDossierData(panel);
      }
    }, 1000);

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
