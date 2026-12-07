/* ============================================================================
   THRAXDEB v24 — ICONOS TÁCTICOS PROPIOS + AVATARES 3D SERIE AZUL (KIRO & AOI)
   - Reemplaza todos los emojis visibles por iconos vectoriales SVG originales
   - Libera ambos avatares 3D mejorados (Kiro Azul y Aoi Azul) con selector 360
   - Elimina el anuncio del panel "Nuevos Avatares Proximamente" del Lobby
   ============================================================================ */
(function initThraxBrandAndAvatarsV24() {
  const AVATAR_KEY = "thrax_blue_avatar_v1";
  const E = () => window.__flakoEngine || {};
  const gSt = () => (E().getState ? E().getState() : (typeof state !== "undefined" ? state : null));
  const gWorld = () => (E().getWorldGroup ? E().getWorldGroup() : (typeof worldGroup !== "undefined" ? worldGroup : null));
  const gRig = () => (E().getPlayerRig ? E().getPlayerRig() : (typeof playerRig !== "undefined" ? playerRig : null));

  // ==================== 1. BIBLIOTECA DE ICONOS VECTORIALES PROPIOS ====================
  function svgBox(inner, strokeCol) {
    const sc = strokeCol || "currentColor";
    return `<svg class="tx-svg" viewBox="0 0 24 24" fill="none" stroke="${sc}" stroke-width="2" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">${inner}</svg>`;
  }

  const ICONS = {
    trophy:   svgBox(`<path d="M7 4h10v5a5 5 0 0 1-10 0V4Z" fill="rgba(250,204,21,0.18)"/><path d="M7 6H4v2.5A3.5 3.5 0 0 0 7.5 12M17 6h3v2.5A3.5 3.5 0 0 1 16.5 12M12 14v5M8 20h8"/><polygon points="12,6.5 13.3,9 10.7,9" fill="#facc15" stroke="none"/>`, "#facc15"),
    friends:  svgBox(`<polygon points="9,4 12.5,6 12.5,9.5 9,11.5 5.5,9.5 5.5,6" fill="rgba(56,189,248,0.18)"/><path d="M3.5 19.5v-2.2l2.5-2.3h6l2.5 2.3v2.2"/><polygon points="16.5,5.5 19,7 19,9.8 16.5,11.2 14,9.8 14,7" stroke="#94a3b8"/><path d="M15.5 15.2h3.5l2 1.8v2.5" stroke="#94a3b8"/>`, "#38bdf8"),
    chat:     svgBox(`<polygon points="3,4 21,4 21,16 10,16 5,20.5 5,16 3,16" fill="rgba(56,189,248,0.14)"/><path d="M7.5 9h9M7.5 12.5h5.5" stroke="#e2e8f0"/>`, "#38bdf8"),
    user:     svgBox(`<polygon points="12,3 16.5,5.5 16.5,10 12,12.5 7.5,10 7.5,5.5" fill="rgba(147,197,253,0.22)"/><path d="M4.5 20.5v-2.5l3.5-3h8l3.5 3v2.5"/><path d="M9.5 7.8h5" stroke="#38bdf8"/>`, "#e2e8f0"),
    coin:     svgBox(`<polygon points="8,3 16,3 21,8 21,16 16,21 8,21 3,16 3,8" fill="rgba(250,204,21,0.18)"/><polygon points="12,7 16,12 12,17 8,12" fill="#facc15" stroke="none"/>`, "#facc15"),
    gem:      svgBox(`<polygon points="6,4 18,4 22,10 12,21 2,10" fill="rgba(56,189,248,0.22)"/><path d="M2 10h20M12 4l-3 6 3 11 3-11-3-6Z"/>`, "#38bdf8"),
    pack:     svgBox(`<path d="M8 7V4.5h8V7"/><polygon points="5,7 19,7 20.5,20.5 3.5,20.5" fill="rgba(56,189,248,0.14)"/><path d="M4.5 13h15M9 13v3.5M15 13v3.5" stroke="#f97316"/>`, "#38bdf8"),
    gift:     svgBox(`<rect x="3" y="8" width="18" height="4" fill="rgba(250,204,21,0.16)"/><path d="M5 12v8.5h14V12M12 8v12.5"/><path d="M12 8L8 4.5h3L12 8Zm0 0l4-3.5h-3L12 8Z" stroke="#f97316"/>`, "#facc15"),
    fire:     svgBox(`<path d="M12.5 2.5L17 9l-1.5 1.5L19 14l-4.5 7.5h-5L5 14l3.5-4.5L9.5 11 12.5 2.5Z" fill="rgba(249,115,22,0.24)"/><polygon points="12,11.5 14.5,16 12,19 9.5,16" fill="#facc15" stroke="none"/>`, "#f97316"),
    heart:    svgBox(`<polygon points="12,20.5 3.5,12 3.5,7.5 7,4.5 10.5,5.5 12,7.5 13.5,5.5 17,4.5 20.5,7.5 20.5,12" fill="rgba(74,222,128,0.22)"/><path d="M7.5 12h2.2l1.3-2.5 2 5 1.3-2.5h2.2" stroke="#f8fafc" stroke-width="1.6"/>`, "#4ade80"),
    heartRed: svgBox(`<polygon points="12,20.5 3.5,12 3.5,7.5 7,4.5 10.5,5.5 12,7.5 13.5,5.5 17,4.5 20.5,7.5 20.5,12" fill="rgba(239,68,68,0.25)"/>`, "#ef4444"),
    drop:     svgBox(`<path d="M12 2.5L18.5 12.5A6.5 6.5 0 1 1 5.5 12.5L12 2.5Z" fill="rgba(56,189,248,0.22)"/><path d="M9.5 14a2.8 2.8 0 0 0 2.8 2.5" stroke="#e0f2fe"/>`, "#38bdf8"),
    bolt:     svgBox(`<polygon points="13.5,2 4.5,13.5 11.2,13.5 9.8,22 19.5,10.2 12.8,10.2" fill="rgba(250,204,21,0.26)"/>`, "#facc15"),
    medkit:   svgBox(`<polygon points="3.5,7 20.5,7 20.5,19.5 3.5,19.5" fill="rgba(34,197,94,0.16)"/><path d="M9 7V4.5h6V7M12 10v6.5M8.8 13.2h6.4" stroke="#4ade80"/>`, "#22c55e"),
    syringe:  svgBox(`<path d="M17.5 3.5l3 3M15.5 5.5l3 3M6.5 14.5l8-8 3 3-8 8-3-3Z" fill="rgba(74,222,128,0.20)"/><path d="M6.5 14.5L3 21l6.5-3.5M10.5 10.5l2 2"/>`, "#4ade80"),
    gun:      svgBox(`<path d="M3 10.5h15.5l2.5 1.5v2h-6.5l-1 4.5H10l.8-4.5H7.2L5.5 17H3v-6.5Z" fill="rgba(148,163,184,0.20)"/><path d="M10 8h5" stroke="#38bdf8"/>`, "#e2e8f0"),
    sword:    svgBox(`<path d="M19.5 4.5L10 14M19.5 4.5L15 5l-5.5 5.5L13.5 14.5 19 9l.5-4.5Z" fill="rgba(56,189,248,0.22)"/><path d="M7.5 12.5l4 4M5 19l3.5-3.5M4 17l3 3" stroke="#f8fafc"/>`, "#38bdf8"),
    bow:      svgBox(`<path d="M7 4c6.5 2 10 6 10 8s-3.5 6-10 8"/><path d="M7 4v16" stroke="#94a3b8" stroke-width="1.3"/><path d="M4 12h16M16.5 9l3.5 3-3.5 3" stroke="#facc15"/>`, "#f59e0b"),
    bomb:     svgBox(`<polygon points="12,7 17.5,10 17.5,16.5 12,19.5 6.5,16.5 6.5,10" fill="rgba(249,115,22,0.22)"/><path d="M12 7V4.5h3.5M17.5 4.5l2-1.5" stroke="#facc15"/>`, "#f97316"),
    smoke:    svgBox(`<path d="M4 15.5h11a3.5 3.5 0 0 0 0-7h-1a4.5 4.5 0 0 0-8.5 1.5"/><path d="M7 19h11" stroke="#38bdf8"/>`, "#cbd5e1"),
    shield:   svgBox(`<polygon points="12,2.5 20,6 20,13.5 12,21.5 4,13.5 4,6" fill="rgba(56,189,248,0.18)"/><path d="M9 12l2.2 2.2L15.5 9.8" stroke="#f8fafc"/>`, "#38bdf8"),
    beast:    svgBox(`<path d="M5.5 4l3 16M12 3l.8 18M18.5 4.5l-3 15.5" stroke-width="2.4"/>`, "#ef4444"),
    skull:    svgBox(`<polygon points="7,4 17,4 20,8 19,15 16,17 16,20 8,20 8,17 5,15 4,8" fill="rgba(239,68,68,0.18)"/><rect x="8" y="9.5" width="2.4" height="2.4" fill="#ef4444" stroke="none"/><rect x="13.6" y="9.5" width="2.4" height="2.4" fill="#ef4444" stroke="none"/><path d="M10.5 16.5v3.5M13.5 16.5v3.5"/>`, "#f87171"),
    lock:     svgBox(`<rect x="5" y="10.5" width="14" height="10" fill="rgba(148,163,184,0.16)"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3M12 14.5v2.5"/>`, "#94a3b8"),
    unlock:   svgBox(`<rect x="5" y="10.5" width="14" height="10" fill="rgba(74,222,128,0.18)"/><path d="M8 10.5V7.5a4 4 0 0 1 7.6-1.6M12 14.5v2.5"/>`, "#4ade80"),
    flash:    svgBox(`<path d="M4 10h9l3.5-2.5v9L13 14H4v-4Z" fill="rgba(250,204,21,0.18)"/><path d="M19 8.5l2.5-1M19 12h3M19 15.5l2.5 1" stroke="#fde68a"/>`, "#facc15"),
    stealth:  svgBox(`<polygon points="12,3 20,9 18,19 6,19 4,9" fill="rgba(56,189,248,0.16)"/><path d="M7.5 12h9" stroke="#38bdf8" stroke-width="2.4"/><path d="M9.5 12h1.5M13 12h1.5" stroke="#ffffff"/>`, "#94a3b8"),
    trap:     svgBox(`<polygon points="3,13 7,8 12,12 17,8 21,13 18,18 6,18" fill="rgba(245,158,11,0.18)"/><circle cx="12" cy="14.5" r="2" fill="#ef4444" stroke="none"/>`, "#f59e0b"),
    cam:      svgBox(`<rect x="3" y="7" width="13" height="10" fill="rgba(148,163,184,0.16)"/><polygon points="16,10 21,7.5 21,16.5 16,14"/><circle cx="9.5" cy="12" r="2.2" stroke="#38bdf8"/>`, "#e2e8f0"),
    eye:      svgBox(`<polygon points="2.5,12 7.5,6.5 16.5,6.5 21.5,12 16.5,17.5 7.5,17.5" fill="rgba(56,189,248,0.15)"/><circle cx="12" cy="12" r="2.6" fill="#38bdf8" stroke="none"/>`, "#e2e8f0"),
    mouse:    svgBox(`<rect x="6.5" y="3" width="11" height="18" rx="5.5" fill="rgba(148,163,184,0.14)"/><path d="M12 3v6M12 6.5v2" stroke="#38bdf8"/>`, "#cbd5e1"),
    base:     svgBox(`<polygon points="12,3 21,8 3,8" fill="rgba(56,189,248,0.20)"/><path d="M5.5 8v10M10 8v10M14 8v10M18.5 8v10M3 20h18"/>`, "#38bdf8"),
    refresh:  svgBox(`<path d="M19.5 9A7.8 7.8 0 0 0 6.2 6.2L4 8.5M4.5 15a7.8 7.8 0 0 0 13.3 2.8L20 15.5"/><path d="M4 4.5v4h4M20 19.5v-4h-4"/>`, "#38bdf8"),
    warn:     svgBox(`<polygon points="12,3 21.5,19.5 2.5,19.5" fill="rgba(250,204,21,0.18)"/><path d="M12 9.5v4.8M12 17.2v.4" stroke="#facc15" stroke-width="2.4"/>`, "#facc15"),
    check:    svgBox(`<polygon points="12,2.5 21.5,12 12,21.5 2.5,12" fill="rgba(74,222,128,0.18)"/><path d="M8 12.2l2.8 2.8L16.5 9.2" stroke="#4ade80" stroke-width="2.3"/>`, "#4ade80"),
    crate:    svgBox(`<polygon points="4,7 12,3 20,7 20,17 12,21 4,17" fill="rgba(250,204,21,0.14)"/><path d="M4 7l8 4 8-4M12 11v10"/>`, "#facc15"),
    fuel:     svgBox(`<polygon points="6,7 14,7 18,11 18,20 6,20" fill="rgba(239,68,68,0.20)"/><path d="M9 7V4.5h4V7M9.5 12l5 5M14.5 12l-5 5" stroke="#facc15"/>`, "#ef4444"),
    zoom:     svgBox(`<circle cx="10.5" cy="10.5" r="6.5" fill="rgba(56,189,248,0.14)"/><path d="M15.5 15.5L21 21M10.5 7.5v6M7.5 10.5h6"/>`, "#38bdf8"),
    mail:     svgBox(`<rect x="3" y="5" width="18" height="14" fill="rgba(56,189,248,0.14)"/><path d="M3 6.5l9 6.5 9-6.5"/>`, "#38bdf8"),
    leaf:     svgBox(`<path d="M19.5 4.5C12 4.5 6 8.5 5 18.5c9.5-.8 14.5-6.2 14.5-14Z" fill="rgba(74,222,128,0.22)"/><path d="M5 18.5L13.5 10"/>`, "#4ade80"),
    coop:     svgBox(`<path d="M3.5 11.5l4-4 4.5 3 4.5-3 4 4-4 4.5-4.5-2.5L7.5 16l-4-4.5Z" fill="rgba(56,189,248,0.16)"/>`, "#38bdf8"),
    avatarSw: svgBox(`<polygon points="8.5,4 12,6 12,9.5 8.5,11.5 5,9.5 5,6" fill="rgba(56,189,248,0.26)"/><path d="M3.5 19v-2l2.5-2h5l2.5 2v2"/><polygon points="16.5,5 19.5,6.8 19.5,10 16.5,11.6 13.5,10 13.5,6.8" fill="rgba(125,211,252,0.20)" stroke="#7dd3fc"/><path d="M14.5 15h4l2 1.8v2.2" stroke="#7dd3fc"/>`, "#38bdf8"),
    star:     svgBox(`<polygon points="12,3 14.8,9 21,9.8 16.2,14 17.5,20.5 12,17.2 6.5,20.5 7.8,14 3,9.8 9.2,9" fill="rgba(250,204,21,0.24)"/>`, "#facc15")
  };

  const EMOJI_MAP = [
    ["🏆", "trophy"], ["👥", "friends"], ["💬", "chat"], ["👤", "user"],
    ["🪙", "coin"], ["💎", "gem"], ["🎒", "pack"], ["🎁", "gift"],
    ["🔥", "fire"], ["❤️", "heartRed"], ["❤", "heartRed"], ["💚", "heart"],
    ["💧", "drop"], ["⚡", "bolt"], ["🩹", "medkit"], ["💉", "syringe"],
    ["🔫", "gun"], ["⚔️", "sword"], ["⚔", "sword"], ["🏹", "bow"],
    ["💣", "bomb"], ["💨", "smoke"], ["🛡️", "shield"], ["🛡", "shield"],
    ["🩸", "beast"], ["☠️", "skull"], ["☠", "skull"], ["🔒", "lock"],
    ["🔓", "unlock"], ["🔦", "flash"], ["🥷", "stealth"], ["🪤", "trap"],
    ["🎥", "cam"], ["👁️", "eye"], ["👁", "eye"], ["🖱️", "mouse"], ["🖱", "mouse"],
    ["🏛️", "base"], ["🏛", "base"], ["🔄", "refresh"], ["⚠️", "warn"], ["⚠", "warn"],
    ["✅", "check"], ["📦", "crate"], ["⛽", "fuel"], ["🔍", "zoom"],
    ["📨", "mail"], ["🌿", "leaf"], ["🤝", "coop"], ["★", "star"], ["⭐", "star"]
  ];

  const EMOJI_LOOKUP = {};
  EMOJI_MAP.forEach(([em, k]) => { EMOJI_LOOKUP[em] = k; });
  const EMOJI_REGEX = new RegExp(
    EMOJI_MAP.map(([em]) => em.replace(/[.*+?^${}()|[\]\]/g, "\$&")).sort((a, b) => b.length - a.length).join("|"),
    "g"
  );

  function injectGlobalStyles() {
    if (document.getElementById("thrax-brand-v24-css")) return;
    const st = document.createElement("style");
    st.id = "thrax-brand-v24-css";
    st.textContent = `
      .tx-ico {
        display: inline-flex; align-items: center; justify-content: center;
        width: 1.18em; height: 1.18em; vertical-align: -0.20em;
        flex-shrink: 0; pointer-events: none;
      }
      .tx-svg { width: 100%; height: 100%; display: block; filter: drop-shadow(0 0 4px rgba(15, 23, 42, 0.55)); }

      /* Modal Selector de Avatares Serie Azul */
      #modal-thrax-avatars {
        position: fixed; inset: 0; z-index: 160;
        background: rgba(4, 8, 18, 0.88); backdrop-filter: blur(10px);
        display: flex; align-items: center; justify-content: center;
        padding: 14px; user-select: none; color: #f8fafc;
        font-family: "Inter", "Segoe UI", system-ui, sans-serif;
      }
      #modal-thrax-avatars.hidden { display: none !important; }
      .tx-av-box {
        width: 100%; max-width: 780px; max-height: 92vh; overflow: hidden;
        display: flex; flex-direction: column;
        background: linear-gradient(180deg, #0b1326 0%, #060a14 100%);
        border: 1.5px solid rgba(56, 189, 248, 0.65);
        box-shadow: 0 24px 64px rgba(0, 0, 0, 0.85);
      }
      .tx-av-grid {
        display: grid; grid-template-columns: minmax(240px, 1.15fr) minmax(240px, 1fr);
        gap: 14px; padding: 16px; overflow-y: auto;
      }
      @media (max-width: 700px) { .tx-av-grid { grid-template-columns: 1fr; } }
      .tx-av-stage {
        position: relative; height: 295px; overflow: hidden;
        background:
          radial-gradient(circle at 50% 48%, rgba(56, 189, 248, 0.22), rgba(5, 9, 18, 0.96) 72%),
          linear-gradient(rgba(148, 163, 184, 0.06) 1px, transparent 1px),
          linear-gradient(90deg, rgba(148, 163, 184, 0.06) 1px, transparent 1px);
        background-size: 100% 100%, 24px 24px, 24px 24px;
        border: 1px solid rgba(56, 189, 248, 0.40);
        cursor: grab; touch-action: none;
      }
      .tx-av-stage:active { cursor: grabbing; }
      .tx-av-stage canvas { width: 100%; height: 100%; display: block; }
      .tx-av-card {
        padding: 12px 14px; background: rgba(12, 20, 36, 0.90);
        border: 1.5px solid rgba(71, 85, 105, 0.50); cursor: pointer;
        display: flex; flex-direction: column; gap: 6px;
        transition: border-color 0.15s ease, transform 0.1s ease;
      }
      .tx-av-card:hover { border-color: #38bdf8; transform: translateX(2px); }
      .tx-av-card.is-selected {
        border-color: #38bdf8; border-left: 4px solid #38bdf8;
        background: linear-gradient(125deg, rgba(2, 132, 199, 0.24), rgba(11, 19, 36, 0.96));
      }
    `;
    document.head.appendChild(st);
  }

  function replaceEmojisInNode(root) {
    if (!root || root.nodeType === 8) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        const p = node.parentElement;
        if (!p) return NodeFilter.FILTER_REJECT;
        const tag = p.tagName;
        if (tag === "SCRIPT" || tag === "STYLE" || tag === "TEXTAREA" || tag === "INPUT" || tag === "CODE" || tag === "SVG") {
          return NodeFilter.FILTER_REJECT;
        }
        if (p.classList && p.classList.contains("tx-ico")) return NodeFilter.FILTER_REJECT;
        const v = node.nodeValue;
        if (!v || !EMOJI_REGEX.test(v)) { EMOJI_REGEX.lastIndex = 0; return NodeFilter.FILTER_REJECT; }
        EMOJI_REGEX.lastIndex = 0;
        return NodeFilter.FILTER_ACCEPT;
      }
    });

    const nodes = [];
    let cur;
    while ((cur = walker.nextNode())) nodes.push(cur);

    nodes.forEach(textNode => {
      const val = textNode.nodeValue || "";
      EMOJI_REGEX.lastIndex = 0;
      const frag = document.createDocumentFragment();
      let lastIdx = 0;
      let m;
      while ((m = EMOJI_REGEX.exec(val)) !== null) {
        if (m.index > lastIdx) frag.appendChild(document.createTextNode(val.slice(lastIdx, m.index)));
        const key = EMOJI_LOOKUP[m[0]];
        const sp = document.createElement("span");
        sp.className = "tx-ico";
        sp.innerHTML = ICONS[key] || "";
        frag.appendChild(sp);
        lastIdx = m.index + m[0].length;
      }
      if (lastIdx < val.length) frag.appendChild(document.createTextNode(val.slice(lastIdx)));
      if (textNode.parentNode) textNode.parentNode.replaceChild(frag, textNode);
    });
  }

  let emojiScanQueued = false;
  function startEmojiObserver() {
    replaceEmojisInNode(document.body);
    const obs = new MutationObserver(() => {
      if (emojiScanQueued) return;
      emojiScanQueued = true;
      requestAnimationFrame(() => {
        emojiScanQueued = false;
        replaceEmojisInNode(document.body);
      });
    });
    obs.observe(document.body, { childList: true, characterData: true, subtree: true });
  }

  // ==================== 2. DOS NUEVOS AVATARES 3D — SERIE AZUL ====================
  const AVATAR_PROFILES = {
    blue_male: {
      id: "blue_male",
      name: "KIRO AZUL",
      role: "OPERADOR URBANO · SERIE AZUL",
      desc: "Chaqueta táctica blanca con hombreras azul cobalto, cabello en capas con mechón luminoso, pantalón cargo y mochila tecnológica."
    },
    blue_female: {
      id: "blue_female",
      name: "AOI AZUL",
      role: "OPERADORA TÁCTICA · SERIE AZUL",
      desc: "Chaqueta ajustada blanca y azul eléctrico, cabello largo azul noche con pasador cian, conjunto táctico oscuro y mochila compacta."
    }
  };

  function getSelectedAvatarId() {
    try {
      const v = localStorage.getItem(AVATAR_KEY);
      if (v && AVATAR_PROFILES[v]) return v;
    } catch (_) {}
    return "blue_male";
  }

  function setSelectedAvatarId(id) {
    if (!AVATAR_PROFILES[id]) return;
    try { localStorage.setItem(AVATAR_KEY, id); } catch (_) {}
    applyBlueAvatarToPlayerRig(true);
  }

  const FACE_CACHE = {};
  function makeBlueSeriesFaceTex(isFemale) {
    const k = isFemale ? "f" : "m";
    if (FACE_CACHE[k]) return FACE_CACHE[k];
    const c = document.createElement("canvas"); c.width = 512; c.height = 256;
    const x = c.getContext("2d");

    // Tono de piel calido y natural con sombreado lateral suave
    x.fillStyle = isFemale ? "#f6cdb0" : "#eec09e";
    x.fillRect(0, 0, 512, 256);
    const shL = x.createLinearGradient(0, 0, 170, 0);
    shL.addColorStop(0, "rgba(130, 74, 48, 0.28)"); shL.addColorStop(1, "rgba(130, 74, 48, 0)");
    x.fillStyle = shL; x.fillRect(0, 0, 170, 256);
    const shR = x.createLinearGradient(342, 0, 512, 0);
    shR.addColorStop(0, "rgba(130, 74, 48, 0)"); shR.addColorStop(1, "rgba(130, 74, 48, 0.28)");
    x.fillStyle = shR; x.fillRect(342, 0, 170, 256);

    // Rubor sutil en mejillas
    if (isFemale) {
      x.fillStyle = "rgba(244, 114, 140, 0.18)";
      x.beginPath(); x.ellipse(196, 152, 22, 10, 0, 0, Math.PI * 2); x.fill();
      x.beginPath(); x.ellipse(316, 152, 22, 10, 0, 0, Math.PI * 2); x.fill();
    }

    // Cejas estilizadas
    x.fillStyle = "#162238";
    if (isFemale) {
      x.fillRect(190, 82, 46, 7); x.fillRect(276, 82, 46, 7);
    } else {
      x.fillRect(186, 80, 52, 10); x.fillRect(274, 80, 52, 10);
    }

    // Ojos estilo anime-tactico luminosos (azul cobalto / cian)
    [212, 300].forEach(ex => {
      const ry = isFemale ? 18 : 15;
      x.fillStyle = "#ffffff";
      x.beginPath(); x.ellipse(ex, 118, 22, ry, 0, 0, Math.PI * 2); x.fill();

      // Iris con degradado azul
      const ig = x.createLinearGradient(ex, 102, ex, 134);
      ig.addColorStop(0, "#0c4a6e");
      ig.addColorStop(0.55, isFemale ? "#0ea5e9" : "#0284c7");
      ig.addColorStop(1, isFemale ? "#7dd3fc" : "#38bdf8");
      x.fillStyle = ig;
      x.beginPath(); x.ellipse(ex, 119, 13.5, ry - 2, 0, 0, Math.PI * 2); x.fill();

      // Pupila y doble destello
      x.fillStyle = "#090d16";
      x.beginPath(); x.arc(ex, 120, 6.2, 0, Math.PI * 2); x.fill();
      x.fillStyle = "#ffffff";
      x.beginPath(); x.arc(ex - 5, 111, 4.2, 0, Math.PI * 2); x.fill();
      x.beginPath(); x.arc(ex + 5, 124, 2.2, 0, Math.PI * 2); x.fill();

      // Linea superior de pestanas
      x.strokeStyle = "#0f172a"; x.lineWidth = isFemale ? 5.5 : 4.5;
      x.beginPath(); x.arc(ex, 122, 22, Math.PI * 1.12, Math.PI * 1.88); x.stroke();
    });

    // Nariz fina y expresion segura
    x.fillStyle = "rgba(155, 88, 56, 0.42)";
    x.fillRect(253, 130, 6, 22); x.fillRect(249, 150, 14, 4);
    x.strokeStyle = isFemale ? "#c25964" : "#9a4a38";
    x.lineWidth = 4.2; x.lineCap = "round";
    x.beginPath(); x.moveTo(234, 184); x.quadraticCurveTo(256, isFemale ? 194 : 189, 278, 184); x.stroke();

    const tex = new THREE.CanvasTexture(c);
    FACE_CACHE[k] = tex;
    return tex;
  }

  function buildBlueAvatar3D(avatarId) {
    const isFemale = (avatarId === "blue_female");
    const root = new THREE.Group();
    root.userData._isBlueProAvatar = true;
    root.userData.avatarId = isFemale ? "blue_female" : "blue_male";

    const jacketM = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.48, metalness: 0.08 });
    const blueM   = new THREE.MeshStandardMaterial({ color: isFemale ? 0x0ea5e9 : 0x0284c7, roughness: 0.42, metalness: 0.25 });
    const glowM   = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
    const innerM  = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.65 });
    const pantsM  = new THREE.MeshStandardMaterial({ color: 0x172033, roughness: 0.72 });
    const shoeW   = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.45 });
    const skinM   = new THREE.MeshStandardMaterial({ color: isFemale ? 0xf6cdb0 : 0xeec09e, roughness: 0.58 });
    const hairM   = new THREE.MeshStandardMaterial({ color: isFemale ? 0x162442 : 0x141e33, roughness: 0.62, metalness: 0.18 });
    const packM   = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.52, metalness: 0.35 });

    // Piernas estilizadas con zapatillas urbanas blancas/azules
    const makeLeg = (sx) => {
      const hip = new THREE.Group(); hip.position.set(sx, 0.88, 0);
      if (isFemale) {
        const thigh = new THREE.Mesh(new THREE.CylinderGeometry(0.092, 0.076, 0.34, 12), skinM); thigh.position.y = -0.17;
        const sock  = new THREE.Mesh(new THREE.CylinderGeometry(0.078, 0.062, 0.44, 12), innerM); sock.position.y = -0.54;
        const band  = new THREE.Mesh(new THREE.CylinderGeometry(0.081, 0.081, 0.04, 12), glowM); band.position.y = -0.34;
        hip.add(thigh, sock, band);
      } else {
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.076, 0.78, 12), pantsM); leg.position.y = -0.39;
        const pocket = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.14, 0.11), innerM); pocket.position.set(sx > 0 ? 0.09 : -0.09, -0.26, 0);
        const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.42, 0.04), blueM); stripe.position.set(sx > 0 ? 0.092 : -0.092, -0.42, 0.04);
        hip.add(leg, pocket, stripe);
      }
      // Zapatilla urbana moderna con suela blanca y acento azul
      const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.145, 0.11, 0.27), shoeW); shoe.position.set(0, -0.80, 0.045);
      const sole = new THREE.Mesh(new THREE.BoxGeometry(0.155, 0.04, 0.29), blueM); sole.position.set(0, -0.86, 0.045);
      const toe  = new THREE.Mesh(new THREE.BoxGeometry(0.135, 0.05, 0.09), innerM); toe.position.set(0, -0.77, 0.14);
      hip.add(shoe, sole, toe);
      return hip;
    };
    const legL = makeLeg(isFemale ? -0.12 : -0.135);
    const legR = makeLeg(isFemale ?  0.12 :  0.135);

    // Cadera / Cinturon / Falda-short tactica
    const hipGrp = new THREE.Group(); hipGrp.position.y = 0.88;
    if (isFemale) {
      const skirt = new THREE.Mesh(new THREE.CylinderGeometry(0.20, 0.28, 0.30, 14), pantsM); skirt.position.y = -0.08; skirt.scale.set(1.06, 1, 0.84);
      const hem   = new THREE.Mesh(new THREE.CylinderGeometry(0.275, 0.285, 0.04, 14), blueM); hem.position.y = -0.22; hem.scale.set(1.06, 1, 0.84);
      const belt  = new THREE.Mesh(new THREE.CylinderGeometry(0.205, 0.205, 0.06, 14), innerM); belt.position.y = 0.06; belt.scale.set(1.06, 1, 0.82);
      hipGrp.add(skirt, hem, belt);
    } else {
      const pelv = new THREE.Mesh(new THREE.CylinderGeometry(0.215, 0.20, 0.20, 12), pantsM); pelv.scale.set(1.14, 1, 0.76);
      const belt = new THREE.Mesh(new THREE.CylinderGeometry(0.225, 0.225, 0.075, 12), innerM); belt.position.y = 0.08; belt.scale.set(1.14, 1, 0.78);
      const buck = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.06, 0.04), glowM); buck.position.set(0, 0.08, 0.18);
      hipGrp.add(pelv, belt, buck);
    }

    // Torso con chaqueta urbano-tactica blanca y azul cobalto + mochila
    const upper = new THREE.Group(); upper.position.y = 0.94;
    const tW = isFemale ? 0.225 : 0.26;
    const innerTorso = new THREE.Mesh(new THREE.CylinderGeometry(tW, tW * 0.82, 0.56, 14), innerM);
    innerTorso.position.y = 0.29; innerTorso.scale.set(1.14, 1, 0.68);
    // Solapas abiertas de la chaqueta blanca a izquierda/derecha + espalda
    const jBack = new THREE.Mesh(new THREE.BoxGeometry(tW * 2.15, isFemale ? 0.46 : 0.56, 0.16), jacketM); jBack.position.set(0, isFemale ? 0.34 : 0.30, -0.09);
    const jL = new THREE.Mesh(new THREE.BoxGeometry(tW * 0.74, isFemale ? 0.46 : 0.56, 0.22), jacketM); jL.position.set(-tW * 0.72, isFemale ? 0.34 : 0.30, 0.05);
    const jR = jL.clone(); jR.position.x = tW * 0.72;
    const shoulderTrim = new THREE.Mesh(new THREE.BoxGeometry(tW * 2.28, 0.11, 0.34), blueM); shoulderTrim.position.set(0, 0.53, -0.01);
    const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.17, 0.12, 12, 1, true), blueM); collar.position.set(0, 0.60, -0.01);
    const chestEmblem = new THREE.Mesh(new THREE.OctahedronGeometry(0.045, 0), glowM); chestEmblem.position.set(0, 0.40, 0.165);
    // Ribetes luminosos verticales en la chaqueta
    [-tW * 0.35, tW * 0.35].forEach(lx => {
      const ln = new THREE.Mesh(new THREE.BoxGeometry(0.022, isFemale ? 0.44 : 0.52, 0.03), glowM);
      ln.position.set(lx, isFemale ? 0.34 : 0.30, 0.165); upper.add(ln);
    });

    // Mochila tecnologica estilizada con barra azul
    const pack = new THREE.Mesh(new THREE.BoxGeometry(isFemale ? 0.28 : 0.34, isFemale ? 0.34 : 0.40, 0.17), packM);
    pack.position.set(0, 0.33, -0.25);
    const packLed = new THREE.Mesh(new THREE.BoxGeometry(isFemale ? 0.22 : 0.26, 0.035, 0.04), glowM);
    packLed.position.set(0, 0.43, -0.34);
    upper.add(innerTorso, jBack, jL, jR, shoulderTrim, collar, chestEmblem, pack, packLed);

    // Cuello + Cabeza HD + Cabello esculpido en capas (Serie Azul)
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.082, 0.11, 10), skinM); neck.position.y = 0.62;
    const headGrp = new THREE.Group(); headGrp.position.y = 0.80;
    const faceMat = new THREE.MeshStandardMaterial({ map: makeBlueSeriesFaceTex(isFemale), roughness: 0.54 });
    const headCyl = new THREE.Mesh(new THREE.CylinderGeometry(0.172, 0.150, 0.24, 18, 1, true), faceMat);
    headCyl.rotation.y = Math.PI;
    const cranium = new THREE.Mesh(new THREE.SphereGeometry(0.174, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.55), hairM); cranium.position.y = 0.105;
    const chin    = new THREE.Mesh(new THREE.SphereGeometry(0.148, 14, 8, 0, Math.PI * 2, Math.PI * 0.5, Math.PI * 0.5), skinM); chin.position.y = -0.10;
    headGrp.add(headCyl, cranium, chin);

    // Cabello esculpido especifico de Kiro Azul y Aoi Azul
    const hairTop = new THREE.Mesh(new THREE.SphereGeometry(0.194, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.62), hairM);
    hairTop.position.set(0, 0.118, -0.01);
    headGrp.add(hairTop);

    if (isFemale) {
      // Cabello largo fluido + mechones que enmarcan el rostro + pasador luminoso cian
      const backFlow = new THREE.Mesh(new THREE.CylinderGeometry(0.185, 0.22, 0.52, 14), hairM);
      backFlow.position.set(0, -0.14, -0.10); backFlow.scale.set(1.02, 1, 0.58);
      const sideL = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.032, 0.34, 8), hairM); sideL.position.set(-0.155, -0.04, 0.075); sideL.rotation.z = 0.08;
      const sideR = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.032, 0.34, 8), hairM); sideR.position.set( 0.155, -0.04, 0.075); sideR.rotation.z = -0.08;
      const bangL = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.07, 0.075), hairM); bangL.position.set(-0.08, 0.125, 0.15); bangL.rotation.z = 0.16;
      const bangR = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.07, 0.075), hairM); bangR.position.set( 0.08, 0.125, 0.15); bangR.rotation.z = -0.16;
      const clip  = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.025, 0.03), glowM); clip.position.set(0.145, 0.11, 0.145); clip.rotation.z = -0.25;
      headGrp.add(backFlow, sideL, sideR, bangL, bangR, clip);
    } else {
      // Cabello masculino en capas con flequillo barrido + mechon azul electrico + auricular
      const backHair = new THREE.Mesh(new THREE.SphereGeometry(0.192, 14, 10), hairM); backHair.position.set(0, 0.02, -0.085); backHair.scale.set(0.98, 1.05, 0.72);
      const sideL = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.034, 0.20, 8), hairM); sideL.position.set(-0.16, 0.02, 0.035);
      const sideR = sideL.clone(); sideR.position.x = 0.16;
      const fringe = new THREE.Mesh(new THREE.BoxGeometry(0.29, 0.068, 0.09), hairM); fringe.position.set(-0.01, 0.132, 0.148); fringe.rotation.z = -0.10;
      const streak = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.082, 0.07), blueM); streak.position.set(0.09, 0.118, 0.162); streak.rotation.z = -0.22;
      const earPod = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.04, 10), glowM); earPod.rotation.z = Math.PI / 2; earPod.position.set(-0.18, 0.01, 0.01);
      headGrp.add(backHair, sideL, sideR, fringe, streak, earPod);
    }
    upper.add(neck, headGrp);

    // Brazos con mangas de chaqueta blanca + punos azules
    const makeArm = (sx) => {
      const sh = new THREE.Group(); sh.position.set(sx, 0.50, 0);
      const pad = new THREE.Mesh(new THREE.SphereGeometry(0.076, 10, 8), blueM);
      const slv = new THREE.Mesh(new THREE.CylinderGeometry(0.064, 0.056, 0.34, 10), jacketM); slv.position.y = -0.17;
      const cuff = new THREE.Mesh(new THREE.CylinderGeometry(0.059, 0.055, 0.05, 10), blueM); cuff.position.y = -0.34;
      const fore = new THREE.Mesh(new THREE.CylinderGeometry(0.050, 0.042, 0.20, 10), innerM); fore.position.y = -0.45;
      const hand = new THREE.Mesh(new THREE.BoxGeometry(0.068, 0.078, 0.085), skinM); hand.position.y = -0.57;
      sh.add(pad, slv, cuff, fore, hand);
      return sh;
    };
    const armX = isFemale ? 0.28 : 0.315;
    const armL = makeArm(-armX), armR = makeArm(armX);
    upper.add(armL, armR);

    root.add(legL, legR, hipGrp, upper);
    root.traverse(o => { o.frustumCulled = false; });
    root.userData.parts = { legL, legR, upper, armL, armR, headGrp };
    return root;
  }

  // ==================== 3. APLICAR AVATAR SERIE AZUL AL PLAYERRIG ====================
  const AV_RT = {
    rigGroup: null,
    currentId: "",
    lastPos: new THREE.Vector3(),
    hasLastPos: false,
    phase: 0,
    lastTs: performance.now()
  };

  function applyBlueAvatarToPlayerRig(forceRebuild) {
    const rig = gRig();
    if (!rig) return;
    const wantId = getSelectedAvatarId();
    if (!forceRebuild && AV_RT.rigGroup && AV_RT.rigGroup.parent === rig && AV_RT.currentId === wantId) return;

    // Ocultar suavemente los bloques del avatar viejo sin borrar referencias de index.html
    rig.children.forEach(ch => {
      if (!ch || ch.userData._isBlueProAvatar) return;
      if (ch.isLight || ch.isCamera) return;
      ch.visible = false;
      ch.userData._hiddenOldAvatar = true;
    });

    if (AV_RT.rigGroup && AV_RT.rigGroup.parent) AV_RT.rigGroup.parent.remove(AV_RT.rigGroup);
    AV_RT.rigGroup = buildBlueAvatar3D(wantId);
    // Alinear direccion frontal con el rig original del motor (-Z hacia adelante)
    AV_RT.rigGroup.rotation.y = Math.PI;
    rig.add(AV_RT.rigGroup);
    AV_RT.currentId = wantId;
  }

  function tickAvatarAnimation() {
    requestAnimationFrame(tickAvatarAnimation);
    const now = performance.now();
    const dt = Math.min(0.05, Math.max(0.001, (now - AV_RT.lastTs) / 1000));
    AV_RT.lastTs = now;

    const st = gSt(), rig = gRig();
    if (rig && st && st.player) {
      applyBlueAvatarToPlayerRig(false);
      // Asegurar que las piezas viejas permanezcan ocultas si el motor las vuelve a encender
      rig.children.forEach(ch => { if (ch && ch.userData && ch.userData._hiddenOldAvatar && ch.visible) ch.visible = false; });

      if (AV_RT.rigGroup && AV_RT.rigGroup.userData.parts) {
        const pts = AV_RT.rigGroup.userData.parts;
        let spd = 0;
        if (AV_RT.hasLastPos) {
          spd = Math.hypot(st.player.pos.x - AV_RT.lastPos.x, st.player.pos.z - AV_RT.lastPos.z) / Math.max(dt, 0.008);
        }
        AV_RT.lastPos.copy(st.player.pos);
        AV_RT.hasLastPos = true;

        if (spd > 0.25) {
          AV_RT.phase += dt * Math.min(13, spd * 2.1);
          const sw = Math.sin(AV_RT.phase) * 0.64;
          pts.legL.rotation.x = sw; pts.legR.rotation.x = -sw;
          pts.armL.rotation.x = -sw * 0.55; pts.armR.rotation.x = sw * 0.55;
          AV_RT.rigGroup.position.y = Math.abs(Math.sin(AV_RT.phase)) * 0.045;
        } else {
          pts.legL.rotation.x *= 0.80; pts.legR.rotation.x *= 0.80;
          pts.armL.rotation.x *= 0.80; pts.armR.rotation.x *= 0.80;
          AV_RT.rigGroup.position.y *= 0.80;
          pts.upper.position.y = 0.94 + Math.sin(now * 0.0028) * 0.012;
        }
      }
    }
  }

  // ==================== 4. ELIMINAR ANUNCIO "NUEVOS AVATARES PROXIMAMENTE" DEL LOBBY ====================
  function removeBlueAvatarsAnnouncementBillboard() {
    const st = gSt(), wg = gWorld();
    if (!st || st.mode !== "LOBBY" || !wg || !wg.traverse) return;

    const promoCenters = [];
    const recordsCenters = [];
    const box = new THREE.Box3(), ctr = new THREE.Vector3();

    wg.traverse(obj => {
      if (!obj || !obj.isMesh || !obj.visible) return;
      const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
      let txt = ((obj.name || "") + " " + ((obj.userData && (obj.userData.id || obj.userData.title || obj.userData.label)) || "")).toUpperCase();
      mats.forEach(m => {
        if (m && m.map && m.map.image && m.map.image._thraxTxt) {
          txt += " " + String(m.map.image._thraxTxt).toUpperCase();
        }
      });
      if (/SALON DE RECORDS|TOP RECORDS|RECORD/.test(txt)) {
        box.setFromObject(obj); box.getCenter(ctr);
        recordsCenters.push(ctr.clone());
        return;
      }
      if (/NUEVOS AVATARES|AVATARES PR|ESTRENO|5 DE DICIEMBRE/.test(txt)) {
        box.setFromObject(obj); box.getCenter(ctr);
        promoCenters.push(ctr.clone());
        // Si tiene un grupo propio que NO es worldGroup y NO contiene Salon de Records, ocultar todo el grupo
        let target = obj;
        if (obj.parent && obj.parent !== wg && obj.parent.children && obj.parent.children.length <= 18) {
          let hasRecords = false;
          obj.parent.traverse(sub => {
            const sm = sub.material;
            if (sm && sm.map && sm.map.image && sm.map.image._thraxTxt && /SALON DE RECORDS|TOP RECORDS/i.test(sm.map.image._thraxTxt)) {
              hasRecords = true;
            }
          });
          if (!hasRecords) target = obj.parent;
        }
        target.visible = false;
      }
    });

    // Ocultar tambien marcos/soportes pegados al anuncio eliminado sin tocar Salon de Records ni suelo
    if (promoCenters.length > 0) {
      const sz = new THREE.Vector3();
      wg.traverse(obj => {
        if (!obj || !obj.isMesh || !obj.visible) return;
        const m = obj.material;
        if (m && m.map && m.map.image && m.map.image._thraxTxt && /SALON DE RECORDS|TOP RECORDS/i.test(m.map.image._thraxTxt)) return;
        box.setFromObject(obj); box.getCenter(ctr); box.getSize(sz);
        if (sz.x > 16 || sz.z > 16) return; // Nunca ocultar pisos/cupula
        for (let i = 0; i < promoCenters.length; i++) {
          const pc = promoCenters[i];
          const nearPromo = Math.hypot(ctr.x - pc.x, ctr.z - pc.z) < 2.2 && Math.abs(ctr.y - pc.y) < 3.6;
          if (!nearPromo) continue;
          const tooCloseToRecords = recordsCenters.some(rc => Math.hypot(ctr.x - rc.x, ctr.z - rc.z) < 3.2);
          if (!tooCloseToRecords) obj.visible = false;
        }
      });
    }
  }

  // ==================== 5. MODAL SELECTOR 3D INTERACTIVO DE AMBOS AVATARES ====================
  const PREVIEW = { renderer: null, scene: null, camera: null, pivot: null, raf: 0, rotY: 0.35, dragging: false, lastX: 0 };

  function stopAvatarPreview3D() {
    if (PREVIEW.raf) { cancelAnimationFrame(PREVIEW.raf); PREVIEW.raf = 0; }
    PREVIEW.dragging = false;
  }

  function mountAvatarPreview3D(stageEl, avatarId) {
    stopAvatarPreview3D();
    if (!stageEl || !window.THREE) return;
    try {
      if (!PREVIEW.renderer) {
        PREVIEW.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        PREVIEW.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        PREVIEW.scene = new THREE.Scene();
        PREVIEW.camera = new THREE.PerspectiveCamera(34, 1, 0.1, 30);
        const amb = new THREE.HemisphereLight(0xe0f2fe, 0x0f172a, 1.35);
        const key = new THREE.DirectionalLight(0xffffff, 1.35); key.position.set(2.5, 3.6, 3.2);
        const rim = new THREE.DirectionalLight(0x38bdf8, 1.25); rim.position.set(-2.8, 2.0, -2.5);
        const ped = new THREE.Mesh(
          new THREE.CylinderGeometry(0.68, 0.78, 0.12, 24),
          new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.78, roughness: 0.32 })
        );
        ped.position.y = -0.06;
        const ring = new THREE.Mesh(
          new THREE.TorusGeometry(0.70, 0.022, 8, 28),
          new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
        );
        ring.rotation.x = Math.PI / 2; ring.position.y = 0.01;
        PREVIEW.pivot = new THREE.Group();
        PREVIEW.scene.add(amb, key, rim, ped, ring, PREVIEW.pivot);
      }

      while (PREVIEW.pivot.children.length) PREVIEW.pivot.remove(PREVIEW.pivot.children[0]);
      const model = buildBlueAvatar3D(avatarId);
      PREVIEW.pivot.add(model);

      stageEl.innerHTML = "";
      stageEl.appendChild(PREVIEW.renderer.domElement);
      const rw = Math.max(220, stageEl.clientWidth || 320);
      const rh = Math.max(220, stageEl.clientHeight || 295);
      PREVIEW.renderer.setSize(rw, rh, false);
      PREVIEW.camera.aspect = rw / rh;
      PREVIEW.camera.position.set(0, 1.15, 3.35);
      PREVIEW.camera.lookAt(0, 0.95, 0);
      PREVIEW.camera.updateProjectionMatrix();

      stageEl.onmousedown = (e) => { e.preventDefault(); PREVIEW.dragging = true; PREVIEW.lastX = e.clientX; };
      stageEl.onmousemove = (e) => { if (!PREVIEW.dragging) return; PREVIEW.rotY += (e.clientX - PREVIEW.lastX) * 0.014; PREVIEW.lastX = e.clientX; };
      stageEl.onmouseup = () => { PREVIEW.dragging = false; };
      stageEl.onmouseleave = () => { PREVIEW.dragging = false; };
      stageEl.ontouchstart = (e) => { if (e.touches[0]) { PREVIEW.dragging = true; PREVIEW.lastX = e.touches[0].clientX; } };
      stageEl.ontouchmove = (e) => { if (PREVIEW.dragging && e.touches[0]) { e.preventDefault(); PREVIEW.rotY += (e.touches[0].clientX - PREVIEW.lastX) * 0.014; PREVIEW.lastX = e.touches[0].clientX; } };
      stageEl.ontouchend = () => { PREVIEW.dragging = false; };

      const loop = () => {
        const mod = document.getElementById("modal-thrax-avatars");
        if (!mod || mod.classList.contains("hidden")) { stopAvatarPreview3D(); return; }
        if (!PREVIEW.dragging) PREVIEW.rotY += 0.008;
        PREVIEW.pivot.rotation.y = PREVIEW.rotY;
        PREVIEW.renderer.render(PREVIEW.scene, PREVIEW.camera);
        PREVIEW.raf = requestAnimationFrame(loop);
      };
      PREVIEW.raf = requestAnimationFrame(loop);
    } catch (_) {}
  }

  function ensureAvatarModal() {
    if (document.getElementById("modal-thrax-avatars")) return;
    const mod = document.createElement("div");
    mod.id = "modal-thrax-avatars";
    mod.className = "hidden";
    mod.innerHTML = `
      <div class="tx-av-box">
        <div style="padding:14px 18px;background:#070c18;border-bottom:1px solid rgba(148,163,184,0.18);display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <div style="font-family:ui-monospace,Menlo,monospace;font-size:10px;font-weight:900;letter-spacing:0.16em;color:#38bdf8;">SERIE AZUL // YA DISPONIBLES</div>
            <h2 style="margin:2px 0 0;font-size:17px;font-weight:900;color:#fff;display:flex;align-items:center;gap:8px;">
              <span class="tx-ico" style="width:20px;height:20px;">${ICONS.avatarSw}</span>
              <span>SELECCIÓN DE AVATAR 3D</span>
            </h2>
          </div>
          <button id="btn-tx-av-close" type="button" style="padding:6px 14px;border:none;background:linear-gradient(95deg,#0284c7,#38bdf8);color:#060a14;font-family:ui-monospace,Menlo,monospace;font-size:11px;font-weight:900;cursor:pointer;">LISTO</button>
        </div>
        <div class="tx-av-grid">
          <div>
            <div style="font-family:ui-monospace,Menlo,monospace;font-size:10px;color:#94a3b8;margin-bottom:6px;letter-spacing:0.1em;">VISTA 3D EN VIVO · ARRASTRA PARA GIRAR 360°</div>
            <div id="tx-av-stage" class="tx-av-stage"></div>
          </div>
          <div id="tx-av-cards" style="display:flex;flex-direction:column;justify-content:center;gap:10px;"></div>
        </div>
      </div>
    `;
    document.body.appendChild(mod);
    mod.querySelector("#btn-tx-av-close").addEventListener("click", closeAvatarModal);
  }

  function renderAvatarCards() {
    const box = document.getElementById("tx-av-cards");
    const stage = document.getElementById("tx-av-stage");
    if (!box) return;
    const cur = getSelectedAvatarId();
    box.innerHTML = "";
    Object.values(AVATAR_PROFILES).forEach(av => {
      const sel = (av.id === cur);
      const card = document.createElement("div");
      card.className = "tx-av-card" + (sel ? " is-selected" : "");
      card.innerHTML = `
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
          <span style="font-family:ui-monospace,Menlo,monospace;font-size:9.5px;font-weight:900;letter-spacing:0.12em;color:#38bdf8;">${av.role}</span>
          <span style="font-family:ui-monospace,Menlo,monospace;font-size:10px;font-weight:900;color:${sel ? "#4ade80" : "#94a3b8"};">${sel ? "EQUIPADO" : "SELECCIONAR"}</span>
        </div>
        <div style="font-size:16px;font-weight:900;color:#ffffff;">${av.name}</div>
        <div style="font-size:11.5px;color:#cbd5e1;line-height:1.45;">${av.desc}</div>`;
      card.addEventListener("click", () => {
        setSelectedAvatarId(av.id);
        if (E().playClick) E().playClick();
        if (E().showToast) E().showToast("Avatar equipado: " + av.name, 2000);
        renderAvatarCards();
      });
      box.appendChild(card);
    });
    if (stage) setTimeout(() => mountAvatarPreview3D(stage, cur), 15);
  }

  function openAvatarModal() {
    ensureAvatarModal();
    renderAvatarCards();
    const mod = document.getElementById("modal-thrax-avatars");
    if (mod) mod.classList.remove("hidden");
    const st = gSt(); if (st) st.modalOpen = true;
    try { if (document.pointerLockElement) document.exitPointerLock(); } catch (_) {}
  }

  function closeAvatarModal() {
    stopAvatarPreview3D();
    const mod = document.getElementById("modal-thrax-avatars");
    if (mod) mod.classList.add("hidden");
    const st = gSt(); if (st) st.modalOpen = false;
  }

  // Boton en la columna derecha del Lobby + desbloqueo del boton de Avatar en Ajustes
  function mountLobbyAvatarButton() {
    const dock = document.getElementById("thrax-lobby-icon-dock");
    if (dock && !document.getElementById("btn-lobby-avatar-blue")) {
      const btn = document.createElement("button");
      btn.id = "btn-lobby-avatar-blue";
      btn.type = "button";
      btn.className = "thrax-sym-btn";
      btn.style.borderRightColor = "#38bdf8";
      btn.title = "Avatares Serie Azul (Kiro / Aoi)";
      btn.innerHTML = `<span class="tx-ico" style="width:22px;height:22px;">${ICONS.avatarSw}</span>`;
      btn.addEventListener("click", (e) => { e.stopPropagation(); openAvatarModal(); });
      dock.appendChild(btn);
    }

    // Reemplazar cualquier boton bloqueado de "Cambiar Avatar" en Ajustes por nuestro selector real
    document.querySelectorAll("button").forEach(b => {
      if (b.dataset.thraxBlueAvBound) return;
      const t = (b.textContent || "").trim();
      if (/Cambiar Avatar|Elegir Avatar/i.test(t)) {
        b.dataset.thraxBlueAvBound = "1";
        b.disabled = false;
        b.style.opacity = "1";
        b.style.cursor = "pointer";
        b.addEventListener("click", (e) => { e.preventDefault(); e.stopImmediatePropagation(); openAvatarModal(); }, true);
      }
    });
  }

  // API Global para otros modulos (como beastkill_pro.js)
  window.ThraxIcons = { ICONS, replaceEmojisInNode };
  window.ThraxAvatars = {
    getSelectedAvatarId,
    setSelectedAvatarId,
    buildAvatar3D: (id) => buildBlueAvatar3D(id || getSelectedAvatarId()),
    openAvatarModal
  };

  function boot() {
    injectGlobalStyles();
    startEmojiObserver();
    tickAvatarAnimation();
    setInterval(() => {
      removeBlueAvatarsAnnouncementBillboard();
      mountLobbyAvatarButton();
    }, 350);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
