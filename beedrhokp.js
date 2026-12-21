/* ============================================================================
   BEEDRHOKP — CAMPAÑA DE 7 CAPÍTULOS PARA KILL FLAKO (THRAXDEB)
   ============================================================================ */
(function initBeedrhokpCampaign() {
  const PROG_KEY = "beedrhokp_unlocked_ch_v1";
  const BANK_KEY = "flako_economy_bank_v1";
  const FH = 5.6;

  // ==================== 1. CATÁLOGO DE CAPÍTULOS ====================
  const CHAPTERS = [
    { num: 1, icon: "📕", title: "Cap. 1 · Edificio Estudiantil (5 Pisos)", sub: "Techo arsenal, tropiezos, baúl, baño, 3 especiales y escape en camioneta." },
    { num: 2, icon: "📗", title: "Cap. 2 · Gasolinera y Supermercado", sub: "Sin gasolina: 15 mercenarios, 25 zombis, corredor de estantes y gigante frigorífico." },
    { num: 3, icon: "📘", title: "Cap. 3 · Hospital Abandonado", sub: "Rueda pinchada: 12 mercenarios, 28 zombis y UCI (Enfermera + Paciente con camilla)." },
    { num: 4, icon: "📙", title: "Cap. 4 · El Puerto y los Almacenes", sub: "Contenedores: 18 mercenarios en altura, 32 zombis, blindado con escudo y escape en bote." },
    { num: 5, icon: "📓", title: "Cap. 5 · Ciudad Destruida y Metro", sub: "Oscuridad total: 14 mercenarios, 35 zombis en vagones y zombie excavador subterráneo." },
    { num: 6, icon: "📔", title: "Cap. 6 · La Fábrica de Armas", sub: "22 mercenarios de élite, 40 zombis y zombie maquinaria de metal fundido." },
    { num: 7, icon: "📕", title: "Cap. 7 · El Refugio Final", sub: "Base militar: 25 jefes mercenarios, horda de 50 zombis y el Zombie Supremo." }
  ];

  // ==================== 2. 15 ARMAS DE ALTO CALIBRE ====================
  const ARSENAL_15 = [
    { id: "ak103",   name: "AK-103 7.62",       cls: "rifle",    cal: "7.62x39mm",   dmg: 38, cd: 0.12, mag: 30, mags: 4, spread: 0.022, pellets: 1, range: 68, col: "#f59e0b", recoil: 0.12 },
    { id: "scarh",   name: "SCAR-H Mk17",       cls: "rifle",    cal: "7.62 NATO",   dmg: 48, cd: 0.14, mag: 24, mags: 4, spread: 0.016, pellets: 1, range: 72, col: "#eab308", recoil: 0.14 },
    { id: "m249",    name: "M249 Metralleta",   cls: "lmg",      cal: "5.56 Heavy",  dmg: 32, cd: 0.08, mag: 55, mags: 3, spread: 0.036, pellets: 1, range: 62, col: "#38bdf8", recoil: 0.10 },
    { id: "pkm",     name: "PKM Metralleta",    cls: "lmg",      cal: "7.62x54R",    dmg: 38, cd: 0.09, mag: 50, mags: 3, spread: 0.032, pellets: 1, range: 64, col: "#22c55e", recoil: 0.13 },
    { id: "aa12",    name: "AA-12 Asalto",      cls: "shotgun",  cal: "Cal. 12 Auto",dmg: 20, cd: 0.24, mag: 12, mags: 4, spread: 0.090, pellets: 6, range: 30, col: "#f97316", recoil: 0.19 },
    { id: "spas12",  name: "SPAS-12 Táctica",   cls: "shotgun",  cal: "Cal. 12 Mag", dmg: 24, cd: 0.44, mag: 8,  mags: 5, spread: 0.080, pellets: 7, range: 28, col: "#ef4444", recoil: 0.25 },
    { id: "ksg12",   name: "KSG-12 Doble",      cls: "shotgun",  cal: "Cal. 12 Slug",dmg: 26, cd: 0.40, mag: 10, mags: 4, spread: 0.072, pellets: 6, range: 32, col: "#fb923c", recoil: 0.22 },
    { id: "barrett", name: "Barrett M82 .50",   cls: "sniper",   cal: ".50 BMG",     dmg: 175,cd: 0.72, mag: 5,  mags: 4, spread: 0.004, pellets: 1, range: 95, col: "#a855f7", recoil: 0.30, pierce: true },
    { id: "cheytac", name: "CheyTac M200",      cls: "sniper",   cal: ".408 CheyTac",dmg: 155,cd: 0.64, mag: 7,  mags: 4, spread: 0.003, pellets: 1, range: 95, col: "#c084fc", recoil: 0.28, pierce: true },
    { id: "svd",     name: "Dragunov SVD-M",    cls: "sniper",   cal: "7.62x54R",    dmg: 92, cd: 0.28, mag: 10, mags: 4, spread: 0.008, pellets: 1, range: 86, col: "#818cf8", recoil: 0.18 },
    { id: "deagle",  name: "Desert Eagle .50",  cls: "pistol",   cal: ".50 AE",      dmg: 72, cd: 0.24, mag: 8,  mags: 5, spread: 0.014, pellets: 1, range: 54, col: "#e2e8f0", recoil: 0.20 },
    { id: "vector",  name: "Vector .45 Metr.",  cls: "smg",      cal: ".45 ACP+",    dmg: 28, cd: 0.064,mag: 36, mags: 5, spread: 0.034, pellets: 1, range: 48, col: "#06b6d4", recoil: 0.08 },
    { id: "m32",     name: "M32 Lanzagranadas", cls: "launcher", cal: "40mm HE",     dmg: 145,cd: 0.62, mag: 6,  mags: 3, spread: 0.018, pellets: 1, range: 52, col: "#ef4444", recoil: 0.26, blast: 5.8 },
    { id: "rpg7",    name: "RPG-7 Demolición",  cls: "launcher", cal: "85mm HEAT",   dmg: 240,cd: 1.05, mag: 1,  mags: 4, spread: 0.010, pellets: 1, range: 64, col: "#f97316", recoil: 0.34, blast: 7.4 },
    { id: "minigun", name: "Minigun M134",      cls: "minigun",  cal: "7.62 Rot.",   dmg: 26, cd: 0.050,mag: 80, mags: 3, spread: 0.048, pellets: 1, range: 58, col: "#facc15", recoil: 0.07 }
  ];

  // ==================== 3. ESTILOS Y DOM INYECTADO ====================
  function injectUI() {
    if (document.getElementById("beedrhokp-ui-root")) return;
    const style = document.createElement("style");
    style.id = "beedrhokp-css";
    style.textContent = `
      #beedrhokp-hud {
        position: fixed; top: 8px; left: 50%; transform: translateX(-50%);
        z-index: 62; max-width: min(360px, 46vw); padding: 4px 12px;
        border-radius: 12px; background: rgba(7, 11, 24, 0.86);
        border: 1.5px solid rgba(56, 189, 248, 0.72);
        box-shadow: 0 4px 18px rgba(0, 0, 0, 0.52);
        color: #f8fafc; text-align: center; pointer-events: none; user-select: none;
        backdrop-filter: blur(8px);
      }
      #beedrhokp-hud.hidden { display: none !important; }
      #bd-badge { font-size: 10px; font-weight: 900; letter-spacing: 0.12em; color: #38bdf8; text-transform: uppercase; }
      #bd-obj { font-size: 12px; font-weight: 800; color: #ffffff; margin-top: 2px; }
      #bd-sub { font-size: 10.5px; font-weight: 800; color: #facc15; margin-top: 2px; }
      #bd-sub.hidden { display: none !important; }

      #thrax-lv1-nv-overlay {
        position: fixed; inset: 0; z-index: 44; pointer-events: none;
        background: radial-gradient(circle, rgba(34,197,94,0.12) 45%, rgba(2,44,34,0.58) 100%);
        box-shadow: inset 0 0 80px rgba(34,197,94,0.42);
      }
      #thrax-lv1-nv-overlay.hidden { display: none !important; }

      #thrax-global-combat-btns {
        position: fixed; right: 12px; bottom: 124px; z-index: 58;
        display: grid; grid-template-columns: repeat(3, auto); justify-items: end; gap: 5px;
        pointer-events: none; user-select: none;
      }
      @media (max-height: 540px) {
        #thrax-global-combat-btns { bottom: 112px; right: 10px; gap: 4px; }
        #thrax-global-combat-btns .thrax-act-btn { min-width: 44px; height: 26px; padding: 0 7px; font-size: 10px; border-radius: 8px; }
        #beedrhokp-gear-top { top: 48px; right: 132px; }
        #beedrhokp-gear-top .bd-gear-btn { padding: 3px 7px; font-size: 10px; }
      }
      #thrax-global-combat-btns.hidden { display: none !important; }
      .thrax-act-btn {
        pointer-events: auto; touch-action: manipulation; min-width: 58px; height: 34px;
        padding: 0 10px; border-radius: 10px; background: rgba(15, 23, 42, 0.68);
        border: 1.5px solid rgba(56, 189, 248, 0.72); color: #f8fafc;
        font-family: ui-monospace, Menlo, monospace; font-size: 11px; font-weight: 900;
        display: inline-flex; align-items: center; justify-content: center; gap: 4px; cursor: pointer;
      }
      .thrax-act-btn:active { transform: scale(0.92); }
      .thrax-act-btn.t-gren { border-color: #f97316; color: #ffedd5; }
      .thrax-act-btn.t-emp  { border-color: #38bdf8; color: #e0f2fe; }
      .thrax-act-btn.t-smk  { border-color: #94a3b8; color: #e2e8f0; }

      #beedrhokp-gear-top {
        position: fixed; right: 138px; top: 52px; z-index: 56;
        display: flex; flex-direction: row; gap: 5px;
      }
      #beedrhokp-gear-top.hidden { display: none !important; }
      .bd-gear-btn {
        padding: 5px 10px; border-radius: 10px; background: rgba(9,14,28,0.82);
        border: 1.5px solid rgba(148,163,184,0.52); color: #e2e8f0;
        font-size: 11px; font-weight: 900; cursor: pointer;
      }
      .bd-gear-btn.is-on { background: rgba(34,197,94,0.38); border-color: #4ade80; color: #dcfce7; }

      /* Modales: Selector 7 Capítulos + Arsenal 15 Armas + Cinemática */
      .bd-modal-bg {
        position: fixed; inset: 0; z-index: 140; background: rgba(4,8,18,0.90);
        backdrop-filter: blur(8px); display: flex; align-items: center; justify-content: center;
        padding: 12px; user-select: none;
      }
      .bd-modal-bg.hidden { display: none !important; }
      .bd-panel {
        width: 100%; max-width: 820px; max-height: 88vh; display: flex; flex-direction: column;
        border-radius: 18px; background: linear-gradient(180deg, #0b1222 0%, #070b16 100%);
        border: 1.5px solid rgba(56,189,248,0.68); box-shadow: 0 0 48px rgba(0,0,0,0.88);
        overflow: hidden; color: #f8fafc;
      }
      .bd-ch-grid {
        display: grid; grid-template-columns: repeat(auto-fill, minmax(245px, 1fr));
        gap: 10px; padding: 14px; overflow-y: auto;
      }
      .bd-ch-card {
        padding: 12px; border-radius: 14px; background: rgba(15,23,42,0.90);
        border: 1.5px solid rgba(56,189,248,0.45); display: flex; flex-direction: column;
        gap: 6px; transition: transform 0.1s ease, border-color 0.15s ease;
      }
      .bd-ch-card.is-open { cursor: pointer; }
      .bd-ch-card.is-open:hover { transform: translateY(-2px); border-color: #38bdf8; }
      .bd-ch-card.is-locked { opacity: 0.48; border-color: rgba(71,85,105,0.45); cursor: not-allowed; }
      .bd-ars-card {
        padding: 9px; border-radius: 12px; background: rgba(15,23,42,0.90);
        border: 1.5px solid rgba(71,85,105,0.6); cursor: pointer; display: flex; flex-direction: column; gap: 4px;
      }
      .bd-ars-card.is-picked { border-color: #facc15; background: rgba(161,98,7,0.28); }

      #beedrhokp-cutscene {
        position: fixed; inset: 0; z-index: 150; background: #03060f;
        display: flex; flex-direction: column; align-items: center; justify-content: center;
        padding: 24px; text-align: center; color: #f8fafc;
        opacity: 0; pointer-events: none; transition: opacity 0.85s ease;
      }
      #beedrhokp-cutscene.is-show { opacity: 1; pointer-events: auto; }

      .bd-scenario-disabled {
        opacity: 0.42 !important; filter: grayscale(0.75) !important;
        pointer-events: none !important; position: relative !important;
      }
      body.thrax-kf-lv1-active #hud-tower-banner,
      body.thrax-kf-lv1-active #hud-combat-stats { display: none !important; }
      #bd-aim-card {
        position: fixed; left: 50%; bottom: 158px; transform: translateX(-50%);
        z-index: 68; min-width: 245px; max-width: min(330px, 86vw);
        padding: 9px 13px; background: rgba(7, 12, 24, 0.92);
        border: 1px solid rgba(148, 163, 184, 0.35); border-left: 3px solid #f97316;
        box-shadow: 0 10px 28px rgba(0, 0, 0, 0.68); backdrop-filter: blur(8px);
        color: #f8fafc; user-select: none;
        clip-path: polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 0 100%);
      }
      #bd-aim-card.hidden { display: none !important; }
      .bd-aim-tag {
        font-family: ui-monospace, Menlo, monospace; font-size: 9.5px;
        font-weight: 900; letter-spacing: 0.14em; text-transform: uppercase;
      }
      .bd-aim-btn {
        margin-top: 7px; width: 100%; padding: 6px 10px; border: none;
        background: linear-gradient(95deg, #ea580c, #f59e0b); color: #090d16;
        font-family: ui-monospace, Menlo, monospace; font-size: 11px; font-weight: 900;
        letter-spacing: 0.08em; text-transform: uppercase; cursor: pointer;
        touch-action: manipulation;
      }
      .bd-aim-btn:active { transform: scale(0.97); }
      .bd-scen-corp-wrap {
        width: 100%; max-width: 680px; margin: 0 auto;
        background: linear-gradient(180deg, #0b1120 0%, #060912 100%);
        border: 1px solid rgba(148, 163, 184, 0.25);
        box-shadow: 0 24px 64px rgba(0, 0, 0, 0.85); color: #f8fafc; overflow: hidden;
      }
      .bd-scen-hero {
        position: relative; padding: 20px 22px; cursor: pointer;
        background: linear-gradient(125deg, rgba(15, 23, 42, 0.96) 0%, rgba(124, 45, 18, 0.34) 100%);
        border: 1.5px solid rgba(249, 115, 22, 0.72);
        transition: border-color 0.16s ease, transform 0.12s ease, box-shadow 0.16s ease;
      }
      .bd-scen-hero:hover {
        border-color: #facc15; transform: translateY(-2px);
        box-shadow: 0 12px 32px rgba(234, 88, 12, 0.28);
      }
      .bd-scen-cta {
        display: inline-flex; align-items: center; gap: 8px; padding: 10px 18px;
        background: linear-gradient(95deg, #dc2626, #ea580c, #f59e0b); color: #ffffff;
        font-size: 12px; font-weight: 900; letter-spacing: 0.12em; text-transform: uppercase;
        clip-path: polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 10px 100%, 0 calc(100% - 10px));
      }
      body.thrax-kf-lv1-active #interact-prompt { bottom: 138px !important; z-index: 66 !important; }
      #bd-hitmarker {
        position: fixed; left: 50%; top: 50%; width: 26px; height: 26px;
        transform: translate(-50%, -50%) scale(0.85); z-index: 74;
        pointer-events: none; opacity: 0; transition: opacity 0.08s ease, transform 0.08s ease;
      }
      #bd-hitmarker.is-hit { opacity: 1; transform: translate(-50%, -50%) scale(1.1); }
      #bd-hitmarker::before, #bd-hitmarker::after {
        content: ""; position: absolute; left: 50%; top: 50%;
        width: 22px; height: 2.5px; border-radius: 2px; background: #ffffff;
        box-shadow: 0 0 6px rgba(0,0,0,0.85);
      }
      #bd-hitmarker::before { transform: translate(-50%, -50%) rotate(45deg); }
      #bd-hitmarker::after  { transform: translate(-50%, -50%) rotate(-45deg); }
      #bd-hitmarker.is-head::before, #bd-hitmarker.is-head::after {
        background: #ef4444; box-shadow: 0 0 10px rgba(239,68,68,0.95);
      }
    `;
    document.head.appendChild(style);

    const root = document.createElement("div");
    root.id = "beedrhokp-ui-root";
    root.innerHTML = `
      <div id="beedrhokp-hud" class="hidden">
        <div id="bd-badge">BEEDRHOKP · CAPÍTULO 1</div>
        <div id="bd-obj">Equipa tu arsenal y desciende por el edificio.</div>
        <div id="bd-sub" class="hidden"></div>
      </div>
      <div id="thrax-lv1-nv-overlay" class="hidden"></div>
      <div id="bd-hitmarker"></div>
      <div id="bd-aim-card" class="hidden">
        <div class="flex items-center justify-between gap-2">
          <span id="bd-aim-tag" class="bd-aim-tag text-amber-400">ARMA TÁCTICA</span>
          <span id="bd-aim-meta" class="text-[10px] font-mono text-slate-300">7.62 NATO</span>
        </div>
        <div id="bd-aim-name" class="text-sm font-black text-white mt-0.5">SCAR-H Mk17</div>
        <div id="bd-aim-stats" class="text-[11px] text-slate-300 mt-0.5">Daño 48 · Cargador 24</div>
        <button id="bd-aim-action" type="button" class="bd-aim-btn">[E] / [T] EQUIPAR</button>
      </div>
      <div id="beedrhokp-gear-top" class="hidden">
        <button id="bd-btn-flash" type="button" class="bd-gear-btn">🔦 [F]</button>
        <button id="bd-btn-nv" type="button" class="bd-gear-btn">🥽 NV [N]</button>
      </div>
      <div id="thrax-global-combat-btns" class="hidden">
        <button id="bd-btn-gren" type="button" class="thrax-act-btn t-gren" title="Granada [G]">💣 G ×3</button>
        <button id="bd-btn-emp"  type="button" class="thrax-act-btn t-emp"  title="Bomba Eléctrica [V]">⚡ V ×3</button>
        <button id="bd-btn-smk"  type="button" class="thrax-act-btn t-smk"  title="Bomba de Humo [X]">💨 X ×3</button>
        <button id="bd-btn-rel"  type="button" class="thrax-act-btn"        title="Recargar [R]">↻ R</button>
      </div>

      <!-- Selector de 7 Capítulos de BEEDRHOKP -->
      <div id="modal-beedrhokp-chapters" class="bd-modal-bg hidden">
        <div class="bd-panel">
          <div class="px-5 py-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between gap-3 flex-wrap">
            <div>
              <div class="text-[11px] font-extrabold uppercase tracking-widest text-sky-400">KILL FLAKO · CAMPAÑA OFICIAL</div>
              <h2 class="text-xl font-black text-white">BEEDRHOKP · 7 CAPÍTULOS</h2>
            </div>
            <button id="bd-ch-close" type="button" class="px-3.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-extrabold cursor-pointer">✕ Cerrar</button>
          </div>
          <div class="px-5 py-2 bg-slate-900/70 border-b border-slate-800 text-xs text-slate-300">
            Escuadrón de <b class="text-sky-300">5 sobrevivientes</b> (bots competitivos llenan espacios vacíos) · Completa cada capítulo para desbloquear el siguiente.
          </div>
          <div id="bd-ch-grid" class="bd-ch-grid"></div>
        </div>
      </div>

      <!-- Modal Mesa de Arsenal (15 armas alto calibre max 2 + arrojadizos + botiquín) -->
      <div id="modal-bd-arsenal" class="bd-modal-bg hidden">
        <div class="bd-panel" style="border-color:rgba(250,204,21,0.68);">
          <div class="px-4 py-3 bg-slate-950 border-b border-slate-800 flex items-center justify-between gap-2 flex-wrap">
            <div>
              <div class="text-[10px] font-extrabold uppercase tracking-widest text-amber-400">MESA DE ARSENAL · BEEDRHOKP</div>
              <h2 class="text-base font-extrabold text-white">15 Armas + Arrojadizos + Botiquín <span id="bd-ars-cnt" class="ml-1 px-2 py-0.5 rounded-full bg-amber-500/20 border border-amber-400/70 text-amber-300 text-xs">2 / 2</span></h2>
            </div>
            <div class="flex items-center gap-2">
              <button id="bd-ars-refill" type="button" class="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-extrabold cursor-pointer">📦 Recargar Todo</button>
              <button id="bd-ars-ok" type="button" class="px-4 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-extrabold cursor-pointer">✓ Equipar y Combatir</button>
            </div>
          </div>
          <div class="px-4 py-2 bg-slate-900/70 border-b border-slate-800 text-[11px] text-slate-300">
            Elige hasta <b class="text-amber-300">2 armas</b> · <b class="text-orange-300">[G]</b> Granada · <b class="text-sky-300">[V]</b> Bomba Eléctrica · <b class="text-slate-200">[X]</b> Humo · <b class="text-emerald-300">[H]</b> Botiquín (Clic Der = curarte, Clic Izq = curar compañero) · <b class="text-sky-300">[R]</b> Recargar.
          </div>
          <div id="bd-ars-grid" class="bd-ch-grid"></div>
        </div>
      </div>

      <!-- Pantalla Cinemática / Transición entre Capítulos -->
      <div id="beedrhokp-cutscene">
        <div id="bd-cut-tag" class="text-xs font-extrabold tracking-widest uppercase text-sky-400 mb-2">BEEDRHOKP</div>
        <h2 id="bd-cut-title" class="text-3xl font-black text-white mb-3">CAPÍTULO COMPLETADO</h2>
        <p id="bd-cut-desc" class="max-w-xl text-sm text-slate-300 mb-6"></p>
        <div id="bd-cut-btns" class="flex items-center justify-center gap-3 flex-wrap"></div>
      </div>
    `;
    document.body.appendChild(root);
  }

  // ==================== 4. HELPERS DEL MOTOR Y AUDIO ====================
  const E = () => window.__flakoEngine || {};
  const gSt = () => (E().getState ? E().getState() : (typeof state !== "undefined" ? state : null));
  const gWorld = () => (E().getWorldGroup ? E().getWorldGroup() : (typeof worldGroup !== "undefined" ? worldGroup : null));
  const gCam = () => (E().getCamera ? E().getCamera() : (typeof camera !== "undefined" ? camera : null));
  const gScene = () => (E().getScene ? E().getScene() : (typeof scene !== "undefined" ? scene : null));
  const gToast = (m, ms) => { if (E().showToast) E().showToast(m, ms); };

  function getUnlockedMax() {
    try { return Math.max(1, Math.min(7, parseInt(localStorage.getItem(PROG_KEY) || "1", 10) || 1)); }
    catch (_) { return 1; }
  }
  function unlockChapter(ch) {
    const cur = getUnlockedMax();
    if (ch > cur && ch <= 7) {
      try { localStorage.setItem(PROG_KEY, String(ch)); } catch (_) {}
    }
  }
  function hasNightVisorOwned() {
    try {
      const b = JSON.parse(localStorage.getItem(BANK_KEY) || "{}");
      return !!(b.hasNightVisor || (Array.isArray(b.ownedWeapons) && b.ownedWeapons.includes("night_visor")));
    } catch (_) { return false; }
  }
  function addBankCoins(amt) {
    try {
      const b = JSON.parse(localStorage.getItem(BANK_KEY) || "{}");
      b.coins = Math.floor((b.coins || 0) + amt);
      localStorage.setItem(BANK_KEY, JSON.stringify(b));
    } catch (_) {}
  }

  let aCtx = null;
  function playSfx(kind) {
    try {
      if (!aCtx) { const AC = window.AudioContext || window.webkitAudioContext; if (AC) aCtx = new AC(); }
      if (!aCtx) return;
      if (aCtx.state === "suspended") aCtx.resume();
      const now = aCtx.currentTime;
      const osc = aCtx.createOscillator(), g = aCtx.createGain();
      if (kind === "reload") {
        osc.type = "triangle"; osc.frequency.setValueAtTime(620, now); osc.frequency.exponentialRampToValueAtTime(240, now + 0.09);
        g.gain.setValueAtTime(0.16, now); g.gain.exponentialRampToValueAtTime(0.001, now + 0.10);
      } else if (kind === "emp") {
        osc.type = "sawtooth"; osc.frequency.setValueAtTime(980, now); osc.frequency.exponentialRampToValueAtTime(110, now + 0.35);
        g.gain.setValueAtTime(0.22, now); g.gain.exponentialRampToValueAtTime(0.001, now + 0.36);
      } else if (kind === "glass") {
        osc.type = "square"; osc.frequency.setValueAtTime(1800, now); osc.frequency.exponentialRampToValueAtTime(420, now + 0.18);
        g.gain.setValueAtTime(0.22, now); g.gain.exponentialRampToValueAtTime(0.001, now + 0.20);
      } else if (kind === "lmg" || kind === "smg" || kind === "minigun") {
        osc.type = "sawtooth"; osc.frequency.setValueAtTime(210, now); osc.frequency.exponentialRampToValueAtTime(60, now + 0.065);
        g.gain.setValueAtTime(0.20, now); g.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
      } else {
        osc.type = "triangle"; osc.frequency.setValueAtTime(kind === "shotgun" || kind === "launcher" ? 135 : 260, now);
        osc.frequency.exponentialRampToValueAtTime(38, now + 0.14);
        g.gain.setValueAtTime(0.24, now); g.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
      }
      osc.connect(g); g.connect(aCtx.destination);
      osc.start(now); osc.stop(now + 0.38);
    } catch (_) {}
  }

  function getGunSVG(cls, col) {
    const c = col || "#38bdf8";
    if (cls === "shotgun") return `<svg viewBox="0 0 54 22" class="w-11 h-5"><path d="M3 16 L12 10 H48 V13 H22 L14 17 Z" fill="#e2e8f0"/><rect x="24" y="13" width="14" height="3.2" rx="1" fill="${c}"/></svg>`;
    if (cls === "sniper") return `<svg viewBox="0 0 54 22" class="w-11 h-5"><path d="M2 15 L12 11 H51 V13 H20 L11 17 Z" fill="#e2e8f0"/><rect x="19" y="6" width="13" height="3.2" rx="1" fill="${c}"/></svg>`;
    if (cls === "lmg" || cls === "minigun" || cls === "smg") return `<svg viewBox="0 0 54 22" class="w-11 h-5"><rect x="4" y="9" width="44" height="5" rx="1.5" fill="#e2e8f0"/><rect x="20" y="14" width="12" height="6" rx="1.5" fill="${c}"/></svg>`;
    if (cls === "launcher") return `<svg viewBox="0 0 54 22" class="w-11 h-5"><rect x="4" y="8" width="40" height="6.5" rx="2" fill="#cbd5e1"/><polygon points="44,7 52,11.2 44,15.5" fill="${c}"/></svg>`;
    return `<svg viewBox="0 0 54 22" class="w-11 h-5"><path d="M3 16 L12 10 H47 V13 H24 L21 19 H17 L18 13 H12 L6 17 Z" fill="#e2e8f0"/><rect x="23" y="13" width="4.5" height="6.5" rx="1" fill="${c}"/></svg>`;
  }
  const prevSvgFn = window.FlakoWeaponSVG;
  window.FlakoWeaponSVG = function (idx, active, unlocked, wObj) {
    if (wObj && wObj.kfArsenalId) return getGunSVG(wObj.kfCls, active ? wObj.kfColor : "#94a3b8");
    return prevSvgFn ? prevSvgFn(idx, active, unlocked, wObj) : "";
  };

  // ==================== 5. ESTADO DE LA CAMPAÑA ====================
  const M = {
    active: false,
    chapter: 1,
    halfX: 20, halfZ: 15,
    floors: [0],
    stairs: [],
    colliders: [],
    tripProps: [],
    interactables: [], worldPickups: [], aimedPickup: null,
    enemies: [],
    allies: [],
    pendingQueue: [], spawnGates: [], queueTimer: 0, graceT: 0,
    enemyShots: [],
    enemyProjs: [],
    enemyGrenades: [],
    playerThrowables: [],
    smokeClouds: [],
    empZones: [],
    tracers: [],
    windParticles: [],
    pickedIds: ["scarh", "m249"],
    throwCounts: { gren: 3, emp: 3, smoke: 3 },
    savedBaseWeapons: null,
    savedBg: null, savedFog: null,
    flashlightOn: false, nightVisionOn: false, isDarkChapter: false,
    flashLightObj: null, flashTargetObj: null,
    ambientLightObj: null, dirLightObj: null,
    stumbleT: 0, tripCd: 0,
    phase: 0,
    flags: {},
    shelterDoors: null,
    sentinel: null,
    finished: false
  };

  // Geometrías orgánicas articuladas compartidas (fluidez a 60 FPS)
  const GEO = {
    head:     new THREE.SphereGeometry(0.235, 14, 12),
    neck:     new THREE.CylinderGeometry(0.085, 0.105, 0.14, 10),
    chest:    new THREE.CylinderGeometry(0.28, 0.22, 0.56, 12),
    pelvis:   new THREE.CylinderGeometry(0.22, 0.20, 0.22, 10),
    jointLg:  new THREE.SphereGeometry(0.11, 10, 8),
    jointSm:  new THREE.SphereGeometry(0.075, 8, 8),
    upperArm: new THREE.CylinderGeometry(0.086, 0.072, 0.34, 10),
    foreArm:  new THREE.CylinderGeometry(0.070, 0.058, 0.32, 10),
    hand:     new THREE.SphereGeometry(0.064, 8, 8),
    thigh:    new THREE.CylinderGeometry(0.112, 0.090, 0.42, 10),
    shin:     new THREE.CylinderGeometry(0.085, 0.068, 0.40, 10),
    boot:     new THREE.BoxGeometry(0.16, 0.12, 0.28),
    toe:      new THREE.SphereGeometry(0.08, 8, 6),
    hairCap:  new THREE.SphereGeometry(0.252, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.62),
    helmDome: new THREE.SphereGeometry(0.265, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.56),
    eyeWhite: new THREE.SphereGeometry(0.044, 8, 6),
    pupil:    new THREE.SphereGeometry(0.025, 6, 6),
    vest:     new THREE.CylinderGeometry(0.305, 0.255, 0.46, 12),
    pack:     new THREE.BoxGeometry(0.36, 0.44, 0.20),
    gun:      new THREE.BoxGeometry(0.11, 0.15, 0.72),
    barrel:   new THREE.CylinderGeometry(0.028, 0.028, 0.48, 8),
    shot:     new THREE.SphereGeometry(0.10, 6, 6),
    spark:    new THREE.SphereGeometry(0.065, 5, 5),
    rock:     new THREE.DodecahedronGeometry(0.50, 0),
    casing:   new THREE.CylinderGeometry(0.018, 0.018, 0.088, 6),
    decal:    new THREE.PlaneGeometry(1, 1)
  };

  function makeTileTex(c1, c2, grout, rx, ry) {
    const c = document.createElement("canvas"); c.width = 32; c.height = 32;
    const x = c.getContext("2d");
    x.fillStyle = c1; x.fillRect(0, 0, 32, 32);
    x.fillStyle = c2; x.fillRect(0, 0, 16, 16); x.fillRect(16, 16, 16, 16);
    x.fillStyle = grout; x.fillRect(0, 0, 32, 1); x.fillRect(0, 16, 32, 1); x.fillRect(0, 0, 1, 32); x.fillRect(16, 0, 1, 32);
    const t = new THREE.CanvasTexture(c);
    t.magFilter = THREE.NearestFilter; t.minFilter = THREE.NearestFilter;
    t.wrapS = THREE.RepeatWrapping; t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(rx || 12, ry || 10);
    return t;
  }

  function makeFaceTex(kind, eyeCol) {
    const c = document.createElement("canvas"); c.width = 64; c.height = 64;
    const x = c.getContext("2d");
    if (kind === "merc") {
      x.fillStyle = "#18181b"; x.fillRect(0, 0, 64, 64);
      x.fillStyle = "#090d16"; x.fillRect(6, 15, 52, 18);
      x.fillStyle = eyeCol || "#f97316"; x.fillRect(11, 19, 17, 9); x.fillRect(36, 19, 17, 9);
      x.fillStyle = "#ffffff"; x.fillRect(14, 21, 4, 3); x.fillRect(39, 21, 4, 3);
    } else if (kind === "zombie") {
      x.fillStyle = "#4d7c0f"; x.fillRect(0, 0, 64, 64);
      x.fillStyle = "#111827"; x.fillRect(11, 18, 15, 11); x.fillRect(38, 18, 15, 11);
      x.fillStyle = eyeCol || "#ef4444"; x.fillRect(15, 21, 7, 6); x.fillRect(42, 21, 7, 6);
      x.fillStyle = "#7f1d1d"; x.fillRect(16, 42, 32, 11);
    } else {
      x.fillStyle = "#f2c6a0"; x.fillRect(0, 0, 64, 64);
      x.fillStyle = "#1e293b"; x.fillRect(11, 15, 15, 4); x.fillRect(38, 15, 15, 4);
      x.fillStyle = "#ffffff"; x.fillRect(12, 21, 13, 10); x.fillRect(39, 21, 13, 10);
      x.fillStyle = eyeCol || "#0284c7"; x.fillRect(16, 22, 7, 8); x.fillRect(43, 22, 7, 8);
      x.fillStyle = "#0f172a"; x.fillRect(18, 24, 3, 4); x.fillRect(45, 24, 3, 4);
      x.fillStyle = "#9a3412"; x.fillRect(23, 46, 18, 4);
    }
    const t = new THREE.CanvasTexture(c);
    t.magFilter = THREE.NearestFilter; t.minFilter = THREE.NearestFilter;
    return t;
  }

  // ==================== 6. COLISIONES, LOS Y NAVEGACIÓN ====================
  function addCol(floorY, cx, cz, w, d, h) {
    M.colliders.push({
      y: floorY,
      h: h || 2.75,
      xMin: cx - w * 0.5, xMax: cx + w * 0.5,
      zMin: cz - d * 0.5, zMax: cz + d * 0.5
    });
  }
  function resolveCols(pos, radius) {
    for (let i = 0; i < M.colliders.length; i++) {
      const c = M.colliders[i];
      if (pos.y < c.y - 0.5 || pos.y >= c.y + (c.h || 2.75) - 0.15) continue;
      const a = c.xMin - radius, b = c.xMax + radius, d0 = c.zMin - radius, d1 = c.zMax + radius;
      if (pos.x > a && pos.x < b && pos.z > d0 && pos.z < d1) {
        const m = Math.min(pos.x - a, b - pos.x, pos.z - d0, d1 - pos.z);
        if (m === pos.x - a) pos.x = a;
        else if (m === b - pos.x) pos.x = b;
        else if (m === pos.z - d0) pos.z = d0;
        else pos.z = d1;
      }
    }
  }
  function isBlocked3D(x, y, z, rad) {
    if (x < -M.halfX + 0.65 || x > M.halfX - 0.65 || z < -M.halfZ + 0.65 || z > M.halfZ - 0.65) return true;
    for (let i = 0; i < M.colliders.length; i++) {
      const c = M.colliders[i];
      const topY = c.y + (c.h || 2.75);
      if (y < c.y - 0.10 || y > topY - 0.04) continue;
      if (x > c.xMin - rad && x < c.xMax + rad && z > c.zMin - rad && z < c.zMax + rad) return true;
    }
    return false;
  }
  function isBlockedXZ(x, z, y, rad) {
    if (x < -M.halfX + 0.9 || x > M.halfX - 0.9 || z < -M.halfZ + 0.9 || z > M.halfZ - 0.9) return true;
    for (let i = 0; i < M.colliders.length; i++) {
      const c = M.colliders[i];
      const topY = c.y + (c.h || 2.75);
      if (y < c.y - 0.5 || y >= topY - 0.15) continue;
      if (x > c.xMin - rad && x < c.xMax + rad && z > c.zMin - rad && z < c.zMax + rad) return true;
    }
    return false;
  }
  function hasLOS(x1, z1, x2, z2, y1, y2) {
    const sy1 = (y1 || 0) + 1.42;
    const sy2 = (y2 != null ? y2 : (y1 || 0)) + 1.18;
    const midY = (sy1 + sy2) * 0.5;
    for (let s = 0; s < M.smokeClouds.length; s++) {
      const sm = M.smokeClouds[s];
      if (Math.abs((sm.y + 1.2) - midY) > 3.8) continue;
      const mx = (x1 + x2) * 0.5, mz = (z1 + z2) * 0.5;
      if (Math.hypot(sm.x - mx, sm.z - mz) < 4.4 || Math.hypot(sm.x - x2, sm.z - z2) < 3.6) return false;
    }
    const dist = Math.hypot(x2 - x1, z2 - z1);
    if (dist < 1.1) return true;
    const steps = Math.min(28, Math.max(4, Math.ceil(dist / 0.85)));
    for (let i = 1; i < steps; i++) {
      const t = i / steps;
      if (isBlocked3D(x1 + (x2 - x1) * t, sy1 + (sy2 - sy1) * t, z1 + (z2 - z1) * t, 0.05)) return false;
    }
    return true;
  }
  function steer(ent, dx, dz) {
    if (!isBlockedXZ(ent.pos.x + dx * 1.15, ent.pos.z + dz * 1.15, ent.pos.y, 0.42)) return [dx, dz];
    const base = Math.atan2(dz, dx), p = ent.avoidSign || 1;
    const offs = [0.65 * p, -0.65 * p, 1.25 * p, -1.25 * p, 1.9 * p];
    for (let i = 0; i < offs.length; i++) {
      const cx = Math.cos(base + offs[i]), cz = Math.sin(base + offs[i]);
      if (!isBlockedXZ(ent.pos.x + cx * 1.15, ent.pos.z + cz * 1.15, ent.pos.y, 0.40)) {
        ent.avoidSign = offs[i] >= 0 ? 1 : -1;
        return [cx, cz];
      }
    }
    return [-dz * p, dx * p];
  }
  function getSurfaceY(x, z, curY) {
    for (let i = 0; i < M.stairs.length; i++) {
      const s = M.stairs[i];
      if (s.locked) continue;
      if (x >= s.xMin && x <= s.xMax) {
        const zLo = Math.min(s.zStart, s.zEnd), zHi = Math.max(s.zStart, s.zEnd);
        if (z >= zLo - 0.8 && z <= zHi + 0.8) {
          const t = Math.max(0, Math.min(1, (z - s.zStart) / (s.zEnd - s.zStart)));
          const sy = s.yTop + (s.yBot - s.yTop) * t;
          if (Math.abs(curY - sy) <= 2.8) return sy;
        }
      }
    }
    let bestY = M.floors[0], bd = 999;
    for (let i = 0; i < M.floors.length; i++) {
      const d = Math.abs(curY - M.floors[i]);
      if (d < bd) { bd = d; bestY = M.floors[i]; }
    }
    return bestY;
  }

  // ==================== 7. CONSTRUCTORES 3D REUTILIZABLES ====================
  function addSlabWithHole(wg, y, mat, hole) {
    const t = 0.36, cy = y - t * 0.5;
    if (!hole) {
      const m = new THREE.Mesh(new THREE.BoxGeometry(M.halfX * 2, t, M.halfZ * 2), mat);
      m.position.set(0, cy, 0); wg.add(m); return;
    }
    const x0 = -M.halfX, x1 = M.halfX, z0 = -M.halfZ, z1 = M.halfZ;
    const hx0 = Math.max(x0, hole.xMin), hx1 = Math.min(x1, hole.xMax);
    const hz0 = Math.max(z0, Math.min(hole.zStart, hole.zEnd)), hz1 = Math.min(z1, Math.max(hole.zStart, hole.zEnd));
    const rect = (ax, bx, az, bz) => {
      if (bx - ax <= 0.15 || bz - az <= 0.15) return;
      const m = new THREE.Mesh(new THREE.BoxGeometry(bx - ax, t, bz - az), mat);
      m.position.set((ax + bx) * 0.5, cy, (az + bz) * 0.5); wg.add(m);
    };
    rect(x0, hx0, z0, z1); rect(hx1, x1, z0, z1); rect(hx0, hx1, z0, hz0); rect(hx0, hx1, hz1, z1);
  }

  function addStair(wg, cfg) {
    const cx = (cfg.xMin + cfg.xMax) * 0.5, w = cfg.xMax - cfg.xMin;
    const stepMat = new THREE.MeshStandardMaterial({ color: cfg.color || 0xe2e8f0, roughness: 0.55 });
    const railMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.45, metalness: 0.65 });
    const steps = 15;
    for (let i = 0; i < steps; i++) {
      const t = i / (steps - 1);
      const sm = new THREE.Mesh(new THREE.BoxGeometry(w - 0.25, 0.32, 0.90), stepMat);
      sm.position.set(cx, cfg.yTop + (cfg.yBot - cfg.yTop) * t - 0.14, cfg.zStart + (cfg.zEnd - cfg.zStart) * t);
      wg.add(sm);
    }
    [-w * 0.5 + 0.15, w * 0.5 - 0.15].forEach(ox => {
      const len = Math.hypot(cfg.zEnd - cfg.zStart, cfg.yTop - cfg.yBot);
      const r = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.9, len), railMat);
      r.position.set(cx + ox, (cfg.yTop + cfg.yBot) * 0.5 + 0.55, (cfg.zStart + cfg.zEnd) * 0.5);
      r.rotation.x = Math.atan2(cfg.yTop - cfg.yBot, cfg.zEnd - cfg.zStart);
      wg.add(r);
    });
    let gateMesh = null;
    if (cfg.locked) {
      gateMesh = new THREE.Mesh(new THREE.BoxGeometry(w, 3.6, 0.34), new THREE.MeshStandardMaterial({ color: 0x991b1b, roughness: 0.4, metalness: 0.7 }));
      gateMesh.position.set(cx, cfg.yTop + 1.8, cfg.zStart - 0.25);
      wg.add(gateMesh);
      cfg.gateMesh = gateMesh;
    }
    M.stairs.push(cfg);
  }

  function addBoxProp(wg, y, x, z, w, h, d, col, solid) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshStandardMaterial({ color: col, roughness: 0.72 }));
    m.position.set(x, y + h * 0.5, z);
    wg.add(m);
    if (solid) addCol(y, x, z, w, d, h);
    return m;
  }

  function makeSelectionRing(colHex, rad) {
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(rad * 0.78, rad, 24),
      new THREE.MeshBasicMaterial({ color: colHex || 0xfacc15, transparent: true, opacity: 0.9, side: THREE.DoubleSide })
    );
    ring.rotation.x = -Math.PI / 2;
    ring.visible = false;
    return ring;
  }

  function make3DWeaponPickupMesh(cfg) {
    const g = new THREE.Group();
    const colHex = parseInt((cfg.col || "#38bdf8").replace("#", ""), 16) || 0x38bdf8;
    const gunM = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.34, metalness: 0.88 });
    const steelM = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.38, metalness: 0.80 });
    const accM = new THREE.MeshStandardMaterial({ color: colHex, roughness: 0.42, metalness: 0.55 });
    const isLong = (cfg.cls === "sniper" || cfg.cls === "lmg" || cfg.cls === "launcher" || cfg.cls === "minigun");

    const pad = new THREE.Mesh(new THREE.BoxGeometry(isLong ? 1.25 : 0.95, 0.05, 0.42), new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.6 }));
    const led = new THREE.Mesh(new THREE.BoxGeometry(isLong ? 1.27 : 0.97, 0.03, 0.05), new THREE.MeshBasicMaterial({ color: colHex }));
    led.position.set(0, 0.02, 0.20);

    const gunGrp = new THREE.Group();
    gunGrp.position.y = 0.16;
    const body = new THREE.Mesh(new THREE.BoxGeometry(isLong ? 0.92 : 0.64, 0.14, 0.11), gunM);
    const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, isLong ? 0.55 : 0.34, 8), steelM);
    barrel.rotation.z = Math.PI / 2; barrel.position.set(isLong ? 0.62 : 0.42, 0.02, 0);
    const stock = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.13, 0.09), steelM); stock.position.set(isLong ? -0.52 : -0.36, -0.02, 0);
    const mag = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.20, 0.08), accM); mag.position.set(0.05, -0.14, 0); mag.rotation.z = 0.18;
    const optic = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.24, 8), steelM); optic.rotation.z = Math.PI / 2; optic.position.set(0, 0.11, 0);
    gunGrp.add(body, barrel, stock, mag, optic);

    const selRing = makeSelectionRing(colHex, 0.68);
    selRing.position.y = 0.04;
    g.add(pad, led, gunGrp, selRing);
    g.userData.gunGrp = gunGrp;
    g.userData.selRing = selRing;
    return g;
  }

  function makeModernAmmoCrateMesh() {
    const g = new THREE.Group();
    const caseM = new THREE.MeshStandardMaterial({ color: 0x1f2937, roughness: 0.48, metalness: 0.65 });
    const lidM  = new THREE.MeshStandardMaterial({ color: 0x365314, roughness: 0.55, metalness: 0.35 });
    const brass = new THREE.MeshStandardMaterial({ color: 0xeab308, roughness: 0.28, metalness: 0.90 });

    const base = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.38, 0.58), caseM); base.position.y = 0.19;
    const lid  = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.08, 0.56), lidM); lid.position.set(0, 0.50, -0.22); lid.rotation.x = -0.68;
    const led  = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.045, 0.04), new THREE.MeshBasicMaterial({ color: 0xfacc15 })); led.position.set(0, 0.26, 0.30);
    g.add(base, lid, led);

    // Balas / cartuchos dorados visibles dentro de la caja moderna
    for (let i = -2; i <= 2; i++) {
      const rnd = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.22, 6), brass);
      rnd.position.set(i * 0.14, 0.42, 0.04);
      g.add(rnd);
    }
    const selRing = makeSelectionRing(0xfacc15, 0.72);
    selRing.position.y = 0.03;
    g.add(selRing);
    g.userData.selRing = selRing;
    return g;
  }

  function makeModernGrenadeCrateMesh(kind) {
    const g = new THREE.Group();
    const colHex = kind === "gren" ? 0xf97316 : (kind === "emp" ? 0x38bdf8 : 0xcbd5e1);
    const bodyM = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.42, metalness: 0.78 });
    const trimM = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.45, metalness: 0.72 });
    const orbM  = new THREE.MeshStandardMaterial({ color: colHex, roughness: 0.35, metalness: 0.45, emissive: colHex, emissiveIntensity: 0.28 });

    const base = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.34, 0.54), bodyM); base.position.y = 0.17;
    const ribL = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.38, 0.58), trimM); ribL.position.set(-0.36, 0.19, 0);
    const ribR = ribL.clone(); ribR.position.x = 0.36;
    const led  = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.05, 0.04), new THREE.MeshBasicMaterial({ color: colHex })); led.position.set(0, 0.22, 0.28);
    const lid  = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.06, 0.50), trimM); lid.position.set(0, 0.46, -0.22); lid.rotation.x = -0.78;
    g.add(base, ribL, ribR, led, lid);

    // 3 Granadas modernas visibles en el interior de la caja
    [-0.22, 0, 0.22].forEach(ox => {
      const gr = new THREE.Mesh(new THREE.SphereGeometry(0.095, 8, 8), orbM);
      gr.scale.set(0.88, 1.15, 0.88); gr.position.set(ox, 0.38, 0.02);
      const pin = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.06, 0.05), trimM); pin.position.set(ox, 0.49, 0.02);
      g.add(gr, pin);
    });
    const selRing = makeSelectionRing(colHex, 0.68);
    selRing.position.y = 0.03;
    g.add(selRing);
    g.userData.selRing = selRing;
    return g;
  }

  function spawnWorldPickup(opts) {
    const wg = gWorld(); if (!wg) return null;
    let mesh = null;
    if (opts.type === "weapon") {
      const cfg = ARSENAL_15.find(a => a.id === opts.weaponId) || ARSENAL_15[0];
      opts.cfg = cfg;
      mesh = make3DWeaponPickupMesh(cfg);
    } else if (opts.type === "ammo") {
      mesh = makeModernAmmoCrateMesh();
    } else if (opts.type === "grenade") {
      mesh = makeModernGrenadeCrateMesh(opts.grenKind || "gren");
    }
    if (!mesh) return null;
    mesh.position.set(opts.x, opts.y, opts.z);
    if (opts.rotY) mesh.rotation.y = opts.rotY;
    wg.add(mesh);
    const rec = Object.assign({
      id: "wp_" + Math.random().toString(36).slice(2, 8),
      type: opts.type, x: opts.x, y: opts.y, z: opts.z,
      floorY: opts.floorY != null ? opts.floorY : opts.y,
      mesh, active: true, unlimited: !!opts.unlimited,
      selRing: mesh.userData.selRing, gunGrp: mesh.userData.gunGrp
    }, opts);
    M.worldPickups.push(rec);
    return rec;
  }

  function updateAimedPickup(p, cam, elapsed) {
    const _stAim = gSt();
    if (!cam || !p || !_stAim || _stAim.mode !== "PLAYING" || _stAim.modalOpen) {
      M.aimedPickup = null;
      const _cHide = document.getElementById("bd-aim-card");
      if (_cHide) _cHide.classList.add("hidden");
      return;
    }
    const origin = new THREE.Vector3(), fwd = new THREE.Vector3();
    cam.getWorldPosition(origin); cam.getWorldDirection(fwd);

    let best = null, bestScore = 999;
    for (let i = 0; i < M.worldPickups.length; i++) {
      const pk = M.worldPickups[i];
      if (!pk.active) continue;
      if (pk.selRing) pk.selRing.visible = false;
      if (pk.gunGrp) pk.gunGrp.position.y = 0.17 + Math.sin(elapsed * 2.6 + i) * 0.035;
      if (Math.abs(pk.floorY - p.pos.y) > 2.8) continue;

      const distP = Math.hypot(pk.x - p.pos.x, pk.z - p.pos.z);
      if (distP > 5.8) continue;
      const toItem = new THREE.Vector3(pk.x - origin.x, (pk.y + 0.25) - origin.y, pk.z - origin.z);
      const len = toItem.length() || 0.001;
      const dot = toItem.divideScalar(len).dot(fwd);
      if (dot < 0.80 && !(distP < 2.2 && dot > 0.55)) continue;

      const score = (1 - dot) * 14 + distP * 0.45;
      if (score < bestScore) { bestScore = score; best = pk; }
    }

    M.aimedPickup = best;
    const card = document.getElementById("bd-aim-card");
    if (!best) {
      if (card) card.classList.add("hidden");
      return;
    }
    if (best.selRing) best.selRing.visible = true;
    if (!card) return;
    card.classList.remove("hidden");

    const tagEl = document.getElementById("bd-aim-tag");
    const metEl = document.getElementById("bd-aim-meta");
    const namEl = document.getElementById("bd-aim-name");
    const staEl = document.getElementById("bd-aim-stats");
    const btnEl = document.getElementById("bd-aim-action");

    if (best.type === "weapon" && best.cfg) {
      const c = best.cfg;
      card.style.borderLeftColor = c.col || "#f97316";
      if (tagEl) { tagEl.textContent = "ARMA DE ALTO CALIBRE"; tagEl.style.color = c.col || "#f59e0b"; }
      if (metEl) metEl.textContent = c.cal;
      if (namEl) namEl.textContent = c.name;
      if (staEl) staEl.textContent = "Daño " + c.dmg + (c.pellets > 1 ? "×" + c.pellets : "") + " · Carg. " + c.mag + " ×" + c.mags + " cart.";
      if (btnEl) btnEl.textContent = "[E] / [T] EQUIPAR ARMA";
    } else if (best.type === "ammo") {
      card.style.borderLeftColor = "#facc15";
      if (tagEl) { tagEl.textContent = "CAJA MODERNA DE MUNICIÓN"; tagEl.style.color = "#facc15"; }
      if (metEl) metEl.textContent = "BALAS Y CARTUCHOS";
      if (namEl) namEl.textContent = "Suministro de Munición Táctica";
      if (staEl) staEl.textContent = "Recarga al máximo las balas y cartuchos de tus armas";
      if (btnEl) btnEl.textContent = "[E] RECOGER MUNICIÓN";
    } else if (best.type === "grenade") {
      const gk = best.grenKind || "gren";
      const gCol = gk === "gren" ? "#f97316" : (gk === "emp" ? "#38bdf8" : "#cbd5e1");
      const gName = gk === "gren" ? "Granadas de Fragmentación [G]" : (gk === "emp" ? "Bombas Eléctricas EMP [V]" : "Bombas de Humo [X]");
      const gDesc = gk === "gren" ? "+2 granadas explosivas de alto impacto" : (gk === "emp" ? "+2 cargas EMP que paralizan enemigos" : "+2 granadas de humo táctico");
      card.style.borderLeftColor = gCol;
      if (tagEl) { tagEl.textContent = "CAJA MODERNA DE ARROJADIZOS"; tagEl.style.color = gCol; }
      if (metEl) metEl.textContent = "SUMINISTRO +2";
      if (namEl) namEl.textContent = gName;
      if (staEl) staEl.textContent = gDesc;
      if (btnEl) btnEl.textContent = "[E] RECOGER GRANADAS";
    }
  }

  function collectAimedPickup() {
    const pk = M.aimedPickup;
    const st = gSt(), wg = gWorld();
    const weps = E().getWeapons ? E().getWeapons() : null;
    if (!M.active || !pk || !pk.active || !st || !st.player) return false;

    if (pk.type === "weapon" && pk.cfg && weps) {
      const slotIdx = Math.min(Math.max(0, st.player.activeWeaponIdx || 0), 1);
      const oldW = weps[slotIdx];
      weps[slotIdx] = buildWeaponObj(pk.cfg, slotIdx + 1);
      M.pickedIds[slotIdx] = pk.cfg.id;
      M.flags.usedArsenalTable = true;
      playSfx("reload");
      if (E().renderWeaponsHUD) E().renderWeaponsHUD();
      gToast("🔫 Equipaste " + pk.cfg.name + " en Ranura [" + (slotIdx + 1) + "].", 2000);
      if (!pk.unlimited) {
        pk.active = false;
        try { if (wg) wg.remove(pk.mesh); } catch (_) {}
        if (oldW && oldW.kfCfg) {
          spawnWorldPickup({ type: "weapon", weaponId: oldW.kfCfg.id, x: pk.x, y: pk.y, z: pk.z, floorY: pk.floorY, unlimited: false });
        }
      }
      return true;
    }

    if (pk.type === "ammo") {
      if (weps) {
        weps.forEach(w => {
          if (w && w.kfCfg) {
            w.magAmmo = w.kfCfg.mag;
            w.reserveMags = Math.max(2, w.kfCfg.mags);
            w.reloadTimer = 0;
            w.ammo = w.magAmmo + w.reserveMags * w.magSize;
          }
        });
        if (E().renderWeaponsHUD) E().renderWeaponsHUD();
      }
      playSfx("reload");
      gToast("📦 Balas y cartuchos recargados al máximo.", 1900);
      if (!pk.unlimited) {
        pk.active = false;
        try { if (wg) wg.remove(pk.mesh); } catch (_) {}
      }
      return true;
    }

    if (pk.type === "grenade") {
      const gk = pk.grenKind || "gren";
      M.throwCounts[gk] = Math.min(6, (M.throwCounts[gk] || 0) + 2);
      updateThrowBtns();
      playSfx("reload");
      const nm = gk === "gren" ? "Granadas [G]" : (gk === "emp" ? "Bombas Eléctricas [V]" : "Bombas de Humo [X]");
      gToast("💣 +2 " + nm + " recogidas (Total: ×" + M.throwCounts[gk] + ").", 1900);
      if (!pk.unlimited) {
        pk.active = false;
        try { if (wg) wg.remove(pk.mesh); } catch (_) {}
      }
      return true;
    }
    return false;
  }

  function addArsenalStation(wg, y, x, z, label) {
    const g = new THREE.Group(); g.position.set(x, y, z);
    const steel = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.36, metalness: 0.85 });
    const trimM = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.42, metalness: 0.72 });
    const matP  = new THREE.MeshStandardMaterial({ color: 0x163024, roughness: 0.88 });
    const top   = new THREE.Mesh(new THREE.BoxGeometry(8.4, 0.18, 2.0), steel); top.position.y = 0.96;
    const pad   = new THREE.Mesh(new THREE.BoxGeometry(8.0, 0.04, 1.7), matP); pad.position.y = 1.07;
    const shelf = new THREE.Mesh(new THREE.BoxGeometry(8.1, 0.08, 1.7), trimM); shelf.position.y = 0.28;
    const hood  = new THREE.Mesh(new THREE.BoxGeometry(8.4, 0.12, 0.55), steel); hood.position.set(0, 2.45, -0.78);
    const led   = new THREE.Mesh(new THREE.BoxGeometry(7.8, 0.05, 0.10), new THREE.MeshBasicMaterial({ color: 0xfef08a })); led.position.set(0, 2.38, -0.68);
    [[-4.0, -0.88], [4.0, -0.88], [-4.0, 0.88], [4.0, 0.88]].forEach(([lx, lz]) => {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.96, 0.16), trimM); leg.position.set(lx, 0.48, lz); g.add(leg);
    });
    const l = new THREE.PointLight(0xfef08a, 1.9, 14); l.position.set(0, 2.25, 0.35);
    g.add(top, pad, shelf, hood, led, l);
    wg.add(g);
    addCol(y, x, z, 8.5, 2.1, 1.12);

    // 4 Armas 3D fisicas sobre la mesa seleccionables directamente al apuntar con el cursor
    const benchGuns = M.chapter >= 5
      ? ["scarh", "minigun", "barrett", "m32"]
      : ["scarh", "m249", "spas12", "barrett"];
    benchGuns.forEach((wid, idx) => {
      spawnWorldPickup({
        type: "weapon", weaponId: wid,
        x: x - 2.85 + idx * 1.90, y: y + 1.10, z: z + 0.15, floorY: y, unlimited: true
      });
    });

    // Cajas modernas de municion y granadas al costado de la mesa (seleccionables por cursor)
    spawnWorldPickup({ type: "ammo", x: x - 5.2, y: y, z: z + 0.2, floorY: y, unlimited: true });
    spawnWorldPickup({ type: "grenade", grenKind: "gren",  x: x + 5.1, y: y, z: z - 0.5, floorY: y, unlimited: true });
    spawnWorldPickup({ type: "grenade", grenKind: "emp",   x: x + 5.1, y: y, z: z + 0.5, floorY: y, unlimited: true });
    spawnWorldPickup({ type: "grenade", grenKind: "smoke", x: x + 6.2, y: y, z: z,       floorY: y, unlimited: true });

    // Terminal lateral para abrir el catalogo completo de 15 armas si desea cambiar otra
    M.interactables.push({ id: "arsenal_" + x + "_" + z, y, x: x - 4.0, z: z + 1.35, rad: 2.3, prompt: label || "Catálogo Completo (15 Armas) [E]", fn: openArsenalModal, active: true });
  }

  function addVehicleProp(wg, kind, y, x, z) {
    const g = new THREE.Group(); g.position.set(x, y, z);

    // Sombra de contacto suave debajo del vehiculo
    const shCanvas = document.createElement("canvas"); shCanvas.width = 64; shCanvas.height = 64;
    const sx = shCanvas.getContext("2d");
    const sg = sx.createRadialGradient(32, 32, 8, 32, 32, 30);
    sg.addColorStop(0, "rgba(0,0,0,0.68)"); sg.addColorStop(1, "rgba(0,0,0,0)");
    sx.fillStyle = sg; sx.fillRect(0, 0, 64, 64);
    const shMat = new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(shCanvas), transparent: true, depthWrite: false });
    const shPlane = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 7.2), shMat);
    shPlane.rotation.x = -Math.PI / 2; shPlane.position.y = 0.03;
    g.add(shPlane);

    if (kind === "truck") {
      const paintM  = new THREE.MeshStandardMaterial({ color: 0x1e3a5f, roughness: 0.32, metalness: 0.62 });
      const trimM   = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.68, metalness: 0.45 });
      const chromeM = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.22, metalness: 0.92 });
      const glassM  = new THREE.MeshStandardMaterial({ color: 0x0b172a, roughness: 0.10, metalness: 0.85, transparent: true, opacity: 0.86 });
      const tireM   = new THREE.MeshStandardMaterial({ color: 0x090b10, roughness: 0.90 });
      const bedM    = new THREE.MeshStandardMaterial({ color: 0x1f2937, roughness: 0.85 });

      // Chasis y guardabarros bajos
      const chassis = new THREE.Mesh(new THREE.BoxGeometry(2.46, 0.46, 5.55), trimM); chassis.position.set(0, 0.62, 0.15);
      // Capo delantero esculpido + parrilla + parachoques de acero
      const hood = new THREE.Mesh(new THREE.BoxGeometry(2.38, 0.62, 1.85), paintM); hood.position.set(0, 1.06, -1.68);
      const grille = new THREE.Mesh(new THREE.BoxGeometry(1.52, 0.42, 0.10), trimM); grille.position.set(0, 1.00, -2.61);
      for (let gi = -2; gi <= 2; gi++) {
        const bar = new THREE.Mesh(new THREE.BoxGeometry(1.44, 0.04, 0.12), chromeM);
        bar.position.set(0, 0.88 + (gi + 2) * 0.065, -2.62); g.add(bar);
      }
      const bumpF = new THREE.Mesh(new THREE.BoxGeometry(2.58, 0.28, 0.30), trimM); bumpF.position.set(0, 0.56, -2.68);
      const bumpR = new THREE.Mesh(new THREE.BoxGeometry(2.58, 0.28, 0.26), trimM); bumpR.position.set(0, 0.58,  2.98);
      const bullbar = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.36, 0.10), chromeM); bullbar.position.set(0, 0.86, -2.76);

      // Cabina con pilares, techo y ventanillas polarizadas
      const cabLow = new THREE.Mesh(new THREE.BoxGeometry(2.42, 0.72, 2.05), paintM); cabLow.position.set(0, 1.12, -0.05);
      const cabTop = new THREE.Mesh(new THREE.BoxGeometry(2.26, 0.74, 1.80), glassM); cabTop.position.set(0, 1.82, 0.02);
      const roof   = new THREE.Mesh(new THREE.BoxGeometry(2.32, 0.12, 1.88), paintM); roof.position.set(0, 2.21, 0.02);
      // Parabrisas inclinado y espejos retrovisores
      const wind = new THREE.Mesh(new THREE.BoxGeometry(2.14, 0.78, 0.08), glassM);
      wind.position.set(0, 1.80, -0.94); wind.rotation.x = -0.34;
      [-1.32, 1.32].forEach(mx => {
        const mir = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.16, 0.14), trimM); mir.position.set(mx, 1.56, -0.78); g.add(mir);
      });

      // Caja trasera hueca con barandas, porton y barra antivuelco con reflectores
      const bedFloor = new THREE.Mesh(new THREE.BoxGeometry(2.32, 0.16, 2.05), bedM); bedFloor.position.set(0, 0.90, 1.92);
      const wallL = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.68, 2.08), paintM); wallL.position.set(-1.12, 1.16, 1.92);
      const wallR = wallL.clone(); wallR.position.x = 1.12;
      const tailG = new THREE.Mesh(new THREE.BoxGeometry(2.40, 0.68, 0.16), paintM); tailG.position.set(0, 1.16, 2.90);
      const rollH = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 2.15, 8), trimM); rollH.rotation.z = Math.PI / 2; rollH.position.set(0, 2.26, 1.06);
      [-1.04, 1.04].forEach(rx => {
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.82, 8), trimM); post.position.set(rx, 1.88, 1.06); g.add(post);
      });
      [-0.55, 0, 0.55].forEach(lx => {
        const spot = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.12, 10), new THREE.MeshBasicMaterial({ color: 0xfef08a }));
        spot.rotation.x = Math.PI / 2; spot.position.set(lx, 2.34, 0.98); g.add(spot);
      });

      // Faros delanteros LED + luces traseras rojas + punto de luz suave
      [-0.92, 0.92].forEach(fx => {
        const hl = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.22, 0.09), new THREE.MeshBasicMaterial({ color: 0xfef9c3 }));
        hl.position.set(fx, 1.06, -2.62);
        const tl = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.28, 0.09), new THREE.MeshBasicMaterial({ color: 0xef4444 }));
        tl.position.set(fx * 1.08, 1.12, 2.98);
        g.add(hl, tl);
      });
      const headBeam = new THREE.PointLight(0xfef3c7, 1.1, 11); headBeam.position.set(0, 1.1, -3.4);

      // 4 Ruedas con neumaticos anchos, rines metalicos y guardabarros
      [[-1.26, -1.62], [1.26, -1.62], [-1.26, 1.82], [1.26, 1.82]].forEach(([wx, wz]) => {
        const wg0 = new THREE.Group(); wg0.position.set(wx, 0.48, wz);
        const tire = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.48, 0.36, 16), tireM); tire.rotation.z = Math.PI / 2;
        const rim  = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.38, 12), chromeM); rim.rotation.z = Math.PI / 2;
        const hub  = new THREE.Mesh(new THREE.CylinderGeometry(0.10, 0.10, 0.40, 8), trimM); hub.rotation.z = Math.PI / 2;
        const arch = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.16, 1.16), trimM); arch.position.set(wx > 0 ? -0.05 : 0.05, 0.56, 0);
        wg0.add(tire, rim, hub, arch);
        g.add(wg0);
      });

      g.add(chassis, hood, grille, bumpF, bumpR, bullbar, cabLow, cabTop, roof, wind, bedFloor, wallL, wallR, tailG, rollH, headBeam);
    } else if (kind === "boat") {
      const hullM = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.35, metalness: 0.3 });
      const navyM = new THREE.MeshStandardMaterial({ color: 0x0c4a6e, roughness: 0.42, metalness: 0.4 });
      const darkM = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.6, metalness: 0.65 });
      const glassM = new THREE.MeshStandardMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.55, roughness: 0.12, metalness: 0.8 });

      const hull = new THREE.Mesh(new THREE.BoxGeometry(2.7, 0.85, 5.2), hullM); hull.position.set(0, 0.52, 0.3);
      const bow  = new THREE.Mesh(new THREE.ConeGeometry(1.9, 2.2, 4), hullM); bow.rotation.set(-Math.PI / 2, Math.PI / 4, 0); bow.scale.set(1.0, 1.0, 0.45); bow.position.set(0, 0.54, -3.1);
      const trim = new THREE.Mesh(new THREE.BoxGeometry(2.82, 0.20, 5.4), navyM); trim.position.set(0, 0.94, 0.25);
      const cab  = new THREE.Mesh(new THREE.BoxGeometry(1.85, 0.88, 1.95), navyM); cab.position.set(0, 1.42, -0.55);
      const win  = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.52, 0.12), glassM); win.position.set(0, 1.68, -1.52); win.rotation.x = -0.35;
      const motor = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.92, 0.62), darkM); motor.position.set(0, 0.92, 3.10);
      const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.16, 8, 8), new THREE.MeshBasicMaterial({ color: 0xfef08a })); lamp.position.set(0, 1.98, -1.35);
      g.add(hull, bow, trim, cab, win, motor, lamp);
    }

    // Aro tactico sutil de extraccion en el suelo
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(3.25, 3.42, 32),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.58, side: THREE.DoubleSide })
    );
    ring.rotation.x = -Math.PI / 2; ring.position.y = 0.04;
    g.add(ring);
    wg.add(g);
    return g;
  }

  // ==================== 8. AUDIO DE PASOS, IMPACTOS DE BALA Y MODELOS ORGÁNICOS ====================
  const FX = {
    particles: [],
    casings: [],
    decals: [],
    flickerLights: [],
    muzzleLight: null,
    muzzleLightT: 0,
    lastStepMs: 0,
    lastClinkMs: 0,
    hmTimer: 0,
    texCache: {}
  };

  function getDecalTexture(kind) {
    if (FX.texCache["dec_" + kind]) return FX.texCache["dec_" + kind];
    const c = document.createElement("canvas"); c.width = 128; c.height = 128;
    const x = c.getContext("2d");
    x.clearRect(0, 0, 128, 128);
    if (kind === "scorch") {
      const g = x.createRadialGradient(64, 64, 8, 64, 64, 58);
      g.addColorStop(0, "rgba(6, 6, 8, 0.92)");
      g.addColorStop(0.52, "rgba(22, 18, 16, 0.62)");
      g.addColorStop(1, "rgba(0, 0, 0, 0)");
      x.fillStyle = g; x.fillRect(0, 0, 128, 128);
      x.strokeStyle = "rgba(10, 10, 12, 0.48)"; x.lineWidth = 3;
      for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2 + 0.15;
        x.beginPath(); x.moveTo(64, 64); x.lineTo(64 + Math.cos(a) * (40 + (i % 3) * 8), 64 + Math.sin(a) * (40 + (i % 3) * 8)); x.stroke();
      }
    } else {
      const isIchor = (kind === "ichor");
      // Base organica irregular oscura (carmesi seco o bio-oliva oscuro)
      const g = x.createRadialGradient(64, 64, 4, 64, 64, 46);
      g.addColorStop(0, isIchor ? "rgba(32, 54, 14, 0.88)" : "rgba(64, 8, 12, 0.88)");
      g.addColorStop(0.55, isIchor ? "rgba(54, 83, 20, 0.68)" : "rgba(104, 15, 20, 0.66)");
      g.addColorStop(1, "rgba(0, 0, 0, 0)");
      x.fillStyle = g;
      x.beginPath();
      for (let i = 0; i < 24; i++) {
        const a = (i / 24) * Math.PI * 2;
        const r = 24 + Math.sin(i * 3.1) * 11 + Math.cos(i * 5.7) * 7;
        const px = 64 + Math.cos(a) * r, py = 64 + Math.sin(a) * r;
        if (i === 0) x.moveTo(px, py); else x.lineTo(px, py);
      }
      x.closePath(); x.fill();

      // Salpicaduras finas asimetricas (sin lunares gordos)
      x.fillStyle = isIchor ? "rgba(63, 98, 18, 0.72)" : "rgba(92, 12, 16, 0.76)";
      for (let i = 0; i < 22; i++) {
        const a = i * 2.3999 + 0.4;
        const d = 22 + (i % 6) * 6.8;
        const rx = 1.6 + (i % 3) * 1.4, ry = 1.1 + (i % 2) * 0.9;
        x.save();
        x.translate(64 + Math.cos(a) * d, 64 + Math.sin(a) * d);
        x.rotate(a);
        x.beginPath(); x.ellipse(0, 0, rx * 1.6, ry, 0, 0, Math.PI * 2); x.fill();
        x.restore();
      }
      // Sutil brillo humedo central
      x.fillStyle = isIchor ? "rgba(132, 204, 22, 0.16)" : "rgba(185, 28, 28, 0.16)";
      x.beginPath(); x.ellipse(60, 58, 10, 6, -0.4, 0, Math.PI * 2); x.fill();
    }
    const t = new THREE.CanvasTexture(c);
    FX.texCache["dec_" + kind] = t;
    return t;
  }

  function spawnFloorDecal(x, y, z, kind, size) {
    const wg = gWorld(); if (!wg) return;
    const fy = getSurfaceY(x, z, y);
    const mat = new THREE.MeshBasicMaterial({
      map: getDecalTexture(kind), transparent: true, opacity: kind === "scorch" ? 0.82 : 0.88,
      depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1
    });
    const m = new THREE.Mesh(GEO.decal, mat);
    m.rotation.x = -Math.PI / 2;
    m.rotation.z = Math.random() * Math.PI * 2;
    const sc = (size || 1.1) * (0.85 + Math.random() * 0.35);
    m.scale.set(sc, sc, 1);
    m.position.set(x, fy + 0.025 + Math.random() * 0.012, z);
    wg.add(m);
    FX.decals.push({ mesh: m, mat });
    if (FX.decals.length > 85) {
      const old = FX.decals.shift();
      try { wg.remove(old.mesh); old.mat.dispose(); } catch (_) {}
    }
  }

  function playCasingClink() {
    const now = performance.now();
    if (now - FX.lastClinkMs < 65) return;
    FX.lastClinkMs = now;
    try {
      if (!aCtx || aCtx.state !== "running") return;
      const t0 = aCtx.currentTime;
      const osc = aCtx.createOscillator(), g = aCtx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(2600 + Math.random() * 750, t0);
      osc.frequency.exponentialRampToValueAtTime(1950, t0 + 0.032);
      g.gain.setValueAtTime(0.042, t0);
      g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.035);
      osc.connect(g); g.connect(aCtx.destination);
      osc.start(t0); osc.stop(t0 + 0.04);
    } catch (_) {}
  }

  function spawnShellCasing(pos, rightDir, cls, audible) {
    const wg = gWorld(); if (!wg || cls === "launcher") return;
    const isShell = cls === "shotgun";
    const col = isShell ? 0xdc2626 : 0xeab308;
    const mat = new THREE.MeshStandardMaterial({ color: col, metalness: isShell ? 0.25 : 0.88, roughness: 0.32 });
    const m = new THREE.Mesh(GEO.casing, mat);
    if (isShell) m.scale.set(1.45, 1.35, 1.45);
    m.position.copy(pos);
    m.rotation.set(Math.random() * 3, Math.random() * 3, Math.random() * 3);
    wg.add(m);
    const spd = 2.0 + Math.random() * 1.4;
    const vel = new THREE.Vector3(
      rightDir.x * spd + (Math.random() - 0.5) * 0.7,
      1.9 + Math.random() * 1.1,
      rightDir.z * spd + (Math.random() - 0.5) * 0.7
    );
    FX.casings.push({
      mesh: m, mat, vel,
      spin: new THREE.Vector3((Math.random() - 0.5) * 18, (Math.random() - 0.5) * 18, (Math.random() - 0.5) * 18),
      baseY: getSurfaceY(pos.x, pos.z, pos.y),
      bounces: 0, resting: false, audible: !!audible
    });
    if (FX.casings.length > 60) {
      const old = FX.casings.shift();
      try { wg.remove(old.mesh); old.mat.dispose(); } catch (_) {}
    }
  }

  function triggerMuzzleLight(pos, colHex) {
    const wg = gWorld(); if (!wg) return;
    if (!FX.muzzleLight) {
      FX.muzzleLight = new THREE.PointLight(colHex || 0xfef08a, 0, 14, 1.6);
      wg.add(FX.muzzleLight);
    }
    FX.muzzleLight.color.setHex(colHex || 0xfef08a);
    FX.muzzleLight.position.copy(pos);
    FX.muzzleLight.intensity = 3.4;
    FX.muzzleLightT = 0.055;
  }

  function smoothAngleY(cur, target, t) {
    const diff = Math.atan2(Math.sin(target - cur), Math.cos(target - cur));
    return cur + diff * Math.min(1, t);
  }

  function playFootstepSfx(kind, dist) {
    if (dist > 19) return;
    const nowMs = performance.now();
    const minGap = kind === "boss" ? 95 : 75;
    if (nowMs - FX.lastStepMs < minGap) return;
    FX.lastStepMs = nowMs;

    try {
      if (!aCtx) { const AC = window.AudioContext || window.webkitAudioContext; if (AC) aCtx = new AC(); }
      if (!aCtx || aCtx.state !== "running") return;
      const t0 = aCtx.currentTime;
      const atten = Math.max(0.04, Math.pow(1 - dist / 19, 1.5));

      // Ruido corto de suela / pisada sobre baldosa
      const dur = kind === "zombie" ? 0.085 : (kind === "boss" ? 0.14 : 0.055);
      const buf = aCtx.createBuffer(1, Math.floor(aCtx.sampleRate * dur), aCtx.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 2.2);
      const src = aCtx.createBufferSource(); src.buffer = buf;
      const flt = aCtx.createBiquadFilter();
      flt.type = kind === "boot" ? "bandpass" : "lowpass";
      flt.frequency.setValueAtTime(kind === "boot" ? (850 + Math.random() * 260) : (kind === "boss" ? 260 : 480), t0);
      const ng = aCtx.createGain();
      ng.gain.setValueAtTime((kind === "boss" ? 0.24 : 0.13) * atten, t0);
      ng.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
      src.connect(flt); flt.connect(ng); ng.connect(aCtx.destination);
      src.start(t0); src.stop(t0 + dur);

      // Golpe grave de talón / paso pesado
      const osc = aCtx.createOscillator(), og = aCtx.createGain();
      osc.type = "sine";
      const fStart = kind === "boss" ? 92 : (kind === "boot" ? 155 : 110);
      osc.frequency.setValueAtTime(fStart + Math.random() * 18, t0);
      osc.frequency.exponentialRampToValueAtTime(34, t0 + (kind === "boss" ? 0.13 : 0.05));
      og.gain.setValueAtTime((kind === "boss" ? 0.28 : 0.09) * atten, t0);
      og.gain.exponentialRampToValueAtTime(0.001, t0 + (kind === "boss" ? 0.14 : 0.055));
      osc.connect(og); og.connect(aCtx.destination);
      osc.start(t0); osc.stop(t0 + (kind === "boss" ? 0.15 : 0.06));
    } catch (_) {}
  }

  function playHitTickSfx(isHead, isMetal) {
    try {
      if (!aCtx) { const AC = window.AudioContext || window.webkitAudioContext; if (AC) aCtx = new AC(); }
      if (!aCtx || aCtx.state !== "running") return;
      const t0 = aCtx.currentTime;
      const osc = aCtx.createOscillator(), g = aCtx.createGain();
      osc.type = isMetal ? "square" : "triangle";
      osc.frequency.setValueAtTime(isHead ? 1320 : (isMetal ? 920 : 540), t0);
      osc.frequency.exponentialRampToValueAtTime(isHead ? 680 : 190, t0 + 0.065);
      g.gain.setValueAtTime(isHead ? 0.18 : 0.11, t0);
      g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.07);
      osc.connect(g); g.connect(aCtx.destination);
      osc.start(t0); osc.stop(t0 + 0.075);
    } catch (_) {}
  }

  function triggerHitmarker(isHead) {
    const hm = document.getElementById("bd-hitmarker");
    if (!hm) return;
    hm.classList.add("is-hit");
    hm.classList.toggle("is-head", !!isHead);
    FX.hmTimer = 0.14;
  }

  function spawnImpactBurst(pos, kind, dirOut) {
    const wg = gWorld();
    if (!wg) return;
    if (FX.particles.length > 90) return;
    const isMetal = kind === "metal" || kind === "wall";
    const count = isMetal ? 7 : 8;
    const cols = kind === "metal" ? [0xfef08a, 0xf97316, 0xffffff]
      : (kind === "wall" ? [0xe2e8f0, 0x94a3b8, 0xfef08a]
      : (kind === "zombie" ? [0x84cc16, 0x4d7c0f, 0x991b1b] : [0xef4444, 0xb91c1c, 0xfca5a5]));

    for (let i = 0; i < count; i++) {
      const mat = new THREE.MeshBasicMaterial({ color: cols[i % cols.length], transparent: true, opacity: 0.95 });
      const m = new THREE.Mesh(GEO.spark, mat);
      m.position.copy(pos);
      const spd = isMetal ? (4.5 + Math.random() * 5.0) : (2.6 + Math.random() * 3.8);
      const vx = ((dirOut ? -dirOut.x : 0) * 0.55 + (Math.random() - 0.5) * 1.4) * spd;
      const vy = (0.45 + Math.random() * 0.95) * spd;
      const vz = ((dirOut ? -dirOut.z : 0) * 0.55 + (Math.random() - 0.5) * 1.4) * spd;
      wg.add(m);
      FX.particles.push({ mesh: m, mat, vel: new THREE.Vector3(vx, vy, vz), age: isMetal ? 0.24 : 0.34, maxAge: isMetal ? 0.24 : 0.34 });
    }
  }

  function updateImpactFX(dt) {
    const wg = gWorld();
    if (FX.hmTimer > 0) {
      FX.hmTimer = Math.max(0, FX.hmTimer - dt);
      if (FX.hmTimer === 0) {
        const hm = document.getElementById("bd-hitmarker");
        if (hm) { hm.classList.remove("is-hit"); hm.classList.remove("is-head"); }
      }
    }
    for (let i = FX.particles.length - 1; i >= 0; i--) {
      const p = FX.particles[i];
      p.age -= dt;
      p.vel.y -= 15 * dt;
      p.mesh.position.addScaledVector(p.vel, dt);
      const ratio = Math.max(0, p.age / p.maxAge);
      p.mesh.scale.setScalar(0.35 + ratio * 0.9);
      p.mat.opacity = ratio;
      if (p.age <= 0) {
        try { if (wg) wg.remove(p.mesh); p.mat.dispose(); } catch (_) {}
        FX.particles.splice(i, 1);
      }
    }
    if (FX.muzzleLight && FX.muzzleLightT > 0) {
      FX.muzzleLightT = Math.max(0, FX.muzzleLightT - dt);
      FX.muzzleLight.intensity = FX.muzzleLightT > 0 ? (FX.muzzleLightT / 0.055) * 3.4 : 0;
    }
    for (let i = 0; i < FX.casings.length; i++) {
      const cs = FX.casings[i];
      if (cs.resting) continue;
      cs.vel.y -= 14.5 * dt;
      cs.mesh.position.addScaledVector(cs.vel, dt);
      cs.mesh.rotation.x += cs.spin.x * dt;
      cs.mesh.rotation.y += cs.spin.y * dt;
      cs.mesh.rotation.z += cs.spin.z * dt;
      if (cs.mesh.position.y <= cs.baseY + 0.025) {
        cs.mesh.position.y = cs.baseY + 0.025;
        if (cs.bounces === 0 && cs.audible) playCasingClink();
        cs.bounces += 1;
        if (cs.bounces >= 2 || Math.abs(cs.vel.y) < 0.7) {
          cs.resting = true; cs.mesh.rotation.x = Math.PI / 2; cs.mesh.rotation.z = 0;
        } else {
          cs.vel.y = -cs.vel.y * 0.36; cs.vel.x *= 0.45; cs.vel.z *= 0.45; cs.spin.multiplyScalar(0.5);
        }
      }
    }
    const nowSec = performance.now() * 0.001;
    for (let i = 0; i < FX.flickerLights.length; i++) {
      const fl = FX.flickerLights[i];
      if (fl.kind === "beacon") {
        const pulse = 0.4 + 0.6 * Math.abs(Math.sin(nowSec * 3.2 + fl.seed));
        if (fl.light) fl.light.intensity = fl.base * pulse;
        if (fl.mat) fl.mat.opacity = 0.45 + 0.55 * pulse;
      } else {
        const n = Math.sin(nowSec * 19 + fl.seed) * Math.sin(nowSec * 7.3 + fl.seed * 2);
        const on = n > -0.58;
        if (fl.light) fl.light.intensity = on ? fl.base : fl.base * 0.18;
        if (fl.mat) fl.mat.color.setHex(on ? 0xf8fafc : 0x475569);
      }
    }
  }

  function raycastObstaclesDist(origin, dir, maxDist, playerPos) {
    let dStart = 0.65;
    if (playerPos && typeof playerPos === "object") {
      const toP = (playerPos.x - origin.x) * dir.x + ((playerPos.y + 1.35) - origin.y) * dir.y + (playerPos.z - origin.z) * dir.z;
      if (toP > 0.4) dStart = Math.max(0.65, toP + 0.12);
    }
    const step = 0.35;
    for (let d = dStart; d < maxDist; d += step) {
      const sx = origin.x + dir.x * d;
      const sy = origin.y + dir.y * d;
      const sz = origin.z + dir.z * d;
      if (sy < 0.02) return d;
      if (isBlocked3D(sx, sy, sz, 0.03)) return d;
    }
    return maxDist;
  }

  function makeDetailedRifle(accentCol, isHeavy) {
    const g = new THREE.Group();
    const metalD = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.35, metalness: 0.85 });
    const metalM = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.40, metalness: 0.78 });
    const accM   = new THREE.MeshStandardMaterial({ color: accentCol || 0x475569, roughness: 0.45, metalness: 0.55 });
    const body   = new THREE.Mesh(GEO.gun, metalD);
    const barrel = new THREE.Mesh(GEO.barrel, metalM);
    barrel.rotation.x = Math.PI / 2; barrel.position.set(0, 0.03, 0.52);
    const stock  = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.14, 0.28), metalM); stock.position.set(0, -0.02, -0.44);
    const mag    = new THREE.Mesh(new THREE.BoxGeometry(0.075, isHeavy ? 0.26 : 0.22, isHeavy ? 0.18 : 0.11), accM); mag.position.set(0, -0.17, 0.08); mag.rotation.x = 0.16;
    const scope  = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.034, 0.24, 8), metalM); scope.rotation.x = Math.PI / 2; scope.position.set(0, 0.11, -0.04);
    const muzzle = new THREE.Mesh(new THREE.SphereGeometry(0.15, 6, 6), new THREE.MeshBasicMaterial({ color: accentCol || 0xfef08a }));
    muzzle.position.set(0, 0.03, 0.80); muzzle.visible = false;
    g.add(body, barrel, stock, mag, scope, muzzle);
    return { gun: g, muzzle };
  }

  // Constructor humanoide tactico realista: 4 clases Spec-Ops, Zombis rabiosos y compuertas de despliegue
  let _lastGrowlMs = 0;
  function playRabidGrowl(dist) {
    if (dist > 15) return;
    const now = performance.now();
    if (now - _lastGrowlMs < 950) return;
    _lastGrowlMs = now;
    try {
      if (!aCtx || aCtx.state !== "running") return;
      const t0 = aCtx.currentTime;
      const att = Math.max(0.04, (1 - dist / 15) * 0.16);
      const osc = aCtx.createOscillator(), g = aCtx.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(145 + Math.random() * 45, t0);
      osc.frequency.exponentialRampToValueAtTime(62, t0 + 0.24);
      g.gain.setValueAtTime(att, t0);
      g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.26);
      osc.connect(g); g.connect(aCtx.destination);
      osc.start(t0); osc.stop(t0 + 0.27);
    } catch (_) {}
  }

  function addDeploymentGate(wg, y, x, z, rotY, labelText) {
    const g = new THREE.Group();
    g.position.set(x, y, z);
    g.rotation.y = rotY || 0;
    const frameM = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.82, roughness: 0.36 });
    const leafM  = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.70, roughness: 0.48 });
    const hazM   = new THREE.MeshStandardMaterial({ map: getEnvTex("hazard", 2, 1), roughness: 0.5 });

    const postL = new THREE.Mesh(new THREE.BoxGeometry(0.32, 3.6, 0.42), frameM); postL.position.set(-1.65, 1.8, 0);
    const postR = postL.clone(); postR.position.x = 1.65;
    const head  = new THREE.Mesh(new THREE.BoxGeometry(3.7, 0.52, 0.48), hazM); head.position.set(0, 3.65, 0);
    const leaf  = new THREE.Mesh(new THREE.BoxGeometry(3.0, 3.35, 0.16), leafM); leaf.position.set(0, 1.68, 0);
    // Nervaduras horizontales de compuerta enrollable
    for (let r = 0; r < 5; r++) {
      const rib = new THREE.Mesh(new THREE.BoxGeometry(2.94, 0.08, 0.22), frameM);
      rib.position.set(0, -1.2 + r * 0.62, 0); leaf.add(rib);
    }
    const ledMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
    const led = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.16, 0.14), ledMat); led.position.set(0, 4.02, 0.22);
    g.add(postL, postR, head, leaf, led);
    wg.add(g);

    // Calcular vector frontal de salida hacia el interior del mapa
    const outX = Math.sin(rotY || 0), outZ = Math.cos(rotY || 0);
    const gateObj = {
      x, y, z, rotY: rotY || 0,
      spawnX: x + outX * 1.45, spawnZ: z + outZ * 1.45,
      doorLeaf: leaf, ledMat, openT: 0, label: labelText || "COMPUERTA"
    };
    M.spawnGates.push(gateObj);
    return gateObj;
  }

  function makeCurvedFaceTex(kind, skinHexCss, eyeHexCss, beard) {
    const k = "cf2_" + kind + "_" + skinHexCss + "_" + eyeHexCss + "_" + (beard ? 1 : 0);
    if (FX.texCache[k]) return FX.texCache[k];
    const c = document.createElement("canvas"); c.width = 256; c.height = 128;
    const x = c.getContext("2d");

    if (kind === "merc" || kind === "merc_skull") {
      x.fillStyle = "#14161c"; x.fillRect(0, 0, 256, 128);
      // Costuras de pasamontanas tactico
      x.fillStyle = "#1f242e"; x.fillRect(82, 68, 92, 48);
      x.fillStyle = "#090c12"; x.fillRect(80, 32, 96, 34);
      // Visor balistico con reflejo diagonal
      x.fillStyle = eyeHexCss || "#f97316";
      x.fillRect(90, 40, 30, 17); x.fillRect(136, 40, 30, 17);
      x.fillStyle = "rgba(255,255,255,0.68)";
      x.fillRect(94, 43, 10, 4); x.fillRect(140, 43, 10, 4);
      if (kind === "merc_skull") {
        // Patron de mandibula calavera tactica
        x.fillStyle = "#e2e8f0";
        x.fillRect(102, 74, 52, 26);
        x.fillStyle = "#0f172a";
        for (let t = 0; t < 6; t++) x.fillRect(106 + t * 8, 82, 3, 16);
      } else {
        // Respirador / microfono
        x.fillStyle = "#2d333f"; x.fillRect(112, 82, 32, 16);
        x.fillStyle = "#0f172a"; x.fillRect(117, 86, 22, 8);
      }
    } else if (kind === "zombie") {
      // Rostro infectado rabioso: venas oscuras, ojos encendidos, mandibula ensangrentada con colmillos
      x.fillStyle = skinHexCss || "#5a6b44"; x.fillRect(0, 0, 256, 128);
      const gr = x.createLinearGradient(0, 0, 0, 128);
      gr.addColorStop(0, "rgba(18,22,12,0.45)"); gr.addColorStop(0.5, "rgba(0,0,0,0)"); gr.addColorStop(1, "rgba(48,8,8,0.52)");
      x.fillStyle = gr; x.fillRect(0, 0, 256, 128);
      // Venas y cicatrices en mejillas y frente
      x.strokeStyle = "rgba(69, 10, 10, 0.55)"; x.lineWidth = 2;
      x.beginPath(); x.moveTo(92, 24); x.lineTo(106, 42); x.moveTo(162, 28); x.lineTo(148, 44); x.stroke();
      // Cuencas hundidas y ojos rabiosos brillantes
      x.fillStyle = "#090a0f";
      x.beginPath(); x.ellipse(106, 52, 15, 11, -0.14, 0, Math.PI * 2); x.fill();
      x.beginPath(); x.ellipse(150, 52, 15, 11,  0.14, 0, Math.PI * 2); x.fill();
      x.fillStyle = eyeHexCss || "#ef4444";
      x.beginPath(); x.arc(106, 52, 5.2, 0, Math.PI * 2); x.fill();
      x.beginPath(); x.arc(150, 52, 5.2, 0, Math.PI * 2); x.fill();
      x.fillStyle = "#fef08a";
      x.beginPath(); x.arc(106, 52, 2.2, 0, Math.PI * 2); x.fill();
      x.beginPath(); x.arc(150, 52, 2.2, 0, Math.PI * 2); x.fill();
      // Fauces abiertas rabiosas con sangre y dientes irregulares
      x.fillStyle = "#3f070a"; x.fillRect(98, 78, 60, 24);
      x.fillStyle = "#7f1d1d"; x.fillRect(94, 98, 68, 12);
      x.fillStyle = "#f5f5f4";
      for (let t = 0; t < 6; t++) {
        x.fillRect(102 + t * 9, 79, 5, 7 + (t % 2) * 3);
        x.fillRect(104 + t * 9, 95, 4, 6);
      }
    } else {
      x.fillStyle = skinHexCss || "#eab992"; x.fillRect(0, 0, 256, 128);
      const gL = x.createLinearGradient(0, 0, 86, 0);
      gL.addColorStop(0, "rgba(120,62,36,0.28)"); gL.addColorStop(1, "rgba(120,62,36,0)");
      x.fillStyle = gL; x.fillRect(0, 0, 86, 128);
      const gR = x.createLinearGradient(170, 0, 256, 0);
      gR.addColorStop(0, "rgba(120,62,36,0)"); gR.addColorStop(1, "rgba(120,62,36,0.28)");
      x.fillStyle = gR; x.fillRect(170, 0, 86, 128);
      if (beard) { x.fillStyle = "rgba(45, 28, 18, 0.42)"; x.fillRect(92, 82, 72, 42); }
      x.fillStyle = "#1e1b18"; x.fillRect(94, 40, 24, 5); x.fillRect(138, 40, 24, 5);
      [106, 150].forEach(ex => {
        x.fillStyle = "#f8fafc"; x.beginPath(); x.ellipse(ex, 55, 10, 6.5, 0, 0, Math.PI * 2); x.fill();
        x.fillStyle = eyeHexCss || "#0369a1"; x.beginPath(); x.arc(ex, 55, 5.2, 0, Math.PI * 2); x.fill();
        x.fillStyle = "#090d16"; x.beginPath(); x.arc(ex, 55, 2.8, 0, Math.PI * 2); x.fill();
        x.fillStyle = "#ffffff"; x.beginPath(); x.arc(ex - 2, 52.5, 1.8, 0, Math.PI * 2); x.fill();
        x.strokeStyle = "#1f1612"; x.lineWidth = 2.2;
        x.beginPath(); x.arc(ex, 57, 10, Math.PI * 1.15, Math.PI * 1.85); x.stroke();
      });
      x.fillStyle = "rgba(155, 88, 56, 0.48)"; x.fillRect(126, 58, 4, 16); x.fillRect(123, 72, 10, 3);
      x.fillStyle = "#9a4432"; x.fillRect(114, 90, 28, 4.5);
    }
    const tex = new THREE.CanvasTexture(c);
    FX.texCache[k] = tex;
    return tex;
  }

  function buildOrganicRig(opts) {
    const root = new THREE.Group();
    const rig = new THREE.Group();
    root.add(rig);

    const isZom = !!opts.isZombie;
    const suitM  = new THREE.MeshStandardMaterial({ color: opts.bodyCol, roughness: isZom ? 0.86 : 0.64, metalness: opts.metal || 0.08 });
    const pantsM = new THREE.MeshStandardMaterial({ color: opts.pantsCol || 0x1e293b, roughness: 0.80 });
    const bootM  = new THREE.MeshStandardMaterial({ color: 0x0b101d, roughness: 0.56, metalness: 0.24 });
    const skinHex = opts.skinCol || 0xeab992;
    const skinCss = "#" + skinHex.toString(16).padStart(6, "0");
    const eyeCss  = "#" + (opts.eyeHex || 0x0284c7).toString(16).padStart(6, "0");
    const skinM  = new THREE.MeshStandardMaterial({ color: skinHex, roughness: isZom ? 0.78 : 0.60 });
    const vestM  = new THREE.MeshStandardMaterial({ color: opts.vestCol || 0x1f2937, roughness: 0.52, metalness: 0.34 });
    const pouchM = new THREE.MeshStandardMaterial({ color: opts.accCol || 0x334155, roughness: 0.60, metalness: 0.26 });

    // Piernas proporcionadas con rodilleras y botas tacticas
    const makeLeg = (sx) => {
      const hip = new THREE.Group(); hip.position.set(sx, 0.86, 0);
      const th = new THREE.Mesh(new THREE.CylinderGeometry(isZom ? 0.094 : 0.104, isZom ? 0.078 : 0.088, 0.43, 10), pantsM); th.position.y = -0.215;
      const pocket = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.14, 0.11), vestM); pocket.position.set(sx > 0 ? 0.092 : -0.092, -0.20, 0);
      const knee = new THREE.Group(); knee.position.y = -0.43;
      const kPad = new THREE.Mesh(new THREE.BoxGeometry(0.125, 0.115, 0.075), bootM); kPad.position.set(0, 0, 0.075);
      const sh = new THREE.Mesh(new THREE.CylinderGeometry(isZom ? 0.074 : 0.084, 0.064, 0.38, 10), pantsM); sh.position.y = -0.19;
      const bt = new THREE.Mesh(new THREE.BoxGeometry(0.148, 0.135, 0.275), bootM); bt.position.set(0, -0.37, 0.045);
      const sole = new THREE.Mesh(new THREE.BoxGeometry(0.158, 0.036, 0.295), new THREE.MeshStandardMaterial({ color: 0x05070d })); sole.position.set(0, -0.43, 0.045);
      knee.add(kPad, sh, bt, sole);
      hip.add(th, pocket, knee);
      return { hip, knee };
    };
    const legL = makeLeg(-0.138), legR = makeLeg(0.138);

    const pelvis = new THREE.Mesh(new THREE.CylinderGeometry(0.215, 0.195, 0.20, 12), pantsM); pelvis.position.y = 0.88; pelvis.scale.set(1.16, 1.0, 0.76);
    const belt   = new THREE.Mesh(new THREE.CylinderGeometry(0.228, 0.228, 0.088, 12), bootM); belt.position.y = 0.96; belt.scale.set(1.16, 1.0, 0.78);
    const holster = new THREE.Mesh(new THREE.BoxGeometry(0.068, 0.16, 0.10), bootM); holster.position.set(0.23, 0.82, 0.02);

    const upper = new THREE.Group(); upper.position.y = 0.96;
    const torso = new THREE.Mesh(new THREE.CylinderGeometry(isZom ? 0.245 : 0.268, 0.20, 0.56, 12), suitM); torso.position.y = 0.29; torso.scale.set(1.18, 1.0, 0.72);
    const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.15, 0.085, 10), isZom ? skinM : vestM); collar.position.y = 0.57;
    upper.add(torso, collar);

    // Detalles anatomicos y de equipamiento segun faccion
    if (opts.tactical || opts.isAlly) {
      const plateF = new THREE.Mesh(new THREE.BoxGeometry(0.40, 0.44, 0.085), vestM); plateF.position.set(0, 0.30, 0.18);
      const plateB = plateF.clone(); plateB.position.z = -0.18;
      const strapL = new THREE.Mesh(new THREE.BoxGeometry(0.095, 0.14, 0.40), vestM); strapL.position.set(-0.145, 0.53, 0);
      const strapR = strapL.clone(); strapR.position.x = 0.145;
      const pack   = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.42, 0.19), opts.opVariant === 0 ? pouchM : bootM); pack.position.set(0, 0.32, -0.28);
      const radio  = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.34, 6), bootM); radio.position.set(-0.16, 0.64, -0.22);
      for (let k = -1; k <= 1; k++) {
        const p = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.15, 0.07), pouchM);
        p.position.set(k * 0.13, 0.17, 0.235);
        upper.add(p);
      }
      upper.add(plateF, plateB, strapL, strapR, pack, radio);
      // Clases Spec-Ops: hombreras en Breacher (opVariant 2), luz estroboscopica en Comandante (opVariant 3), bufanda en Recon (opVariant 1)
      if (opts.opVariant === 2) {
        const neckArm = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.18, 0.10, 10), vestM); neckArm.position.y = 0.58; upper.add(neckArm);
      } else if (opts.opVariant === 1) {
        const scarf = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.045, 8, 12), new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.9 }));
        scarf.rotation.x = Math.PI / 2; scarf.position.y = 0.59; upper.add(scarf);
      } else if (opts.opVariant === 3) {
        const strobe = new THREE.Mesh(new THREE.SphereGeometry(0.045, 6, 6), new THREE.MeshBasicMaterial({ color: 0xa855f7 }));
        strobe.position.set(0.24, 0.58, -0.02); upper.add(strobe);
      }
    } else if (isZom) {
      // Torso desgarrado, sangre seca y columna encorvada de zombie rabioso
      const stainM = new THREE.MeshStandardMaterial({ color: 0x5c0a0e, roughness: 0.85 });
      const wound = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.22, 0.04), stainM); wound.position.set(0.04, 0.34, 0.175);
      const rip = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.12, 0.05), skinM); rip.position.set(-0.08, 0.22, 0.172);
      const hump = new THREE.Mesh(new THREE.SphereGeometry(0.18, 10, 8), suitM); hump.scale.set(1.2, 0.85, 0.9); hump.position.set(0, 0.44, -0.14);
      upper.add(wound, rip, hump);
    }

    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.092, 0.12, 10), skinM); neck.position.y = 0.61;
    const headGrp = new THREE.Group(); headGrp.position.y = 0.80;

    const faceKind = opts.isMerc ? (opts.opVariant === 3 ? "merc_skull" : "merc") : (opts.isAlly ? "human" : "zombie");
    const faceTex = makeCurvedFaceTex(faceKind, skinCss, eyeCss, opts.style === "dante");
    const headSideM = new THREE.MeshStandardMaterial({ map: faceTex, roughness: 0.58 });
    const headCyl = new THREE.Mesh(new THREE.CylinderGeometry(0.178, 0.156, 0.25, 16, 1, true), headSideM);
    headCyl.rotation.y = Math.PI;
    const cranium = new THREE.Mesh(new THREE.SphereGeometry(0.180, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.55), opts.isMerc ? bootM : skinM);
    cranium.position.y = 0.11;
    const chin = new THREE.Mesh(new THREE.SphereGeometry(0.154, 12, 8, 0, Math.PI * 2, Math.PI * 0.5, Math.PI * 0.5), opts.isMerc ? bootM : skinM);
    chin.position.y = -0.10;
    headGrp.add(headCyl, cranium, chin);

    if (opts.isMerc) {
      const helm = new THREE.Mesh(new THREE.SphereGeometry(0.206, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.58), vestM);
      helm.position.set(0, 0.085, -0.01);
      // Auriculares tacticos laterales + montura NVG con lentes luminosos
      [-0.195, 0.195].forEach(ex => {
        const ear = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.11, 0.09), bootM); ear.position.set(ex, 0.0, 0); headGrp.add(ear);
      });
      const nvgMount = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.07, 0.10), bootM); nvgMount.position.set(0, 0.17, 0.18);
      const tubeCnt = opts.opVariant === 0 ? 2 : (opts.opVariant === 2 ? 4 : 1);
      const lensM = new THREE.MeshBasicMaterial({ color: opts.eyeHex || 0x4ade80 });
      for (let t = 0; t < tubeCnt; t++) {
        const tx = tubeCnt === 1 ? 0.05 : (-0.09 + (t / (tubeCnt - 1)) * 0.18);
        const tb = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.11, 6), bootM);
        tb.rotation.x = Math.PI / 2; tb.position.set(tx, 0.17, 0.24);
        const ln = new THREE.Mesh(new THREE.CircleGeometry(0.021, 6), lensM); ln.position.set(tx, 0.17, 0.30);
        headGrp.add(tb, ln);
      }
      headGrp.add(helm, nvgMount);
    } else if (opts.isAlly) {
      const hairM = new THREE.MeshStandardMaterial({ color: opts.hairCol || 0x1e293b, roughness: 0.72 });
      const sty = opts.style || "ruby";
      if (sty === "kael") {
        const helm = new THREE.Mesh(new THREE.SphereGeometry(0.202, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.56), vestM);
        helm.position.set(0, 0.09, -0.01);
        const gog = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.065, 0.08), new THREE.MeshStandardMaterial({ color: 0x38bdf8, metalness: 0.7, roughness: 0.2 }));
        gog.position.set(0, 0.14, 0.17);
        headGrp.add(helm, gog);
      } else if (sty === "dante") {
        const cap = new THREE.Mesh(new THREE.SphereGeometry(0.196, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.52), vestM); cap.position.y = 0.09;
        const brim = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.025, 0.16), vestM); brim.position.set(0, 0.10, 0.18);
        const earL = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.10, 0.08), bootM); earL.position.set(-0.18, 0.0, 0);
        const earR = earL.clone(); earR.position.x = 0.18;
        headGrp.add(cap, brim, earL, earR);
      } else {
        // Cabello esculpido con cobertura total del craneo (v13 preservado)
        const crown = new THREE.Mesh(new THREE.SphereGeometry(0.200, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.62), hairM); crown.position.set(0, 0.118, -0.008);
        const backH = new THREE.Mesh(new THREE.SphereGeometry(0.195, 14, 10), hairM); backH.scale.set(0.98, 1.10, 0.68); backH.position.set(0, 0.01, -0.095);
        const sideL = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.042, 0.22, 8), hairM); sideL.position.set(-0.165, 0.01, 0.03);
        const sideR = sideL.clone(); sideR.position.x = 0.165;
        const bang  = new THREE.Mesh(new THREE.BoxGeometry(0.30, 0.065, 0.085), hairM); bang.position.set(0, 0.135, 0.145);
        headGrp.add(crown, backH, sideL, sideR, bang);
        if (sty === "ruby") {
          const pony = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.032, 0.24, 8), hairM);
          pony.position.set(0, -0.04, -0.23); pony.rotation.x = 0.45; headGrp.add(pony);
        } else {
          const visor = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.055, 0.06), new THREE.MeshStandardMaterial({ color: 0xc084fc, metalness: 0.75, roughness: 0.2 }));
          visor.position.set(0, 0.13, 0.18); headGrp.add(visor);
        }
      }
    } else if (isZom) {
      // Mechones irregulares y aspecto salvaje
      const zHairM = new THREE.MeshStandardMaterial({ color: 0x1c1917, roughness: 0.92 });
      const tuft = new THREE.Mesh(new THREE.SphereGeometry(0.185, 10, 8, 0, Math.PI * 2, 0, Math.PI * 0.48), zHairM);
      tuft.position.set(0.01, 0.125, -0.02);
      headGrp.add(tuft);
    }
    upper.add(neck, headGrp);

    // Brazos articulados (garras en zombis rabiosos, hombreras blindadas en mercenarios Breacher)
    const makeArm = (sx) => {
      const sh = new THREE.Group(); sh.position.set(sx, 0.50, 0);
      const padRad = opts.opVariant === 2 ? 0.112 : 0.088;
      const pad = new THREE.Mesh(new THREE.SphereGeometry(padRad, 10, 8), (opts.tactical || opts.isAlly) ? vestM : suitM);
      const ua  = new THREE.Mesh(new THREE.CylinderGeometry(isZom ? 0.066 : 0.074, 0.058, 0.30, 10), suitM); ua.position.y = -0.15;
      const el  = new THREE.Group(); el.position.y = -0.30;
      const fa  = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.046, 0.28, 10), isZom ? skinM : suitM); fa.position.y = -0.14;
      const ha  = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.09, 0.10), (opts.tactical || opts.isAlly) ? bootM : skinM); ha.position.y = -0.30;
      el.add(fa, ha);
      if (isZom) {
        const clawM = new THREE.MeshStandardMaterial({ color: 0x3f070a, roughness: 0.5 });
        for (let cl = -1; cl <= 1; cl++) {
          const finger = new THREE.Mesh(new THREE.ConeGeometry(0.014, 0.14, 5), clawM);
          finger.rotation.x = Math.PI; finger.position.set(cl * 0.026, -0.39, 0.02); el.add(finger);
        }
      }
      sh.add(pad, ua, el);
      return { sh, el };
    };
    const armL = makeArm(-0.31), armR = makeArm(0.31);
    upper.add(armL.sh, armR.sh);

    let gun = null, muzzle = null;
    if (opts.hasGun) {
      const built = makeDetailedRifle(opts.gunCol, opts.isHeavyGun);
      gun = built.gun; muzzle = built.muzzle;
      gun.scale.setScalar(0.86);
      gun.position.set(0.18, 0.31, 0.42);
      gun.rotation.y = -0.06;
      upper.add(gun);
    }

    rig.add(legL.hip, legR.hip, pelvis, belt, holster, upper);
    return { root, rig, upper, headGrp, legL, legR, armL, armR, gun, muzzle, flashMats: [suitM, skinM] };
  }

  // Animacion biomecanica realista: cobertura agachada, recarga visible y rabia feral en zombis
  function animateOrganicRig(ent, parts, speedNow, dt, elapsed, camPos, stepKind) {
    /* THRAX_ZOMBS_ANIM_V34 */
    if (ent && ent.isZombKF && window.ThraxZombsKF) {
      ent.moveSpeed = speedNow || 0;
      ent.baseY = (ent.pos ? ent.pos.y : 0) + (ent.zOffY || 0);
      window.ThraxZombsKF.animateZomb(ent, dt, elapsed);
      return;
    }
    if (!parts || !parts.legL) return;
    const isMoving = speedNow > 0.25;
    const isZom = !ent.isMerc && !ent.isAlly;
    const crouch = ent.crouchAmt || 0;
    const isRel = ent.isMerc && (ent.reloadCd > 0);
    const isLunging = isZom && (ent.lungeT > 0);

    if (isMoving) {
      const prevHalf = Math.floor((ent.animPhase || 0) / Math.PI);
      const cadence = isZom ? (speedNow * (isLunging ? 2.45 : 2.05)) : (speedNow * 2.15);
      ent.animPhase = (ent.animPhase || 0) + dt * cadence;
      const newHalf = Math.floor(ent.animPhase / Math.PI);

      if (newHalf !== prevHalf && camPos) {
        const dCam = camPos.distanceTo(ent.pos);
        playFootstepSfx(stepKind, dCam);
        if (stepKind === "boss" && dCam < 10) {
          const st = gSt();
          if (st) st.cameraShake = Math.max(st.cameraShake || 0, (1 - dCam / 10) * 0.14);
        }
      }

      const ph = ent.animPhase;
      const stride = (isZom ? 0.64 : 0.68) * (1 - crouch * 0.28);
      const kneeBend = (isZom ? 0.56 : 0.76) + crouch * 0.55;
      parts.legL.hip.rotation.x  = Math.sin(ph) * stride - crouch * 0.55;
      parts.legL.knee.rotation.x = Math.max(0, -Math.cos(ph)) * kneeBend + crouch * 0.72;
      parts.legR.hip.rotation.x  = Math.sin(ph + Math.PI) * stride - crouch * 0.55;
      parts.legR.knee.rotation.x = Math.max(0, -Math.cos(ph + Math.PI)) * kneeBend + crouch * 0.72;

      parts.rig.position.y = Math.abs(Math.sin(ph)) * (isZom ? 0.045 : 0.055) - crouch * 0.30;
      parts.upper.rotation.z = Math.sin(ph) * (isZom ? 0.14 : 0.035);
      parts.upper.rotation.x = (isZom ? (isLunging ? 0.44 : 0.30) : (0.08 + crouch * 0.22)) - (ent.flinch || 0) * 0.30;
    } else {
      parts.legL.hip.rotation.x  = parts.legL.hip.rotation.x * 0.75 - crouch * 0.16;
      parts.legL.knee.rotation.x = parts.legL.knee.rotation.x * 0.75 + crouch * 0.24;
      parts.legR.hip.rotation.x  = parts.legR.hip.rotation.x * 0.75 - crouch * 0.16;
      parts.legR.knee.rotation.x = parts.legR.knee.rotation.x * 0.75 + crouch * 0.24;
      parts.rig.position.y       = parts.rig.position.y * 0.78 - crouch * 0.08;
      parts.upper.rotation.z    *= 0.82;
      parts.upper.rotation.x = (isZom ? 0.24 : (0.02 + crouch * 0.22)) + Math.sin(elapsed * 2.6 + (ent.animPhase || 0)) * 0.025 - (ent.flinch || 0) * 0.30;
    }

    if (parts.gun) {
      const rec = ent.recoilKick || 0;
      const relDrop = isRel ? 0.55 : 0;
      parts.armR.sh.rotation.set(-0.98 - rec * 0.32 + relDrop * 0.4, 0.06, -0.08);
      parts.armR.el.rotation.x = -0.58;
      parts.armL.sh.rotation.set(-1.02 - rec * 0.20 + relDrop * 0.3, 0.38, 0.28);
      parts.armL.el.rotation.x = -0.52;
      parts.gun.position.z = 0.42 - rec * 0.09;
      parts.gun.rotation.x = -rec * 0.16 + relDrop;
      parts.gun.rotation.z = isRel ? 0.35 : 0;
    } else {
      // Brazos rabiosos con zarpazos alternos cuando embiste
      const sw = Math.sin((ent.animPhase || 0) * (isLunging ? 1.5 : 1.0));
      parts.armL.sh.rotation.set(-1.32 + sw * (isLunging ? 0.48 : 0.26), 0.10, 0.12);
      parts.armL.el.rotation.x = -0.42;
      parts.armR.sh.rotation.set(-1.32 - sw * (isLunging ? 0.48 : 0.26), -0.10, -0.12);
      parts.armR.el.rotation.x = -0.42;
    }

    if (parts.headGrp) {
      if (ent.twisty) {
        parts.upper.rotation.z = Math.sin(elapsed * 7 + (ent.animPhase || 0)) * 0.32;
        parts.headGrp.rotation.z = -Math.sin(elapsed * 9 + (ent.animPhase || 0)) * 0.46;
      } else if (isZom) {
        // Espasmo rabioso sutil en la cabeza
        const twitch = isLunging ? Math.sin(elapsed * 22 + (ent.animPhase || 0)) * 0.24 : Math.sin(elapsed * 5.5 + (ent.animPhase || 0)) * 0.09;
        parts.headGrp.rotation.z = twitch;
        parts.headGrp.rotation.x = -0.16;
      }
    }

    if (parts.relSpr) parts.relSpr.visible = !!isRel;
    if (ent.flinch > 0) ent.flinch = Math.max(0, ent.flinch - dt * 5.5);
    if (ent.recoilKick > 0) ent.recoilKick = Math.max(0, ent.recoilKick - dt * 7.0);
    if (ent.hitFlash > 0 && parts.flashMats) {
      ent.hitFlash = Math.max(0, ent.hitFlash - dt);
      const em = ent.hitFlash > 0 ? 0x991b1b : 0x000000;
      parts.flashMats.forEach(m => { if (m && m.emissive) m.emissive.setHex(em); });
    }
  }

  let _opCounter = 0;
  function makeEnemyMesh(cfg) {
    /* THRAX_ZOMBS_MESH_V34 */
    if (M.chapter === 1 && !cfg.isMerc && window.ThraxZombsKF) {
      const zIdx = (typeof cfg.zombIdx === "number")
        ? ((cfg.zombIdx % 10) + 10) % 10
        : (((M._zombSeq = (M._zombSeq || 0) + 1) - 1) % 10);
      cfg._zombIdx = zIdx;
      return window.ThraxZombsKF.buildZombMesh(zIdx);
    }
    const isMerc = !!cfg.isMerc;
    const opVariant = isMerc ? ((cfg.opVariant != null ? cfg.opVariant : (_opCounter++)) % 4) : -1;
    const opPals = [
      { body: 0x3b3a2e, pants: 0x1c1e22, vest: 0x5c5138, acc: 0x857452, eye: 0x4ade80 }, // Asalto
      { body: 0x1e293b, pants: 0x0f172a, vest: 0x334155, acc: 0x475569, eye: 0x38bdf8 }, // Recon
      { body: 0x27272a, pants: 0x18181b, vest: 0x3f4736, acc: 0xb91c1c, eye: 0xf97316 }, // Breacher
      { body: 0x18181b, pants: 0x090d16, vest: 0x1f2937, acc: 0x6d28d9, eye: 0xa855f7 }  // Comandante
    ];
    const zSkins = [0x5a6b44, 0x686e54, 0x574c44, 0x485b3c];
    const zClothes = [0x2c3624, 0x322926, 0x1f2937, 0x3b2f2f];
    const zIdx = (_opCounter++) % 4;

    const pal = isMerc ? opPals[opVariant] : null;
    const eyeHex = pal ? pal.eye : (parseInt((cfg.eyeCss || "#ef4444").replace("#", ""), 16) || 0xef4444);

    const built = buildOrganicRig({
      bodyCol:  pal ? pal.body : (cfg.boss ? (cfg.bodyCol || 0x365314) : zClothes[zIdx]),
      pantsCol: pal ? pal.pants : 0x171514,
      skinCol:  isMerc ? 0x18181b : (cfg.boss ? (cfg.headCol || 0x5a6b44) : zSkins[zIdx]),
      vestCol:  pal ? pal.vest : 0x1e293b,
      accCol:   pal ? pal.acc : 0x475569,
      eyeHex,
      opVariant,
      tactical: isMerc || cfg.special === "shield",
      isMerc,
      isZombie: !isMerc,
      hasGun:   isMerc,
      gunCol:   0xfacc15
    });
    const g = built.root;

    if (cfg.special === "claws") {
      const dress = new THREE.Mesh(new THREE.ConeGeometry(0.44, 1.02, 12), new THREE.MeshStandardMaterial({ color: 0x312e81, roughness: 0.7 }));
      dress.position.y = 0.72; built.rig.add(dress);
      const hair = new THREE.Mesh(new THREE.SphereGeometry(0.22, 12, 10), new THREE.MeshStandardMaterial({ color: 0x090d16, roughness: 0.8 }));
      hair.position.set(0, 0.04, 0.04); hair.scale.set(1.0, 1.35, 1.05); built.headGrp.add(hair);
      const clawM = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, metalness: 0.9, roughness: 0.2 });
      [built.armL.el, built.armR.el].forEach(el => {
        for (let c = -1; c <= 1; c++) {
          const blade = new THREE.Mesh(new THREE.ConeGeometry(0.022, 0.50, 6), clawM);
          blade.rotation.x = Math.PI; blade.position.set(c * 0.036, -0.52, 0.05); el.add(blade);
        }
      });
    } else if (cfg.special === "boomer") {
      const belly = new THREE.Mesh(new THREE.SphereGeometry(0.50, 14, 12), new THREE.MeshStandardMaterial({ color: 0x65a30d, emissive: 0x1a2e05, roughness: 0.65 }));
      belly.position.set(0, 0.24, 0.20); built.upper.add(belly);
    } else if (cfg.special === "shield") {
      const sh = new THREE.Mesh(new THREE.BoxGeometry(1.06, 1.65, 0.14), new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.88, roughness: 0.3 }));
      sh.position.set(0, 0.25, 0.54);
      const slit = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.14, 0.16), new THREE.MeshBasicMaterial({ color: 0x0ea5e9 }));
      slit.position.set(0, 0.72, 0.54); built.upper.add(sh, slit);
    } else if (cfg.special === "stretcher") {
      const stM = new THREE.Mesh(new THREE.BoxGeometry(0.80, 0.14, 2.05), new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.82 }));
      stM.position.set(0.62, 0.10, 0.82); built.upper.add(stM);
    } else if (cfg.special === "molten") {
      const gear = new THREE.Mesh(new THREE.TorusGeometry(0.44, 0.09, 8, 14), new THREE.MeshBasicMaterial({ color: 0xf97316 }));
      gear.position.set(0, 0.32, -0.26); built.upper.add(gear);
    } else if (cfg.special === "supreme") {
      const aura = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.06, 8, 14), new THREE.MeshBasicMaterial({ color: 0xef4444 }));
      aura.rotation.x = Math.PI / 2; aura.position.y = 0.28; built.headGrp.add(aura);
    }

    const hpBg = new THREE.Mesh(new THREE.PlaneGeometry(0.92, 0.10), new THREE.MeshBasicMaterial({ color: 0x090d16, side: THREE.DoubleSide })); hpBg.position.set(0, 2.28, 0);
    const hpFill = new THREE.Mesh(new THREE.PlaneGeometry(0.88, 0.07), new THREE.MeshBasicMaterial({ color: cfg.boss ? 0xf97316 : 0xef4444, side: THREE.DoubleSide })); hpFill.position.set(0, 2.28, 0.01);
    hpBg.visible = false; hpFill.visible = false;

    let relSpr = null;
    if (isMerc) {
      if (!FX.texCache.relBadge) {
        const rc = document.createElement("canvas"); rc.width = 128; rc.height = 44;
        const rx = rc.getContext("2d");
        rx.fillStyle = "rgba(9, 14, 26, 0.90)"; rx.fillRect(4, 4, 120, 36);
        rx.strokeStyle = "#facc15"; rx.lineWidth = 3; rx.strokeRect(4, 4, 120, 36);
        rx.fillStyle = "#fef08a"; rx.font = "900 18px monospace"; rx.textAlign = "center";
        rx.fillText("↻ RECARGA", 64, 29);
        FX.texCache.relBadge = new THREE.CanvasTexture(rc);
      }
      relSpr = new THREE.Sprite(new THREE.SpriteMaterial({ map: FX.texCache.relBadge, transparent: true }));
      relSpr.scale.set(0.95, 0.32, 1); relSpr.position.set(0, 2.58, 0); relSpr.visible = false;
      g.add(relSpr);
    }

    g.add(hpBg, hpFill);
    g.scale.setScalar(cfg.scale || 1);
    g.traverse(o => { o.frustumCulled = false; });
    g.userData.parts = Object.assign(built, { hpBg, hpFill, relSpr });
    return g;
  }

  function spawnEnemy(cfg) {
    const st = gSt(), wg = gWorld();
    if (!st || !wg) return null;
    // Zombis rabiosos reciben +35% vida y velocidad ligeramente mas agresiva
    const isRabidZombie = !cfg.isMerc && !cfg.boss;
    const finalHp = isRabidZombie ? Math.round((cfg.hp || 90) * 1.35) : (cfg.hp || 110);
    const finalSpd = isRabidZombie ? ((cfg.speed || 4.8) * 1.06) : (cfg.speed || 4.5);

    // Si hay compuerta asignada, hacer que se abra fisicamente al emerger el enemigo
    let sx = cfg.x, sy = cfg.y, sz = cfg.z;
    if (cfg.gate) {
      cfg.gate.openT = 2.4;
      sx = cfg.gate.spawnX + (Math.random() - 0.5) * 1.1;
      sy = cfg.gate.y;
      sz = cfg.gate.spawnZ + (Math.random() - 0.5) * 1.1;
    }

    const mesh = makeEnemyMesh(cfg);
    mesh.position.set(sx, sy, sz);
    wg.add(mesh);
    const ent = Object.assign({
      alive: true, activeTurn: true, boss: !!cfg.boss,
      name: cfg.name || "Enemigo", height: (cfg.height || 2.0) * (cfg.scale || 1),
      hp: finalHp, maxHp: finalHp, lastHp: finalHp,
      pos: new THREE.Vector3(sx, sy, sz),
      knockback: new THREE.Vector3(), mesh,
      isMerc: !!cfg.isMerc, special: cfg.special || "",
      speed: finalSpd, dmg: cfg.dmg || 12,
      twisty: !!cfg.twisty, elevated: !!cfg.elevated,
      magAmmo: 15, reloadCd: 0, fireCd: 0.45 + Math.random() * 0.55,
      burstLeft: 4 + Math.floor(Math.random() * 2), burstPause: 0,
      aiState: "advance", aiTimer: 1.5 + Math.random() * 1.5, crouchAmt: 0,
      lungeCd: 2.2 + Math.random() * 2.5, lungeT: 0,
      grenadeCd: 5.5 + Math.random() * 4, meleeCd: 0,
      abilityCd: 2.5 + Math.random() * 2, stunT: 0, burrowT: 0,
      jumpVy: 0, baseFloorY: sy,
      hitFlash: 0, flinch: 0, recoilKick: 0,
      homeX: cfg.x, homeZ: cfg.z,
      aimPitch: 0, crouchAmt: 0, crouchTarget: 0,
      burstLeft: 0, burstPause: 0.35 + Math.random() * 0.55,
      telegraphT: 0, attackAnimT: 0, throwAnimT: 0,
      combatPhaseT: 1.4 + Math.random() * 1.6,
      strafeDir: Math.random() < 0.5 ? -1 : 1, strafeT: 1.4,
      animPhase: Math.random() * 6, muzzleT: 0,
      rewardCoins: cfg.rewardCoins || 25, _deadHandled: false
    }, cfg.extra || {});
    st.monsters.push(ent);
    /* THRAX_ZOMBS_SPAWN_V34 */
    if (M.chapter === 1 && !cfg.isMerc && window.ThraxZombsKF && typeof cfg._zombIdx === "number") {
      const zSpec = window.ThraxZombsKF.SPECS[cfg._zombIdx];
      if (zSpec) {
        ent.isZombKF = true;
        ent.zombIdx = cfg._zombIdx;
        ent.zombSpec = zSpec;
        ent.name = zSpec.name;
        ent.hp = zSpec.maxHp;
        ent.maxHp = zSpec.maxHp;
        ent.speed = zSpec.speed;
        ent.baseSpeed = zSpec.speed;
        ent.dmg = zSpec.dmg;
        ent.boss = false;
        ent.special = null;
        ent.seed = Math.random() * 12;
        ent.zOffY = 0;
        ent.zVy = 0;
        ent.leapCd = 1.6 + Math.random() * 2.2;
        ent.crawlTimer = 2.2 + Math.random() * 2.8;
        ent.isCrawling = false;
        ent.isPinning = false;
        ent.pinDmgCd = 0;
        ent.grenadeUsed = false;
        ent.attackAnimT = 0;
        ent.baseY = ent.pos ? ent.pos.y : (cfg.y || 0);
      }
    }
    M.enemies.push(ent);
    return ent;
  }

  // Despliegue progresivo de 1 en 1 / 2 en 2 (nunca 18 clones apareciendo al instante)
  function queueHorde(count, makerFn, opts) {
    const o = opts || {};
    for (let i = 0; i < count; i++) {
      M.pendingQueue.push({ idx: i, fn: makerFn, isMercWave: !!o.isMerc });
    }
    M.queueTimer = Math.min(M.queueTimer, 0.35);
  }

  function pumpHordeQueue(dt) {
    // Animar compuertas motorizadas 3D al salir refuerzos
    for (let gi = 0; gi < M.spawnGates.length; gi++) {
      const gt = M.spawnGates[gi];
      if (gt.openT > 0) gt.openT = Math.max(0, gt.openT - (dt || 0.016));
      const wantY = gt.openT > 0 ? 4.35 : 1.68;
      if (gt.doorLeaf) gt.doorLeaf.position.y += (wantY - gt.doorLeaf.position.y) * Math.min(1, (dt || 0.016) * 5.5);
      if (gt.ledMat) gt.ledMat.color.setHex(gt.openT > 0 ? 0xf97316 : 0x38bdf8);
    }

    if (M.graceT > 0) {
      M.graceT = Math.max(0, M.graceT - (dt || 0.016));
      return;
    }
    if (M.pendingQueue.length === 0) return;

    M.queueTimer -= (dt || 0.016);
    if (M.queueTimer > 0) return;

    const aliveMercs = M.enemies.filter(e => e.alive && e.isMerc).length;
    const aliveAll   = M.enemies.filter(e => e.alive).length;
    const nextItem   = M.pendingQueue[0];
    const isMercPhase = nextItem.isMercWave || (M.phase === 1 && M.chapter >= 2);
    const maxCap = isMercPhase ? 6 : 13;

    if ((isMercPhase ? aliveMercs : aliveAll) >= maxCap) {
      M.queueTimer = 0.65;
      return;
    }

    // Sacar refuerzos en escuadras naturales: 1-2 mercenarios o 2-3 zombis por puerta
    const batch = isMercPhase ? (aliveMercs === 0 ? 2 : 1) : (aliveAll < 4 ? 3 : 2);
    let spawned = 0;
    while (M.pendingQueue.length > 0 && spawned < batch && ((isMercPhase ? (aliveMercs + spawned) : (aliveAll + spawned)) < maxCap)) {
      const item = M.pendingQueue.shift();
      item.fn(item.idx);
      spawned++;
    }
    M.queueTimer = isMercPhase ? (2.2 + Math.random() * 0.9) : (1.35 + Math.random() * 0.65);
  }

  // ==================== 9. 4 COMPAÑEROS BOTS COMPETITIVOS ====================
  function makeAllyMesh(cfg) {
    const built = buildOrganicRig({
      bodyCol:  cfg.shirt,
      pantsCol: 0x182132,
      skinCol:  cfg.skin || 0xeab992,
      vestCol:  0x1e293b,
      accCol:   0x334155,
      hairCol:  cfg.hair,
      eyeHex:   cfg.eye || cfg.tracer,
      style:    cfg.style,
      tactical: true,
      isAlly:   true,
      hasGun:   true,
      gunCol:   cfg.tracer,
      isHeavyGun: cfg.name === "Kael"
    });
    const g = built.root;

    const c = document.createElement("canvas"); c.width = 256; c.height = 68;
    const ctx = c.getContext("2d");
    const tex = new THREE.CanvasTexture(c);
    const spr = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true }));
    spr.scale.set(0.88, 0.23, 1); spr.position.set(0, 2.28, 0);
    g.add(spr);

    g.traverse(o => { o.frustumCulled = false; });
    g.userData.parts = Object.assign(built, { ctx, tex, spr });
    return g;
  }

  function refreshAllyTag(a) {
    const p = a.mesh.userData.parts;
    if (!p || !p.ctx) return;
    const hpPct = Math.max(0, Math.min(1, a.hp / a.maxHp));
    const sig = Math.round(hpPct * 20) + (a.alive ? "A" : "D");
    if (a._tagSig === sig) return;
    a._tagSig = sig;
    const x = p.ctx;
    x.clearRect(0, 0, 256, 68);
    x.fillStyle = "rgba(9,14,28,0.85)"; x.fillRect(8, 6, 240, 56);
    x.strokeStyle = a.alive ? a.css : "#ef4444"; x.lineWidth = 4; x.strokeRect(8, 6, 240, 56);
    x.fillStyle = "#f8fafc"; x.font = "900 22px sans-serif"; x.textAlign = "center";
    x.fillText((a.alive ? "🛡️ " : "🩹 ") + a.name, 128, 32);
    x.fillStyle = "#1e293b"; x.fillRect(24, 42, 208, 11);
    x.fillStyle = hpPct > 0.5 ? "#22c55e" : (hpPct > 0.25 ? "#f59e0b" : "#ef4444");
    x.fillRect(24, 42, Math.round(208 * hpPct), 11);
    p.tex.needsUpdate = true;
  }

  function spawnSquadAllies(sx, sy, sz) {
    const wg = gWorld();
    M.allies = [];
    const roster = [
      { name: "Ruby",  style: "ruby",  shirt: 0x0369a1, hair: 0x5c2d16, skin: 0xf1c29b, eye: 0x0284c7, css: "#38bdf8", tracer: 0x38bdf8, dmg: 28, cd: 0.14, ox: -3.4, oz: -0.8 },
      { name: "Kael",  style: "kael",  shirt: 0x065f46, hair: 0x1e293b, skin: 0xdca47a, eye: 0x10b981, css: "#34d399", tracer: 0xfacc15, dmg: 20, cd: 0.09, ox:  3.4, oz: -0.8 },
      { name: "Akane", style: "akane", shirt: 0x5b21b6, hair: 0x0f172a, skin: 0xf3cbb0, eye: 0x7c3aed, css: "#c084fc", tracer: 0xc084fc, dmg: 44, cd: 0.34, ox: -2.6, oz: -2.8 },
      { name: "Dante", style: "dante", shirt: 0x9a3412, hair: 0x2c1b10, skin: 0xd99e73, eye: 0xd97706, css: "#fb923c", tracer: 0xfb923c, dmg: 32, cd: 0.18, ox:  2.6, oz: -2.8 }
    ];
    roster.forEach((r, i) => {
      const mesh = makeAllyMesh(r);
      const ax = Math.max(-M.halfX + 1.5, Math.min(M.halfX - 1.5, sx + r.ox));
      const az = Math.max(-M.halfZ + 1.5, Math.min(M.halfZ - 1.5, sz + r.oz));
      mesh.position.set(ax, sy, az);
      wg.add(mesh);
      const ally = {
        name: r.name, isAlly: true, css: r.css, tracer: r.tracer, alive: true, hp: 170, maxHp: 170,
        reviveT: 0, pos: new THREE.Vector3(ax, sy, az), mesh,
        dmg: r.dmg, cd: r.cd, fireCd: 0.15 + i * 0.06, muzzleT: 0,
        recoilKick: 0, flinch: 0, hitFlash: 0,
        ox: r.ox, oz: r.oz, animPhase: i * 1.7, avoidSign: i % 2 === 0 ? 1 : -1, _tagSig: ""
      };
      refreshAllyTag(ally);
      M.allies.push(ally);
    });
  }

  function dmgAlly(a, amount) {
    if (!a || !a.alive) return;
    a.hp = Math.max(0, a.hp - amount);
    a.flinch = 0.7; a.hitFlash = 0.12;
    refreshAllyTag(a);
    if (a.hp <= 0) {
      a.alive = false; a.reviveT = 13.0; a.mesh.rotation.x = Math.PI * 0.48;
      refreshAllyTag(a);
      gToast("🩹 " + a.name + " cayó — acércate o cúralo con tu botiquín [H].", 2200);
    }
  }

  // ==================== 10. ARROJADIZOS TÁCTICOS (GRANADA / ELÉCTRICA / HUMO) ====================
  function updateThrowBtns() {
    const bg = document.getElementById("bd-btn-gren"); if (bg) bg.textContent = "💣 G ×" + M.throwCounts.gren;
    const be = document.getElementById("bd-btn-emp");  if (be) be.textContent = "⚡ V ×" + M.throwCounts.emp;
    const bs = document.getElementById("bd-btn-smk");  if (bs) bs.textContent = "💨 X ×" + M.throwCounts.smoke;
  }

  function launchThrowable(kind) {
    const st = gSt(), cam = gCam(), wg = gWorld();
    if (!M.active || !st || !cam || !wg || st.mode !== "PLAYING" || st.modalOpen) return;
    if (window.ThraxSurvivalSys && (window.ThraxSurvivalSys.isDowned() || window.ThraxSurvivalSys.isHealing())) return;
    if ((M.throwCounts[kind] || 0) <= 0) { gToast("Sin existencias de ese arrojadizo (recarga en mesa/baúl).", 1600); return; }
    M.throwCounts[kind] -= 1;
    updateThrowBtns();

    const fwd = new THREE.Vector3(); cam.getWorldDirection(fwd);
    const col = kind === "gren" ? 0xf97316 : (kind === "emp" ? 0x38bdf8 : 0x94a3b8);
    const mesh = new THREE.Mesh(new THREE.SphereGeometry(0.22, 8, 8), new THREE.MeshBasicMaterial({ color: col }));
    mesh.position.set(st.player.pos.x, st.player.pos.y + 1.55, st.player.pos.z).addScaledVector(fwd, 0.9);
    wg.add(mesh);
    M.playerThrowables.push({
      kind, mesh, vel: fwd.multiplyScalar(17).add(new THREE.Vector3(0, 4.8, 0)),
      fuse: kind === "gren" ? 1.45 : 0.95, baseY: getSurfaceY(st.player.pos.x, st.player.pos.z, st.player.pos.y)
    });
  }

  function detonateThrowable(th) {
    const wg = gWorld(), pos = th.mesh.position.clone();
    if (th.kind === "gren") {
      if (E().spawnExplosion) E().spawnExplosion(pos, 0xf97316, 6.2);
      spawnFloorDecal(pos.x, pos.y, pos.z, "scorch", 2.6);
      playSfx("launcher");
      M.enemies.forEach(e => {
        if (!e.alive) return;
        const d = e.pos.distanceTo(pos);
        if (d < 6.4) {
          const push = e.pos.clone().sub(pos).setY(0).normalize().multiplyScalar(2.6);
          if (E().damageMonster) E().damageMonster(e, Math.round(165 * (1 - d / 7.5)), push, { isLocal: true, explosive: true });
        }
      });
    } else if (th.kind === "emp") {
      playSfx("emp");
      const ring = new THREE.Mesh(new THREE.RingGeometry(0.6, 5.8, 24), new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.55, side: THREE.DoubleSide }));
      ring.rotation.x = -Math.PI / 2; ring.position.set(pos.x, pos.y + 0.15, pos.z); wg.add(ring);
      M.empZones.push({ mesh: ring, age: 4.5 });
      M.enemies.forEach(e => {
        if (!e.alive) return;
        if (e.pos.distanceTo(pos) < 6.4) {
          e.stunT = Math.max(e.stunT || 0, 4.5);
          if (E().damageMonster) E().damageMonster(e, 70, new THREE.Vector3(), { isLocal: true });
        }
      });
      gToast("⚡ ¡Bomba Eléctrica! Enemigos cercanos paralizados 4.5s.", 1800);
    } else if (th.kind === "smoke") {
      const grp = new THREE.Group(); grp.position.set(pos.x, pos.y + 1.2, pos.z);
      const sMat = new THREE.MeshBasicMaterial({ color: 0xcbd5e1, transparent: true, opacity: 0.42 });
      for (let i = 0; i < 5; i++) {
        const puff = new THREE.Mesh(new THREE.SphereGeometry(1.7 + (i % 2) * 0.6, 8, 8), sMat);
        puff.position.set((i - 2) * 0.9, (i % 2) * 0.6, Math.sin(i * 2) * 0.9);
        grp.add(puff);
      }
      wg.add(grp);
      M.smokeClouds.push({ mesh: grp, x: pos.x, y: pos.y, z: pos.z, age: 7.5 });
      gToast("💨 Cortina de Humo activa (7.5s) — bloquea visión de mercenarios.", 1800);
    }
  }

  // ==================== 11. TEXTURAS PBR PROCEDURALES, MOBILIARIO Y 7 CAPÍTULOS ====================
  function getEnvTex(kind, rx, ry) {
    const key = kind + "_" + (rx || 1) + "_" + (ry || 1);
    if (FX.texCache[key]) return FX.texCache[key];
    const c = document.createElement("canvas"); c.width = 64; c.height = 64;
    const x = c.getContext("2d");

    const addNoise = (n, alpha) => {
      for (let i = 0; i < n; i++) {
        x.fillStyle = i % 2 === 0 ? ("rgba(0,0,0," + alpha + ")") : ("rgba(255,255,255," + (alpha * 0.65) + ")");
        x.fillRect((i * 19 + 7) % 62, (i * 29 + 3) % 62, 2 + (i % 3), 2);
      }
    };

    if (kind === "super_wall") {
      x.fillStyle = "#e2e8f0"; x.fillRect(0, 0, 64, 34);
      x.fillStyle = "#dc2626"; x.fillRect(0, 32, 64, 4);
      x.fillStyle = "#0284c7"; x.fillRect(0, 36, 64, 2);
      x.fillStyle = "#94a3b8"; x.fillRect(0, 38, 64, 26);
      x.fillStyle = "rgba(15,23,42,0.18)";
      for (let gx = 0; gx < 64; gx += 16) x.fillRect(gx, 38, 1, 26);
      for (let y = 38; y < 64; y += 8) x.fillRect(0, y, 64, 1);
      addNoise(50, 0.06);
    } else if (kind === "freezer_wall") {
      x.fillStyle = "#1e293b"; x.fillRect(0, 0, 64, 64);
      x.fillStyle = "#334155";
      for (let gx = 0; gx < 64; gx += 16) x.fillRect(gx + 1, 2, 14, 60);
      x.fillStyle = "#0ea5e9"; x.fillRect(0, 28, 64, 3);
      addNoise(45, 0.08);
    } else if (kind === "school_wall") {
      x.fillStyle = "#cbd5e1"; x.fillRect(0, 0, 64, 34);
      x.fillStyle = "#1e293b"; x.fillRect(0, 33, 64, 3);
      x.fillStyle = "#264653"; x.fillRect(0, 36, 64, 28);
      x.fillStyle = "rgba(15,23,42,0.28)";
      for (let y = 36; y < 64; y += 7) x.fillRect(0, y, 64, 1);
      for (let gx = 0; gx < 64; gx += 16) x.fillRect(gx, 36, 1, 28);
      x.fillStyle = "#0f172a"; x.fillRect(0, 61, 64, 3);
      addNoise(55, 0.07);
    } else if (kind === "hosp_wall") {
      x.fillStyle = "#dbeafe"; x.fillRect(0, 0, 64, 36);
      x.fillStyle = "#0284c7"; x.fillRect(0, 34, 64, 3);
      x.fillStyle = "#93c5fd"; x.fillRect(0, 37, 64, 27);
      x.fillStyle = "rgba(30,58,138,0.18)";
      for (let gx = 0; gx < 64; gx += 16) x.fillRect(gx, 37, 1, 27);
      addNoise(45, 0.06);
    } else if (kind === "metro_wall") {
      x.fillStyle = "#334155"; x.fillRect(0, 0, 64, 64);
      x.fillStyle = "#1e293b";
      for (let y = 0; y < 64; y += 8) x.fillRect(0, y, 64, 1);
      for (let gx = 0; gx < 64; gx += 16) x.fillRect(gx, 0, 1, 64);
      x.fillStyle = "#eab308"; x.fillRect(0, 44, 64, 4);
      addNoise(70, 0.14);
    } else if (kind === "brick") {
      x.fillStyle = "#4b5563"; x.fillRect(0, 0, 64, 64);
      const bCols = ["#7f3f38", "#6d322c", "#8c4a42", "#5f2c27"];
      for (let r = 0; r < 8; r++) {
        const off = (r % 2) * 8;
        for (let k = -1; k < 5; k++) {
          x.fillStyle = bCols[(r * 3 + k + 12) % bCols.length];
          x.fillRect(k * 16 + off + 1, r * 8 + 1, 14, 6);
        }
      }
      addNoise(40, 0.09);
    } else if (kind === "bunker_wall") {
      x.fillStyle = "#44403c"; x.fillRect(0, 0, 64, 64);
      x.fillStyle = "#292524"; x.fillRect(0, 0, 64, 3); x.fillRect(0, 32, 64, 2); x.fillRect(31, 0, 2, 64);
      x.fillStyle = "#57534e"; x.fillRect(6, 6, 4, 4); x.fillRect(54, 6, 4, 4); x.fillRect(6, 54, 4, 4); x.fillRect(54, 54, 4, 4);
      addNoise(85, 0.11);
    } else if (kind === "factory_floor") {
      x.fillStyle = "#27272a"; x.fillRect(0, 0, 64, 64);
      x.fillStyle = "#3f3f46";
      for (let y = 0; y < 64; y += 8) for (let gx = 0; gx < 64; gx += 8) x.fillRect(gx + 1, y + 1, 5, 2);
      x.strokeStyle = "#18181b"; x.lineWidth = 2; x.strokeRect(1, 1, 62, 62);
      addNoise(50, 0.08);
    } else if (kind === "hazard") {
      x.fillStyle = "#facc15"; x.fillRect(0, 0, 64, 64);
      x.fillStyle = "#111827";
      for (let i = -64; i < 128; i += 20) {
        x.beginPath(); x.moveTo(i, 0); x.lineTo(i + 10, 0); x.lineTo(i - 22, 64); x.lineTo(i - 32, 64); x.closePath(); x.fill();
      }
    } else if (kind === "asphalt") {
      x.fillStyle = "#27272a"; x.fillRect(0, 0, 64, 64);
      addNoise(130, 0.12);
      x.fillStyle = "rgba(250,204,21,0.18)"; x.fillRect(0, 30, 64, 3);
    } else if (kind === "super_floor") {
      x.fillStyle = "#cbd5e1"; x.fillRect(0, 0, 64, 64);
      x.fillStyle = "#94a3b8"; x.fillRect(0, 0, 32, 32); x.fillRect(32, 32, 32, 32);
      addNoise(65, 0.08);
    } else if (kind === "hosp_floor") {
      x.fillStyle = "#e2e8f0"; x.fillRect(0, 0, 64, 64);
      x.fillStyle = "#cbd5e1"; x.fillRect(0, 0, 64, 1); x.fillRect(0, 32, 64, 1); x.fillRect(0, 0, 1, 64); x.fillRect(32, 0, 1, 64);
      addNoise(50, 0.06);
    } else if (kind === "roof_concrete") {
      x.fillStyle = "#4b5563"; x.fillRect(0, 0, 64, 64);
      x.fillStyle = "#374151"; x.fillRect(0, 0, 64, 2); x.fillRect(0, 0, 2, 64);
      addNoise(95, 0.10);
    } else {
      // school_floor / port_concrete por defecto
      x.fillStyle = kind === "port_concrete" ? "#475569" : "#94a3b8"; x.fillRect(0, 0, 64, 64);
      x.fillStyle = kind === "port_concrete" ? "#3b4758" : "#8291a3"; x.fillRect(0, 0, 32, 32); x.fillRect(32, 32, 32, 32);
      x.fillStyle = "rgba(15,23,42,0.22)"; x.fillRect(0, 0, 64, 1); x.fillRect(0, 32, 64, 1); x.fillRect(0, 0, 1, 64); x.fillRect(32, 0, 1, 64);
      addNoise(75, 0.08);
    }

    const t = new THREE.CanvasTexture(c);
    t.magFilter = THREE.NearestFilter; t.minFilter = THREE.NearestFilter;
    t.wrapS = THREE.RepeatWrapping; t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(rx || 8, ry || 8);
    FX.texCache[key] = t;
    return t;
  }

  function setupLightsAndEnv(wg, bgHex, fogDens, ambInt, dirInt) {
    const sc = gScene();
    if (sc) { sc.background = new THREE.Color(bgHex); sc.fog = new THREE.FogExp2(bgHex, fogDens); }
    M.ambientLightObj = new THREE.HemisphereLight(0xe0f2fe, 0x1e293b, ambInt);
    M.dirLightObj = new THREE.DirectionalLight(0xfffbeb, dirInt);
    M.dirLightObj.position.set(16, 48, 12);
    M.flashLightObj = new THREE.SpotLight(0xfffbeb, 0, 34, Math.PI * 0.26, 0.45, 1.0);
    M.flashTargetObj = new THREE.Object3D();
    wg.add(M.ambientLightObj, M.dirLightObj, M.flashLightObj, M.flashTargetObj);
    M.flashLightObj.target = M.flashTargetObj;
  }

  function addPerimeterWalls(wg, y, wallH, mat) {
    const wN = new THREE.Mesh(new THREE.BoxGeometry(M.halfX * 2, wallH, 0.55), mat); wN.position.set(0, y + wallH * 0.5, -M.halfZ);
    const wS = wN.clone(); wS.position.z = M.halfZ;
    const wW = new THREE.Mesh(new THREE.BoxGeometry(0.55, wallH, M.halfZ * 2), mat); wW.position.set(-M.halfX, y + wallH * 0.5, 0);
    const wE = wW.clone(); wE.position.x = M.halfX;
    wg.add(wN, wS, wW, wE);
  }

  function addCeilingFixtures(wg, y, h, countX, flickerIdx, lightHex) {
    const housM = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.7, roughness: 0.4 });
    for (let i = 0; i < countX; i++) {
      const fx = -M.halfX * 0.58 + (i / Math.max(1, countX - 1)) * (M.halfX * 1.16);
      const hous = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.14, 0.52), housM);
      hous.position.set(fx, y + h - 0.36, 0);
      const tubeMat = new THREE.MeshBasicMaterial({ color: lightHex || 0xf8fafc });
      const tube = new THREE.Mesh(new THREE.BoxGeometry(3.1, 0.08, 0.34), tubeMat);
      tube.position.set(fx, y + h - 0.44, 0);
      wg.add(hous, tube);
      if (i === flickerIdx) {
        const pl = new THREE.PointLight(lightHex || 0xfef3c7, 0.95, 22);
        pl.position.set(fx, y + h - 0.9, 0);
        wg.add(pl);
        FX.flickerLights.push({ kind: "tube", light: pl, mat: tubeMat, base: 0.95, seed: fx * 1.7 + y });
      }
    }
  }

  function addEmergencyBeacon(wg, x, y, z, colHex) {
    const base = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.32, 0.20), new THREE.MeshStandardMaterial({ color: 0x0f172a }));
    base.position.set(x, y, z);
    const bMat = new THREE.MeshBasicMaterial({ color: colHex || 0xef4444, transparent: true, opacity: 0.9 });
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.16, 8, 8), bMat);
    bulb.position.set(x, y, z + (z < 0 ? 0.14 : -0.14));
    const pl = new THREE.PointLight(colHex || 0xef4444, 0.85, 11);
    pl.position.copy(bulb.position);
    wg.add(base, bulb, pl);
    FX.flickerLights.push({ kind: "beacon", light: pl, mat: bMat, base: 0.85, seed: x + z });
  }

  // ---- MOBILIARIO DETALLADO POR ESCENARIO ----
  function addDeskAndChair(wg, y, x, z, rotY, overturned) {
    const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = rotY || 0;
    const wood = new THREE.MeshStandardMaterial({ color: 0x854d0e, roughness: 0.72 });
    const steel = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.75, roughness: 0.4 });
    const top = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.09, 0.78), wood); top.position.y = 0.80;
    const mod = new THREE.Mesh(new THREE.BoxGeometry(1.38, 0.38, 0.07), wood); mod.position.set(0, 0.56, 0.30);
    [[-0.65,-0.32],[0.65,-0.32],[-0.65,0.32],[0.65,0.32]].forEach(([lx,lz]) => {
      const l = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.78, 0.07), steel); l.position.set(lx, 0.39, lz); g.add(l);
    });
    g.add(top, mod);
    if (overturned) { g.rotation.x = Math.PI * 0.46; g.position.y = y + 0.42; }
    else {
      const seat = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.07, 0.52), wood); seat.position.set(0, 0.46, -0.62);
      const back = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.42, 0.06), wood); back.position.set(0, 0.72, -0.86);
      g.add(seat, back);
    }
    wg.add(g);
    const r90 = Math.abs(Math.sin(rotY || 0)) > 0.7;
    addCol(y, x, z, r90 ? 0.95 : 1.55, r90 ? 1.55 : 0.95);
  }

  function addLockerRow(wg, y, x, z, count, rotY) {
    const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = rotY || 0;
    const wTot = count * 0.70;
    const body = new THREE.Mesh(new THREE.BoxGeometry(wTot, 2.35, 0.62), new THREE.MeshStandardMaterial({ color: 0x3b82f6, metalness: 0.55, roughness: 0.42 }));
    body.position.y = 1.175; g.add(body);
    const dark = new THREE.MeshStandardMaterial({ color: 0x0f172a });
    for (let i = 0; i < count; i++) {
      const lx = -wTot * 0.5 + 0.35 + i * 0.70;
      const v = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.14, 0.04), dark); v.position.set(lx, 1.96, 0.32);
      const s = new THREE.Mesh(new THREE.BoxGeometry(0.03, 2.25, 0.04), dark); s.position.set(lx - 0.34, 1.18, 0.32);
      g.add(v, s);
    }
    wg.add(g);
    const r90 = Math.abs(Math.sin(rotY || 0)) > 0.7;
    addCol(y, x, z, r90 ? 0.68 : wTot, r90 ? wTot : 0.68);
  }

  function addChalkboard(wg, y, x, z, rotY) {
    const g = new THREE.Group(); g.position.set(x, y + 2.2, z); g.rotation.y = rotY || 0;
    const frame = new THREE.Mesh(new THREE.BoxGeometry(4.4, 1.75, 0.12), new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.75 }));
    const board = new THREE.Mesh(new THREE.BoxGeometry(4.15, 1.52, 0.15), new THREE.MeshStandardMaterial({ color: 0x14532d, roughness: 0.9 }));
    g.add(frame, board); wg.add(g);
  }

  function addShelfUnit(wg, y, x, z, lenZ) {
    const g = new THREE.Group(); g.position.set(x, y, z);
    const frameM = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.72, roughness: 0.40 });
    const trayM  = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.35, roughness: 0.55 });
    const stripM = new THREE.MeshBasicMaterial({ color: 0xfacc15 });
    const back   = new THREE.Mesh(new THREE.BoxGeometry(0.10, 2.35, lenZ), frameM); back.position.y = 1.175;
    const base   = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.20, lenZ), frameM); base.position.y = 0.10;
    const capTop = new THREE.Mesh(new THREE.BoxGeometry(1.38, 0.14, lenZ + 0.06), new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.5 })); capTop.position.y = 2.38;
    g.add(back, base, capTop);

    // Postes verticales metalicos
    [-lenZ * 0.48, 0, lenZ * 0.48].forEach(pz => {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.12, 2.36, 0.12), frameM); post.position.set(0, 1.18, pz); g.add(post);
    });

    const pCols = [0xdc2626, 0x0284c7, 0x16a34a, 0xd97706, 0x7c3aed, 0xca8a04, 0x0f766e];
    for (let lv = 0; lv < 3; lv++) {
      const sy = 0.52 + lv * 0.62;
      const tray = new THREE.Mesh(new THREE.BoxGeometry(1.34, 0.06, lenZ), trayM); tray.position.y = sy; g.add(tray);
      // Tira de precios en ambos bordes
      [-0.68, 0.68].forEach(ex => {
        const st = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.055, lenZ), stripM); st.position.set(ex, sy, 0); g.add(st);
      });
      // Productos variados en ambos lados (cajas, botellas y latas pequenas en vez de cubos gigantes)
      const countZ = Math.max(4, Math.floor(lenZ / 0.85));
      for (let b = 0; b < countZ; b++) {
        const pz = -lenZ * 0.43 + (b / Math.max(1, countZ - 1)) * (lenZ * 0.86);
        [-0.36, 0.36].forEach((sideX, sIdx) => {
          const seed = lv * 13 + b * 7 + sIdx * 3;
          if (seed % 5 === 0) return; // Huecos realistas de saqueo
          const col = pCols[seed % pCols.length];
          const pMat = new THREE.MeshStandardMaterial({ color: col, roughness: 0.52, metalness: (seed % 3 === 0) ? 0.45 : 0.10 });
          if (seed % 3 === 0) {
            // Botella / garrafa
            const bot = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 0.36, 8), pMat);
            bot.position.set(sideX, sy + 0.21, pz); g.add(bot);
            const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.08, 6), trayM);
            cap.position.set(sideX, sy + 0.42, pz); g.add(cap);
          } else {
            // Caja de producto con banda de etiqueta blanca
            const bw = 0.36, bh = 0.32 + (seed % 2) * 0.09, bd0 = 0.46;
            const bx = new THREE.Mesh(new THREE.BoxGeometry(bw, bh, bd0), pMat);
            bx.position.set(sideX, sy + 0.03 + bh * 0.5, pz);
            const lbl = new THREE.Mesh(new THREE.BoxGeometry(bw + 0.015, bh * 0.32, bd0 * 0.72), trayM);
            lbl.position.set(sideX, sy + 0.03 + bh * 0.55, pz);
            g.add(bx, lbl);
          }
        });
      }
    }
    wg.add(g); addCol(y, x, z, 1.44, lenZ, 2.40);
  }

  function addShoppingCart(wg, y, x, z, rotY) {
    const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = rotY || 0;
    const wireM = new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.85, roughness: 0.28, wireframe: false });
    const darkM = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.7 });
    const redM  = new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.45 });
    const base  = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.06, 1.15), wireM); base.position.y = 0.24;
    const bask  = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.44, 0.96), new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.8, roughness: 0.3, transparent: true, opacity: 0.55 }));
    bask.position.set(0, 0.66, -0.05);
    const rim   = new THREE.Mesh(new THREE.BoxGeometry(0.78, 0.05, 1.00), wireM); rim.position.set(0, 0.88, -0.05);
    const hdl   = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.78, 8), redM); hdl.rotation.z = Math.PI / 2; hdl.position.set(0, 0.96, 0.52);
    [[-0.32, -0.45], [0.32, -0.45], [-0.32, 0.45], [0.32, 0.45]].forEach(([wx, wz]) => {
      const wh = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.06, 8), darkM); wh.rotation.z = Math.PI / 2; wh.position.set(wx, 0.09, wz); g.add(wh);
    });
    g.add(base, bask, rim, hdl); wg.add(g);
    addCol(y, x, z, 0.9, 1.25, 0.95);
  }

  function addGasPump(wg, y, x, z) {
    const g = new THREE.Group(); g.position.set(x, y, z);
    const concM = new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.88 });
    const redM  = new THREE.MeshStandardMaterial({ color: 0xb91c1c, roughness: 0.38, metalness: 0.35 });
    const darkM = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.48, metalness: 0.75 });
    const steelM = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.32, metalness: 0.80 });

    // Isleta de concreto con borde amarillo
    const isl = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.22, 2.2), concM); isl.position.y = 0.11;
    const curb = new THREE.Mesh(new THREE.BoxGeometry(1.94, 0.08, 2.24), new THREE.MeshBasicMaterial({ color: 0xfacc15 })); curb.position.y = 0.04;
    // Cuerpo del surtidor
    const body = new THREE.Mesh(new THREE.BoxGeometry(1.05, 1.92, 0.72), redM); body.position.y = 1.18;
    const topCap = new THREE.Mesh(new THREE.BoxGeometry(1.16, 0.24, 0.82), darkM); topCap.position.y = 2.22;
    const midPanel = new THREE.Mesh(new THREE.BoxGeometry(1.09, 0.68, 0.60), steelM); midPanel.position.y = 1.56;
    // Pantalla digital luminosa
    const scrC = document.createElement("canvas"); scrC.width = 128; scrC.height = 64;
    const sx = scrC.getContext("2d");
    sx.fillStyle = "#06151f"; sx.fillRect(0, 0, 128, 64);
    sx.fillStyle = "#38bdf8"; sx.font = "900 18px monospace"; sx.fillText("95 OCT", 10, 24);
    sx.fillStyle = "#4ade80"; sx.font = "900 22px monospace"; sx.fillText("$ 00.00", 10, 52);
    const scrM = new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(scrC) });
    [-0.555, 0.555].forEach(ox => {
      const scr = new THREE.Mesh(new THREE.PlaneGeometry(0.50, 0.28), scrM);
      scr.rotation.y = ox > 0 ? Math.PI / 2 : -Math.PI / 2; scr.position.set(ox, 1.62, 0); g.add(scr);
    });
    // Manguera y pistola lateral
    const hose = new THREE.Mesh(new THREE.TorusGeometry(0.38, 0.032, 6, 12, Math.PI * 1.15), darkM);
    hose.rotation.y = Math.PI / 2; hose.position.set(0, 1.24, 0.42);
    const nozz = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.26, 0.16), steelM); nozz.position.set(0, 1.46, 0.42);
    g.add(isl, curb, body, topCap, midPanel, hose, nozz);
    wg.add(g); addCol(y, x, z, 1.8, 2.0);
  }

  function addSignBanner(wg, text, bgCss, txtCss, w, h, x, y, z, rotY) {
    const c = document.createElement("canvas"); c.width = 512; c.height = 112;
    const cx = c.getContext("2d");
    cx.fillStyle = bgCss || "#0f172a"; cx.fillRect(0, 0, 512, 112);
    cx.strokeStyle = txtCss || "#facc15"; cx.lineWidth = 6; cx.strokeRect(4, 4, 504, 104);
    cx.fillStyle = txtCss || "#ffffff"; cx.font = "900 48px sans-serif"; cx.textAlign = "center";
    cx.fillText(text, 256, 72);
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.18), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c) }));
    m.position.set(x, y, z); m.rotation.y = rotY || 0;
    wg.add(m);
  }

  function makeGasCansCluster(y, x, z) {
    const g = new THREE.Group(); g.position.set(x, y, z);
    const redM = new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.42, metalness: 0.25 });
    const yelM = new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.4 });
    [[-0.35, -0.15, 0.2], [0.35, 0.12, -0.35], [0, -0.35, 0.8]].forEach(([ox, oz, ry]) => {
      const can = new THREE.Group(); can.position.set(ox, 0, oz); can.rotation.y = ry;
      const b = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.56, 0.24), redM); b.position.y = 0.28;
      const h = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.08, 0.08), redM); h.position.set(-0.04, 0.60, 0);
      const sp = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.045, 0.18, 6), yelM); sp.position.set(0.14, 0.62, 0); sp.rotation.z = -0.35;
      can.add(b, h, sp); g.add(can);
    });
    const glow = new THREE.PointLight(0xf97316, 1.4, 7); glow.position.y = 1.1; g.add(glow);
    return g;
  }

  function addHospitalBed(wg, y, x, z, rotY) {
    const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = rotY || 0;
    const frame = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.22, 1.0), new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.75 })); frame.position.y = 0.56;
    const matt = new THREE.Mesh(new THREE.BoxGeometry(1.98, 0.24, 0.92), new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.85 })); matt.position.y = 0.78;
    const blank = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.26, 0.94), new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.85 })); blank.position.set(0.38, 0.79, 0);
    const pill = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.14, 0.66), new THREE.MeshStandardMaterial({ color: 0xe2e8f0 })); pill.position.set(-0.72, 0.95, 0);
    const ivPole = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.9, 6), new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.85 })); ivPole.position.set(-0.95, 0.95, 0.62);
    const ivBag = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.24, 0.08), new THREE.MeshBasicMaterial({ color: 0x7dd3fc })); ivBag.position.set(-0.95, 1.72, 0.62);
    g.add(frame, matt, blank, pill, ivPole, ivBag); wg.add(g);
    const r90 = Math.abs(Math.sin(rotY || 0)) > 0.7;
    addCol(y, x, z, r90 ? 1.1 : 2.15, r90 ? 2.15 : 1.1);
  }

  function addShippingContainer(wg, y, x, z, colHex) {
    const g = new THREE.Group(); g.position.set(x, y, z);
    const bodyM = new THREE.MeshStandardMaterial({ color: colHex, roughness: 0.62, metalness: 0.45 });
    const ribM = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.5, metalness: 0.75 });
    const body = new THREE.Mesh(new THREE.BoxGeometry(4.2, 2.8, 2.4), bodyM); body.position.y = 1.4; g.add(body);
    for (let r = -1.7; r <= 1.75; r += 0.56) {
      const rib = new THREE.Mesh(new THREE.BoxGeometry(0.14, 2.62, 2.48), bodyM); rib.position.set(r, 1.4, 0); g.add(rib);
    }
    const frameT = new THREE.Mesh(new THREE.BoxGeometry(4.26, 0.16, 2.48), ribM); frameT.position.y = 2.74;
    const frameB = frameT.clone(); frameB.position.y = 0.08;
    g.add(frameT, frameB); wg.add(g);
    addCol(y, x, z, 4.2, 2.4, 2.75);
  }

  function addSubwayCar(wg, y, x, z) {
    const g = new THREE.Group(); g.position.set(x, y, z);
    const hull = new THREE.Mesh(new THREE.BoxGeometry(7.6, 2.95, 2.8), new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.62, roughness: 0.48 })); hull.position.y = 1.55;
    const stripe = new THREE.Mesh(new THREE.BoxGeometry(7.64, 0.34, 2.84), new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.5 })); stripe.position.y = 1.15;
    const winM = new THREE.MeshBasicMaterial({ color: 0x0f172a });
    for (let w = -2.6; w <= 2.65; w += 1.3) {
      const wn = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.85, 2.86), winM); wn.position.set(w, 2.02, 0); g.add(wn);
    }
    const hl = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.28, 1.8), new THREE.MeshBasicMaterial({ color: 0xfef08a })); hl.position.set(-3.82, 1.0, 0);
    g.add(hull, stripe, hl); wg.add(g);
    addCol(y, x, z, 7.6, 2.8, 3.00);
  }

  function addFactoryMachine(wg, y, x, z) {
    const g = new THREE.Group(); g.position.set(x, y, z);
    const steel = new THREE.MeshStandardMaterial({ color: 0x3f3f46, metalness: 0.78, roughness: 0.42 });
    const hazM = new THREE.MeshStandardMaterial({ map: getEnvTex("hazard", 2, 1), roughness: 0.5 });
    const base = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.42, 3.2), hazM); base.position.y = 0.21;
    const core = new THREE.Mesh(new THREE.BoxGeometry(3.2, 2.35, 2.8), steel); core.position.y = 1.58;
    const lava = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.14, 1.8), new THREE.MeshBasicMaterial({ color: 0xf97316 })); lava.position.y = 2.80;
    const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 2.2, 10), steel); pipe.position.set(-1.1, 3.5, 0.9);
    g.add(base, core, lava, pipe); wg.add(g);
    addCol(y, x, z, 3.6, 3.2, 2.80);
  }

  function addMilitaryBarricade(wg, y, x, z) {
    const g = new THREE.Group(); g.position.set(x, y, z);
    const conc = new THREE.MeshStandardMaterial({ color: 0x57534e, roughness: 0.9 });
    const bagM = new THREE.MeshStandardMaterial({ color: 0x857452, roughness: 0.92 });
    const wall = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.25, 4.2), conc); wall.position.y = 0.625; g.add(wall);
    for (let s = -1.6; s <= 1.65; s += 0.82) {
      const bag = new THREE.Mesh(new THREE.SphereGeometry(0.36, 8, 6), bagM);
      bag.scale.set(1.2, 0.65, 1.15); bag.position.set(0, 1.38, s); g.add(bag);
    }
    wg.add(g); addCol(y, x, z, 1.7, 4.3, 1.45);
  }

  // ---- CAPÍTULO 1: EDIFICIO ESTUDIANTIL DE 5 PISOS + CALLE ----
  function buildChapter1(wg) {
    M.halfX = 18; M.halfZ = 14.5;
    M.floors = [0, FH, FH * 2, FH * 3, FH * 4, FH * 5];
    setupLightsAndEnv(wg, 0x162944, 0.009, 1.25, 1.05);

    const roofMat   = new THREE.MeshStandardMaterial({ map: getEnvTex("roof_concrete", 12, 10), roughness: 0.92 });
    const floorMat  = new THREE.MeshStandardMaterial({ map: getEnvTex("school_floor", 14, 11), roughness: 0.68 });
    const streetMat = new THREE.MeshStandardMaterial({ map: getEnvTex("asphalt", 12, 10), roughness: 0.92 });
    const wallMat   = new THREE.MeshStandardMaterial({ map: getEnvTex("school_wall", 8, 1), roughness: 0.76 });
    const brickMat  = new THREE.MeshStandardMaterial({ map: getEnvTex("brick", 12, 1), roughness: 0.88 });
    const metalM    = new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.78, roughness: 0.42 });

    const sDef = [
      { id: "s_roof", yTop: FH * 5, yBot: FH * 4, xMin: 12.2, xMax: 16.6, zStart: -9.0, zEnd: 2.5, color: 0xe2e8f0, locked: false },
      { id: "s_p5",   yTop: FH * 4, yBot: FH * 3, xMin: -16.6, xMax: -12.2, zStart: -9.0, zEnd: 2.5, color: 0xffffff, locked: true },
      { id: "s_p4",   yTop: FH * 3, yBot: FH * 2, xMin: 12.2, xMax: 16.6, zStart: -2.5, zEnd: 9.0, color: 0xe2e8f0, locked: true },
      { id: "s_p3",   yTop: FH * 2, yBot: FH * 1, xMin: -16.6, xMax: -12.2, zStart: -2.5, zEnd: 9.0, color: 0xe2e8f0, locked: true },
      { id: "s_p2",   yTop: FH * 1, yBot: 0,      xMin: 12.2, xMax: 16.6, zStart: -9.0, zEnd: 2.5, color: 0xb45309, locked: true }
    ];

    for (let fl = 0; fl <= 5; fl++) {
      const y = FH * fl;
      const hole = sDef.find(s => Math.abs(s.yTop - y) < 0.2) || null;
      addSlabWithHole(wg, y, fl === 0 ? streetMat : (fl === 5 ? roofMat : floorMat), hole);
      addPerimeterWalls(wg, y, fl === 5 ? 1.45 : FH, fl === 5 ? brickMat : wallMat);
      if (fl >= 1 && fl <= 4) {
        addCeilingFixtures(wg, y, FH, 3, fl % 3, fl === 1 ? 0xfecaca : 0xfef9c3);
        const pl = new THREE.PointLight(fl === 1 ? 0xfca5a5 : 0xfef3c7, 0.95, 28); pl.position.set(0, y + FH - 0.8, 0); wg.add(pl);
        addEmergencyBeacon(wg, 0, y + 3.6, -M.halfZ + 0.35, fl === 1 ? 0xef4444 : 0x38bdf8);
      }
    }
    sDef.forEach(s => addStair(wg, s));

    // Techo (y=FH*5): Mesa de arsenal + tanque de agua + unidades HVAC + viento
    addArsenalStation(wg, FH * 5, 0, -2.5, "Mesa de Arsenal Completo [E]");
    const wt = new THREE.Mesh(new THREE.CylinderGeometry(1.9, 1.9, 2.6, 12), metalM); wt.position.set(-13.5, FH * 5 + 3.8, 9.8);
    const wtCap = new THREE.Mesh(new THREE.ConeGeometry(2.1, 1.0, 12), new THREE.MeshStandardMaterial({ color: 0x1e293b })); wtCap.position.set(-13.5, FH * 5 + 5.6, 9.8);
    const legSteel = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.78, roughness: 0.42 });
    const wtDeck = new THREE.Mesh(new THREE.CylinderGeometry(2.05, 2.05, 0.16, 12), legSteel);
    wtDeck.position.set(-13.5, FH * 5 + 2.45, 9.8);
    [[-14.6, 8.7], [-12.4, 8.7], [-14.6, 10.9], [-12.4, 10.9]].forEach(([tx, tz]) => {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.22, 2.50, 0.22), legSteel);
      leg.position.set(tx, FH * 5 + 1.25, tz); wg.add(leg);
    });
    const brace1 = new THREE.Mesh(new THREE.BoxGeometry(2.35, 0.14, 0.14), legSteel); brace1.position.set(-13.5, FH * 5 + 1.2, 8.7);
    const brace2 = brace1.clone(); brace2.position.z = 10.9;
    wg.add(wt, wtCap, wtDeck, brace1, brace2); addCol(FH * 5, -13.5, 9.8, 2.9, 2.9);
    addBoxProp(wg, FH * 5, -6.5, 10.2, 2.6, 1.3, 1.8, 0x64748b, true);
    addBoxProp(wg, FH * 5,  4.5, 10.2, 2.6, 1.3, 1.8, 0x64748b, true);
    const windM = new THREE.MeshBasicMaterial({ color: 0xbae6fd, transparent: true, opacity: 0.42 });
    for (let i = 0; i < 26; i++) {
      const w = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.04, 0.04), windM);
      w.position.set((Math.random() - 0.5) * 32, FH * 5 + 0.8 + Math.random() * 4.5, (Math.random() - 0.5) * 26);
      wg.add(w); M.windParticles.push(w);
    }

    // Piso 5 (y=FH*4): Aulas, pizarrones, lockers, pupitres volcados y obstaculos de tropiezo
    addBoxProp(wg, FH * 4,  5.5, -5.0, 0.5, 5.1, 10.0, 0x334155, true);
    addBoxProp(wg, FH * 4, -5.5,  5.0, 0.5, 5.1, 10.0, 0x334155, true);
    addChalkboard(wg, FH * 4,  5.18, -5.0, -Math.PI / 2);
    addChalkboard(wg, FH * 4, -5.18,  5.0,  Math.PI / 2);
    addLockerRow(wg, FH * 4, 0, -13.6, 7, 0);
    addDeskAndChair(wg, FH * 4,  2.5,  4.8, 0.25, true);
    addDeskAndChair(wg, FH * 4, -2.5, -4.8, -0.25, true);
    addDeskAndChair(wg, FH * 4,  9.2,  8.5, 1.2, false);
    spawnWorldPickup({ type: "grenade", grenKind: "gren", x: -10.2, y: FH * 4, z: -9.5, floorY: FH * 4 });
    spawnWorldPickup({ type: "ammo", x: 10.2, y: FH * 4, z: -9.5, floorY: FH * 4 });
    spawnWorldPickup({ type: "grenade", grenKind: "emp", x: 8.5, y: FH * 3, z: 8.5, floorY: FH * 3 });
    spawnWorldPickup({ type: "grenade", grenKind: "smoke", x: -8.5, y: FH * 2, z: 9.5, floorY: FH * 2 });
    spawnWorldPickup({ type: "ammo", x: 8.5, y: FH * 1, z: 8.5, floorY: FH * 1 });
    /* THRAX_CH1_FLAMMABLES_V34: objetos inflamables para el Zomb #5 Igneo + contraste pixel nitido */
    M.flammables = [];
    if (window.ThraxZombsKF && window.ThraxZombsKF.createFlammableProp) {
      [
        [-5.2, FH * 4,  4.2, "crate"],  [ 5.4, FH * 4, -4.4, "barrel"],
        [-6.0, FH * 3, -5.0, "barrel"], [ 6.2, FH * 3,  5.0, "crate"],
        [-4.8, FH * 2,  5.5, "crate"],  [ 6.0, FH * 2, -4.5, "barrel"],
        [-6.5, FH * 1, -5.2, "barrel"], [ 5.8, FH * 1,  4.8, "crate"],
        [-5.0, 0,       4.6, "crate"],  [ 5.2, 0,      -5.0, "barrel"],
        [ 0.0, FH * 2, -6.2, "barrel"], [ 0.0, FH * 1,  5.8, "crate"]
      ].forEach(([fx, fy, fz, fk]) => {
        M.flammables.push(window.ThraxZombsKF.createFlammableProp(wg, fx, fy, fz, fk));
      });
    }
    // Mejorar nitidez pixel y contraste en los materiales del Escenario 1 sin perder color
    if (wg && wg.traverse) {
      wg.traverse(obj => {
        if (obj && obj.isMesh && obj.material && obj.material.map) {
          obj.material.map.magFilter = THREE.NearestFilter;
          obj.material.map.needsUpdate = true;
        }
      });
    }
    for (let k = 0; k < 18; k++) {
      const px = -10 + (k % 6) * 3.8 + Math.sin(k) * 0.6;
      const pz = -9 + Math.floor(k / 6) * 7.5 + Math.cos(k) * 0.8;
      const kind = k % 3;
      const m = addBoxProp(wg, FH * 4, px, pz, kind === 0 ? 0.7 : 0.55, kind === 0 ? 0.52 : 0.10, 0.55, kind === 0 ? 0x92400e : (kind === 1 ? 0x38bdf8 : 0xf8fafc), false);
      M.tripProps.push({ y: FH * 4, x: px, z: pz, rad: 0.65, mesh: m });
    }

    // Piso 4 (y=FH*3): Baul militar detallado + capsula de cristal + escritorios y lockers
    const chestGrp = new THREE.Group(); chestGrp.position.set(0, FH * 3, 0);
    const chBody = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.78, 1.15), new THREE.MeshStandardMaterial({ color: 0x365314, roughness: 0.65, metalness: 0.25 })); chBody.position.y = 0.39;
    const chLid  = new THREE.Mesh(new THREE.CylinderGeometry(0.58, 0.58, 2.22, 10, 1, false, 0, Math.PI), new THREE.MeshStandardMaterial({ color: 0x3f6212, roughness: 0.55, metalness: 0.3 }));
    chLid.rotation.z = Math.PI / 2; chLid.position.y = 0.78;
    const trimM  = new THREE.MeshStandardMaterial({ color: 0xd97706, metalness: 0.85, roughness: 0.3 });
    [-0.75, 0, 0.75].forEach(bx => { const band = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.84, 1.22), trimM); band.position.set(bx, 0.46, 0); chestGrp.add(band); });
    const lockP = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.24, 0.10), trimM); lockP.position.set(0, 0.68, 0.60);
    const chLight = new THREE.PointLight(0xfacc15, 1.2, 8); chLight.position.set(0, 1.5, 0);
    chestGrp.add(chBody, chLid, lockP, chLight); wg.add(chestGrp); addCol(FH * 3, 0, 0, 2.3, 1.25);

    addLockerRow(wg, FH * 3, -8.5, 13.5, 6, Math.PI);
    addDeskAndChair(wg, FH * 3, -9.0, -5.5, 0.15, false);
    addDeskAndChair(wg, FH * 3,  8.5, -7.5, -0.4, true);

    const glass = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.5, 3.6, 14), new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.32 }));
    glass.position.set(0, FH * 3 + 1.8, -5.5);
    const capBase = new THREE.Mesh(new THREE.CylinderGeometry(1.65, 1.75, 0.35, 14), metalM); capBase.position.set(0, FH * 3 + 0.18, -5.5);
    wg.add(glass, capBase); M.flags.p4Glass = glass;
    M.interactables.push({
      id: "p4_chest", y: FH * 3, x: 0, z: 0, rad: 3.5, prompt: "Abrir Baúl de Armas [E]", active: true,
      fn: () => {
        refillAllGear();
        if (!M.flags.p4Boss) {
          M.flags.p4Boss = true;
          playSfx("glass");
          if (M.flags.p4Glass) M.flags.p4Glass.visible = false;
          spawnEnemy({
            name: "Zomb 3 Brazos", zombIdx: 1, boss: false,
            x: 0, y: FH * 3, z: -5.5, hp: 540, speed: 5.8, dmg: 22, scale: 1.38, bodyCol: 0x7e22ce, headCol: 0xc084fc, eyeCss: "#facc15", rewardCoins: 250
          });
          gToast("💥 ¡EL CRISTAL SE ROMPIÓ! Salió el Zomb de 3 Brazos — cuidado con su salto y sometimiento.", 3400);
        }
      }
    });

    // Piso 3 (y=FH*2): Habitaciones, pupitres y bano con cabinas y lavabos
    addBoxProp(wg, FH * 2, 0, -4.5, 11.0, 5.1, 0.5, 0x334155, true);
    addBoxProp(wg, FH * 2, -5.5, 2.5, 0.5, 5.1, 12.0, 0x334155, true);
    addBoxProp(wg, FH * 2, -10.5, -8.5, 4.4, 1.05, 1.2, 0xf1f5f9, true);
    [-12.0, -10.5, -9.0].forEach(sx => {
      const mir = new THREE.Mesh(new THREE.BoxGeometry(0.95, 1.0, 0.08), new THREE.MeshStandardMaterial({ color: 0xbae6fd, metalness: 0.9, roughness: 0.1 }));
      mir.position.set(sx, FH * 2 + 1.9, -9.15); wg.add(mir);
    });
    addDeskAndChair(wg, FH * 2, 4.5, 4.0, 0.2, false);
    addLockerRow(wg, FH * 2, 4.5, -13.5, 5, 0);

    // Piso 2 (y=FH*1): Arena de los 3 especiales con columnas dañadas y mobiliario volcado
    addBoxProp(wg, FH * 1, -5, -4, 1.5, 5.2, 1.5, 0x475569, true);
    addBoxProp(wg, FH * 1,  5,  4, 1.5, 5.2, 1.5, 0x475569, true);
    addDeskAndChair(wg, FH * 1, -8.5, 6.5, 0.7, true);
    addDeskAndChair(wg, FH * 1,  8.0, -7.0, -0.6, true);

    // Piso 1 / Calle (y=0): Farolas encendidas + Camioneta con llaves puestas
    [-14.5, 2.5].forEach(lx => {
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.10, 0.13, 4.6, 8), metalM); pole.position.set(lx, 2.3, -10.5);
      const lamp = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.16, 0.35), new THREE.MeshBasicMaterial({ color: 0xfef08a })); lamp.position.set(lx, 4.6, -10.2);
      const lpl = new THREE.PointLight(0xfef08a, 1.2, 16); lpl.position.set(lx, 4.3, -10.0);
      wg.add(pole, lamp, lpl);
    });
    addVehicleProp(wg, "truck", 0, -10.5, 0);
    M.interactables.push({
      id: "ch1_truck", y: 0, x: -10.5, z: 0, rad: 4.8, prompt: "Subir a la Camioneta y Escapar [E]", active: true,
      fn: () => completeChapter("Los sobrevivientes arrancan la camioneta a toda velocidad dejando atrás el edificio estudiantil...")
    });

    return { sx: 0, sy: FH * 5, sz: 4.5, intro: "Aparecen en el techo del 5º piso bajo un viento helado. Equipa tus armas en la mesa y desciende." };
  }

  // ---- CAPÍTULO 2: GASOLINERA Y SUPERMERCADO ----
  function buildChapter2(wg) {
    M.halfX = 24; M.halfZ = 17; M.floors = [0];
    setupLightsAndEnv(wg, 0x0f172a, 0.011, 0.92, 0.82);

    // Dos superficies diferenciadas: Asfalto oscuro en la gasolinera (x < -8.5) y Linoleo en el Supermercado (x >= -8.5)
    const extFloor = new THREE.Mesh(
      new THREE.BoxGeometry(15.6, 0.36, M.halfZ * 2),
      new THREE.MeshStandardMaterial({ map: getEnvTex("asphalt", 8, 12), roughness: 0.92 })
    );
    extFloor.position.set(-16.2, -0.18, 0);
    const intFloor = new THREE.Mesh(
      new THREE.BoxGeometry(32.6, 0.36, M.halfZ * 2),
      new THREE.MeshStandardMaterial({ map: getEnvTex("super_floor", 14, 14), roughness: 0.62 })
    );
    intFloor.position.set(7.7, -0.18, 0);
    wg.add(extFloor, intFloor);

    // Muros perimetrales con textura de supermercado + techo interior
    addPerimeterWalls(wg, 0, 5.8, new THREE.MeshStandardMaterial({ map: getEnvTex("super_wall", 12, 1), roughness: 0.72 }));
    const roofInt = new THREE.Mesh(
      new THREE.BoxGeometry(32.5, 0.25, M.halfZ * 2),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.85 })
    );
    roofInt.position.set(7.75, 5.85, 0);
    wg.add(roofInt);

    // Marquesina / techo de la Gasolinera exterior + 4 pilares + luces calidas + rotulo
    const steelM = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.78, roughness: 0.38 });
    const canopy = new THREE.Mesh(new THREE.BoxGeometry(9.6, 0.55, 20.5), new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.5 }));
    canopy.position.set(-15.5, 4.95, 0);
    const canopyTrim = new THREE.Mesh(new THREE.BoxGeometry(9.8, 0.22, 20.7), new THREE.MeshBasicMaterial({ color: 0xef4444 }));
    canopyTrim.position.set(-15.5, 4.72, 0);
    wg.add(canopy, canopyTrim);
    [[-19.5, -9.2], [-11.5, -9.2], [-19.5, 9.2], [-11.5, 9.2]].forEach(([px, pz]) => {
      const pil = new THREE.Mesh(new THREE.BoxGeometry(0.45, 4.8, 0.45), steelM);
      pil.position.set(px, 2.4, pz); wg.add(pil); addCol(0, px, pz, 0.55, 0.55);
    });
    const gasGlow = new THREE.PointLight(0xfde68a, 1.35, 22); gasGlow.position.set(-15.5, 4.2, 0); wg.add(gasGlow);
    addSignBanner(wg, "THRAX FUEL · 24H", "#7f1d1d", "#fef08a", 6.8, 1.0, -10.55, 4.95, 0, Math.PI / 2);

    // Camioneta 4x4 sin gasolina + surtidores detallados + mesa de suministros
    addVehicleProp(wg, "truck", 0, -17.5, 0);
    addGasPump(wg, 0, -13.6, -6.8);
    addGasPump(wg, 0, -13.6,  6.8);
    addArsenalStation(wg, 0, -16.2, -13.6, "Suministros de Gasolinera [E]");

    // Fachada acristalada del Supermercado (x = -8.5) con entrada central amplia y cartel
    const wallSuperM = new THREE.MeshStandardMaterial({ map: getEnvTex("super_wall", 4, 1), roughness: 0.72 });
    const winGlassM  = new THREE.MeshStandardMaterial({ color: 0x7dd3fc, transparent: true, opacity: 0.26, roughness: 0.1, metalness: 0.6 });
    [-10.8, 10.8].forEach(wz => {
      const lowW = new THREE.Mesh(new THREE.BoxGeometry(0.55, 1.45, 11.4), wallSuperM); lowW.position.set(-8.5, 0.725, wz);
      const topW = new THREE.Mesh(new THREE.BoxGeometry(0.55, 1.40, 11.4), wallSuperM); topW.position.set(-8.5, 5.10, wz);
      const gls  = new THREE.Mesh(new THREE.BoxGeometry(0.14, 3.00, 10.6), winGlassM);  gls.position.set(-8.5, 2.95, wz);
      const mull = new THREE.Mesh(new THREE.BoxGeometry(0.42, 3.00, 0.22), steelM);     mull.position.set(-8.5, 2.95, wz);
      wg.add(lowW, topW, gls, mull);
      addCol(0, -8.5, wz, 0.65, 11.4);
    });
    const lintel = new THREE.Mesh(new THREE.BoxGeometry(0.60, 1.55, 10.4), wallSuperM); lintel.position.set(-8.5, 5.02, 0); wg.add(lintel);
    addSignBanner(wg, "SUPERMERCADO BEEDRHOKP", "#0c4a6e", "#38bdf8", 7.8, 1.05, -8.85, 5.0, 0, -Math.PI / 2);

    // Iluminacion fluorescente interior + pasillos con gondolas detalladas y carritos reales
    addCeilingFixtures(wg, 0, 5.8, 3, 1, 0xf8fafc);
    const aisleLight = new THREE.PointLight(0xe0f2fe, 0.95, 26); aisleLight.position.set(2.5, 4.9, 0); wg.add(aisleLight);
    [-3.5, 2.5, 8.5].forEach((sx, i) => {
      addShelfUnit(wg, 0, sx, -6.8, 7.2);
      addShelfUnit(wg, 0, sx,  6.8, 7.2);
      addShoppingCart(wg, 0, sx + 2.4, i % 2 === 0 ? 0.9 : -1.4, i * 0.8 + 0.4);
    });

    // Camara frigorifica al fondo (x = 15.0) con textura metalica fria, cristales y luz azul helada
    const frzWallM = new THREE.MeshStandardMaterial({ map: getEnvTex("freezer_wall", 4, 1), roughness: 0.48, metalness: 0.55 });
    [-10.2, 10.2].forEach(fz => {
      const fw = new THREE.Mesh(new THREE.BoxGeometry(0.55, 5.6, 12.6), frzWallM); fw.position.set(15.0, 2.8, fz);
      wg.add(fw); addCol(0, 15.0, fz, 0.65, 12.6);
    });
    const frzLint = new THREE.Mesh(new THREE.BoxGeometry(0.60, 1.5, 8.2), frzWallM); frzLint.position.set(15.0, 5.05, 0); wg.add(frzLint);
    addSignBanner(wg, "CÁMARA FRIGORÍFICA", "#082f49", "#7dd3fc", 6.2, 0.92, 14.62, 4.95, 0, -Math.PI / 2);
    const coldLight = new THREE.PointLight(0x38bdf8, 1.55, 16); coldLight.position.set(19.5, 4.2, 0); wg.add(coldLight);
    addEmergencyBeacon(wg, 14.6, 4.0, -4.6, 0x38bdf8);

    // Bidones de gasolina 3D esculpidos (activos tras derrotar al Gigante Frigorifico)
    const cans = makeGasCansCluster(0, 20.5, 0);
    cans.visible = false; wg.add(cans); M.flags.gasCansMesh = cans;

    M.interactables.push({
      id: "ch2_gas", y: 0, x: 20.5, z: 0, rad: 3.6, prompt: "Recoger Bidones de Gasolina [E]", active: false,
      fn: () => {
        M.flags.hasGas = true; cans.visible = false;
        setInteractActive("ch2_gas", false); setInteractActive("ch2_truck", true);
        gToast("⛽ ¡Bidones conseguidos! Corre a la camioneta para llenar el tanque.", 3200);
      }
    });
    M.interactables.push({
      id: "ch2_truck", y: 0, x: -17.5, z: 0, rad: 4.8, prompt: "Llenar Tanque y Escapar [E]", active: false,
      fn: () => completeChapter("Llenan el tanque bajo presión, suben todos a la camioneta y aceleran hacia la carretera...")
    });

    M.phase = 1;
    queueHorde(15, (i) => spawnEnemy({
      name: "Mercenario del Súper", isMerc: true, x: -2 + (i % 5) * 3.5, y: 0, z: -10 + Math.floor(i / 5) * 9,
      hp: 105, speed: 4.5, dmg: 6, bodyCol: 0x334155, eyeCss: "#f97316", rewardCoins: 55
    }));
    return { sx: -13.5, sy: 0, sz: 0, intro: "La camioneta se quedó sin gasolina. Entren al supermercado: 15 mercenarios esperan entre los pasillos." };
  }

  // ---- CAPÍTULO 3: HOSPITAL ABANDONADO (2 PLANTAS) ----
  function buildChapter3(wg) {
    M.halfX = 22; M.halfZ = 16; M.floors = [0, FH];
    setupLightsAndEnv(wg, 0x0d1b2a, 0.011, 1.2, 0.95);
    const flM = new THREE.MeshStandardMaterial({ map: getEnvTex("hosp_floor", 18, 14), roughness: 0.60 });
    const wM  = new THREE.MeshStandardMaterial({ map: getEnvTex("hosp_wall", 10, 1), roughness: 0.72 });
    const stUp = { id: "h_up", yTop: FH, yBot: 0, xMin: 14.5, xMax: 19.5, zStart: -6.5, zEnd: 5.5, color: 0xf8fafc, locked: true };
    addSlabWithHole(wg, 0, flM, null);
    addSlabWithHole(wg, FH, flM, stUp);
    addPerimeterWalls(wg, 0, FH, wM);
    addPerimeterWalls(wg, FH, FH, wM);
    addCeilingFixtures(wg, 0, FH, 4, 1, 0xe0f2fe);
    addCeilingFixtures(wg, FH, FH, 4, 2, 0xbae6fd);
    addEmergencyBeacon(wg, -18.0, 3.8, -14.8, 0xef4444);
    addEmergencyBeacon(wg, -14.0, FH + 3.8, -14.8, 0xef4444);
    addStair(wg, stUp);
    addVehicleProp(wg, "truck", 0, -17.0, 0);
    addArsenalStation(wg, 0, -11.5, -11.5, "Suministros Médicos y Armas [E]");

    for (let i = 0; i < 8; i++) addHospitalBed(wg, 0, -6 + (i % 4) * 4.6, i < 4 ? -7.2 : 7.2, i < 4 ? 0 : Math.PI);
    addBoxProp(wg, 0, 4.0, -7.5, 0.35, 3.8, 9.5, 0x38bdf8, true);

    addBoxProp(wg, FH, -2, -5.5, 0.5, 4.8, 8.5, 0x334155, true);
    addBoxProp(wg, FH, -2,  6.5, 0.5, 4.8, 8.5, 0x334155, true);
    addHospitalBed(wg, FH, -8.5, -7.0, 0);
    addHospitalBed(wg, FH, -8.5,  7.0, Math.PI);
    const tire = new THREE.Mesh(new THREE.TorusGeometry(0.65, 0.25, 10, 18), new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.85 }));
    tire.position.set(-15.5, FH + 0.8, 0); tire.visible = false; wg.add(tire); M.flags.tireMesh = tire;

    M.interactables.push({
      id: "ch3_tire", y: FH, x: -15.5, z: 0, rad: 3.6, prompt: "Tomar Repuesto de Rueda [E]", active: false,
      fn: () => {
        M.flags.hasTire = true; tire.visible = false;
        setInteractActive("ch3_tire", false); setInteractActive("ch3_truck", true);
        gToast("🛞 ¡Repuesto encontrado! Baja a la salida hacia la camioneta.", 3200);
      }
    });
    M.interactables.push({
      id: "ch3_truck", y: 0, x: -17.0, z: 0, rad: 4.8, prompt: "Cambiar Rueda y Continuar [E]", active: false,
      fn: () => completeChapter("Instalan el repuesto en segundos, arrancan la camioneta y escapan del hospital maldito...")
    });

    M.phase = 1;
    queueHorde(12, (i) => spawnEnemy({
      name: "Mercenario Hospital", isMerc: true, x: -5 + (i % 4) * 4.5, y: 0, z: -8 + Math.floor(i / 4) * 7,
      hp: 110, speed: 4.6, dmg: 6, bodyCol: 0x1e293b, eyeCss: "#38bdf8", rewardCoins: 60
    }));
    return { sx: -12.5, sy: 0, sz: 0, intro: "Rueda pinchada frente al Hospital Abandonado. Limpia la recepción (12 mercenarios) y busca el repuesto en la UCI." };
  }

  // ---- CAPÍTULO 4: EL PUERTO Y LOS ALMACENES ----
  function buildChapter4(wg) {
    M.halfX = 24; M.halfZ = 17; M.floors = [0];
    setupLightsAndEnv(wg, 0x0d1b2c, 0.011, 1.05, 0.95);
    addSlabWithHole(wg, 0, new THREE.MeshStandardMaterial({ map: getEnvTex("port_concrete", 16, 12), roughness: 0.88 }), null);
    addPerimeterWalls(wg, 0, 5.8, new THREE.MeshStandardMaterial({ map: getEnvTex("bunker_wall", 10, 1), roughness: 0.85 }));

    // BAHÍA DE ENTRADA SEGURA (Oeste x=-23.5 a -14.0): el escuadron entra por una puerta segura y nunca nace rodeado
    const wallBayM = new THREE.MeshStandardMaterial({ map: getEnvTex("bunker_wall", 4, 1), roughness: 0.82 });
    const bayWallN = new THREE.Mesh(new THREE.BoxGeometry(0.65, 5.2, 12.2), wallBayM); bayWallN.position.set(-14.2, 2.6, -10.8);
    const bayWallS = new THREE.Mesh(new THREE.BoxGeometry(0.65, 5.2, 12.2), wallBayM); bayWallS.position.set(-14.2, 2.6,  10.8);
    const bayHead  = new THREE.Mesh(new THREE.BoxGeometry(0.75, 1.5, 9.6), wallBayM);  bayHead.position.set(-14.2, 4.95, 0);
    wg.add(bayWallN, bayWallS, bayHead);
    addCol(0, -14.2, -10.8, 0.75, 12.2);
    addCol(0, -14.2,  10.8, 0.75, 12.2);
    addSignBanner(wg, "ACCESO PUERTO · ZONA SEGURA", "#0f172a", "#38bdf8", 7.2, 0.9, -14.62, 4.85, 0, Math.PI / 2);
    // Compuerta de entrada trasera por donde entro el escuadron
    addDeploymentGate(wg, 0, -23.4, 0, Math.PI / 2, "ENTRADA");
    addArsenalStation(wg, 0, -18.8, -11.4, "Arsenal de Desembarco [E]");
    const bayLight = new THREE.PointLight(0xe0f2fe, 1.15, 18); bayLight.position.set(-18.5, 4.4, 0); wg.add(bayLight);

    // 3 COMPUERTAS DE ALMACÉN desde donde salen los mercenarios y zombis progresivamente (2 en 2)
    const gateN = addDeploymentGate(wg, 0,  4.0, -16.4, 0, "ALMACÉN NORTE");
    const gateS = addDeploymentGate(wg, 0,  4.0,  16.4, Math.PI, "ALMACÉN SUR");
    const gateE = addDeploymentGate(wg, 0, 14.5, -16.4, 0, "MUELLE ESTE");
    const portGates = [gateN, gateS, gateE];
    addEmergencyBeacon(wg, 4.0, 4.4, -15.8, 0xf97316);
    addEmergencyBeacon(wg, 4.0, 4.4,  15.8, 0xf97316);
    addEmergencyBeacon(wg, 16.0, 4.2, -15.5, 0x38bdf8);

    // Laberinto tactico de contenedores industriales con pasillos limpios y coberturas
    const cCols = [0x991b1b, 0x1e40af, 0x166534, 0x9a3412, 0x334155];
    const contPos = [
      [-8.5, -8.5], [-8.5, 8.5], [-2.5, 0], [3.5, -8.8], [3.5, 8.8], [9.5, -3.5], [9.5, 5.5]
    ];
    contPos.forEach(([cx, cz], i) => addShippingContainer(wg, 0, cx, cz, cCols[i % cCols.length]));
    // Cajas de suministro tactico en el patio de contenedores
    spawnWorldPickup({ type: "ammo", x: -3.0, y: 0, z: -11.5, floorY: 0 });
    spawnWorldPickup({ type: "grenade", grenKind: "gren", x: -3.0, y: 0, z: 11.5, floorY: 0 });

    // Muelle + agua + bote 3D de escape
    const water = new THREE.Mesh(new THREE.PlaneGeometry(8, 34), new THREE.MeshStandardMaterial({ color: 0x0369a1, roughness: 0.25, metalness: 0.35 }));
    water.rotation.x = -Math.PI / 2; water.position.set(20.5, 0.04, 0); wg.add(water);
    addVehicleProp(wg, "boat", 0, 19.0, 0);
    M.interactables.push({
      id: "ch4_boat", y: 0, x: 18.0, z: 0, rad: 4.8, prompt: "Subir al Bote y Navegar el Río [E]", active: false,
      fn: () => completeChapter("Suben todos al bote industrial y cruzan el río rumbo al sector destruido de la ciudad...")
    });
    M.flags.portGates = portGates;

    // 18 mercenarios saliendo progresivamente de 2 en 2 por las compuertas (no 18 clones de golpe)
    M.phase = 1;
    queueHorde(18, (i) => {
      const gt = portGates[i % portGates.length];
      const isSpotter = (i % 5 === 4);
      const spotCont = contPos[(i + 2) % contPos.length];
      spawnEnemy({
        name: isSpotter ? "Tirador de Contenedor" : "Mercenario del Puerto",
        isMerc: true, elevated: isSpotter, gate: isSpotter ? null : gt,
        x: isSpotter ? spotCont[0] : gt.spawnX,
        y: isSpotter ? 2.8 : 0,
        z: isSpotter ? spotCont[1] : gt.spawnZ,
        hp: 115, speed: isSpotter ? 1.5 : 4.7, dmg: 6, opVariant: i % 4, rewardCoins: 60
      });
    }, { isMerc: true });

    return { sx: -19.2, sy: 0, sz: 0, intro: "Puerto Industrial. Equipen armas en la bahía segura: los mercenarios se despliegan en escuadras desde las compuertas." };
  }

  // ---- CAPÍTULO 5: LA CIUDAD DESTRUIDA Y EL METRO ----
  function buildChapter5(wg) {
    M.halfX = 24; M.halfZ = 15; M.floors = [0];
    M.isDarkChapter = true; M.flashlightOn = true;
    setupLightsAndEnv(wg, 0x02040a, 0.072, 0.11, 0.04);
    addSlabWithHole(wg, 0, new THREE.MeshStandardMaterial({ map: getEnvTex("port_concrete", 18, 12), roughness: 0.90 }), null);
    addPerimeterWalls(wg, 0, 5.4, new THREE.MeshStandardMaterial({ map: getEnvTex("metro_wall", 12, 1), roughness: 0.84 }));
    addArsenalStation(wg, 0, -18.5, -9.5, "Caja de Arsenal del Metro [E]");
    addEmergencyBeacon(wg, 0, 4.2, -14.2, 0xef4444);
    addEmergencyBeacon(wg, 18, 4.2, 14.2, 0xfacc15);

    const safetyStrip = new THREE.Mesh(new THREE.PlaneGeometry(46, 0.65), new THREE.MeshBasicMaterial({ map: getEnvTex("hazard", 16, 1) }));
    safetyStrip.rotation.x = -Math.PI / 2; safetyStrip.position.set(0, 0.03, -4.8); wg.add(safetyStrip);

    [-8, 2, 12].forEach((tx, i) => addSubwayCar(wg, 0, tx, i % 2 === 0 ? -7.5 : 7.5));

    addBoxProp(wg, 0, 22.2, 0, 1.2, 5.2, 2.4, 0xfacc15, false);
    M.interactables.push({
      id: "ch5_exit", y: 0, x: 21.0, z: 0, rad: 4.2, prompt: "Subir Escalera de Emergencia [E]", active: false,
      fn: () => completeChapter("Ascienden por la escalera de emergencia hacia la superficie frente a una colosal fábrica de armas...")
    });

    M.phase = 1;
    queueHorde(14, (i) => spawnEnemy({
      name: "Mercenario del Metro", isMerc: true, x: -6 + (i % 5) * 5.2, y: 0, z: -8 + Math.floor(i / 5) * 7,
      hp: 115, speed: 4.6, dmg: 7, bodyCol: 0x0f172a, eyeCss: "#4ade80", rewardCoins: 65
    }));
    return { sx: -19.5, sy: 0, sz: 0, intro: "Oscuridad total en el Metro subterráneo. Linterna activa [F] (Visores [N]). 14 mercenarios controlan los andenes." };
  }

  // ---- CAPÍTULO 6: LA FÁBRICA DE ARMAS ----
  function buildChapter6(wg) {
    M.halfX = 24; M.halfZ = 17; M.floors = [0];
    setupLightsAndEnv(wg, 0x1b110d, 0.012, 1.15, 1.05);
    addSlabWithHole(wg, 0, new THREE.MeshStandardMaterial({ map: getEnvTex("factory_floor", 16, 12), roughness: 0.74, metalness: 0.35 }), null);
    addPerimeterWalls(wg, 0, 6.2, new THREE.MeshStandardMaterial({ map: getEnvTex("bunker_wall", 10, 1), roughness: 0.82 }));
    addCeilingFixtures(wg, 0, 6.2, 4, 1, 0xfed7aa);
    addEmergencyBeacon(wg, 0, 4.6, -16.2, 0xf97316);
    addArsenalStation(wg, 0, -18.5, -11.0, "Estación de Armamento [E]");

    [[-8, -7], [-8, 7], [0, -9], [0, 9], [8, -6], [8, 6]].forEach(([mx, mz]) => addFactoryMachine(wg, 0, mx, mz));

    addBoxProp(wg, 0, 20.5, 0, 1.6, 2.2, 4.2, 0xd97706, true);
    M.interactables.push({
      id: "ch6_exit", y: 0, x: 19.0, z: 0, rad: 4.5, prompt: "Abastecerse y Correr a la Carretera Final [E]", active: false,
      fn: () => {
        refillAllGear();
        completeChapter("Cargados con armamento pesado, salen corriendo hacia la carretera del Refugio Final...");
      }
    });

    M.phase = 1;
    queueHorde(22, (i) => spawnEnemy({
      name: "Mercenario Élite Fábrica", isMerc: true, x: -6 + (i % 6) * 4.5, y: 0, z: -11 + Math.floor(i / 6) * 7,
      hp: 125, speed: 4.9, dmg: 7, bodyCol: 0x18181b, eyeCss: "#ef4444", rewardCoins: 70
    }));
    return { sx: -19.5, sy: 0, sz: 0, intro: "Fábrica de Armas. 22 mercenarios fuertemente armados defienden la maquinaria." };
  }

  // ---- CAPÍTULO 7: EL REFUGIO FINAL ----
  function buildChapter7(wg) {
    M.halfX = 25; M.halfZ = 17; M.floors = [0];
    setupLightsAndEnv(wg, 0x131021, 0.011, 1.20, 1.08);
    addSlabWithHole(wg, 0, new THREE.MeshStandardMaterial({ map: getEnvTex("asphalt", 18, 14), roughness: 0.90 }), null);
    addPerimeterWalls(wg, 0, 6.2, new THREE.MeshStandardMaterial({ map: getEnvTex("bunker_wall", 12, 1), roughness: 0.85 }));
    addArsenalStation(wg, 0, -19.5, -11.5, "Arsenal Militar de Asalto [E]");
    addEmergencyBeacon(wg, 23.2, 5.2, -5.0, 0xef4444);
    addEmergencyBeacon(wg, 23.2, 5.2,  5.0, 0xef4444);

    [[-10, -5], [-10, 5], [-2, -9], [-2, 0], [-2, 9], [7, -6], [7, 6]].forEach(([bx, bz]) => addMilitaryBarricade(wg, 0, bx, bz));

    const doorMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.85, roughness: 0.34 });
    const hazMat  = new THREE.MeshStandardMaterial({ map: getEnvTex("hazard", 3, 1), roughness: 0.45 });
    const lf = new THREE.Mesh(new THREE.BoxGeometry(0.65, 5.2, 4.4), doorMat); lf.position.set(24.0, 2.6, -2.2);
    const rf = lf.clone(); rf.position.z = 2.2;
    const hazHead = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.42, 9.2), hazMat); hazHead.position.set(23.8, 5.35, 0);
    const led = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.25, 6.5), new THREE.MeshBasicMaterial({ color: 0xef4444 })); led.position.set(23.5, 5.75, 0);
    wg.add(lf, rf, hazHead, led);
    M.shelterDoors = { lf, rf, led, open: false, prog: 0 };

    M.interactables.push({
      id: "ch7_shelter", y: 0, x: 22.0, z: 0, rad: 4.5, prompt: "Entrar al Refugio Final y Sellar Puertas [E]", active: false,
      fn: () => completeChapter("Las enormes puertas blindadas se cierran detrás del escuadrón. Han sobrevivido a los 7 capítulos de Beedrhokp... por ahora. 🛡️")
    });

    M.phase = 1;
    queueHorde(25, (i) => spawnEnemy({
      name: "Jefe Mercenario Base", isMerc: true, x: -7 + (i % 6) * 5.0, y: 0, z: -12 + Math.floor(i / 6) * 6,
      hp: 135, speed: 5.1, dmg: 8, bodyCol: 0x0f172a, eyeCss: "#facc15", rewardCoins: 75
    }));
    return { sx: -20.5, sy: 0, sz: 0, intro: "Base militar abandonada camino al Refugio Final. 25 jefes mercenarios bloquean el paso." };
  }

  function setInteractActive(id, val) {
    const it = M.interactables.find(o => o.id === id);
    if (it) it.active = val;
  }

  function unlockStair(id) {
    const s = M.stairs.find(o => o.id === id);
    if (s && s.locked) {
      s.locked = false;
      if (s.gateMesh) s.gateMesh.visible = false;
    }
  }

  // ==================== 12. PROGRESIÓN DE FASES DE CADA CAPÍTULO ====================
  function updateChapterPhases(p, wg) {
    const alive = M.enemies.filter(e => e.alive).length + M.pendingQueue.length;

    if (M.chapter === 1) {
      const fl = Math.round(p.pos.y / FH); // 5=techo, 4=P5, 3=P4, 2=P3, 1=P2, 0=calle
      if (fl === 4 && !M.flags.p5Spawned) {
        M.flags.p5Spawned = true;
        queueHorde(10, (i) => spawnEnemy({
          name: "Mercenario Aula", isMerc: true, x: -10 + (i % 5) * 4.5, y: FH * 4, z: i < 5 ? -7 : 7,
          hp: 110, speed: 4.5, dmg: 6, bodyCol: 0x3f6212, eyeCss: "#ef4444", rewardCoins: 60
        }));
        gToast("🔥 PISO 5: ¡10 mercenarios armados salen de las aulas! Evita tropezar con cajas y papeles.", 3400);
      }
      if (M.flags.p5Spawned && !M.flags.p5Clear && alive === 0) {
        M.flags.p5Clear = true; unlockStair("s_p5");
        gToast("🔓 Mercenarios eliminados: baja por las escaleras blancas al Piso 4.", 3000);
      }
      if (fl === 3 && !M.flags.p4Spawned) {
        M.flags.p4Spawned = true;
        queueHorde(20, (i) => spawnEnemy({
          name: "Zombie Retorcido", twisty: true, x: -11 + (i % 5) * 5.2, y: FH * 3, z: i % 2 === 0 ? -8 : 8,
          hp: 85, speed: 4.5, dmg: 10, bodyCol: 0x365314, headCol: 0x84cc16, rewardCoins: 25
        }));
        gToast("🧟 PISO 4: ¡20 zombis humanoides retorcidos! Toca el baúl del centro para recargar.", 3400);
      }
      if (M.flags.p4Boss && !M.flags.p4Clear && !M.enemies.some(e => e.alive && e.special === "jumper")) {
        M.flags.p4Clear = true; unlockStair("s_p4");
        gToast("🔓 Zombie Modificado derrotado: baja al Piso 3.", 3000);
      }
      if (fl === 2 && !M.flags.p3Spawned && p.pos.x < -3.0) {
        M.flags.p3Spawned = true;
        queueHorde(30, (i) => spawnEnemy({
          name: "Zombie del Baño", x: -10.5 + (Math.random() - 0.5) * 6, y: FH * 2, z: -8.5 + (Math.random() - 0.5) * 6,
          hp: 80, speed: 5.0, dmg: 11, bodyCol: 0x166534, headCol: 0x4ade80, rewardCoins: 20
        }));
        gToast("🚽 ¡HORDA DEL BAÑO! 30 zombies corren para rodearlos.", 3400);
      }
      if (M.flags.p3Spawned && !M.flags.p3Clear && alive === 0) {
        M.flags.p3Clear = true; unlockStair("s_p3");
        gToast("🔓 Horda del Piso 3 eliminada: baja al Piso 2.", 3000);
      }
      if (fl === 1 && !M.flags.p2Spawned) {
        M.flags.p2Spawned = true;
        spawnEnemy({ name: "Zomb 3 Brazos",  zombIdx: 1, x: -8, y: FH, z: -6 });
        spawnEnemy({ name: "Zomb Igneo",     zombIdx: 4, x:  0, y: FH, z:  6 });
        spawnEnemy({ name: "Zomb Granadero", zombIdx: 7, x:  8, y: FH, z: -5 });
        spawnEnemy({ name: "Zomb SWAT",      zombIdx: 8, x: -5, y: FH, z:  5 });
        spawnEnemy({ name: "Zomb Acechador", zombIdx: 5, x:  5, y: FH, z:  4 });
        gToast("☠️ PISO 2: ¡HORDA ÉLITE DE ZOMBS! Cuidado con el Zomb de 3 Brazos, el Ígneo y el Granadero.", 3800);
      }
      if (M.flags.p2Spawned && !M.flags.p2Clear && alive === 0) {
        M.flags.p2Clear = true; unlockStair("s_p2");
        gToast("🪜 ¡Piso 2 despejado! Cruza la ventana y baja por la escalera improvisada hacia la camioneta.", 3600);
      }
      const floorNames = ["CALLE · CAMIONETA DE ESCAPE", "PISO 2 · 3 ESPECIALES", "PISO 3 · HABITACIONES Y BAÑO", "PISO 4 · BAÚL Y SALTARÍN", "PISO 5 · AULAS Y TROPIEZOS", "TECHO · MESA DE ARSENAL"];
      setHud("BEEDRHOKP · CAP 1 (" + (floorNames[fl] || "") + ")", alive > 0 ? ("Enemigos restantes: " + alive) : (fl === 0 ? "Sube a la camioneta [E] para escapar" : "Baja al siguiente piso"));
      return;
    }

    if (M.chapter === 2) {
      if (M.phase === 1 && alive === 0) {
        M.phase = 2;
        queueHorde(25, (i) => spawnEnemy({ name: "Zombie Carnicería", x: 13 + (Math.random() - 0.5) * 4, y: 0, z: -10 + (i % 5) * 5, hp: 82, speed: 4.9, dmg: 11, rewardCoins: 22 }));
        spawnEnemy({ name: "ZOMBIE RÁPIDO DE ESTANTES", special: "jumper", boss: false, x: 6, y: 2.2, z: 0, hp: 190, speed: 7.4, dmg: 16, bodyCol: 0x15803d, headCol: 0x4ade80, eyeCss: "#facc15", rewardCoins: 120 });
        gToast("🥩 ¡25 zombies y un corredor de estantes salen de los refrigeradores!", 3400);
      } else if (M.phase === 2 && alive === 0) {
        M.phase = 3;
        spawnEnemy({ name: "ZOMBIE GIGANTE FRIGORÍFICO", special: "brute", boss: true, x: 19, y: 0, z: 0, hp: 720, speed: 4.2, dmg: 26, scale: 1.62, bodyCol: 0x0c4a6e, headCol: 0x38bdf8, eyeCss: "#ffffff", rewardCoins: 350 });
        gToast("🧊 ¡JEFE DE CÁMARA FRIGORÍFICA! Esquiva las cajas de bebidas que lanza.", 3400);
      } else if (M.phase === 3 && alive === 0) {
        M.phase = 4;
        if (M.flags.gasCansMesh) M.flags.gasCansMesh.visible = true;
        setInteractActive("ch2_gas", true);
        gToast("⛽ ¡Jefe vencido! Recoge los bidones de gasolina en la cámara frigorífica.", 3200);
      }
      setHud("BEEDRHOKP · CAP 2 (SUPERMERCADO)", alive > 0 ? ("Fase " + M.phase + "/3 · Enemigos: " + alive) : (M.flags.hasGas ? "Vuelve a la camioneta [E] para escapar" : "Recoge los bidones de gasolina [E]"));
      return;
    }

    if (M.chapter === 3) {
      if (M.phase === 1 && alive === 0) {
        M.phase = 2;
        queueHorde(28, (i) => spawnEnemy({ name: "Zombie Emergencias", x: 6 + (i % 4) * 3.5, y: 0, z: -11 + (i % 7) * 3.5, hp: 85, speed: 4.9, dmg: 12, rewardCoins: 22 }));
        gToast("🏥 ¡28 zombies salen de detrás de las cortinas de emergencias!", 3400);
      } else if (M.phase === 2 && alive === 0) {
        M.phase = 3; unlockStair("h_up");
        gToast("🔓 Planta baja despejada: sube a la UCI (Planta Superior).", 3200);
      } else if (M.phase === 3 && p.pos.y > FH * 0.65 && !M.flags.uciSpawned) {
        M.flags.uciSpawned = true;
        spawnEnemy({ name: "ENFERMERA FANTASMAGÓRICA", special: "nurse", boss: true, x: -8, y: FH, z: -5, hp: 420, speed: 5.5, dmg: 20, scale: 1.08, bodyCol: 0xe2e8f0, headCol: 0xbae6fd, eyeCss: "#38bdf8", rewardCoins: 260 });
        spawnEnemy({ name: "PACIENTE CON CAMILLA", special: "stretcher", boss: true, x: -11, y: FH, z: 5, hp: 620, speed: 4.3, dmg: 28, scale: 1.48, bodyCol: 0x475569, headCol: 0x94a3b8, eyeCss: "#ef4444", rewardCoins: 300 });
        gToast("👻 UCI: ¡Enfermera Teletransportadora y Paciente con Camilla!", 3600);
      } else if (M.flags.uciSpawned && M.phase === 3 && alive === 0) {
        M.phase = 4;
        if (M.flags.tireMesh) M.flags.tireMesh.visible = true;
        setInteractActive("ch3_tire", true);
        gToast("🛞 ¡UCI despejada! Toma el repuesto de rueda al fondo.", 3200);
      }
      setHud("BEEDRHOKP · CAP 3 (HOSPITAL)", alive > 0 ? ("Enemigos restantes: " + alive) : (M.flags.hasTire ? "Baja a la camioneta [E]" : (M.phase === 3 ? "Sube a la UCI" : "Toma el repuesto de rueda [E]")));
      return;
    }

    if (M.chapter === 4) {
      if (M.phase === 1 && alive === 0) {
        M.phase = 2;
        queueHorde(32, (i) => spawnEnemy({ name: "Zombie Contenedor", x: -8 + (i % 6) * 4.5, y: 0, z: i % 2 === 0 ? -12 : 12, hp: 90, speed: 5.0, dmg: 12, rewardCoins: 24 }));
        gToast("📦 ¡32 zombies salen de los contenedores abiertos!", 3400);
      } else if (M.phase === 2 && alive === 0) {
        M.phase = 3;
        spawnEnemy({ name: "ZOMBIE BLINDADO DE ESCUDO", special: "shield", boss: true, x: 13, y: 0, z: 0, hp: 780, speed: 4.1, dmg: 26, scale: 1.50, bodyCol: 0x1e293b, headCol: 0x64748b, eyeCss: "#facc15", rewardCoins: 400 });
        gToast("🛡️ ¡ZOMBIE BLINDADO! Su escudo frena disparos frontales — flanquea o usa bombas [G/V].", 3800);
      } else if (M.phase === 3 && alive === 0) {
        M.phase = 4; setInteractActive("ch4_boat", true);
        gToast("🚤 ¡Almacén libre! Corre al muelle y sube al bote [E].", 3200);
      }
      setHud("BEEDRHOKP · CAP 4 (PUERTO)", alive > 0 ? ("Fase " + M.phase + "/3 · Enemigos: " + alive) : "Sube al bote en el muelle [E]");
      return;
    }

    if (M.chapter === 5) {
      if (M.phase === 1 && alive === 0) {
        M.phase = 2;
        queueHorde(35, (i) => spawnEnemy({ name: "Zombie de Vagón", x: -10 + (i % 5) * 6.0, y: 0, z: i % 2 === 0 ? -9 : 9, hp: 88, speed: 5.2, dmg: 13, bodyCol: 0x1e293b, headCol: 0x4ade80, eyeCss: "#22c55e", rewardCoins: 24 }));
        gToast("🚇 ¡35 zombies salen de los vagones abandonados en la oscuridad!", 3400);
      } else if (M.phase === 2 && alive === 0) {
        M.phase = 3;
        spawnEnemy({ name: "ZOMBIE EXCAVADOR SUBTERRÁNEO", special: "burrow", boss: true, x: 14, y: 0, z: 0, hp: 740, speed: 5.4, dmg: 25, scale: 1.44, bodyCol: 0x451a03, headCol: 0x92400e, eyeCss: "#f97316", rewardCoins: 420 });
        gToast("🕳️ ¡ZOMBIE EXCAVADOR! Cuidado cuando cave bajo tierra y salga debajo tuyo.", 3800);
      } else if (M.phase === 3 && alive === 0) {
        M.phase = 4; setInteractActive("ch5_exit", true);
        gToast("🪜 ¡Estación despejada! Sube por la escalera de emergencia [E].", 3200);
      }
      setHud("BEEDRHOKP · CAP 5 (METRO OSCURO)", alive > 0 ? ("Fase " + M.phase + "/3 · Enemigos: " + alive) : "Sube la escalera de emergencia [E]");
      return;
    }

    if (M.chapter === 6) {
      if (M.phase === 1 && alive === 0) {
        M.phase = 2;
        queueHorde(40, (i) => spawnEnemy({ name: "Zombie Industrial", x: -10 + (i % 6) * 5.2, y: 0, z: i % 2 === 0 ? -12 : 12, hp: 92, speed: 5.2, dmg: 13, rewardCoins: 24 }));
        gToast("⚙️ ¡40 zombies criados entre las máquinas atacan!", 3400);
      } else if (M.phase === 2 && alive === 0) {
        M.phase = 3;
        spawnEnemy({ name: "ZOMBIE MAQUINARIA FUNDIDA", special: "molten", boss: true, x: 10, y: 0, z: 0, hp: 860, speed: 4.5, dmg: 28, scale: 1.58, bodyCol: 0x27272a, headCol: 0xf97316, eyeCss: "#fef08a", rewardCoins: 480 });
        gToast("🔥 ¡ZOMBIE MAQUINARIA! Esquiva sus chorros de chispas y metal fundido.", 3800);
      } else if (M.phase === 3 && alive === 0) {
        M.phase = 4; setInteractActive("ch6_exit", true);
        gToast("🔫 ¡Fábrica liberada! Abastécete en el rack pesado [E] hacia la carretera final.", 3200);
      }
      setHud("BEEDRHOKP · CAP 6 (FÁBRICA DE ARMAS)", alive > 0 ? ("Fase " + M.phase + "/3 · Enemigos: " + alive) : "Toma armas pesadas y sal [E]");
      return;
    }

    if (M.chapter === 7) {
      if (M.phase === 1 && alive === 0) {
        M.phase = 2;
        queueHorde(50, (i) => spawnEnemy({ name: "Zombie de Asedio", x: (i % 2 === 0 ? -18 : 18) + (Math.random() - 0.5) * 6, y: 0, z: -13 + (i % 7) * 4.2, hp: 95, speed: 5.4, dmg: 14, rewardCoins: 22 }));
        gToast("💀 ¡HORDA FINAL DE 50 ZOMBIES desde todos los costados!", 3600);
      } else if (M.phase === 2 && alive === 0) {
        M.phase = 3;
        spawnEnemy({ name: "ZOMBIE SUPREMO", special: "supreme", boss: true, x: 15, y: 0, z: 0, hp: 1650, speed: 5.8, dmg: 32, scale: 1.78, bodyCol: 0x450a0a, headCol: 0xef4444, eyeCss: "#fef08a", rewardCoins: 1000 });
        gToast("👑 ¡JEFE FINAL: ZOMBIE SUPREMO! Salta, corre, lanza rocas y explota al final.", 4200);
      } else if (M.phase === 3 && alive === 0) {
        M.phase = 4;
        if (M.shelterDoors) { M.shelterDoors.open = true; M.shelterDoors.led.material.color.setHex(0x22c55e); }
        setInteractActive("ch7_shelter", true);
        gToast("🛡️ ¡ZOMBIE SUPREMO DERROTADO! Las puertas del Refugio Final se abren — ¡ENTREN [E]!", 4200);
      }
      setHud("BEEDRHOKP · CAP 7 (REFUGIO FINAL)", alive > 0 ? ("Fase " + M.phase + "/3 · Enemigos: " + alive) : "Entra al Refugio Final [E]");
    }
  }

  // ==================== 13. ARSENAL, DISPARO, RECARGA Y HUD ====================
  function buildWeaponObj(cfg, slot) {
    return {
      id: cfg.cls === "shotgun" ? "shotgun" : (cfg.cls === "launcher" ? "plasma" : "rifle"),
      kfArsenalId: cfg.id, kfCls: cfg.cls, kfColor: cfg.col, kfCfg: cfg,
      key: String(slot), name: cfg.name, damage: cfg.dmg, cooldown: cfg.cd,
      range: cfg.range, melee: false, unlocked: true,
      magAmmo: cfg.mag, magSize: cfg.mag, reserveMags: Math.max(1, cfg.mags - 1),
      reloadTimer: 0, ammo: cfg.mag * cfg.mags
    };
  }

  function applyArsenalToPlayer() {
    const weps = E().getWeapons ? E().getWeapons() : null, st = gSt();
    if (!weps || !st) return;
    if (!M.pickedIds.length) M.pickedIds = ["scarh"];
    let shopWep = weps.find(w => w && w.shopWeaponId) || null;
    weps.length = 0;
    const fromLobby = (!M.flags.usedArsenalTable && window.ThraxInjectors && window.ThraxInjectors.getEquippedLoadoutConfigs)
? window.ThraxInjectors.getEquippedLoadoutConfigs() : null;
if (fromLobby) {
fromLobby.forEach((cfg, i) => weps.push(buildWeaponObj(cfg, i + 1)));
} else M.pickedIds.slice(0, 2).forEach((id, i) => {
      const cfg = ARSENAL_15.find(a => a.id === id);
      if (cfg) weps.push(buildWeaponObj(cfg, i + 1));
    });
    if (shopWep) { shopWep.key = String(weps.length + 1); weps.push(shopWep); }
    if (st.player && st.player.activeWeaponIdx >= weps.length) st.player.activeWeaponIdx = 0;
    if (E().renderWeaponsHUD) E().renderWeaponsHUD();
  }

  function refillAllGear() {
    const weps = E().getWeapons ? E().getWeapons() : null;
    if (weps) {
      weps.forEach(w => {
        if (w && w.kfCfg) { w.magAmmo = w.kfCfg.mag; w.reserveMags = Math.max(1, w.kfCfg.mags - 1); w.reloadTimer = 0; w.ammo = w.kfCfg.mag * w.kfCfg.mags; }
      });
      if (E().renderWeaponsHUD) E().renderWeaponsHUD();
    }
    M.throwCounts = { gren: 3, emp: 3, smoke: 3 };
    updateThrowBtns();
    if (window.ThraxSurvivalSys && window.ThraxSurvivalSys.refillMedkit) window.ThraxSurvivalSys.refillMedkit(true);
    playSfx("reload");
    gToast("📦 Armas, granadas, bombas eléctricas, humo y botiquín recargados.", 2200);
  }

  function globalReload() {
    const st = gSt(), weps = E().getWeapons ? E().getWeapons() : null;
    if (!st || st.mode !== "PLAYING" || st.modalOpen || !weps || !st.player) return;
    const w = weps[st.player.activeWeaponIdx];
    if (!w || w.melee) return;
    if (w.kfCfg) {
      if (w.reloadTimer > 0 || w.magAmmo >= w.magSize || w.reserveMags <= 0) return;
      w.reloadTimer = (w.kfCls === "lmg" || w.kfCls === "minigun") ? 1.55 : 1.0;
      w.reserveMags -= 1; w.magAmmo = w.magSize; w.ammo = w.magAmmo + w.reserveMags * w.magSize;
      playSfx("reload"); gToast("↻ Recargando " + w.name + "...", 1000);
      if (E().renderWeaponsHUD) E().renderWeaponsHUD();
    } else {
      st.player.fireTimer = 0.6; st.player.recoil = 0.2; playSfx("reload");
      gToast("↻ Arma recargada", 900);
    }
  }

  function spawnTracer(from, to, colHex) {
    const wg = gWorld(); if (!wg) return;
    const geo = new THREE.BufferGeometry().setFromPoints([from, to]);
    const mat = new THREE.LineBasicMaterial({ color: colHex, transparent: true, opacity: 0.9 });
    const line = new THREE.Line(geo, mat); wg.add(line);
    M.tracers.push({ line, geo, mat, age: 0.075 });
  }

  function damagePlayer(amt) {
    const st = gSt(); if (!st || !st.player || st.mode !== "PLAYING") return;
    if (window.ThraxSurvivalSys && window.ThraxSurvivalSys.isDowned && window.ThraxSurvivalSys.isDowned()) {
      window.ThraxSurvivalSys.damageBleedout(amt * 0.55); return;
    }
    st.player.hp = Math.max(0, (st.player.hp || 100) - amt);
    st.player.hurtTimer = 0.25; st.cameraShake = Math.max(st.cameraShake || 0, 0.22);
    const b = document.getElementById("hud-hp-bar"), t = document.getElementById("hud-hp-text");
    if (b) b.style.width = Math.ceil(st.player.hp) + "%";
    if (t) t.textContent = Math.ceil(st.player.hp) + " / 100";
  }

  function setHud(badge, obj, sub) {
    const b = document.getElementById("bd-badge"), o = document.getElementById("bd-obj"), s = document.getElementById("bd-sub");
    if (b) b.textContent = badge;
    if (o) o.textContent = obj;
    if (s) { if (sub) { s.textContent = sub; s.classList.remove("hidden"); } else s.classList.add("hidden"); }
  }

  function applyLighting() {
    const sc = gScene();
    if (M.nightVisionOn) {
      if (sc) { sc.background = new THREE.Color(0x052e16); sc.fog = new THREE.FogExp2(0x052e16, 0.015); }
      if (M.ambientLightObj) M.ambientLightObj.intensity = 1.75;
      if (M.dirLightObj) M.dirLightObj.intensity = 0.95;
    } else if (M.isDarkChapter) {
      if (sc) { sc.background = new THREE.Color(0x02040a); sc.fog = new THREE.FogExp2(0x02040a, 0.078); }
      if (M.ambientLightObj) M.ambientLightObj.intensity = 0.10;
      if (M.dirLightObj) M.dirLightObj.intensity = 0.04;
    }
    if (M.flashLightObj) M.flashLightObj.intensity = M.flashlightOn ? (M.isDarkChapter ? 5.6 : 1.8) : 0;
    const bf = document.getElementById("bd-btn-flash"), bn = document.getElementById("bd-btn-nv"), nv = document.getElementById("thrax-lv1-nv-overlay");
    if (bf) bf.classList.toggle("is-on", M.flashlightOn);
    if (bn) { bn.classList.toggle("is-on", M.nightVisionOn); bn.textContent = hasNightVisorOwned() ? "🥽 NV [N]" : "🔒 NV 2000🪙"; }
    if (nv) nv.classList.toggle("hidden", !(M.active && M.nightVisionOn));
  }

  function toggleFlash() { if (M.active) { M.flashlightOn = !M.flashlightOn; applyLighting(); } }
  function toggleNV() {
    if (!M.active) return;
    if (!hasNightVisorOwned()) { gToast("🔒 Visores Nocturnos disponibles en la Tienda Oficial (2,000 🪙).", 2600); return; }
    M.nightVisionOn = !M.nightVisionOn; applyLighting();
  }

  // ==================== 14. MODALES: CAPÍTULOS, ARSENAL Y CINEMÁTICA ====================
  function openChaptersModal() {
    injectUI();
    const mod = document.getElementById("modal-beedrhokp-chapters");
    const grid = document.getElementById("bd-ch-grid");
    const maxUnl = getUnlockedMax();
    grid.innerHTML = "";
    CHAPTERS.forEach(ch => {
      const open = ch.num <= maxUnl;
      const card = document.createElement("div");
      card.className = "bd-ch-card " + (open ? "is-open" : "is-locked");
      card.innerHTML = `
        <div class="flex items-center justify-between gap-2">
          <span class="text-sm font-black text-white">${ch.icon} ${ch.title}</span>
          <span class="px-2 py-0.5 rounded-full text-[10px] font-black ${open ? "bg-emerald-500/20 text-emerald-300 border border-emerald-400/60" : "bg-slate-800 text-slate-400"}">${open ? "DESBLOQUEADO" : "🔒 BLOQUEADO"}</span>
        </div>
        <div class="text-[11px] text-slate-300 leading-snug">${ch.sub}</div>
        <div class="text-[11px] font-extrabold text-right ${open ? "text-sky-300" : "text-slate-500"}">${open ? "▶ Jugar Capítulo " + ch.num : "Completa el Capítulo " + (ch.num - 1)}</div>`;
      if (open) {
        card.addEventListener("click", () => {
          mod.classList.add("hidden");
          const scMod = document.getElementById("modal-scenarios");
          if (scMod) { scMod.classList.add("hidden"); scMod.classList.remove("flex"); }
          startChapter(ch.num);
        });
      }
      grid.appendChild(card);
    });
    mod.classList.remove("hidden");
    const st = gSt(); if (st) st.modalOpen = true;
    try { if (document.pointerLockElement) document.exitPointerLock(); } catch (_) {}
  }

  function openArsenalModal() {
    const mod = document.getElementById("modal-bd-arsenal"), grid = document.getElementById("bd-ars-grid"), cnt = document.getElementById("bd-ars-cnt");
    if (!mod || !grid) return;
    const render = () => {
      if (cnt) cnt.textContent = M.pickedIds.length + " / 2";
      grid.innerHTML = "";
      ARSENAL_15.forEach(a => {
        const idx = M.pickedIds.indexOf(a.id), picked = idx !== -1;
        const c = document.createElement("div");
        c.className = "bd-ars-card" + (picked ? " is-picked" : "");
        c.innerHTML = `
          <div class="flex items-center justify-between gap-2">
            <div><div class="text-xs font-extrabold text-white">${a.name}</div><div class="text-[10px] font-bold" style="color:${a.col}">${a.cal} · Daño ${a.dmg}${a.pellets > 1 ? "×" + a.pellets : ""}</div></div>
            ${getGunSVG(a.cls, a.col)}
          </div>
          <div class="text-[10px] font-extrabold text-right ${picked ? "text-amber-300" : "text-slate-400"}">${picked ? "✓ EQUIPADA #" + (idx + 1) : "Clic para equipar"}</div>`;
        c.addEventListener("click", () => {
          if (picked) { if (M.pickedIds.length > 1) M.pickedIds.splice(idx, 1); }
          else { if (M.pickedIds.length >= 2) { gToast("⚠️ Máximo 2 armas guardadas.", 1800); return; } M.pickedIds.push(a.id); }
          render();
        });
        grid.appendChild(c);
      });
    };
    render();
    mod.classList.remove("hidden");
    const st = gSt(); if (st) st.modalOpen = true;
    try { if (document.pointerLockElement) document.exitPointerLock(); } catch (_) {}
  }

  function closeArsenalModal() {
    M.flags.usedArsenalTable = true;
    const mod = document.getElementById("modal-bd-arsenal"); if (mod) mod.classList.add("hidden");
    applyArsenalToPlayer();
    const st = gSt(); if (st) st.modalOpen = false;
  }

  function completeChapter(epilogueText) {
    if (M.finished) return;
    M.finished = true;
    const nextCh = M.chapter < 7 ? (M.chapter + 1) : 0;
    if (nextCh) unlockChapter(nextCh);
    addBankCoins(400 + M.chapter * 120);

    const cut = document.getElementById("beedrhokp-cutscene");
    const tag = document.getElementById("bd-cut-tag"), tit = document.getElementById("bd-cut-title"), desc = document.getElementById("bd-cut-desc"), btns = document.getElementById("bd-cut-btns");
    if (tag) tag.textContent = "BEEDRHOKP · CAPÍTULO " + M.chapter + " SUPERADO";
    if (tit) tit.textContent = nextCh ? ("¡CAPÍTULO " + nextCh + " DESBLOQUEADO!") : "🛡️ ¡REFUGIO FINAL ALCANZADO!";
    if (desc) desc.textContent = epilogueText + " (+" + (400 + M.chapter * 120) + " 🪙)";
    if (btns) {
      btns.innerHTML = "";
      if (nextCh) {
        const bNext = document.createElement("button");
        bNext.className = "px-5 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-black text-sm cursor-pointer";
        bNext.textContent = "▶ Continuar al Capítulo " + nextCh;
        bNext.addEventListener("click", () => { cut.classList.remove("is-show"); startChapter(nextCh); });
        btns.appendChild(bNext);
      }
      const bLob = document.createElement("button");
      bLob.className = "px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-sm cursor-pointer";
      bLob.textContent = "🏛️ Volver al Lobby";
      bLob.addEventListener("click", () => { cut.classList.remove("is-show"); cleanup(); if (E().buildLobby) E().buildLobby(); });
      btns.appendChild(bLob);
    }
    const st = gSt(); if (st) st.modalOpen = true;
    try { if (document.pointerLockElement) document.exitPointerLock(); } catch (_) {}
    if (cut) cut.classList.add("is-show");
  }

  // ==================== 15. INICIO, LIMPIEZA Y BUCLE PRINCIPAL ====================
  function clearEntities() {
    const wg = gWorld();
    [M.enemyShots, M.enemyProjs, M.enemyGrenades, M.playerThrowables, M.smokeClouds, M.empZones].forEach(arr => {
      arr.forEach(o => { try { if (wg && o.mesh) wg.remove(o.mesh); } catch (_) {} });
      arr.length = 0;
    });
    M.tracers.forEach(t => { try { if (wg) wg.remove(t.line); t.geo.dispose(); t.mat.dispose(); } catch (_) {} });
    FX.particles.forEach(p => { try { if (wg) wg.remove(p.mesh); p.mat.dispose(); } catch (_) {} }); FX.particles = [];
    FX.casings.forEach(c => { try { if (wg) wg.remove(c.mesh); c.mat.dispose(); } catch (_) {} }); FX.casings = [];
    FX.decals.forEach(d => { try { if (wg) wg.remove(d.mesh); d.mat.dispose(); } catch (_) {} }); FX.decals = [];
    FX.flickerLights = []; FX.muzzleLight = null; FX.muzzleLightT = 0;
    M.tracers = []; M.enemies = []; M.allies = []; M.pendingQueue = []; M.spawnGates = []; M.queueTimer = 0; M.graceT = 0; M.flammables = []; M._zombSeq = 0; M._pinLockPos = null; if (window.ThraxZombsKF) window.ThraxZombsKF.pin.clear();
    M.worldPickups.forEach(pk => { try { if (wg && pk.mesh) wg.remove(pk.mesh); } catch (_) {} }); M.worldPickups = []; M.aimedPickup = null;
    M.stairs = []; M.colliders = []; M.tripProps = []; M.interactables = []; M.windParticles = [];
    M.flags = {}; M.shelterDoors = null;
  }

  function startChapter(chNum) {
    injectUI();
    const st = gSt(), wg = gWorld(), lbl = E().getLabelsLayer ? E().getLabelsLayer() : null;
    if (!st || !wg) return;

    clearEntities();
    M.active = true; M.chapter = chNum || 1; M.finished = false;
    M.isDarkChapter = false; M.flashlightOn = false; M.nightVisionOn = false;
    M.stumbleT = 0; M.tripCd = 0; M.phase = 0; M.graceT = 2.4; M.queueTimer = 0.4;
    M.throwCounts = { gren: 3, emp: 3, smoke: 3 };

    const weps = E().getWeapons ? E().getWeapons() : null;
    if (weps && !M.savedBaseWeapons) M.savedBaseWeapons = weps.map(w => Object.assign({}, w));
    const sc = gScene();
    if (sc && !M.savedBg && sc.background) M.savedBg = sc.background.clone();
    if (sc && !M.savedFog) M.savedFog = sc.fog;

    while (wg.children.length) wg.remove(wg.children[0]);
    if (lbl) lbl.innerHTML = "";

    st.mode = "PLAYING"; st.scenario = "terror"; st.modalOpen = false; st.paused = false;
    st.monsters = []; st.pickups = [];
    if (Array.isArray(st.obstacles)) st.obstacles = [];

    M.sentinel = { alive: true, activeTurn: false, boss: false, height: 1, hp: 999999, pos: new THREE.Vector3(9999, -999, 9999) };
    st.monsters.push(M.sentinel);

    if (window.ThraxSurvivalSys && window.ThraxSurvivalSys.resetForMatch) window.ThraxSurvivalSys.resetForMatch();
    if (window.FlakoShopCombat && window.FlakoShopCombat.prepareMatchWeapon) window.FlakoShopCombat.prepareMatchWeapon();
    applyArsenalToPlayer();

    const builders = [null, buildChapter1, buildChapter2, buildChapter3, buildChapter4, buildChapter5, buildChapter6, buildChapter7];
    const info = (builders[M.chapter] || buildChapter1)(wg);
    st.arenaBound = M.halfX;

    spawnSquadAllies(info.sx, info.sy, info.sz);
    if (st.player) {
      st.player.hp = 100;
      if (st.player.pos && st.player.pos.set) st.player.pos.set(info.sx, info.sy, info.sz);
      if (st.player.vel) {
        if (st.player.vel.set) st.player.vel.set(0, 0, 0);
        else { st.player.vel.x = 0; st.player.vel.y = 0; st.player.vel.z = 0; }
      } else {
        st.player.vy = 0;
      }
      st.player.yaw = 0; st.player.pitch = -0.04; st.player.onGround = true;
    }
    if (st.joy) { st.joy.active = false; st.joy.x = 0; st.joy.y = 0; }

    document.body.classList.add("thrax-kf-lv1-active");
    try { if (E().closeModal) E().closeModal("modal-scenarios"); } catch (_) {}
    ["modal-scenarios", "modal-beedrhokp-chapters", "modal-bd-arsenal", "modal-thrax-armamento", "modal-thrax-gift"].forEach(mid => {
      const mel = document.getElementById(mid);
      if (mel) { mel.classList.add("hidden"); mel.classList.remove("flex"); }
    });
    st.mode = "PLAYING"; st.modalOpen = false; st.paused = false;
    try { if (E().updateHUDMode) E().updateHUDMode(); } catch (_) {}

    const restoreTouchHUD = () => {
      if (!M.active || !st || st.mode !== "PLAYING" || st.modalOpen) return;
      const isTouch = ("ontouchstart" in window) || (navigator.maxTouchPoints > 0) || (window.innerWidth <= 1024);
      if (!isTouch) return;
      ["btn-touch-fire", "btn-touch-jump", "flako-mobile-ergo-css", "hud-hp-bar", "hud-hp-container", "hud-hp-text", "joystick-base", "joystick-knob", "joystick-zone", "mobile-controls", "thrax-lean-mobile-wrap", "touch-look-zone"].forEach(cid => {
        const el = document.getElementById(cid);
        if (el) { el.classList.remove("hidden"); if (el.style.display === "none") el.style.display = ""; }
      });
      document.querySelectorAll("button").forEach(b => {
        const t = (b.textContent || "").toUpperCase();
        if (t.includes("ATACAR") || t.includes("SALTAR")) {
          let cur = b;
          for (let k = 0; k < 4 && cur && cur !== document.body; k++) {
            if (!/modal/i.test(cur.id || "")) {
              cur.classList.remove("hidden");
              if (cur.style.display === "none") cur.style.display = "";
            }
            cur = cur.parentElement;
          }
        }
      });
    };
    restoreTouchHUD();
    setTimeout(restoreTouchHUD, 160);

    const zt = document.getElementById("hud-zone-title"); if (zt) zt.textContent = "BEEDRHOKP · CAP. " + M.chapter;
    const zs = document.getElementById("hud-zone-sub"); if (zs) zs.textContent = CHAPTERS[M.chapter - 1].title;
    ["beedrhokp-hud", "beedrhokp-gear-top", "thrax-global-combat-btns"].forEach(id => {
      const el = document.getElementById(id); if (el) el.classList.remove("hidden");
    });
    updateThrowBtns();
    applyLighting();
    gToast("🎬 " + info.intro, 4400);
  }

  function cleanup() { /* THRAX_ZOMBS_CLEAN_V34 */ if (window.ThraxZombsKF) window.ThraxZombsKF.pin.clear(); M.flammables = []; M._pinLockPos = null; 
    if (!M.active) return;
    M.active = false; M.isDarkChapter = false; M.flashlightOn = false; M.nightVisionOn = false;
    clearEntities();
    document.body.classList.remove("thrax-kf-lv1-active");
    if (window.ThraxSurvivalSys && window.ThraxSurvivalSys.resetForMatch) window.ThraxSurvivalSys.resetForMatch();
    const weps = E().getWeapons ? E().getWeapons() : null;
    if (weps && M.savedBaseWeapons) { weps.length = 0; M.savedBaseWeapons.forEach(w => weps.push(Object.assign({}, w))); M.savedBaseWeapons = null; }
    const sc = gScene();
    if (sc) { if (M.savedBg) sc.background = M.savedBg.clone(); if (M.savedFog) sc.fog = M.savedFog; }
    ["beedrhokp-hud", "beedrhokp-gear-top", "thrax-lv1-nv-overlay", "modal-bd-arsenal", "modal-beedrhokp-chapters", "thrax-lv1-boss-bar", "bd-aim-card"].forEach(id => {
      const el = document.getElementById(id); if (el) el.classList.add("hidden");
    });
    const cut = document.getElementById("beedrhokp-cutscene"); if (cut) cut.classList.remove("is-show");
  }

  function constrainPlayer(dt) {
    /* THRAX_ZOMBS_PINLOCK_V34 */
    if (M.chapter === 1 && window.ThraxZombsKF && window.ThraxZombsKF.pin.isPinned()) {
      const stP = E().getState ? E().getState() : null;
      if (stP && stP.player && M._pinLockPos) {
        stP.player.pos.x = M._pinLockPos.x;
        stP.player.pos.z = M._pinLockPos.z;
      }
    }
    const st = gSt(); if (!M.active || !st || !st.player) return;
    const p = st.player;
    p.pos.x = Math.max(-M.halfX + 0.85, Math.min(M.halfX - 0.85, p.pos.x));
    p.pos.z = Math.max(-M.halfZ + 0.85, Math.min(M.halfZ - 0.85, p.pos.z));
    resolveCols(p.pos, 0.50);

    // Tropiezo en Piso 5 del Capítulo 1 (cajas, cuadernos, papeles)
    if (M.tripCd > 0) M.tripCd -= dt;
    if (M.stumbleT > 0) { M.stumbleT = Math.max(0, M.stumbleT - dt); if (p.vel) { p.vel.x *= 0.25; p.vel.z *= 0.25; } }
    if (M.tripProps.length && M.tripCd <= 0) {
      for (let i = 0; i < M.tripProps.length; i++) {
        const tp = M.tripProps[i];
        if (Math.abs(p.pos.y - tp.y) < 1.8 && Math.hypot(p.pos.x - tp.x, p.pos.z - tp.z) < tp.rad + 0.32) {
          M.tripCd = 2.6; M.stumbleT = 1.6;
          tp.mesh.rotation.z += 0.65;
          st.cameraShake = Math.max(st.cameraShake || 0, 0.40);
          gToast("⚠️ ¡Tropezaste con un objeto del suelo y perdiste el equilibrio!", 2000);
          break;
        }
      }
    }

    const surfY = getSurfaceY(p.pos.x, p.pos.z, p.pos.y);
    const hasVel = !!(p.vel && typeof p.vel.y === "number");
    const curVy = hasVel ? p.vel.y : (Number(p.vy) || 0);
    if ((curVy <= 1.2 && Math.abs(p.pos.y - surfY) <= 1.4) || p.pos.y < surfY) {
      p.pos.y = surfY; if (hasVel) p.vel.y = 0; else p.vy = 0; p.onGround = true;
    } else {
      const nextVy = curVy - 20 * dt;
      p.pos.y += nextVy * dt;
      if (p.pos.y <= surfY) { p.pos.y = surfY; if (hasVel) p.vel.y = 0; else p.vy = 0; p.onGround = true; }
      else { if (hasVel) p.vel.y = nextVy; else p.vy = nextVy; }
    }
    const rig = E().getPlayerRig ? E().getPlayerRig() : null;
    if (rig) rig.position.set(p.pos.x, p.pos.y, p.pos.z);
  }

  
  /* THRAX_ZOMBS_SPECIALS_V34: Mecanicas unicas de los 10 Zombs (Cap. 1 Kill Flako) */
  function playerHasKnifeKF() {
    try {
      const st = E().getState ? E().getState() : null;
      if (st && st.player && st.player.weapon && /knife|cuchillo|melee|blade|machete|katana/i.test(String(st.player.weapon))) return true;
      if (window.ThraxWeapons3D && window.ThraxWeapons3D.hasKnife && window.ThraxWeapons3D.hasKnife()) return true;
      if (M.loadout && Array.isArray(M.loadout) && M.loadout.some(x => x && /knife|cuchillo|melee|blade/i.test(String(x.id || x.cls || x.name || "")))) return true;
      const slots = document.querySelectorAll("button");
      for (let i = 0; i < slots.length; i++) {
        if (/cuchillo|knife|navaja/i.test(slots[i].textContent || "")) return true;
      }
    } catch (_) {}
    return false;
  }

  function handleZombPinStruggleKF() {
    if (!window.ThraxZombsKF || !window.ThraxZombsKF.pin.isPinned()) return;
    const hasKnife = playerHasKnifeKF();
    window.ThraxZombsKF.pin.tryStruggleHit(hasKnife, (z, dmg, label) => {
      z.hp = Math.max(0, z.hp - dmg);
      if (window.ThraxVFX) {
        const cam = E().getCamera ? E().getCamera() : null;
        window.ThraxVFX.triggerHitmarker(false, z.hp <= 0);
        window.ThraxVFX.showDamageNumber(new THREE.Vector3(z.pos.x, z.pos.y + 1.4, z.pos.z), cam, dmg, false, label);
      }
      if (typeof playSfx === "function") playSfx("hit");
      if (z.hp <= 0) {
        z.alive = false;
        z.isPinning = false;
        if (z.mesh) z.mesh.visible = false;
        window.ThraxZombsKF.pin.clear();
        M._pinLockPos = null;
        if (typeof gToast === "function") gToast("¡Eliminaste al Zomb de 3 Brazos con " + label + " y te liberaste!", 2200);
      }
    });
  }

  function detonateSoldierZombGrenadeKF(e, p) {
    if (e.grenadeUsed) return;
    e.grenadeUsed = true;
    const pos = e.pos.clone().add(new THREE.Vector3(0, 0.8, 0));
    const sc = E().getScene ? E().getScene() : null;
    if (window.ThraxVFX && sc) window.ThraxVFX.spawnExplosion(sc, pos, 6.2);
    if (E().spawnExplosion) E().spawnExplosion(pos, 0xf97316, 5.8);
    if (typeof spawnFloorDecal === "function") spawnFloorDecal(e.pos.x, e.pos.y, e.pos.z, "scorch", 2.6);

    if (p && p.pos) {
      const dist = Math.hypot(p.pos.x - e.pos.x, p.pos.z - e.pos.z);
      if (dist < 4.8 && Math.abs(p.pos.y - e.pos.y) < 2.4) {
        const dmg30 = Math.round((p.maxHp || 100) * 0.30);
        if (typeof damagePlayer === "function") damagePlayer(dmg30);
        if (window.ThraxVFX) {
          window.ThraxVFX.triggerDamageVignette();
          const cam = E().getCamera ? E().getCamera() : null;
          window.ThraxVFX.showDamageNumber(new THREE.Vector3(p.pos.x, p.pos.y + 1.8, p.pos.z), cam, dmg30, false, "-30%");
        }
        if (typeof gToast === "function") gToast("¡Granada del Zomb Granadero (-30% de vida)!", 2400);
      }
    }
  }

  function updateZombsSpecialsKF(dt, elapsed) {
    const st = E().getState ? E().getState() : null;
    const p = st && st.player;
    if (!p || !p.pos) return;
    const pinnedZ = window.ThraxZombsKF.pin.get();

    // Si el Zomb que nos sometia murio (ej. lo mato un aliado), liberar de inmediato
    if (pinnedZ && (!pinnedZ.alive || pinnedZ.hp <= 0)) {
      pinnedZ.isPinning = false;
      window.ThraxZombsKF.pin.clear();
      M._pinLockPos = null;
    }

    // Aliados rescatan activamente al jugador cuando el Zomb #2 lo somete
    if (pinnedZ && pinnedZ.alive && M.allies && M.allies.length) {
      M._allyRescueCd = (M._allyRescueCd || 0) - dt;
      if (M._allyRescueCd <= 0) {
        M._allyRescueCd = 0.65;
        const rescuer = M.allies.find(a => a && a.alive && Math.abs((a.pos.y || 0) - pinnedZ.pos.y) < 2.5);
        if (rescuer) {
          pinnedZ.hp = Math.max(0, pinnedZ.hp - 22);
          if (typeof spawnTracer === "function") {
            spawnTracer(new THREE.Vector3(rescuer.pos.x, rescuer.pos.y + 1.35, rescuer.pos.z), new THREE.Vector3(pinnedZ.pos.x, pinnedZ.pos.y + 1.1, pinnedZ.pos.z), 0x38bdf8);
          }
          if (pinnedZ.hp <= 0) {
            pinnedZ.alive = false; pinnedZ.isPinning = false;
            if (pinnedZ.mesh) pinnedZ.mesh.visible = false;
            window.ThraxZombsKF.pin.clear(); M._pinLockPos = null;
            if (typeof gToast === "function") gToast("¡Un compañero eliminó al Zomb de 3 Brazos y te salvó!", 2400);
          }
        }
      }
    }

    // Actualizar objetos inflamables encendidos por el Zomb #5 Igneo
    if (M.flammables && M.flammables.length) {
      M.flammables.forEach(fl => {
        if (!fl.burning) return;
        fl.burnTime += dt;
        if (fl.fireGrp && fl.fireGrp.children) {
          fl.fireGrp.children.forEach((ch, ci) => {
            if (ch.isMesh) ch.scale.y = 1.7 + Math.abs(Math.sin(elapsed * 13 + ci)) * 0.8;
          });
        }
        if (fl.dmgCd > 0) fl.dmgCd -= dt;
        if (fl.dmgCd <= 0 && Math.hypot(p.pos.x - fl.pos.x, p.pos.z - fl.pos.z) < 1.65 && Math.abs(p.pos.y - fl.pos.y) < 2.0) {
          fl.dmgCd = 0.85;
          if (typeof damagePlayer === "function") damagePlayer(8);
          if (window.ThraxVFX) window.ThraxVFX.triggerDamageVignette();
        }
      });
    }

    // Mecanicas especificas de cada Zomb vivo o recien caido
    for (let i = 0; i < M.enemies.length; i++) {
      const e = M.enemies[i];
      if (!e || !e.isZombKF || !e.zombSpec) continue;
      const spec = e.zombSpec;

      // #8 Zomb Granadero: detonacion cercana al morir si aun tenia la granada
      if (!e.alive || e.hp <= 0) {
        if (spec.hasGrenade && !e.grenadeUsed && Math.hypot(p.pos.x - e.pos.x, p.pos.z - e.pos.z) < 4.6) {
          detonateSoldierZombGrenadeKF(e, p);
        }
        continue;
      }

      if (e.attackAnimT > 0) e.attackAnimT = Math.max(0, e.attackAnimT - dt);
      if (e.leapCd > 0) e.leapCd -= dt;

      // Fisica vertical propia para saltos de #2 (3 Brazos) y #6 (Acechador)
      if (e.zOffY > 0 || e.zVy > 0) {
        e.zVy -= 20.0 * dt;
        e.zOffY = Math.max(0, e.zOffY + e.zVy * dt);
        if (e.zOffY === 0) e.zVy = 0;
      }

      const dx = p.pos.x - e.pos.x, dz = p.pos.z - e.pos.z;
      const dist = Math.hypot(dx, dz);
      const sameFloor = Math.abs((p.pos.y || 0) - (e.pos.y || 0)) < 2.2;

      // #2 ZOMB DE 3 BRAZOS: salta alto y somete al usuario al caer encima
      if (spec.canPin && sameFloor) {
        if (e.isPinning) {
          e.pos.x = p.pos.x - Math.sin(p.yaw || 0) * 0.72;
          e.pos.z = p.pos.z - Math.cos(p.yaw || 0) * 0.72;
          e.pinDmgCd -= dt;
          if (e.pinDmgCd <= 0) {
            e.pinDmgCd = 0.88; e.attackAnimT = 0.35;
            if (typeof damagePlayer === "function") damagePlayer(9);
            if (window.ThraxVFX) window.ThraxVFX.triggerDamageVignette();
          }
        } else if (!window.ThraxZombsKF.pin.isPinned()) {
          if (e.leapCd <= 0 && dist > 3.2 && dist < 10.5 && e.zOffY <= 0.05) {
            e.zVy = 11.2; // Salto alto acrobatico
            e.leapCd = 5.2;
            e._leapingToPin = true;
          }
          if (e._leapingToPin && e.zOffY > 0.1) {
            const inv = 1 / Math.max(0.1, dist);
            e.pos.x += dx * inv * 9.5 * dt;
            e.pos.z += dz * inv * 9.5 * dt;
          }
          if (e._leapingToPin && dist < 2.0 && e.zOffY < 1.1) {
            e._leapingToPin = false;
            e.zOffY = 0; e.zVy = 0;
            e.isPinning = true; e.pinDmgCd = 0.6;
            M._pinLockPos = { x: p.pos.x, z: p.pos.z };
            window.ThraxZombsKF.pin.setPinnedBy(e, playerHasKnifeKF());
            if (typeof gToast === "function") gToast("¡El Zomb de 3 Brazos cayó encima de ti! Defiéndete con cuchillo o puños.", 2600);
          } else if (e.zOffY <= 0.01) {
            e._leapingToPin = false;
          }
        }
      }

      // #5 ZOMB IGNEO: decaimiento de vida 80 PH -> 20 PH por fuego + quema objetos inflamables
      if (spec.isBurning) {
        if (e.hp > (spec.minFireHp || 20)) {
          e.hp = Math.max(spec.minFireHp || 20, e.hp - (spec.fireDecayPerSec || 2.6) * dt);
        }
        if (M.flammables && M.flammables.length) {
          for (let fi = 0; fi < M.flammables.length; fi++) {
            const fl = M.flammables[fi];
            if (!fl.burning && Math.abs(fl.pos.y - e.pos.y) < 2.2 && Math.hypot(fl.pos.x - e.pos.x, fl.pos.z - e.pos.z) < 2.7) {
              fl.burning = true;
              if (fl.fireGrp) fl.fireGrp.visible = true;
              if (typeof gToast === "function") gToast("¡El Zomb Ígneo incendió objetos inflamables!", 1900);
            }
          }
        }
      }

      // #6 ZOMB ACECHADOR: camina agachado tambaleando como borracho y salta a la cabeza
      if (spec.drunkHeadLeap && sameFloor) {
        if (dist > 1.8 && dist < 14 && e.zOffY <= 0.05) {
          const inv = 1 / Math.max(0.1, dist);
          const sway = Math.sin(elapsed * 3.8 + e.seed) * 1.9 * dt;
          e.pos.x += (-dz * inv) * sway;
          e.pos.z += ( dx * inv) * sway;
        }
        if (e.leapCd <= 0 && dist > 2.6 && dist < 7.8 && e.zOffY <= 0.05) {
          e.zVy = 7.6; e.leapCd = 4.2; e._headLeaping = true;
        }
        if (e._headLeaping && e.zOffY > 0.05) {
          const inv = 1 / Math.max(0.1, dist);
          e.pos.x += dx * inv * 8.4 * dt;
          e.pos.z += dz * inv * 8.4 * dt;
          if (dist < 1.75) {
            e._headLeaping = false; e.attackAnimT = 0.35;
            if (typeof damagePlayer === "function") damagePlayer(18);
            if (window.ThraxVFX) window.ThraxVFX.triggerDamageVignette();
            if (typeof gToast === "function") gToast("¡El Zomb Acechador saltó directo a tu cabeza!", 1700);
          }
        } else if (e.zOffY <= 0.01) {
          e._headLeaping = false;
        }
      }

      // #8 ZOMB GRANADERO: se arrastra por ratos y detona granada de 30% de vida de cerca
      if (spec.crawlCycles) {
        e.crawlTimer -= dt;
        if (e.crawlTimer <= 0) {
          e.isCrawling = !e.isCrawling;
          e.crawlTimer = e.isCrawling ? (2.0 + Math.random() * 1.6) : (3.4 + Math.random() * 2.4);
          e.speed = e.isCrawling ? (spec.speed * 0.82) : spec.speed;
        }
      }
      if (spec.hasGrenade && !e.grenadeUsed && sameFloor && dist < 2.4) {
        detonateSoldierZombGrenadeKF(e, p);
      }
    }
  }

  // Fallback de clic/toque para luchar con cuchillo/punos si estas sometido aunque el cargador este vacio
  if (!window._thraxPinInputBoundV34) {
    window._thraxPinInputBoundV34 = true;
    window.addEventListener("mousedown", (ev) => {
      if (ev.button === 0 && M.active && M.chapter === 1 && window.ThraxZombsKF && window.ThraxZombsKF.pin.isPinned()) {
        handleZombPinStruggleKF();
      }
    }, true);
    document.addEventListener("touchstart", (ev) => {
      if (!M.active || M.chapter !== 1 || !window.ThraxZombsKF || !window.ThraxZombsKF.pin.isPinned()) return;
      const btn = ev.target && ev.target.closest ? ev.target.closest("button") : null;
      if (btn && /ATACAR|DISPARAR/i.test(btn.textContent || "")) handleZombPinStruggleKF();
    }, true);
  }

function tick(dt, elapsed) {
    if (M.chapter === 1 && window.ThraxZombsKF) updateZombsSpecialsKF(dt, elapsed);
    const st = gSt(), wg = gWorld(), cam = gCam();
    if (!M.active || !st || !st.player || !wg) return;
    const p = st.player;

    pumpHordeQueue(dt);

    // Recarga de armas
    const weps = E().getWeapons ? E().getWeapons() : null;
    if (weps) weps.forEach(w => { if (w && w.reloadTimer > 0) { w.reloadTimer = Math.max(0, w.reloadTimer - dt); if (w.reloadTimer === 0 && E().renderWeaponsHUD) E().renderWeaponsHUD(); } });

    // Viento en el techo del Cap. 1
    M.windParticles.forEach(w => { w.position.x += 16 * dt; if (w.position.x > M.halfX) w.position.x = -M.halfX; });

    // Animar apertura puertas del Refugio Final (Cap. 7)
    if (M.shelterDoors && M.shelterDoors.open && M.shelterDoors.prog < 1) {
      M.shelterDoors.prog = Math.min(1, M.shelterDoors.prog + dt * 0.7);
      M.shelterDoors.lf.position.z = -2.2 - M.shelterDoors.prog * 4.0;
      M.shelterDoors.rf.position.z =  2.2 + M.shelterDoors.prog * 4.0;
    }

    // Linterna
    if (M.flashLightObj && cam) {
      const fwd = new THREE.Vector3(); cam.getWorldDirection(fwd);
      M.flashLightObj.position.set(p.pos.x, p.pos.y + 1.55, p.pos.z);
      M.flashTargetObj.position.copy(M.flashLightObj.position).addScaledVector(fwd, 15);
    }

    // Limpiar trazadoras, humo y EMP
    for (let i = M.tracers.length - 1; i >= 0; i--) {
      const tr = M.tracers[i]; tr.age -= dt; tr.mat.opacity = Math.max(0, tr.age * 13);
      if (tr.age <= 0) { try { wg.remove(tr.line); tr.geo.dispose(); tr.mat.dispose(); } catch (_) {} M.tracers.splice(i, 1); }
    }
    for (let i = M.smokeClouds.length - 1; i >= 0; i--) {
      const sm = M.smokeClouds[i]; sm.age -= dt; sm.mesh.rotation.y += dt * 0.4;
      if (sm.age <= 0) { try { wg.remove(sm.mesh); } catch (_) {} M.smokeClouds.splice(i, 1); }
    }
    for (let i = M.empZones.length - 1; i >= 0; i--) {
      const ez = M.empZones[i]; ez.age -= dt; ez.mesh.rotation.z += dt * 3;
      if (ez.age <= 0) { try { wg.remove(ez.mesh); } catch (_) {} M.empZones.splice(i, 1); }
    }

    // Arrojadizos en vuelo
    for (let i = M.playerThrowables.length - 1; i >= 0; i--) {
      const th = M.playerThrowables[i];
      th.fuse -= dt; th.vel.y -= 14 * dt; th.mesh.position.addScaledVector(th.vel, dt);
      if (th.mesh.position.y < th.baseY + 0.22) { th.mesh.position.y = th.baseY + 0.22; th.vel.y *= -0.35; th.vel.x *= 0.6; th.vel.z *= 0.6; }
      if (th.fuse <= 0) { detonateThrowable(th); try { wg.remove(th.mesh); } catch (_) {} M.playerThrowables.splice(i, 1); }
    }

    // Seleccion directa por cursor sobre armas 3D, cajas modernas de balas y granadas
    updateAimedPickup(p, cam, elapsed);

    // Interacciones [E]
    let pTxt = null, pFn = null;
    if (M.aimedPickup) {
      pTxt = M.aimedPickup.type === "weapon" ? ("Equipar " + M.aimedPickup.cfg.name) : (M.aimedPickup.type === "ammo" ? "Recoger Munición" : "Recoger Granadas");
      pFn = collectAimedPickup;
    } else for (let i = 0; i < M.interactables.length; i++) {
      const it = M.interactables[i];
      if (!it.active) continue;
      if (Math.abs(p.pos.y - it.y) < 2.6 && Math.hypot(p.pos.x - it.x, p.pos.z - it.z) < it.rad) {
        pTxt = it.prompt; pFn = it.fn; break;
      }
    }
    if (E().setInteractPrompt) E().setInteractPrompt(pTxt, pFn);

    // ---- IA DE LOS 4 COMPAÑEROS BOTS COMPETITIVOS ----
    const playerDowned = !!(window.ThraxSurvivalSys && window.ThraxSurvivalSys.isDowned && window.ThraxSurvivalSys.isDowned());
    M.allies.forEach((a, idx) => {
      const pts = a.mesh.userData.parts;
      if (pts && pts.muzzle && a.muzzleT > 0) { a.muzzleT -= dt; pts.muzzle.visible = a.muzzleT > 0; }
      if (!a.alive) {
        a.reviveT -= dt;
        if (a.reviveT <= 0 || (Math.abs(p.pos.y - a.pos.y) < 2.5 && Math.hypot(p.pos.x - a.pos.x, p.pos.z - a.pos.z) < 2.2)) {
          a.alive = true; a.hp = Math.round(a.maxHp * 0.8); a.mesh.rotation.x = 0; refreshAllyTag(a);
          gToast("💚 " + a.name + " volvió al combate.", 1600);
        }
        return;
      }
      // Seguir piso del jugador si quedó en otro piso
      if (st.mode === "PLAYING" && Math.abs(a.pos.y - p.pos.y) > 3.2) {
        a.pos.set(Math.max(-M.halfX + 1.5, Math.min(M.halfX - 1.5, p.pos.x + a.ox)), p.pos.y, Math.max(-M.halfZ + 1.5, Math.min(M.halfZ - 1.5, p.pos.z + a.oz)));
      }
      // Buscar enemigo vivo más cercano
      let tgt = null, bestD = 30;
      for (let ei = 0; ei < M.enemies.length; ei++) {
        const e = M.enemies[ei];
        if (!e.alive || Math.abs(e.pos.y - a.pos.y) > 4.2) continue;
        const d = Math.hypot(e.pos.x - a.pos.x, e.pos.z - a.pos.z);
        if (d < bestD && hasLOS(a.pos.x, a.pos.z, e.pos.x, e.pos.z, a.pos.y, e.pos.y)) { bestD = d; tgt = e; }
      }
      let mx = 0, mz = 0, spd = 5.1;
      const distP = Math.hypot(p.pos.x - a.pos.x, p.pos.z - a.pos.z);
      if (playerDowned && idx === 0) {
        if (distP > 1.8) { [mx, mz] = steer(a, (p.pos.x - a.pos.x) / distP, (p.pos.z - a.pos.z) / distP); spd = 6.0; }
        else window.ThraxSurvivalSys.tickAllyRevive(dt, a.name);
      } else if (tgt && bestD < 4.5) {
        const dx = a.pos.x - tgt.pos.x, dz = a.pos.z - tgt.pos.z, dl = Math.hypot(dx, dz) || 1;
        [mx, mz] = steer(a, dx / dl, dz / dl);
      } else if (st.mode === "PLAYING" && distP > 3.2) {
        const tx = p.pos.x + a.ox, tz = p.pos.z + a.oz, dx = tx - a.pos.x, dz = tz - a.pos.z, dl = Math.hypot(dx, dz) || 1;
        [mx, mz] = steer(a, dx / dl, dz / dl);
      }
      const mvMag = Math.hypot(mx, mz);
      let aSpdNow = 0;
      if (mvMag > 0.1) {
        a.pos.x += mx * spd * dt; a.pos.z += mz * spd * dt;
        aSpdNow = spd;
      }
      // Separacion fisica entre companeros y respecto al jugador (evita fusiones)
      for (let oi = 0; oi < M.allies.length; oi++) {
        if (oi === idx) continue;
        const o = M.allies[oi];
        if (!o.alive || Math.abs(o.pos.y - a.pos.y) > 2.2) continue;
        const sdx = a.pos.x - o.pos.x, sdz = a.pos.z - o.pos.z;
        const sd = Math.hypot(sdx, sdz);
        if (sd < 1.55) {
          const ang = sd > 0.01 ? Math.atan2(sdz, sdx) : (idx * 1.57);
          const push = (1.55 - sd) * 0.55;
          a.pos.x += Math.cos(ang) * push; a.pos.z += Math.sin(ang) * push;
        }
      }
      if (st.mode === "PLAYING" && Math.abs(p.pos.y - a.pos.y) < 2.2) {
        const pdx = a.pos.x - p.pos.x, pdz = a.pos.z - p.pos.z;
        const pd = Math.hypot(pdx, pdz);
        if (pd < 1.45 && !(playerDowned && idx === 0)) {
          const ang = pd > 0.01 ? Math.atan2(pdz, pdx) : (idx * 1.57);
          a.pos.x += Math.cos(ang) * (1.45 - pd) * 0.6;
          a.pos.z += Math.sin(ang) * (1.45 - pd) * 0.6;
        }
      }
      a.pos.x = Math.max(-M.halfX + 0.9, Math.min(M.halfX - 0.9, a.pos.x));
      a.pos.z = Math.max(-M.halfZ + 0.9, Math.min(M.halfZ - 0.9, a.pos.z));
      resolveCols(a.pos, 0.48);
      a.pos.y = getSurfaceY(a.pos.x, a.pos.z, a.pos.y);
      a.mesh.position.copy(a.pos);

      const wantYaw = tgt
        ? Math.atan2(tgt.pos.x - a.pos.x, tgt.pos.z - a.pos.z)
        : (aSpdNow > 0.3 ? Math.atan2(mx, mz) : Math.atan2(p.pos.x - a.pos.x, p.pos.z - a.pos.z));
      a.mesh.rotation.y = smoothAngleY(a.mesh.rotation.y, wantYaw, dt * 11);
      animateOrganicRig(a, pts, aSpdNow, dt, elapsed, cam ? cam.position : null, "boot");

      if (tgt) {
        a.fireCd -= dt;
        if (a.fireCd <= 0) {
          a.fireCd = a.cd; a.muzzleT = 0.06; a.recoilKick = 1.0;
          if (pts && pts.muzzle) pts.muzzle.visible = true;
          const hitPt = new THREE.Vector3(tgt.pos.x, tgt.pos.y + 1.25, tgt.pos.z);
          spawnTracer(new THREE.Vector3(a.pos.x, a.pos.y + 1.38, a.pos.z), hitPt, a.tracer);
          spawnShellCasing(new THREE.Vector3(a.pos.x, a.pos.y + 1.35, a.pos.z), new THREE.Vector3(Math.cos(a.mesh.rotation.y), 0, -Math.sin(a.mesh.rotation.y)), "rifle", false);
          spawnImpactBurst(hitPt, tgt.isMerc ? "flesh" : "zombie", null);
          tgt.hitFlash = 0.10; tgt.flinch = 0.55;
          if (E().damageMonster) E().damageMonster(tgt, a.dmg, new THREE.Vector3(), { isLocal: false });
        }
      }
    });

    // Lista de sobrevivientes activos
    const survs = st.mode === "PLAYING" ? [{ isP: true, pos: p.pos }] : [];
    M.allies.forEach(a => { if (a.alive) survs.push({ isP: false, a, pos: a.pos }); });

    // ---- IA TÁCTICA HUMANA DE MERCENARIOS Y MANADA RABIOSA DE ZOMBIS ----
    // Aliados sanos ayudan a levantar compañeros caidos si estan cerca
    for (let ai = 0; ai < M.allies.length; ai++) {
      const helper = M.allies[ai];
      if (!helper.alive) continue;
      for (let bi = 0; bi < M.allies.length; bi++) {
        const down = M.allies[bi];
        if (down.alive || Math.abs(down.pos.y - helper.pos.y) > 2.2) continue;
        if (Math.hypot(down.pos.x - helper.pos.x, down.pos.z - helper.pos.z) < 3.4) {
          down.reviveT -= dt * 2.2;
        }
      }
    }

    for (let i = M.enemies.length - 1; i >= 0; i--) {
      const e = M.enemies[i];
      if (!e.alive) {
        if (!e._deadHandled) {
          e._deadHandled = true;
          if (e.rewardCoins) addBankCoins(e.rewardCoins);
          spawnFloorDecal(e.pos.x, e.pos.y, e.pos.z, (e.special === "boomer" || e.special === "supreme") ? "scorch" : (e.isMerc ? "blood" : "ichor"), e.boss ? 2.4 : 1.45);
          if (e.special === "boomer" || e.special === "supreme") {
            if (E().spawnExplosion) E().spawnExplosion(e.pos.clone().add(new THREE.Vector3(0, 1, 0)), 0x84cc16, 6.8);
            if (e.pos.distanceTo(p.pos) < 6.2) damagePlayer(36);
            M.allies.forEach(a => { if (a.alive && e.pos.distanceTo(a.pos) < 6.2) dmgAlly(a, 34); });
          }
          try { wg.remove(e.mesh); } catch (_) {}
        }
        continue;
      }

      const pts = e.mesh.userData.parts;
      if (pts && pts.muzzle && e.muzzleT > 0) { e.muzzleT -= dt; pts.muzzle.visible = e.muzzleT > 0; }
      if (pts && pts.hpBg && pts.hpFill && cam && e.hp < e.maxHp) {
        pts.hpBg.visible = true; pts.hpFill.visible = true;
        pts.hpFill.scale.x = Math.max(0.02, e.hp / e.maxHp);
        pts.hpBg.lookAt(cam.position); pts.hpFill.lookAt(cam.position);
      }
      if (pts && pts.relSpr && cam) pts.relSpr.lookAt(cam.position);

      if (e.stunT > 0) {
        e.stunT -= dt;
        e.mesh.position.set(e.pos.x + (Math.random() - 0.5) * 0.14, e.pos.y, e.pos.z + (Math.random() - 0.5) * 0.14);
        continue;
      }

      if (survs.length === 0) continue;
      if (!e.elevated && Math.abs(e.pos.y - p.pos.y) > 4.0) continue;

      // Detectar si recibio dano reciente -> reaccion humana (buscar cobertura / flanquear)
      const tookDamage = (e.lastHp != null && e.hp < e.lastHp);
      e.lastHp = e.hp;
      if (tookDamage && e.isMerc && !e.elevated) {
        e.aiState = (e.hp < e.maxHp * 0.45) ? "cover" : "flank";
        e.aiTimer = 1.6 + Math.random() * 1.2;
        e.strafeDir = Math.random() < 0.5 ? -1 : 1;
      }

      let tgt = survs[0], distT = 999;
      for (let si = 0; si < survs.length; si++) {
        const d = Math.hypot(survs[si].pos.x - e.pos.x, survs[si].pos.z - e.pos.z);
        if (d < distT) { distT = d; tgt = survs[si]; }
      }
      const dx = tgt.pos.x - e.pos.x, dz = tgt.pos.z - e.pos.z, dist = Math.hypot(dx, dz) || 0.001;
      const wantYaw = Math.atan2(dx, dz);
      e.mesh.rotation.y = smoothAngleY(e.mesh.rotation.y, wantYaw, dt * 8.5);
      const _prevEX = e.pos.x, _prevEZ = e.pos.z;

      // Habilidades de Zombies Especiales
      if (e.special === "jumper" || e.special === "supreme") {
        e.abilityCd -= dt;
        if (e.abilityCd <= 0 && e.pos.y <= e.baseFloorY + 0.1 && dist < 14) {
          e.abilityCd = e.special === "supreme" ? 2.4 : 1.9; e.jumpVy = 9.2;
          e.pos.x += (dx / dist) * 2.2; e.pos.z += (dz / dist) * 2.2;
        }
        if (e.jumpVy !== 0 || e.pos.y > e.baseFloorY) {
          e.jumpVy -= 21 * dt; e.pos.y += e.jumpVy * dt;
          if (e.pos.y <= e.baseFloorY) { e.pos.y = e.baseFloorY; e.jumpVy = 0; }
        }
      }
      if (e.special === "nurse" || (e.special === "supreme" && Math.random() < 0.003)) {
        e.abilityCd -= dt;
        if (e.abilityCd <= 0) {
          e.abilityCd = 3.6;
          const ang = Math.random() * Math.PI * 2;
          e.pos.x = Math.max(-M.halfX + 2, Math.min(M.halfX - 2, tgt.pos.x + Math.cos(ang) * 4.5));
          e.pos.z = Math.max(-M.halfZ + 2, Math.min(M.halfZ - 2, tgt.pos.z + Math.sin(ang) * 4.5));
          if (E().spawnExplosion) E().spawnExplosion(e.pos.clone().add(new THREE.Vector3(0, 1.2, 0)), 0x38bdf8, 2.2);
        }
      }
      if (e.special === "burrow") {
        if (e.burrowT > 0) {
          e.burrowT -= dt;
          e.pos.x += (dx / dist) * 7.2 * dt; e.pos.z += (dz / dist) * 7.2 * dt;
          e.mesh.position.set(e.pos.x, e.baseFloorY - 1.5, e.pos.z);
          if (e.burrowT <= 0) {
            e.pos.y = e.baseFloorY;
            if (E().spawnExplosion) E().spawnExplosion(e.pos.clone().add(new THREE.Vector3(0, 0.5, 0)), 0x92400e, 4.0);
            if (dist < 3.6) { if (tgt.isP) damagePlayer(26); else dmgAlly(tgt.a, 24); }
          }
          continue;
        } else {
          e.abilityCd -= dt;
          if (e.abilityCd <= 0 && dist > 3.5 && dist < 18) { e.abilityCd = 5.5; e.burrowT = 2.1; continue; }
        }
      }
      if (e.special === "brute" || e.special === "molten" || e.special === "supreme") {
        e.abilityCd -= dt;
        if (e.abilityCd <= 0 && dist > 4.5 && dist < 24 && hasLOS(e.pos.x, e.pos.z, tgt.pos.x, tgt.pos.z, e.pos.y)) {
          e.abilityCd = e.special === "molten" ? 2.2 : 3.2;
          const pCol = e.special === "molten" ? 0xf97316 : 0x78716c;
          const pr = new THREE.Mesh(GEO.rock, new THREE.MeshBasicMaterial({ color: pCol }));
          pr.position.set(e.pos.x, e.pos.y + 1.8, e.pos.z); wg.add(pr);
          const dir = new THREE.Vector3(tgt.pos.x - e.pos.x, (tgt.pos.y + 1.0) - (e.pos.y + 1.8), tgt.pos.z - e.pos.z).normalize();
          M.enemyProjs.push({ mesh: pr, vel: dir.multiplyScalar(19), dmg: 22, age: 0, y: e.pos.y });
        }
      }
      if (e.special === "supreme" && !e._critBoom && e.hp < e.maxHp * 0.15) {
        e._critBoom = true;
        if (E().spawnExplosion) E().spawnExplosion(e.pos.clone().add(new THREE.Vector3(0, 1.5, 0)), 0xef4444, 8.0);
        if (dist < 7.0) damagePlayer(30);
        gToast("💥 ¡EL ZOMBIE SUPREMO ESTÁ SOBRECARGADO Y EXPLOTÓ! ¡REMÁTALO!", 3000);
      }

      if (e.isMerc) {
        const los = hasLOS(e.pos.x, e.pos.z, tgt.pos.x, tgt.pos.z, e.pos.y, tgt.pos.y);
        const dyAim = (e.pos.y + 1.38) - (tgt.pos.y + 1.05);
        const wantPitch = Math.atan2(dyAim, Math.max(1.2, dist));
        e.aimPitch = (e.aimPitch || 0) + (wantPitch - (e.aimPitch || 0)) * Math.min(1, dt * 8);

        e.combatPhaseT = (e.combatPhaseT || 1.5) - dt;
        if (e.combatPhaseT <= 0) {
          e.combatPhaseT = 1.3 + Math.random() * 1.6;
          e.strafeDir = (Math.random() < 0.5 ? -1 : 1);
          e.crouchTarget = (los && dist < 24 && Math.random() < 0.45) ? 0.65 : 0;
        }

        const nx = dx / dist, nz = dz / dist;
        if (e.elevated) {
          if (e.reloadCd <= 0 && los) {
            const pX = e.pos.x + (-nz) * e.strafeDir * 1.15 * dt;
            const pZ = e.pos.z + (nx) * e.strafeDir * 1.15 * dt;
            if (Math.abs(pX - e.homeX) < 1.35) e.pos.x = pX; else e.strafeDir *= -1;
            if (Math.abs(pZ - e.homeZ) < 0.65) e.pos.z = pZ;
          }
        } else {
          if (!los || dist > 13.5) {
            e.crouchTarget = 0;
            const [sx, sz] = steer(e, nx, nz);
            e.pos.x += sx * e.speed * dt; e.pos.z += sz * e.speed * dt;
          } else if (dist < 5.2) {
            const [sx, sz] = steer(e, -nx * 0.75 - nz * e.strafeDir * 0.65, -nz * 0.75 + nx * e.strafeDir * 0.65);
            e.pos.x += sx * (e.speed * 0.72) * dt; e.pos.z += sz * (e.speed * 0.72) * dt;
          } else if (e.crouchTarget < 0.2) {
            const strSpd = e.speed * (e.burstLeft > 0 ? 0.48 : 0.76);
            const [sx, sz] = steer(e, -nz * e.strafeDir, nx * e.strafeDir);
            e.pos.x += sx * strSpd * dt; e.pos.z += sz * strSpd * dt;
          }
          resolveCols(e.pos, 0.50);
        }

        if (e.reloadCd > 0) {
          e.reloadCd = Math.max(0, e.reloadCd - dt);
          e.telegraphT = 0; e.burstLeft = 0;
        } else if (los && dist < 40) {
          e.grenadeCd = (e.grenadeCd || 6.5) - dt;
          if (e.grenadeCd <= 0 && dist > 6.0 && dist < 24.0 && M.enemyGrenades.length < 3) {
            e.grenadeCd = 9.0 + Math.random() * 5.0;
            e.throwAnimT = 0.45;
            const gOrb = new THREE.Mesh(new THREE.SphereGeometry(0.18, 8, 8), new THREE.MeshBasicMaterial({ color: 0xef4444 }));
            gOrb.position.set(e.pos.x, e.pos.y + 1.65, e.pos.z);
            const warnMat = new THREE.MeshBasicMaterial({ color: 0xef4444, transparent: true, opacity: 0.45, side: THREE.DoubleSide, depthWrite: false });
            const warnRing = new THREE.Mesh(new THREE.RingGeometry(0.4, 3.6, 24), warnMat);
            warnRing.rotation.x = -Math.PI / 2; warnRing.position.set(tgt.pos.x, tgt.pos.y + 0.06, tgt.pos.z);
            wg.add(gOrb, warnRing);
            const flightT = Math.max(0.75, Math.min(1.35, dist / 14));
            const vx = (tgt.pos.x - e.pos.x) / flightT;
            const vz = (tgt.pos.z - e.pos.z) / flightT;
            const vy = ((tgt.pos.y + 0.25) - (e.pos.y + 1.65) + 0.5 * 14 * flightT * flightT) / flightT;
            M.enemyGrenades.push({ mesh: gOrb, ring: warnRing, ringMat: warnMat, vel: new THREE.Vector3(vx, vy, vz), floorY: tgt.pos.y, fuse: flightT + 0.55 });
          }

          if (e.burstLeft <= 0) {
            if (e.telegraphT > 0) {
              e.telegraphT -= dt;
              if (e.telegraphT <= 0) { e.burstLeft = Math.min(e.magAmmo, 4 + (Math.random() < 0.5 ? 1 : 0)); e.fireCd = 0; }
            } else {
              e.burstPause = (e.burstPause || 0) - dt;
              if (e.burstPause <= 0) e.telegraphT = 0.22;
            }
          } else {
            e.fireCd -= dt;
            if (e.fireCd <= 0 && e.magAmmo > 0) {
              e.magAmmo -= 1; e.burstLeft -= 1;
              e.fireCd = 0.115; e.muzzleT = 0.06; e.recoilKick = 1.0;
              if (pts && pts.muzzle) pts.muzzle.visible = true;
              const muzzlePos = new THREE.Vector3(e.pos.x, e.pos.y + (e.crouchAmt > 0.3 ? 1.15 : 1.40), e.pos.z);
              const spread = e.crouchAmt > 0.3 ? 0.34 : 0.52;
              const aimPt = new THREE.Vector3(
                tgt.pos.x + (Math.random() - 0.5) * spread,
                tgt.pos.y + 1.05 + (Math.random() - 0.5) * 0.28,
                tgt.pos.z + (Math.random() - 0.5) * spread
              );
              const dir = aimPt.clone().sub(muzzlePos).normalize();
              const bm = new THREE.Mesh(GEO.shot, new THREE.MeshBasicMaterial({ color: 0xfef08a }));
              bm.position.copy(muzzlePos); wg.add(bm);
              M.enemyShots.push({ mesh: bm, vel: dir.multiplyScalar(32), dmg: e.dmg, age: 0 });
              spawnTracer(muzzlePos, muzzlePos.clone().addScaledVector(dir, Math.min(dist, 7.5)), 0xfacc15);
              spawnShellCasing(muzzlePos, new THREE.Vector3(Math.cos(e.mesh.rotation.y), 0, -Math.sin(e.mesh.rotation.y)), "rifle", false);
              if (!M._lastMercSfx || performance.now() - M._lastMercSfx > 110) {
                if (dist < 28) { M._lastMercSfx = performance.now(); playSfx("lmg"); }
              }
              if (e.magAmmo <= 0) { e.magAmmo = 15; e.reloadCd = 2.1; e.burstLeft = 0; e.burstPause = 0.45; }
              else if (e.burstLeft <= 0) { e.burstPause = 0.65 + Math.random() * 0.55; }
            }
          }
        }
      } else {
        e.aimPitch = 0;
        const reach = e.boss ? 2.15 : 1.65;
        if (dist > reach) {
          const flank = (dist < 8 && dist > 2.2) ? (e.strafeDir * 0.28) : 0;
          const fx = (dx / dist) - (dz / dist) * flank;
          const fz = (dz / dist) + (dx / dist) * flank;
          const flen = Math.hypot(fx, fz) || 1;
          const [sx, sz] = steer(e, fx / flen, fz / flen);
          e.pos.x += sx * e.speed * dt; e.pos.z += sz * e.speed * dt;
          resolveCols(e.pos, 0.50);
        } else {
          e.meleeCd -= dt;
          if (e.meleeCd <= 0) {
            e.meleeCd = e.special === "claws" ? 0.62 : 0.92;
            e.attackAnimT = 0.48;
            e.pos.x += (dx / dist) * 0.28; e.pos.z += (dz / dist) * 0.28;
            resolveCols(e.pos, 0.50);
            if (tgt.isP) { damagePlayer(e.dmg); playSfx("reload"); }
            else dmgAlly(tgt.a, e.dmg);
          }
        }
      }

      if (e.knockback.lengthSq() > 0.001) { e.pos.addScaledVector(e.knockback, dt * 4); e.knockback.multiplyScalar(Math.max(0, 1 - dt * 8)); }
      e.pos.x = Math.max(-M.halfX + 0.9, Math.min(M.halfX - 0.9, e.pos.x));
      e.pos.z = Math.max(-M.halfZ + 0.9, Math.min(M.halfZ - 0.9, e.pos.z));
      e.mesh.visible = true;
      e.mesh.position.copy(e.pos);

      if (pts) {
        const movedStep = Math.hypot(e.pos.x - _prevEX, e.pos.z - _prevEZ) / Math.max(dt, 0.008);
        const stepKind = e.boss ? "boss" : (e.isMerc ? "boot" : "zombie");
        animateOrganicRig(e, pts, movedStep, dt, elapsed, cam ? cam.position : null, stepKind);
      }
    }

    // Actualizar balas y rocas/metal fundido enemigos (bloqueados por paredes)
    for (let i = M.enemyShots.length - 1; i >= 0; i--) {
      const s = M.enemyShots[i]; s.age += dt; s.mesh.position.addScaledVector(s.vel, dt);
      const sp = s.mesh.position;
      let hit = isBlocked3D(sp.x, sp.y, sp.z, 0.05) || sp.y < 0.05;
      if (hit) spawnImpactBurst(sp.clone(), "wall", s.vel.clone().normalize());
      if (!hit && Math.hypot(sp.x - p.pos.x, sp.z - p.pos.z) < 0.78 && Math.abs(sp.y - (p.pos.y + 1.0)) < 1.15) {
        damagePlayer(s.dmg);
        if (st.player) st.player.recoil = Math.max(st.player.recoil || 0, 0.12);
        hit = true;
      }
      if (!hit) {
        for (let ai = 0; ai < M.allies.length; ai++) {
          const a = M.allies[ai];
          if (a.alive && Math.hypot(sp.x - a.pos.x, sp.z - a.pos.z) < 0.78 && Math.abs(sp.y - (a.pos.y + 1.0)) < 1.15) {
            dmgAlly(a, s.dmg); hit = true; break;
          }
        }
      }
      if (hit || s.age > 2.2) { try { wg.remove(s.mesh); } catch (_) {} M.enemyShots.splice(i, 1); }
    }
    for (let i = M.enemyGrenades.length - 1; i >= 0; i--) {
      const g = M.enemyGrenades[i];
      g.fuse -= dt; g.vel.y -= 14 * dt; g.mesh.position.addScaledVector(g.vel, dt);
      if (g.mesh.position.y < g.floorY + 0.18) {
        g.mesh.position.y = g.floorY + 0.18; g.vel.y *= -0.32; g.vel.x *= 0.55; g.vel.z *= 0.55;
      }
      if (g.ring) {
        g.ring.position.set(g.mesh.position.x, g.floorY + 0.06, g.mesh.position.z);
        g.ringMat.opacity = 0.25 + 0.45 * Math.abs(Math.sin(elapsed * 14));
      }
      if (g.fuse <= 0) {
        const bp = g.mesh.position.clone();
        if (E().spawnExplosion) E().spawnExplosion(bp, 0xf97316, 4.4);
        spawnFloorDecal(bp.x, bp.y, bp.z, "scorch", 2.2);
        playSfx("launcher");
        const dp = Math.hypot(bp.x - p.pos.x, bp.z - p.pos.z);
        if (dp < 4.2 && Math.abs(bp.y - p.pos.y) < 2.6 && hasLOS(bp.x, bp.z, p.pos.x, p.pos.z, g.floorY, p.pos.y)) {
          damagePlayer(Math.round(36 * (1 - dp / 4.8)));
        }
        M.allies.forEach(a => {
          if (!a.alive) return;
          const da = Math.hypot(bp.x - a.pos.x, bp.z - a.pos.z);
          if (da < 4.2 && Math.abs(bp.y - a.pos.y) < 2.6 && hasLOS(bp.x, bp.z, a.pos.x, a.pos.z, g.floorY, a.pos.y)) {
            dmgAlly(a, Math.round(30 * (1 - da / 4.8)));
          }
        });
        try { wg.remove(g.mesh); if (g.ring) wg.remove(g.ring); g.ringMat.dispose(); } catch (_) {}
        M.enemyGrenades.splice(i, 1);
      }
    }
    for (let i = M.enemyProjs.length - 1; i >= 0; i--) {
      const pr = M.enemyProjs[i]; pr.age += dt; pr.mesh.position.addScaledVector(pr.vel, dt); pr.mesh.rotation.x += dt * 5;
      let hit = isBlockedXZ(pr.mesh.position.x, pr.mesh.position.z, pr.y, 0.2);
      if (!hit && pr.mesh.position.distanceTo(p.pos.clone().add(new THREE.Vector3(0, 1, 0))) < 1.2) { damagePlayer(pr.dmg); hit = true; }
      if (hit || pr.age > 2.6) {
        if (E().spawnExplosion) E().spawnExplosion(pr.mesh.position.clone(), 0xf97316, 2.2);
        try { wg.remove(pr.mesh); } catch (_) {} M.enemyProjs.splice(i, 1);
      }
    }

    // Barra de Jefe Especial activo
    const bb = document.getElementById("thrax-lv1-boss-bar");
    if (bb) {
      const boss = M.enemies.find(e => e.alive && e.boss && Math.abs(e.pos.y - p.pos.y) < 3.6);
      if (boss) {
        bb.classList.remove("hidden");
        const bn = document.getElementById("lv1-boss-name"), bf = document.getElementById("lv1-boss-fill");
        if (bn) bn.textContent = "☠️ " + boss.name + " (" + Math.ceil(boss.hp) + "/" + boss.maxHp + ")";
        if (bf) bf.style.width = Math.max(0, Math.min(100, (boss.hp / boss.maxHp) * 100)) + "%";
      } else bb.classList.add("hidden");
    }

    updateChapterPhases(p, wg);
  }

  // ==================== 16. DISPARO DE ARMAS DE ALTO CALIBRE ====================
  function fireArsenalWeapon(w) {
    /* THRAX_ZOMBS_PINFIRE_V34: si el Zomb #2 te somete, solo cuchillo (si tienes) o punos */
    if (M.chapter === 1 && window.ThraxZombsKF && window.ThraxZombsKF.pin.isPinned()) {
      handleZombPinStruggleKF();
      return;
    }
    const st = gSt(), cam = gCam();
    if (!st || !cam || !w.kfCfg) return false;
    const cfg = w.kfCfg;
    if (w.reloadTimer > 0) return true;
    if (cfg.melee) {
      st.player.fireTimer = cfg.cd || 0.34; st.player.recoil = 0.20;
      playSfx("reload");
      const origin = new THREE.Vector3(), fwd = new THREE.Vector3();
      cam.getWorldPosition(origin); cam.getWorldDirection(fwd);
      const colHex = parseInt((cfg.col || "#f59e0b").replace("#", ""), 16) || 0xf59e0b;
      const reach = cfg.range || 4.2;
      let hitAny = false;
      st.monsters.forEach(m => {
        if (!m || !m.alive || !m.activeTurn) return;
        const center = new THREE.Vector3(m.pos.x, m.pos.y + (m.height || 2.0) * 0.5, m.pos.z);
        const toM = center.clone().sub(origin);
        const dist = toM.length();
        if (dist <= reach && toM.normalize().dot(fwd) > 0.35) {
          hitAny = true;
          spawnImpactBurst(center, m.isMerc ? "flesh" : "zombie", fwd);
          m.hitFlash = 0.14; m.flinch = 0.85;
          const push = fwd.clone().setY(0).normalize().multiplyScalar(1.6);
          if (E().damageMonster) E().damageMonster(m, cfg.dmg, push, { isLocal: true });
        }
      });
      if (hitAny) { triggerHitmarker(false); playHitTickSfx(false, false); }
      spawnTracer(origin.clone().addScaledVector(fwd, 0.7), origin.clone().addScaledVector(fwd, Math.min(3.2, reach)), colHex);
      return true;
    }
    if (w.magAmmo <= 0) { if (w.reserveMags > 0) globalReload(); else gToast("Sin munición en " + w.name, 1400); return true; }

    w.magAmmo -= 1; w.ammo = w.magAmmo + w.reserveMags * w.magSize;
    st.player.fireTimer = cfg.cd; st.player.recoil = cfg.recoil || 0.12;
    playSfx(cfg.cls);

    const origin = new THREE.Vector3(), fwd = new THREE.Vector3();
    cam.getWorldPosition(origin); cam.getWorldDirection(fwd);
    const muzzle = new THREE.Vector3(st.player.pos.x, st.player.pos.y + 1.48, st.player.pos.z).addScaledVector(fwd, 0.85);
    const colHex = parseInt(cfg.col.replace("#", ""), 16) || 0xfacc15;

    const pellets = cfg.pellets || 1;
    const effRange = pellets > 1 ? Math.max(cfg.range || 30, 44) : Math.max((cfg.range || 65) + 18, 92);
    const effSpread = pellets > 1 ? (cfg.spread || 0.08) : ((cfg.spread || 0.018) * 0.42);
    for (let p = 0; p < pellets; p++) {
      const dir = fwd.clone();
      if (effSpread > 0) {
        dir.x += (Math.random() - 0.5) * effSpread;
        dir.y += (Math.random() - 0.5) * effSpread;
        dir.z += (Math.random() - 0.5) * effSpread;
        dir.normalize();
      }

      const wallDist = raycastObstaclesDist(origin, dir, effRange, st.player.pos);
      let bestDist = Math.min(effRange, wallDist);
      const hits = [];
      const hLenSq = dir.x * dir.x + dir.z * dir.z;

      for (let mi = 0; mi < st.monsters.length; mi++) {
        const m = st.monsters[mi];
        if (!m || !m.alive || !m.activeTurn) continue;
        const mH = m.height || 2.0;
        const yMin = m.pos.y - 0.12;
        const yMax = m.pos.y + mH + 0.28;
        const t = hLenSq > 0.0001
          ? (((m.pos.x - origin.x) * dir.x + (m.pos.z - origin.z) * dir.z) / hLenSq)
          : (((m.pos.y + mH * 0.5) - origin.y) / (dir.y || 0.001));
        if (t < 0.35 || t > effRange || t > wallDist + 0.45) continue;

        const rx = origin.x + dir.x * t;
        const ry = origin.y + dir.y * t;
        const rz = origin.z + dir.z * t;
        const hSq = (rx - m.pos.x) * (rx - m.pos.x) + (rz - m.pos.z) * (rz - m.pos.z);
        const dy = ry < yMin ? (yMin - ry) : (ry > yMax ? (ry - yMax) : 0);
        const baseRad = m.boss ? 1.38 : 0.76;
        const rad = baseRad + Math.min(0.45, Math.max(0, t - 12) * 0.015);
        if (hSq + dy * dy <= rad * rad) {
          hits.push({ m, dist: t, hitY: Math.max(yMin, Math.min(yMax, ry)) });
        }
      }
      hits.sort((a, b) => a.dist - b.dist);

      if (hits.length > 0) {
        const list = cfg.pierce ? hits.slice(0, 3) : [hits[0]];
        bestDist = list[list.length - 1].dist;
        list.forEach(h => {
          let dmg = cfg.dmg;
          const isHead = h.hitY >= h.m.pos.y + (h.m.height || 2.0) * 0.72;
          if (isHead) dmg = Math.round(dmg * 1.8);
          let blockedByShield = false;
          if (h.m.special === "shield" && !cfg.blast) {
            const eFwd = new THREE.Vector3(Math.sin(h.m.mesh.rotation.y), 0, Math.cos(h.m.mesh.rotation.y));
            if (eFwd.dot(dir) < -0.25) { dmg = Math.round(dmg * 0.25); blockedByShield = true; }
          }
          const impactPt = origin.clone().addScaledVector(dir, h.dist);
          spawnImpactBurst(impactPt, blockedByShield ? "metal" : (h.m.isMerc ? "flesh" : "zombie"), dir);
          if (!blockedByShield && Math.random() < 0.55) {
            spawnFloorDecal(h.m.pos.x + (Math.random() - 0.5) * 0.6, h.m.pos.y, h.m.pos.z + (Math.random() - 0.5) * 0.6, h.m.isMerc ? "blood" : "ichor", 0.72);
          }
          h.m.hitFlash = 0.12;
          h.m.flinch = isHead ? 1.0 : 0.65;
          if (p === 0) { triggerHitmarker(isHead); playHitTickSfx(isHead, blockedByShield); }
          const push = dir.clone().setY(0).normalize().multiplyScalar(cfg.blast ? 1.8 : 0.75);
          if (E().damageMonster) E().damageMonster(h.m, dmg, push, { isLocal: true });
        });
      } else if (wallDist < effRange) {
        if (p === 0) spawnImpactBurst(origin.clone().addScaledVector(dir, wallDist), "wall", dir);
      }

      const endPt = origin.clone().addScaledVector(dir, bestDist);
      spawnTracer(muzzle, endPt, colHex);
      if (cfg.blast && p === 0) {
        if (E().spawnExplosion) E().spawnExplosion(endPt.clone(), colHex, cfg.blast * 0.85);
        st.monsters.forEach(m => {
          if (m && m.alive && m.activeTurn && m.pos.distanceTo(endPt) < cfg.blast) {
            if (E().damageMonster) E().damageMonster(m, Math.round(cfg.dmg * 0.65), new THREE.Vector3(), { isLocal: true, explosive: true });
          }
        });
      }
    }
    if (w.magAmmo === 0 && w.reserveMags > 0) globalReload();
    if (E().renderWeaponsHUD) E().renderWeaponsHUD();
    return true;
  }

  // ==================== 17. CONFIGURAR SELECTOR DE KILL FLAKO (BEEDRHOKP ACTIVO / RESTO INACTIVO) ====================
  function patchScenarioModal() {
    const mod = document.getElementById("modal-scenarios");
    if (!mod) return;
    const unl = getUnlockedMax();
    if (mod.dataset.beedrhokpV7 === String(unl)) return;
    mod.dataset.beedrhokpV7 = String(unl);

    const segsHtml = Array.from({ length: 7 }, (_, i) =>
      `<div style="height:5px;background:${i < unl ? "linear-gradient(90deg,#f97316,#facc15)" : "rgba(51,65,85,0.65)"};"></div>`
    ).join("");

    mod.innerHTML = `
      <div class="bd-scen-corp-wrap">
        <div class="px-5 py-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between gap-3">
          <div>
            <div style="font-family:ui-monospace,monospace;font-size:10px;font-weight:900;letter-spacing:0.18em;color:#f97316;">KILL FLAKO // CENTRO DE OPERACIONES</div>
            <h2 class="text-lg font-black text-white tracking-wide mt-0.5">SELECCIÓN DE ESCENARIO</h2>
          </div>
          <button id="bd-scen-close-x" type="button" class="w-9 h-9 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 font-black text-sm cursor-pointer">✕</button>
        </div>

        <div class="p-5 space-y-4">
          <div id="bd-scen-card-main" class="bd-scen-hero">
            <div class="flex items-start justify-between gap-3 flex-wrap">
              <div>
                <div style="font-family:ui-monospace,monospace;font-size:10px;font-weight:800;letter-spacing:0.16em;color:#38bdf8;">OPERACIÓN PRINCIPAL // ÚNICO ESCENARIO ACTIVO</div>
                <h3 class="text-2xl font-black text-white tracking-wider mt-1">BEEDRHOKP</h3>
                <p class="text-xs text-slate-300 mt-1.5 max-w-lg leading-relaxed">
                  Campaña táctica de 7 capítulos progresivos: edificio estudiantil, supermercado, hospital, puerto, metro oscuro, fábrica de armas y el Refugio Final con escuadrón de 5 sobrevivientes.
                </p>
              </div>
              <span class="px-2.5 py-1 text-[10px] font-mono font-black bg-emerald-500/15 border border-emerald-400/70 text-emerald-300">DISPONIBLE</span>
            </div>

            <div class="mt-4">
              <div class="flex items-center justify-between text-[10.5px] font-mono text-slate-400 mb-1.5">
                <span>PROGRESO DE CAPÍTULOS</span>
                <span class="text-amber-300 font-black">0${unl} / 07 DESBLOQUEADOS</span>
              </div>
              <div style="display:grid;grid-template-columns:repeat(7,1fr);gap:4px;">${segsHtml}</div>
            </div>

            <div class="mt-5 flex items-center justify-between gap-3 flex-wrap">
              <div class="text-[11px] font-mono text-slate-300">5 SOBREVIVIENTES · JEFES POR CAPÍTULO · ARMAS Y CAJAS EN MAPA</div>
              <span class="bd-scen-cta">DESPLEGAR CAMPAÑA ▶</span>
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 opacity-55">
            <div class="px-3.5 py-2.5 bg-slate-900/70 border border-slate-800 flex items-center justify-between">
              <div>
                <div class="text-xs font-black text-slate-400">SECTOR 02 · CLASIFICADO</div>
                <div class="text-[10px] font-mono text-slate-500">EN DESARROLLO</div>
              </div>
              <span class="text-[10px] font-mono font-bold text-slate-500">🔒 INACTIVO</span>
            </div>
            <div class="px-3.5 py-2.5 bg-slate-900/70 border border-slate-800 flex items-center justify-between">
              <div>
                <div class="text-xs font-black text-slate-400">SECTOR 03 · CLASIFICADO</div>
                <div class="text-[10px] font-mono text-slate-500">EN DESARROLLO</div>
              </div>
              <span class="text-[10px] font-mono font-bold text-slate-500">🔒 INACTIVO</span>
            </div>
          </div>
        </div>
      </div>
    `;

    const closeBtn = document.getElementById("bd-scen-close-x");
    if (closeBtn) {
      closeBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        mod.classList.add("hidden"); mod.classList.remove("flex");
        const st = gSt(); if (st) st.modalOpen = false;
      });
    }
    const mainCard = document.getElementById("bd-scen-card-main");
    if (mainCard) {
      mainCard.addEventListener("click", (e) => {
        e.stopPropagation();
        mod.classList.add("hidden"); mod.classList.remove("flex");
        openChaptersModal();
      });
    }
  }

  // ==================== 18. API GLOBAL COMPATIBLE CON INDEX.HTML ====================
  const API = {
    isActive: () => M.active,
    activate: () => startChapter(M.chapter || 1),
    startChapter,
    openChaptersModal,
    cleanup,
    constrainPlayer,
    tick,
    fireArsenalWeapon,
    getArsenalBadge: (w) => (!w || !w.kfCfg) ? "" : (w.reloadTimer > 0 ? "↻" : (w.magAmmo + "/" + w.reserveMags)),
    getLivingAllies: () => M.allies.filter(a => a.alive).map(a => ({ id: "bd_" + a.name, name: a.name, hp: a.hp, maxHp: a.maxHp, pos: a.pos, mesh: a.mesh, ref: a })),
    getAllAllies: () => M.allies.map(a => ({ id: "bd_" + a.name, name: a.name, alive: a.alive, hp: a.hp, maxHp: a.maxHp, pos: a.pos, ref: a })),
    healAlly: (ref) => { if (!ref) return false; ref.alive = true; ref.hp = ref.maxHp; ref.reviveT = 0; if (ref.mesh) ref.mesh.rotation.x = 0; refreshAllyTag(ref); return true; }
  };

  window.BeedrhokpCampaign = API;
  window.ThraxKillFlakoLv1 = API;
  window.ThraxMissionLv1 = API;
  window.ThraxGlobalCombat = { reload: globalReload };

  function bindEvents() {
    injectUI();
    patchScenarioModal();
    document.getElementById("bd-ch-close").addEventListener("click", () => {
      document.getElementById("modal-beedrhokp-chapters").classList.add("hidden");
      const st = gSt(); if (st) st.modalOpen = false;
    });
    document.getElementById("bd-ars-ok").addEventListener("click", closeArsenalModal);
    const aimBtn = document.getElementById("bd-aim-action"); if (aimBtn) aimBtn.addEventListener("click", (e) => { e.stopPropagation(); collectAimedPickup(); });
    document.getElementById("bd-ars-refill").addEventListener("click", refillAllGear);
    document.getElementById("bd-btn-flash").addEventListener("click", (e) => { e.stopPropagation(); toggleFlash(); });
    document.getElementById("bd-btn-nv").addEventListener("click", (e) => { e.stopPropagation(); toggleNV(); });
    document.getElementById("bd-btn-gren").addEventListener("click", (e) => { e.stopPropagation(); launchThrowable("gren"); });
    document.getElementById("bd-btn-emp").addEventListener("click", (e) => { e.stopPropagation(); launchThrowable("emp"); });
    document.getElementById("bd-btn-smk").addEventListener("click", (e) => { e.stopPropagation(); launchThrowable("smoke"); });
    document.getElementById("bd-btn-rel").addEventListener("click", (e) => { e.stopPropagation(); globalReload(); });

    window.addEventListener("keydown", (e) => {
      const tag = (document.activeElement && document.activeElement.tagName || "").toLowerCase();
      if (tag === "input" || tag === "textarea") return;
      if (e.code === "KeyR") { globalReload(); return; }
      if (!M.active) return;
      if (e.code === "KeyT") { collectAimedPickup(); return; }
      if (e.code === "KeyG") launchThrowable("gren");
      else if (e.code === "KeyV") launchThrowable("emp");
      else if (e.code === "KeyX") launchThrowable("smoke");
      else if (e.code === "KeyF") toggleFlash();
      else if (e.code === "KeyN") toggleNV();
    });

    setInterval(() => {
      patchScenarioModal();
      const wrap = document.getElementById("thrax-global-combat-btns");
      const st = gSt();
      if (wrap) wrap.classList.toggle("hidden", !(M.active && st && st.mode === "PLAYING" && !st.modalOpen));
    }, 300);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bindEvents);
  else bindEvents();
})();


/* THRAX_TACTICAL_GRENADE_UI_V30 */
(function initBeedrhokpTacticalIconsV30() {
  const SVG_GRENADE = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#f97316" stroke-width="2" stroke-linecap="square"><path d="M10 4h4v3h-4z" fill="rgba(249,115,22,0.22)"/><path d="M14 5h4l2 3" stroke="#facc15"/><circle cx="17" cy="4.5" r="1.4" stroke="#facc15"/><rect x="6.5" y="7.5" width="11" height="12.5" rx="4.5" fill="rgba(249,115,22,0.20)"/><path d="M7 12h10M7 16h10M12 7.5v12.5" stroke="#fdba74" stroke-width="1.3"/></svg>`;
  const SVG_FLASH   = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#facc15" stroke-width="2" stroke-linecap="square"><polygon points="13,2 5,13 11,13 10,22 19,10 13,10" fill="rgba(250,204,21,0.26)"/></svg>`;
  const SVG_SMOKE   = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#cbd5e1" stroke-width="2" stroke-linecap="square"><rect x="8" y="6" width="8" height="13" rx="2" fill="rgba(148,163,184,0.20)"/><path d="M10 3h4v3h-4zM6 12h12" stroke="#38bdf8"/></svg>`;
  const SVG_RELOAD  = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" stroke-width="2" stroke-linecap="square"><path d="M19 9a7.5 7.5 0 0 0-12.5-2.5L4 9M5 15a7.5 7.5 0 0 0 12.5 2.5L20 15"/><path d="M4 4.5v4.5h4.5M20 19.5V15h-4.5"/></svg>`;

  function styleBtn(btn, svg, keyChar, accent) {
    if (!btn) return;
    const raw = (btn.textContent || "").trim();
    const m = raw.match(/([×xX][ 	]*[0-9]+)/);
    const cnt = m ? (" " + m[1].replace("x", "×").replace("X", "×")) : "";
    const sig = keyChar + cnt;
    if (btn.dataset.txV30Sig === sig) return;
    btn.dataset.txV30Sig = sig;
    btn.style.display = "inline-flex";
    btn.style.alignItems = "center";
    btn.style.justifyContent = "center";
    btn.style.gap = "5px";
    btn.style.borderColor = accent;
    btn.style.clipPath = "none";
    btn.style.borderRadius = "7px";
    btn.innerHTML = `<span style="display:inline-flex;align-items:center;">${svg}</span><span style="font-family:ui-monospace,monospace;font-weight:900;">[${keyChar}]${cnt}</span>`;

    // Unificar toque movil + clic con anti-doble-disparo para que nunca falle
    if (!btn.dataset.txV30TouchBound) {
      btn.dataset.txV30TouchBound = "1";
      btn.addEventListener("touchstart", (ev) => {
        ev.preventDefault(); ev.stopPropagation();
        const now = performance.now();
        if (now - (btn._lastTap || 0) < 220) return;
        btn._lastTap = now;
        btn.click();
      }, { passive: false });
    }
  }

  function refreshCombatButtons() {
    const wrap = document.getElementById("thrax-global-combat-btns");
    if (!wrap) return;
    const btns = Array.from(wrap.querySelectorAll("button"));
    btns.forEach(b => {
      const id = (b.id || "").toLowerCase();
      const txt = (b.textContent || "").toUpperCase();
      if (id.includes("frag") || id.includes("gren") || /(?:^|[ \[\]])G(?:[ \[\]×x]|$)/.test(txt)) {
        styleBtn(b, SVG_GRENADE, "G", "rgba(249,115,22,0.75)");
      } else if (id.includes("flash") || id.includes("stun") || /(?:^|[ \[\]])V(?:[ \[\]×x]|$)/.test(txt)) {
        styleBtn(b, SVG_FLASH, "V", "rgba(250,204,21,0.75)");
      } else if (id.includes("smoke") || /(?:^|[ \[\]])X(?:[ \[\]×x]|$)/.test(txt)) {
        styleBtn(b, SVG_SMOKE, "X", "rgba(148,163,184,0.75)");
      } else if (id.includes("rel") || /(?:^|[ \[\]])R(?:[ \[\]]|$)/.test(txt)) {
        styleBtn(b, SVG_RELOAD, "R", "rgba(56,189,248,0.75)");
      }
    });
  }

  // Enlace unificado de teclado (G/V/X/R) disparando el mismo boton visible si el manejador nativo no respondio
  let lastKeyFire = {};
  window.addEventListener("keydown", (e) => {
    if (window.BeastKillMode && window.BeastKillMode.isActive && window.BeastKillMode.isActive()) return;
    const tag = (document.activeElement && document.activeElement.tagName || "").toLowerCase();
    if (tag === "input" || tag === "textarea") return;
    const map = { KeyG: "G", KeyV: "V", KeyX: "X", KeyR: "R" };
    const k = map[e.code];
    if (!k) return;
    const wrap = document.getElementById("thrax-global-combat-btns");
    if (!wrap || wrap.classList.contains("hidden")) return;
    const now = performance.now();
    if (now - (lastKeyFire[k] || 0) < 220) return;
    lastKeyFire[k] = now;
  }, false);

  setInterval(refreshCombatButtons, 280);
})();
