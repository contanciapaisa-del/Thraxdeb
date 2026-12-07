/* ============================================================================
   THRAXDEB v25 — ICONOS PROPIOS SVG + AVATARES 3D AZULES (FIELES AL ANUNCIO)
   ============================================================================ */
(function initThraxBrandAndAvatarsV25() {
  const AVATAR_KEY = "thrax_blue_avatar_v2";
  const E = () => window.__flakoEngine || {};
  const gSt = () => (E().getState ? E().getState() : (typeof state !== "undefined" ? state : null));
  const gWorld = () => (E().getWorldGroup ? E().getWorldGroup() : (typeof worldGroup !== "undefined" ? worldGroup : null));
  const gRig = () => (E().getPlayerRig ? E().getPlayerRig() : (typeof playerRig !== "undefined" ? playerRig : null));

  // ==================== 1. COLECCIÓN PROPIA DE ICONOS VECTORIALES ====================
  function svgBox(inner, strokeCol) {
    const sc = strokeCol || "currentColor";
    return `<svg class="tx-svg" viewBox="0 0 24 24" fill="none" stroke="${sc}" stroke-width="2" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">${inner}</svg>`;
  }

  const ICONS = {
    trophy:   svgBox(`<path d="M7 4h10v5a5 5 0 0 1-10 0V4Z" fill="rgba(250,204,21,0.18)"/><path d="M7 6H4v2.5A3.5 3.5 0 0 0 7.5 12M17 6h3v2.5A3.5 3.5 0 0 1 16.5 12M12 14v5M8 20h8"/><polygon points="12,6.5 13.4,9.2 10.6,9.2" fill="#facc15" stroke="none"/>`, "#facc15"),
    friends:  svgBox(`<polygon points="9,4 12.5,6 12.5,9.5 9,11.5 5.5,9.5 5.5,6" fill="rgba(56,189,248,0.20)"/><path d="M3.5 19.5v-2.2l2.5-2.3h6l2.5 2.3v2.2"/><polygon points="16.5,5.5 19,7 19,9.8 16.5,11.2 14,9.8 14,7" stroke="#94a3b8"/><path d="M15.5 15.2h3.5l2 1.8v2.5" stroke="#94a3b8"/>`, "#38bdf8"),
    chat:     svgBox(`<polygon points="3,4 21,4 21,16 10,16 5,20.5 5,16 3,16" fill="rgba(56,189,248,0.16)"/><path d="M7.5 9h9M7.5 12.5h5.5" stroke="#e2e8f0"/>`, "#38bdf8"),
    user:     svgBox(`<polygon points="12,3 16.5,5.5 16.5,10 12,12.5 7.5,10 7.5,5.5" fill="rgba(147,197,253,0.24)"/><path d="M4.5 20.5v-2.5l3.5-3h8l3.5 3v2.5"/><path d="M9.5 7.8h5" stroke="#38bdf8"/>`, "#e2e8f0"),
    coin:     svgBox(`<polygon points="8,3 16,3 21,8 21,16 16,21 8,21 3,16 3,8" fill="rgba(250,204,21,0.18)"/><polygon points="12,7 16,12 12,17 8,12" fill="#facc15" stroke="none"/>`, "#facc15"),
    gem:      svgBox(`<polygon points="6,4 18,4 22,10 12,21 2,10" fill="rgba(56,189,248,0.22)"/><path d="M2 10h20M12 4l-3 6 3 11 3-11-3-6Z"/>`, "#38bdf8"),
    pack:     svgBox(`<path d="M8 7V4.5h8V7"/><polygon points="5,7 19,7 20.5,20.5 3.5,20.5" fill="rgba(56,189,248,0.16)"/><path d="M4.5 13h15M9 13v3.5M15 13v3.5" stroke="#f97316"/>`, "#38bdf8"),
    gift:     svgBox(`<rect x="3" y="8" width="18" height="4" fill="rgba(250,204,21,0.18)"/><path d="M5 12v8.5h14V12M12 8v12.5"/><path d="M12 8L8 4.5h3L12 8Zm0 0l4-3.5h-3L12 8Z" stroke="#f97316"/>`, "#facc15"),
    fire:     svgBox(`<path d="M12.5 2.5L17 9l-1.5 1.5L19 14l-4.5 7.5h-5L5 14l3.5-4.5L9.5 11 12.5 2.5Z" fill="rgba(249,115,22,0.26)"/><polygon points="12,11.5 14.5,16 12,19 9.5,16" fill="#facc15" stroke="none"/>`, "#f97316"),
    heart:    svgBox(`<polygon points="12,20.5 3.5,12 3.5,7.5 7,4.5 10.5,5.5 12,7.5 13.5,5.5 17,4.5 20.5,7.5 20.5,12" fill="rgba(74,222,128,0.24)"/><path d="M7.5 12h2.2l1.3-2.5 2 5 1.3-2.5h2.2" stroke="#f8fafc" stroke-width="1.6"/>`, "#4ade80"),
    heartRed: svgBox(`<polygon points="12,20.5 3.5,12 3.5,7.5 7,4.5 10.5,5.5 12,7.5 13.5,5.5 17,4.5 20.5,7.5 20.5,12" fill="rgba(239,68,68,0.26)"/>`, "#ef4444"),
    drop:     svgBox(`<path d="M12 2.5L18.5 12.5A6.5 6.5 0 1 1 5.5 12.5L12 2.5Z" fill="rgba(56,189,248,0.24)"/><path d="M9.5 14a2.8 2.8 0 0 0 2.8 2.5" stroke="#e0f2fe"/>`, "#38bdf8"),
    bolt:     svgBox(`<polygon points="13.5,2 4.5,13.5 11.2,13.5 9.8,22 19.5,10.2 12.8,10.2" fill="rgba(250,204,21,0.28)"/>`, "#facc15"),
    medkit:   svgBox(`<polygon points="3.5,7 20.5,7 20.5,19.5 3.5,19.5" fill="rgba(34,197,94,0.18)"/><path d="M9 7V4.5h6V7M12 10v6.5M8.8 13.2h6.4" stroke="#4ade80"/>`, "#22c55e"),
    syringe:  svgBox(`<path d="M17.5 3.5l3 3M15.5 5.5l3 3M6.5 14.5l8-8 3 3-8 8-3-3Z" fill="rgba(74,222,128,0.20)"/><path d="M6.5 14.5L3 21l6.5-3.5M10.5 10.5l2 2"/>`, "#4ade80"),
    gun:      svgBox(`<path d="M3 10.5h15.5l2.5 1.5v2h-6.5l-1 4.5H10l.8-4.5H7.2L5.5 17H3v-6.5Z" fill="rgba(148,163,184,0.20)"/><path d="M10 8h5" stroke="#38bdf8"/>`, "#e2e8f0"),
    sword:    svgBox(`<path d="M19.5 4.5L10 14M19.5 4.5L15 5l-5.5 5.5L13.5 14.5 19 9l.5-4.5Z" fill="rgba(56,189,248,0.22)"/><path d="M7.5 12.5l4 4M5 19l3.5-3.5M4 17l3 3" stroke="#f8fafc"/>`, "#38bdf8"),
    bow:      svgBox(`<path d="M7 4c6.5 2 10 6 10 8s-3.5 6-10 8"/><path d="M7 4v16" stroke="#94a3b8" stroke-width="1.3"/><path d="M4 12h16M16.5 9l3.5 3-3.5 3" stroke="#facc15"/>`, "#f59e0b"),
    bomb:     svgBox(`<polygon points="12,7 17.5,10 17.5,16.5 12,19.5 6.5,16.5 6.5,10" fill="rgba(249,115,22,0.24)"/><path d="M12 7V4.5h3.5M17.5 4.5l2-1.5" stroke="#facc15"/>`, "#f97316"),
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
    eye:      svgBox(`<polygon points="2.5,12 7.5,6.5 16.5,6.5 21.5,12 16.5,17.5 7.5,17.5" fill="rgba(56,189,248,0.16)"/><circle cx="12" cy="12" r="2.6" fill="#38bdf8" stroke="none"/>`, "#e2e8f0"),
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
    avatarSw: svgBox(`<polygon points="8.5,4 12,6 12,9.5 8.5,11.5 5,9.5 5,6" fill="rgba(158,202,232,0.34)"/><path d="M3.5 19v-2l2.5-2h5l2.5 2v2"/><polygon points="16.5,5 19.5,6.8 19.5,10 16.5,11.6 13.5,10 13.5,6.8" fill="rgba(158,202,232,0.28)" stroke="#93c5fd"/><path d="M14.5 15h4l2 1.8v2.2" stroke="#93c5fd"/>`, "#38bdf8"),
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
    if (document.getElementById("thrax-brand-v25-css")) return;
    const st = document.createElement("style");
    st.id = "thrax-brand-v25-css";
    st.textContent = `
      .tx-ico {
        display: inline-flex; align-items: center; justify-content: center;
        width: 1.18em; height: 1.18em; vertical-align: -0.20em;
        flex-shrink: 0; pointer-events: none;
      }
      .tx-svg { width: 100%; height: 100%; display: block; filter: drop-shadow(0 0 4px rgba(15, 23, 42, 0.55)); }

      #modal-thrax-avatars {
        position: fixed; inset: 0; z-index: 165;
        background: rgba(4, 8, 18, 0.88); backdrop-filter: blur(10px);
        display: flex; align-items: center; justify-content: center;
        padding: 14px; user-select: none; color: #f8fafc;
        font-family: "Inter", "Segoe UI", system-ui, sans-serif;
      }
      #modal-thrax-avatars.hidden { display: none !important; }
      .tx-av-box {
        width: 100%; max-width: 790px; max-height: 92vh; overflow: hidden;
        display: flex; flex-direction: column;
        background: linear-gradient(180deg, #0b1326 0%, #060a14 100%);
        border: 1.5px solid rgba(56, 189, 248, 0.65);
        box-shadow: 0 24px 64px rgba(0, 0, 0, 0.88);
      }
      .tx-av-grid {
        display: grid; grid-template-columns: minmax(240px, 1.15fr) minmax(240px, 1fr);
        gap: 14px; padding: 16px; overflow-y: auto;
      }
      @media (max-width: 700px) { .tx-av-grid { grid-template-columns: 1fr; } }
      .tx-av-stage {
        position: relative; height: 300px; overflow: hidden;
        background:
          radial-gradient(circle at 50% 48%, rgba(147, 197, 253, 0.24), rgba(5, 9, 18, 0.96) 72%),
          linear-gradient(rgba(148, 163, 184, 0.06) 1px, transparent 1px),
          linear-gradient(90deg, rgba(148, 163, 184, 0.06) 1px, transparent 1px);
        background-size: 100% 100%, 24px 24px, 24px 24px;
        border: 1px solid rgba(56, 189, 248, 0.42);
        cursor: grab; touch-action: none;
      }
      .tx-av-stage:active { cursor: grabbing; }
      .tx-av-stage canvas { width: 100%; height: 100%; display: block; }
      .tx-av-card {
        padding: 13px 15px; background: rgba(12, 20, 36, 0.92);
        border: 1.5px solid rgba(71, 85, 105, 0.50); cursor: pointer;
        display: flex; flex-direction: column; gap: 6px;
        transition: border-color 0.15s ease, transform 0.1s ease;
      }
      .tx-av-card:hover { border-color: #38bdf8; transform: translateX(2px); }
      .tx-av-card.is-selected {
        border-color: #38bdf8; border-left: 4px solid #38bdf8;
        background: linear-gradient(125deg, rgba(2, 132, 199, 0.26), rgba(11, 19, 36, 0.96));
      }
    `;
    document.head.appendChild(st);
  }

  function replaceEmojisInNode(root) {
    if (!root || root.nodeType === 8) return;
    try {
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
        acceptNode(node) {
          const p = node.parentElement;
          if (!p) return NodeFilter.FILTER_REJECT;
          const tag = p.tagName;
          if (tag === "SCRIPT" || tag === "STYLE" || tag === "TEXTAREA" || tag === "INPUT" || tag === "CODE" || tag === "SVG") return NodeFilter.FILTER_REJECT;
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
        let lastIdx = 0, m;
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
    } catch (_) {}
  }

  let emojiQueued = false;
  function startEmojiObserver() {
    replaceEmojisInNode(document.body);
    try {
      const obs = new MutationObserver(() => {
        if (emojiQueued) return;
        emojiQueued = true;
        requestAnimationFrame(() => { emojiQueued = false; replaceEmojisInNode(document.body); });
      });
      obs.observe(document.body, { childList: true, characterData: true, subtree: true });
    } catch (_) {}
  }

  // ==================== 2. DOS NUEVOS AVATARES 3D — FIELES AL CARTEL AZUL ====================
  const AVATAR_PROFILES = {
    blue_male: {
      id: "blue_male",
      name: "AVATAR AZUL · MASCULINO",
      role: "NUEVO AVATAR // YA DISPONIBLE",
      desc: "Piel azul celeste, cabello castaño ondulado en capas, camiseta blanca manga corta, pantalón cargo gris oscuro y mochila táctica con correas."
    },
    blue_female: {
      id: "blue_female",
      name: "AVATAR AZUL · FEMENINO",
      role: "NUEVO AVATAR // YA DISPONIBLE",
      desc: "Piel azul celeste, cabello negro largo ondulado con flequillo, camiseta blanca manga corta, pantalón cargo gris oscuro con cinturón y zapatillas urbanas."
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
  function makeBlueSkinFaceTex(isFemale) {
    const k = isFemale ? "f25" : "m25";
    if (FACE_CACHE[k]) return FACE_CACHE[k];
    const c = document.createElement("canvas"); c.width = 512; c.height = 256;
    const x = c.getContext("2d");

    // Piel azul celeste fiel al cartel oficial con sombreado lateral suave
    x.fillStyle = isFemale ? "#a6d2f2" : "#9dc9ea";
    x.fillRect(0, 0, 512, 256);
    const shL = x.createLinearGradient(0, 0, 172, 0);
    shL.addColorStop(0, "rgba(56, 98, 138, 0.34)"); shL.addColorStop(1, "rgba(56, 98, 138, 0)");
    x.fillStyle = shL; x.fillRect(0, 0, 172, 256);
    const shR = x.createLinearGradient(340, 0, 512, 0);
    shR.addColorStop(0, "rgba(56, 98, 138, 0)"); shR.addColorStop(1, "rgba(56, 98, 138, 0.34)");
    x.fillStyle = shR; x.fillRect(340, 0, 512, 256);

    // Sutil rubor en mejillas
    x.fillStyle = isFemale ? "rgba(125, 168, 218, 0.34)" : "rgba(110, 154, 204, 0.22)";
    x.beginPath(); x.ellipse(196, 152, 22, 10, 0, 0, Math.PI * 2); x.fill();
    x.beginPath(); x.ellipse(316, 152, 22, 10, 0, 0, Math.PI * 2); x.fill();

    // Cejas acordes al color de cabello (castano en el chico, negro en la chica)
    x.fillStyle = isFemale ? "#111622" : "#5c3621";
    if (isFemale) {
      x.fillRect(190, 82, 46, 7); x.fillRect(276, 82, 46, 7);
    } else {
      x.fillRect(184, 79, 54, 10); x.fillRect(274, 79, 54, 10);
    }

    // Ojos grandes expresivos estilo anime-ilustracion del cartel
    [212, 300].forEach(ex => {
      const ry = isFemale ? 19 : 16;
      x.fillStyle = "#ffffff";
      x.beginPath(); x.ellipse(ex, 118, 22, ry, 0, 0, Math.PI * 2); x.fill();

      x.fillStyle = "#162033";
      x.beginPath(); x.ellipse(ex, 119, 13.5, ry - 2, 0, 0, Math.PI * 2); x.fill();
      x.fillStyle = isFemale ? "#2d3b54" : "#25344d";
      x.beginPath(); x.ellipse(ex, 123, 9.5, ry - 6, 0, 0, Math.PI * 2); x.fill();

      // Doble brillo blanco vivo
      x.fillStyle = "#ffffff";
      x.beginPath(); x.arc(ex - 5, 110, 4.6, 0, Math.PI * 2); x.fill();
      x.beginPath(); x.arc(ex + 5, 124, 2.3, 0, Math.PI * 2); x.fill();

      // Contorno superior de pestanas
      x.strokeStyle = "#0b101b"; x.lineWidth = isFemale ? 5.8 : 4.6;
      x.beginPath(); x.arc(ex, 122, 22, Math.PI * 1.10, Math.PI * 1.90); x.stroke();
    });

    // Nariz fina y sonrisa natural
    x.fillStyle = "rgba(64, 108, 150, 0.55)";
    x.fillRect(253, 132, 5, 20); x.fillRect(250, 150, 12, 3.5);
    x.strokeStyle = "#2b4d70";
    x.lineWidth = 4.2; x.lineCap = "round";
    x.beginPath(); x.moveTo(234, 184); x.quadraticCurveTo(256, isFemale ? 195 : 191, 278, 184); x.stroke();

    const tex = new THREE.CanvasTexture(c);
    FACE_CACHE[k] = tex;
    return tex;
  }

  function buildBlueAvatar3D(avatarId) {
    const isFemale = (avatarId === "blue_female");
    const root = new THREE.Group();
    root.userData._isBlueProAvatar = true;
    root.userData.avatarId = isFemale ? "blue_female" : "blue_male";

    // Paleta exacta del cartel: piel azul celeste + camiseta blanca + pantalon cargo gris oscuro
    const skinM  = new THREE.MeshStandardMaterial({ color: isFemale ? 0xa6d2f2 : 0x9dc9ea, roughness: 0.56 });
    const teeM   = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.62 });
    const teeShM = new THREE.MeshStandardMaterial({ color: 0xdbe4ee, roughness: 0.68 });
    const pantsM = new THREE.MeshStandardMaterial({ color: 0x374151, roughness: 0.78 });
    const beltM  = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.55 });
    const shoeM  = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.55 });
    const soleM  = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.50 });
    const hairM  = new THREE.MeshStandardMaterial({ color: isFemale ? 0x141926 : 0x7a4b30, roughness: 0.68 });
    const packM  = new THREE.MeshStandardMaterial({ color: 0x181f2c, roughness: 0.62 });

    // Piernas: pantalon cargo gris oscuro con bolsillos laterales + zapatillas oscuras con suela clara
    const makeLeg = (sx) => {
      const hip = new THREE.Group(); hip.position.set(sx, 0.88, 0);
      const rTop = isFemale ? 0.098 : 0.108;
      const rBot = isFemale ? 0.070 : 0.078;
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(rTop, rBot, 0.78, 12), pantsM); leg.position.y = -0.39;
      const pocket = new THREE.Mesh(new THREE.BoxGeometry(0.048, 0.15, 0.115), new THREE.MeshStandardMaterial({ color: 0x2b3442, roughness: 0.8 }));
      pocket.position.set(sx > 0 ? rTop * 0.90 : -rTop * 0.90, -0.26, 0.01);
      const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.142, 0.11, 0.27), shoeM); shoe.position.set(0, -0.80, 0.045);
      const sole = new THREE.Mesh(new THREE.BoxGeometry(0.152, 0.038, 0.285), soleM); sole.position.set(0, -0.86, 0.045);
      hip.add(leg, pocket, shoe, sole);
      return hip;
    };
    const legL = makeLeg(isFemale ? -0.12 : -0.135);
    const legR = makeLeg(isFemale ?  0.12 :  0.135);

    // Cadera y cinturon oscuro con hebilla metalica
    const pelv = new THREE.Mesh(new THREE.CylinderGeometry(isFemale ? 0.205 : 0.215, isFemale ? 0.195 : 0.205, 0.22, 12), pantsM);
    pelv.position.y = 0.88; pelv.scale.set(1.14, 1, 0.76);
    const belt = new THREE.Mesh(new THREE.CylinderGeometry(isFemale ? 0.212 : 0.224, isFemale ? 0.212 : 0.224, 0.068, 12), beltM);
    belt.position.y = 0.97; belt.scale.set(1.14, 1, 0.78);
    const buck = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.055, 0.04), new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.85, roughness: 0.25 }));
    buck.position.set(0, 0.97, 0.175);

    // Torso: camiseta blanca manga corta estilizada (con correas + mochila oscura para el chico)
    const upper = new THREE.Group(); upper.position.y = 0.97;
    const tW = isFemale ? 0.225 : 0.26;
    const torso = new THREE.Mesh(new THREE.CylinderGeometry(tW, tW * (isFemale ? 0.78 : 0.86), 0.56, 14), teeM);
    torso.position.y = 0.29; torso.scale.set(1.16, 1, 0.68);
    const collar = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.022, 8, 16), teeShM);
    collar.rotation.x = Math.PI / 2; collar.position.y = 0.57;
    upper.add(torso, collar);

    if (!isFemale) {
      // Mochila oscura con correas sobre los hombros (igual al chico del anuncio)
      const pack = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.42, 0.19), packM); pack.position.set(0, 0.32, -0.25);
      const packPkt = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.18, 0.06), new THREE.MeshStandardMaterial({ color: 0x263144, roughness: 0.7 })); packPkt.position.set(0, 0.22, -0.35);
      [-0.16, 0.16].forEach(sx => {
        const strapF = new THREE.Mesh(new THREE.BoxGeometry(0.062, 0.46, 0.03), packM); strapF.position.set(sx, 0.34, 0.175);
        const strapT = new THREE.Mesh(new THREE.BoxGeometry(0.064, 0.035, 0.38), packM); strapT.position.set(sx, 0.575, -0.01);
        upper.add(strapF, strapT);
      });
      upper.add(pack, packPkt);
    }

    // Cuello y Cabeza HD de piel azul celeste
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.082, 0.12, 10), skinM); neck.position.y = 0.62;
    const headGrp = new THREE.Group(); headGrp.position.y = 0.80;
    const faceMat = new THREE.MeshStandardMaterial({ map: makeBlueSkinFaceTex(isFemale), roughness: 0.52 });
    const headCyl = new THREE.Mesh(new THREE.CylinderGeometry(0.174, 0.152, 0.24, 18, 1, true), faceMat); headCyl.rotation.y = Math.PI;
    const cranium = new THREE.Mesh(new THREE.SphereGeometry(0.176, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.55), hairM); cranium.position.y = 0.105;
    const chin    = new THREE.Mesh(new THREE.SphereGeometry(0.150, 14, 8, 0, Math.PI * 2, Math.PI * 0.5, Math.PI * 0.5), skinM); chin.position.y = -0.10;
    // Orejas azul celeste
    [-0.172, 0.172].forEach(ex => {
      const ear = new THREE.Mesh(new THREE.SphereGeometry(0.042, 8, 8), skinM); ear.scale.set(0.55, 1.05, 0.8); ear.position.set(ex, -0.01, 0.0);
      headGrp.add(ear);
    });
    headGrp.add(headCyl, cranium, chin);

    // Cabello esculpido fiel al anuncio
    const hairCrown = new THREE.Mesh(new THREE.SphereGeometry(0.198, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.62), hairM);
    hairCrown.position.set(0, 0.118, -0.01);
    headGrp.add(hairCrown);

    if (isFemale) {
      // Cabello negro largo ondulado hasta los hombros con flequillo curvo
      const backFlow = new THREE.Mesh(new THREE.CylinderGeometry(0.190, 0.235, 0.46, 14), hairM);
      backFlow.position.set(0, -0.11, -0.10); backFlow.scale.set(1.05, 1, 0.60);
      const waveL = new THREE.Mesh(new THREE.SphereGeometry(0.105, 10, 8), hairM); waveL.position.set(-0.18, -0.16, -0.02); waveL.scale.set(0.75, 1.55, 0.85);
      const waveR = waveL.clone(); waveR.position.x = 0.18;
      const sideL = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.036, 0.34, 8), hairM); sideL.position.set(-0.158, -0.03, 0.072); sideL.rotation.z = 0.08;
      const sideR = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.036, 0.34, 8), hairM); sideR.position.set( 0.158, -0.03, 0.072); sideR.rotation.z = -0.08;
      const bangL = new THREE.Mesh(new THREE.SphereGeometry(0.095, 10, 8), hairM); bangL.scale.set(1.15, 0.55, 0.65); bangL.position.set(-0.08, 0.135, 0.145);
      const bangR = bangL.clone(); bangR.position.x = 0.08;
      headGrp.add(backFlow, waveL, waveR, sideL, sideR, bangL, bangR);
    } else {
      // Cabello castano ondulado/rizado en mechones suaves (igual al chico del anuncio)
      const backH = new THREE.Mesh(new THREE.SphereGeometry(0.198, 14, 10), hairM); backH.position.set(0, 0.03, -0.085); backH.scale.set(1.02, 1.05, 0.72);
      [[-0.12, 0.155, 0.125, 0.082], [-0.03, 0.175, 0.142, 0.088], [0.06, 0.168, 0.140, 0.085],
       [0.14, 0.145, 0.115, 0.078], [-0.15, 0.08, 0.07, 0.075], [0.15, 0.08, 0.07, 0.075],
       [-0.08, 0.21, 0.02, 0.092], [0.08, 0.21, 0.02, 0.092]].forEach(([cx, cy, cz, cr]) => {
        const curl = new THREE.Mesh(new THREE.SphereGeometry(cr, 10, 8), hairM);
        curl.position.set(cx, cy, cz); headGrp.add(curl);
      });
      headGrp.add(backH);
    }
    upper.add(neck, headGrp);

    // Brazos: manga corta blanca + brazos y manos de piel azul celeste
    const makeArm = (sx) => {
      const sh = new THREE.Group(); sh.position.set(sx, 0.50, 0);
      const sleeveCap = new THREE.Mesh(new THREE.SphereGeometry(0.082, 10, 8), teeM);
      const sleeve    = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.070, 0.19, 10), teeM); sleeve.position.y = -0.10;
      const armSkin   = new THREE.Mesh(new THREE.CylinderGeometry(0.056, 0.044, 0.38, 10), skinM); armSkin.position.y = -0.36;
      const hand      = new THREE.Mesh(new THREE.BoxGeometry(0.068, 0.080, 0.085), skinM); hand.position.y = -0.57;
      sh.add(sleeveCap, sleeve, armSkin, hand);
      return sh;
    };
    const armX = isFemale ? 0.275 : 0.315;
    const armL = makeArm(-armX), armR = makeArm(armX);
    upper.add(armL, armR);

    root.add(legL, legR, pelv, belt, buck, upper);
    root.traverse(o => { o.frustumCulled = false; });
    root.userData.parts = { legL, legR, upper, armL, armR, headGrp };
    return root;
  }

  // ==================== 3. APLICAR AVATAR AZUL AL PLAYERRIG ====================
  const AV_RT = { rigGroup: null, currentId: "", lastPos: null, hasLastPos: false, phase: 0, lastTs: performance.now() };

  function applyBlueAvatarToPlayerRig(forceRebuild) {
    if (!window.THREE) return;
    const rig = gRig();
    if (!rig) return;
    const wantId = getSelectedAvatarId();
    if (!forceRebuild && AV_RT.rigGroup && AV_RT.rigGroup.parent === rig && AV_RT.currentId === wantId) return;

    rig.children.forEach(ch => {
      if (!ch || (ch.userData && ch.userData._isBlueProAvatar)) return;
      if (ch.isLight || ch.isCamera) return;
      ch.visible = false;
      if (ch.userData) ch.userData._hiddenOldAvatar = true;
    });

    if (AV_RT.rigGroup && AV_RT.rigGroup.parent) AV_RT.rigGroup.parent.remove(AV_RT.rigGroup);
    AV_RT.rigGroup = buildBlueAvatar3D(wantId);
    AV_RT.rigGroup.rotation.y = Math.PI;
    rig.add(AV_RT.rigGroup);
    AV_RT.currentId = wantId;
  }

  function tickAvatarAnimation() {
    requestAnimationFrame(tickAvatarAnimation);
    if (!window.THREE) return;
    const now = performance.now();
    const dt = Math.min(0.05, Math.max(0.001, (now - AV_RT.lastTs) / 1000));
    AV_RT.lastTs = now;

    const st = gSt(), rig = gRig();
    if (rig && st && st.player) {
      applyBlueAvatarToPlayerRig(false);
      rig.children.forEach(ch => { if (ch && ch.userData && ch.userData._hiddenOldAvatar && ch.visible) ch.visible = false; });

      if (AV_RT.rigGroup && AV_RT.rigGroup.userData.parts) {
        const pts = AV_RT.rigGroup.userData.parts;
        if (!AV_RT.lastPos) AV_RT.lastPos = new THREE.Vector3();
        let spd = 0;
        if (AV_RT.hasLastPos) spd = Math.hypot(st.player.pos.x - AV_RT.lastPos.x, st.player.pos.z - AV_RT.lastPos.z) / Math.max(dt, 0.008);
        AV_RT.lastPos.copy(st.player.pos); AV_RT.hasLastPos = true;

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
          pts.upper.position.y = 0.97 + Math.sin(now * 0.0028) * 0.012;
        }
      }
    }
  }

  // ==================== 4. RESPALDO EN VIVO PARA OCULTAR EL ANUNCIO DEL LOBBY ====================
  function hideResidualAvatarBillboard() {
    if (!window.THREE) return;
    const st = gSt(), wg = gWorld();
    if (!st || st.mode !== "LOBBY" || !wg || !wg.traverse) return;
    wg.traverse(obj => {
      if (!obj || !obj.visible) return;
      const ud = obj.userData || {};
      const mats = obj.material ? (Array.isArray(obj.material) ? obj.material : [obj.material]) : [];
      let txt = ((obj.name || "") + " " + (ud.id || "") + " " + (ud.title || "")).toUpperCase();
      mats.forEach(m => {
        if (m && m.map && m.map.image) {
          if (m.map.image._thraxTxt) txt += " " + String(m.map.image._thraxTxt).toUpperCase();
          if (m.map.image.src) txt += " " + String(m.map.image.src).toUpperCase();
        }
      });
      if (/NUEVOS AVATARES|ESTRENO|5 DE DICIEMBRE|DBASIA|AVATARES PR/.test(txt) && !/SALON DE RECORDS|TOP RECORDS/.test(txt)) {
        let tgt = obj;
        if (obj.parent && obj.parent !== wg && obj.parent.children && obj.parent.children.length <= 20) tgt = obj.parent;
        tgt.visible = false;
      }
    });
  }

  // ==================== 5. SELECTOR 3D INTERACTIVO 360° DE AMBOS AVATARES ====================
  const PREVIEW = { renderer: null, scene: null, camera: null, pivot: null, raf: 0, rotY: 0.35, dragging: false, lastX: 0 };
  function stopAvatarPreview3D() { if (PREVIEW.raf) { cancelAnimationFrame(PREVIEW.raf); PREVIEW.raf = 0; } PREVIEW.dragging = false; }

  function mountAvatarPreview3D(stageEl, avatarId) {
    stopAvatarPreview3D();
    if (!stageEl || !window.THREE) return;
    try {
      if (!PREVIEW.renderer) {
        PREVIEW.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        PREVIEW.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        PREVIEW.scene = new THREE.Scene();
        PREVIEW.camera = new THREE.PerspectiveCamera(34, 1, 0.1, 30);
        const amb = new THREE.HemisphereLight(0xe0f2fe, 0x0f172a, 1.38);
        const key = new THREE.DirectionalLight(0xffffff, 1.35); key.position.set(2.5, 3.6, 3.2);
        const rim = new THREE.DirectionalLight(0x38bdf8, 1.15); rim.position.set(-2.8, 2.0, -2.5);
        const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.78, 0.12, 24), new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.78, roughness: 0.32 })); ped.position.y = -0.06;
        const ring = new THREE.Mesh(new THREE.TorusGeometry(0.70, 0.022, 8, 28), new THREE.MeshBasicMaterial({ color: 0x38bdf8 })); ring.rotation.x = Math.PI / 2; ring.position.y = 0.01;
        PREVIEW.pivot = new THREE.Group();
        PREVIEW.scene.add(amb, key, rim, ped, ring, PREVIEW.pivot);
      }
      while (PREVIEW.pivot.children.length) PREVIEW.pivot.remove(PREVIEW.pivot.children[0]);
      PREVIEW.pivot.add(buildBlueAvatar3D(avatarId));

      stageEl.innerHTML = ""; stageEl.appendChild(PREVIEW.renderer.domElement);
      const rw = Math.max(220, stageEl.clientWidth || 320), rh = Math.max(220, stageEl.clientHeight || 300);
      PREVIEW.renderer.setSize(rw, rh, false);
      PREVIEW.camera.aspect = rw / rh;
      PREVIEW.camera.position.set(0, 1.14, 3.30); PREVIEW.camera.lookAt(0, 0.95, 0);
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
            <div style="font-family:ui-monospace,Menlo,monospace;font-size:10px;font-weight:900;letter-spacing:0.16em;color:#38bdf8;">NUEVOS AVATARES AZULES // DISPONIBLES</div>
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
      </div>`;
    document.body.appendChild(mod);
    mod.querySelector("#btn-tx-av-close").addEventListener("click", closeAvatarModal);
  }

  function renderAvatarCards() {
    const box = document.getElementById("tx-av-cards"), stage = document.getElementById("tx-av-stage");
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
        <div style="font-size:15.5px;font-weight:900;color:#ffffff;">${av.name}</div>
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
    ensureAvatarModal(); renderAvatarCards();
    const mod = document.getElementById("modal-thrax-avatars"); if (mod) mod.classList.remove("hidden");
    const st = gSt(); if (st) st.modalOpen = true;
    try { if (document.pointerLockElement) document.exitPointerLock(); } catch (_) {}
  }

  function closeAvatarModal() {
    stopAvatarPreview3D();
    const mod = document.getElementById("modal-thrax-avatars"); if (mod) mod.classList.add("hidden");
    const st = gSt(); if (st) st.modalOpen = false;
  }

  function mountLobbyAvatarButton() {
    const dock = document.getElementById("thrax-lobby-icon-dock");
    if (dock && !document.getElementById("btn-lobby-avatar-blue")) {
      const btn = document.createElement("button");
      btn.id = "btn-lobby-avatar-blue";
      btn.type = "button";
      btn.className = "thrax-sym-btn";
      btn.style.borderRightColor = "#38bdf8";
      btn.title = "Avatares Azules (Masculino / Femenino)";
      btn.innerHTML = `<span class="tx-ico" style="width:22px;height:22px;">${ICONS.avatarSw}</span>`;
      btn.addEventListener("click", (e) => { e.stopPropagation(); openAvatarModal(); });
      dock.appendChild(btn);
    }
    document.querySelectorAll("button").forEach(b => {
      if (b.dataset.thraxBlueAvBound) return;
      const t = (b.textContent || "").trim();
      if (/Cambiar Avatar|Elegir Avatar/i.test(t)) {
        b.dataset.thraxBlueAvBound = "1";
        b.disabled = false; b.style.opacity = "1"; b.style.cursor = "pointer";
        b.addEventListener("click", (e) => { e.preventDefault(); e.stopImmediatePropagation(); openAvatarModal(); }, true);
      }
    });
  }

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
      hideResidualAvatarBillboard();
      mountLobbyAvatarButton();
    }, 320);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
