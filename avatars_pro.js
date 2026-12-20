/* ============================================================================
   THRAXDEB v33 — AVATARES 3D REALISTAS PBR (SERIE AZUL · MASCULINO & FEMENINO)
   ============================================================================ */
(function initThraxAvatarsProV33() {
  const STORAGE_KEY = "thrax_pro_avatar_gender_v33";
  const RIG_LOCAL_ROT_Y = 0;

  const E = () => window.__flakoEngine || {};
  const gSt = () => (E().getState ? E().getState() : (typeof state !== "undefined" ? state : null));
  const gRig = () => (E().getPlayerRig ? E().getPlayerRig() : (typeof playerRig !== "undefined" ? playerRig : null));

  function normGender(g) {
    return /^(f|fem|female|femenino|girl|mujer|aoi|blue_female)/i.test(String(g || "")) ? "female" : "male";
  }

  function getSavedGender() {
    try {
      const own = localStorage.getItem(STORAGE_KEY);
      if (own) return normGender(own);
      if (E().getSavedAvatarGender) return normGender(E().getSavedAvatarGender());
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k && /avatar.*gender|gender.*avatar|pro_avatar_gender/i.test(k)) {
          const v = localStorage.getItem(k);
          if (v) return normGender(v);
        }
      }
    } catch (_) {}
    return "male";
  }

  function saveGender(gender) {
    const g = normGender(gender);
    try {
      localStorage.setItem(STORAGE_KEY, g);
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k && /avatar.*gender|gender.*avatar|pro_avatar_gender/i.test(k)) localStorage.setItem(k, g);
      }
    } catch (_) {}
    return g;
  }

  function buildProAvatar3D(gender) {
    const isFemale = normGender(gender) === "female";
    if (window.ThraxBody3D && window.ThraxBody3D.buildRealisticHuman) {
      return window.ThraxBody3D.buildRealisticHuman({
        id: isFemale ? "player_blue_f" : "player_blue_m",
        name: isFemale ? "Femenino" : "Masculino",
        gender: isFemale ? "female" : "male",
        skin: isFemale ? 0xa5d4f4 : 0x99cae8,
        shirt: 0xf4f7fb,
        collarColor: 0xe2e8f0,
        pants: 0x313a48,
        hair: isFemale ? 0x131824 : 0x6f4328,
        browColor: isFemale ? "#101622" : "#512f1b",
        eyeColor: isFemale ? "#1d4ed8" : "#1e3a5f",
        shoeColor: 0x161d29,
        features: isFemale
          ? ["short_sleeve", "polo_collar", "cargo_pockets", "long_hair", "freckles"]
          : ["short_sleeve", "polo_collar", "cargo_pockets", "backpack"]
      });
    }
    return new THREE.Group();
  }

  const RT = { rigGroup: null, currentGender: "", lastPos: null, animState: {}, lastTs: performance.now() };

  function applyToRig(rig, gender) {
    try {
      if (!window.THREE || !rig) return;
      const g = normGender(gender || getSavedGender());
      rig.children.forEach(ch => {
        if (!ch || (ch.userData && ch.userData._isRealisticV33)) return;
        if (ch.isLight || ch.isCamera) return;
        ch.visible = false;
        if (ch.userData) ch.userData._hiddenByProV33 = true;
      });
      if (RT.rigGroup && RT.rigGroup.parent === rig && RT.currentGender === g) return;
      if (RT.rigGroup && RT.rigGroup.parent) RT.rigGroup.parent.remove(RT.rigGroup);

      const av = buildProAvatar3D(g);
      av.rotation.y = RIG_LOCAL_ROT_Y;
      rig.add(av);
      RT.rigGroup = av;
      RT.currentGender = g;
      RT.animState = {};
    } catch (err) { console.error("[AvatarsPro v33]", err); }
  }

  function animLoop() {
    requestAnimationFrame(animLoop);
    try {
      if (!window.THREE) return;
      const now = performance.now();
      const dt = Math.min(0.04, Math.max(0.001, (now - RT.lastTs) / 1000));
      RT.lastTs = now;
      const st = gSt(), rig = gRig();
      if (!rig) return;
      applyToRig(rig, getSavedGender());
      rig.children.forEach(ch => { if (ch && ch.userData && ch.userData._hiddenByProV33 && ch.visible) ch.visible = false; });

      if (RT.rigGroup && st && st.player && window.ThraxBody3D) {
        if (!RT.lastPos) RT.lastPos = st.player.pos.clone();
        const rawSpd = Math.hypot(st.player.pos.x - RT.lastPos.x, st.player.pos.z - RT.lastPos.z) / Math.max(dt, 0.008);
        RT.lastPos.copy(st.player.pos);
        RT.animState.speed = rawSpd;
        RT.animState.inAir = !!(st.player.vy && Math.abs(st.player.vy) > 0.6 && st.player.pos.y > 0.15);
        RT.animState.baseY = 0;
        window.ThraxBody3D.animateHuman(RT.rigGroup, RT.animState, dt, now * 0.001);
      }
    } catch (_) {}
  }

  const PREV = { renderer: null, scene: null, camera: null, pivot: null, raf: 0, rotY: 0.25, zoom: false, dragging: false, lastX: 0 };
  function stopPreview() { if (PREV.raf) { cancelAnimationFrame(PREV.raf); PREV.raf = 0; } PREV.dragging = false; }

  function injectModalStyles() {
    if (document.getElementById("thrax-avpro-v33-css")) return;
    const st = document.createElement("style"); st.id = "thrax-avpro-v33-css";
    st.textContent = `
      #modal-thrax-avpro { position:fixed; inset:0; z-index:175; background:rgba(4,8,18,0.88); backdrop-filter:blur(10px); display:flex; align-items:center; justify-content:center; padding:14px; user-select:none; color:#f8fafc; font-family:"Inter",system-ui,sans-serif; }
      #modal-thrax-avpro.hidden { display:none !important; }
      .avp-shell { width:100%; max-width:820px; max-height:92vh; overflow:hidden; display:flex; flex-direction:column; background:linear-gradient(180deg,#0b1326,#060a14); border:1.5px solid rgba(56,189,248,0.65); box-shadow:0 28px 72px rgba(0,0,0,0.88); }
      .avp-grid { display:grid; grid-template-columns:minmax(250px,1.15fr) minmax(240px,1fr); gap:16px; padding:16px; overflow-y:auto; }
      @media (max-width:700px) { .avp-grid { grid-template-columns:1fr; } }
      .avp-stage { position:relative; height:320px; overflow:hidden; background:radial-gradient(circle at 50% 45%,rgba(125,211,252,0.22),rgba(6,11,22,0.96) 72%); border:1px solid rgba(56,189,248,0.42); cursor:grab; touch-action:none; }
      .avp-stage:active { cursor:grabbing; }
      .avp-stage canvas { width:100%; height:100%; display:block; }
      .avp-card { padding:14px 16px; background:rgba(12,20,36,0.92); border:1.5px solid rgba(71,85,105,0.55); cursor:pointer; display:flex; flex-direction:column; gap:6px; transition:border-color 0.15s ease; }
      .avp-card.is-male.is-sel { border-color:#38bdf8; border-left:4px solid #38bdf8; background:linear-gradient(125deg,rgba(2,132,199,0.26),rgba(11,19,36,0.96)); }
      .avp-card.is-female.is-sel { border-color:#f472b6; border-left:4px solid #f472b6; background:linear-gradient(125deg,rgba(219,39,119,0.22),rgba(11,19,36,0.96)); }
    `;
    document.head.appendChild(st);
  }

  function mountPreview3D(stageEl, gender) {
    stopPreview();
    if (!stageEl || !window.THREE) return;
    try {
      if (!PREV.renderer) {
        PREV.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        PREV.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        PREV.scene = new THREE.Scene();
        PREV.camera = new THREE.PerspectiveCamera(34, 1, 0.1, 30);
        const amb = new THREE.HemisphereLight(0xf0f9ff, 0x1e293b, 1.25);
        const key = new THREE.DirectionalLight(0xffffff, 1.45); key.position.set(2.4, 3.8, 3.8);
        const rim = new THREE.DirectionalLight(0x38bdf8, 1.25); rim.position.set(-2.8, 2.2, -2.5);
        const fill = new THREE.DirectionalLight(0xfde68a, 0.45); fill.position.set(-2.2, 1.5, 2.6);
        const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.80, 0.12, 28), new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.80, roughness: 0.30 })); ped.position.y = -0.06;
        const ring = new THREE.Mesh(new THREE.TorusGeometry(0.72, 0.020, 8, 32), new THREE.MeshBasicMaterial({ color: 0x38bdf8 })); ring.rotation.x = Math.PI / 2; ring.position.y = 0.01;
        PREV.pivot = new THREE.Group();
        PREV.scene.add(amb, key, rim, fill, ped, ring, PREV.pivot);
      }
      while (PREV.pivot.children.length) PREV.pivot.remove(PREV.pivot.children[0]);
      PREV.pivot.add(buildProAvatar3D(gender));
      stageEl.innerHTML = ""; stageEl.appendChild(PREV.renderer.domElement);
      const rw = Math.max(220, stageEl.clientWidth || 340), rh = Math.max(220, stageEl.clientHeight || 320);
      PREV.renderer.setSize(rw, rh, false); PREV.camera.aspect = rw / rh; PREV.camera.updateProjectionMatrix();

      stageEl.onmousedown = (e) => { e.preventDefault(); PREV.dragging = true; PREV.lastX = e.clientX; };
      stageEl.onmousemove = (e) => { if (!PREV.dragging) return; PREV.rotY += (e.clientX - PREV.lastX) * 0.014; PREV.lastX = e.clientX; };
      stageEl.onmouseup = () => { PREV.dragging = false; };
      stageEl.onmouseleave = () => { PREV.dragging = false; };
      stageEl.ontouchstart = (e) => { if (e.touches[0]) { PREV.dragging = true; PREV.lastX = e.touches[0].clientX; } };
      stageEl.ontouchmove = (e) => { if (PREV.dragging && e.touches[0]) { e.preventDefault(); PREV.rotY += (e.touches[0].clientX - PREV.lastX) * 0.014; PREV.lastX = e.touches[0].clientX; } };
      stageEl.ontouchend = () => { PREV.dragging = false; };

      const loop = () => {
        const mod = document.getElementById("modal-thrax-avpro");
        if (!mod || mod.classList.contains("hidden")) { stopPreview(); return; }
        if (!PREV.dragging) PREV.rotY += 0.006;
        PREV.pivot.rotation.y = PREV.rotY;
        const wantY = PREV.zoom ? 1.66 : 1.12, wantZ = PREV.zoom ? 1.48 : 3.25, lookY = PREV.zoom ? 1.62 : 0.96;
        PREV.camera.position.set(0, PREV.camera.position.y + (wantY - PREV.camera.position.y) * 0.14, PREV.camera.position.z + (wantZ - PREV.camera.position.z) * 0.14);
        PREV.camera.lookAt(0, lookY, 0);
        PREV.renderer.render(PREV.scene, PREV.camera);
        PREV.raf = requestAnimationFrame(loop);
      };
      PREV.camera.position.set(0, PREV.zoom ? 1.66 : 1.12, PREV.zoom ? 1.48 : 3.25);
      PREV.raf = requestAnimationFrame(loop);
    } catch (_) {}
  }

  function ensureModalDOM() {
    if (document.getElementById("modal-thrax-avpro")) return;
    injectModalStyles();
    const mod = document.createElement("div"); mod.id = "modal-thrax-avpro"; mod.className = "hidden";
    mod.innerHTML = `<div class="avp-shell">
      <div style="padding:14px 18px;background:#070c18;border-bottom:1px solid rgba(148,163,184,0.18);display:flex;align-items:center;justify-content:space-between;gap:10px;">
        <div>
          <div style="font-family:ui-monospace,Menlo,monospace;font-size:10px;font-weight:900;letter-spacing:0.16em;color:#38bdf8;">SERIE AZUL // REALISMO 3D PBR</div>
          <h2 style="margin:2px 0 0;font-size:17px;font-weight:900;color:#ffffff;">SELECCIÓN DE AVATAR 3D</h2>
        </div>
        <button id="btn-avp-close" type="button" style="padding:7px 16px;border:none;background:linear-gradient(95deg,#0284c7,#38bdf8);color:#060a14;font-family:ui-monospace,Menlo,monospace;font-size:11px;font-weight:900;cursor:pointer;">CONFIRMAR</button>
      </div>
      <div class="avp-grid">
        <div>
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:6px;">
            <span style="font-family:ui-monospace,Menlo,monospace;font-size:10px;color:#94a3b8;">ARRASTRA PARA GIRAR 360°</span>
            <button id="btn-avp-zoom" type="button" style="padding:3px 9px;background:#0f172a;border:1px solid rgba(56,189,248,0.6);color:#7dd3fc;font-family:ui-monospace,Menlo,monospace;font-size:10px;font-weight:800;cursor:pointer;">VER ROSTRO</button>
          </div>
          <div id="avp-stage" class="avp-stage"></div>
        </div>
        <div id="avp-cards" style="display:flex;flex-direction:column;justify-content:center;gap:12px;"></div>
      </div>
    </div>`;
    document.body.appendChild(mod);
    mod.querySelector("#btn-avp-close").addEventListener("click", closeSelector);
    mod.querySelector("#btn-avp-zoom").addEventListener("click", (e) => {
      e.stopPropagation(); PREV.zoom = !PREV.zoom;
      e.currentTarget.textContent = PREV.zoom ? "CUERPO COMPLETO" : "VER ROSTRO";
    });
  }

  function renderModalCards() {
    const box = document.getElementById("avp-cards"), stage = document.getElementById("avp-stage");
    if (!box) return;
    const cur = getSavedGender();
    const list = [
      { id: "male", cls: "is-male", badge: "#38bdf8", title: "MASCULINO", sub: "ANATOMÍA 3D PBR", desc: "Cuerpo atlético esculpido, piel azul celeste realista, cabello castaño ondulado en mechones, polo blanco con textura de tela, mochila táctica y pantalón cargo." },
      { id: "female", cls: "is-female", badge: "#f472b6", title: "FEMENINO", sub: "ANATOMÍA 3D PBR", desc: "Silueta estilizada esculpida, piel azul celeste con pecas suaves, melena negra larga fluida con flequillo abierto, polo blanco entallado y pantalón cargo." }
    ];
    box.innerHTML = "";
    list.forEach(item => {
      const sel = item.id === cur;
      const c = document.createElement("div"); c.className = "avp-card " + item.cls + (sel ? " is-sel" : "");
      c.innerHTML = `<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
        <span style="font-family:ui-monospace,Menlo,monospace;font-size:9.5px;font-weight:900;letter-spacing:0.12em;color:${item.badge};">${item.sub}</span>
        <span style="font-family:ui-monospace,Menlo,monospace;font-size:10px;font-weight:900;color:${sel ? "#4ade80" : "#94a3b8"};">${sel ? "EQUIPADO" : "ELEGIR"}</span>
      </div>
      <div style="font-size:17px;font-weight:900;color:#ffffff;">${item.title}</div>
      <div style="font-size:11.5px;color:#cbd5e1;line-height:1.45;">${item.desc}</div>`;
      c.addEventListener("click", () => {
        setGender(item.id);
        if (E().playClick) E().playClick();
        if (E().showToast) E().showToast("Avatar equipado: " + item.title, 2000);
        renderModalCards();
      });
      box.appendChild(c);
    });
    if (stage) setTimeout(() => mountPreview3D(stage, cur), 15);
  }

  function setGender(gender) { const g = saveGender(gender); const rig = gRig(); if (rig) applyToRig(rig, g); }
  function openSelector() {
    ensureModalDOM(); PREV.zoom = false;
    const zBtn = document.getElementById("btn-avp-zoom"); if (zBtn) zBtn.textContent = "VER ROSTRO";
    renderModalCards();
    const mod = document.getElementById("modal-thrax-avpro"); if (mod) mod.classList.remove("hidden");
    const st = gSt(); if (st) st.modalOpen = true;
    try { if (document.pointerLockElement) document.exitPointerLock(); } catch (_) {}
  }
  function closeSelector() {
    stopPreview();
    const mod = document.getElementById("modal-thrax-avpro"); if (mod) mod.classList.add("hidden");
    const st = gSt(); if (st) st.modalOpen = false;
  }

  function mountLobbyAndSettingsHooks() {
    try {
      const dock = document.getElementById("thrax-lobby-icon-dock");
      if (dock && !document.getElementById("btn-lobby-avpro")) {
        const btn = document.createElement("button");
        btn.id = "btn-lobby-avpro"; btn.type = "button"; btn.className = "thrax-sym-btn";
        btn.style.borderRightColor = "#38bdf8"; btn.title = "Avatares 3D (Masculino / Femenino)";
        btn.innerHTML = `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" stroke-width="2" stroke-linecap="square"><polygon points="8.5,4 12,6 12,9.5 8.5,11.5 5,9.5 5,6" fill="rgba(155,203,232,0.34)"/><path d="M3.5 19v-2l2.5-2h5l2.5 2v2"/><polygon points="16.5,5 19.5,6.8 19.5,10 16.5,11.6 13.5,10 13.5,6.8" fill="rgba(244,114,182,0.28)" stroke="#f472b6"/><path d="M14.5 15h4l2 1.8v2.2" stroke="#f472b6"/></svg>`;
        btn.addEventListener("click", (e) => { e.stopPropagation(); openSelector(); });
        dock.appendChild(btn);
      }
      document.querySelectorAll("button").forEach(b => {
        if (b.dataset.thraxAvProBound) return;
        const t = (b.textContent || "").trim();
        if (/Cambiar Avatar|Elegir Avatar/i.test(t)) {
          b.dataset.thraxAvProBound = "1"; b.disabled = false; b.style.opacity = "1"; b.style.cursor = "pointer";
          b.addEventListener("click", (e) => { e.preventDefault(); e.stopImmediatePropagation(); openSelector(); }, true);
        }
      });
    } catch (_) {}
  }

  window.ThraxAvatarsPro = { getSavedGender, setGender, buildProAvatar3D, applyToRig, openSelector };
  window.ThraxAvatars = { getSelectedAvatarId: getSavedGender, setSelectedAvatarId: setGender, buildAvatar3D: (g) => buildProAvatar3D(g || getSavedGender()), openAvatarModal: openSelector };

  function boot() { mountLobbyAndSettingsHooks(); setInterval(mountLobbyAndSettingsHooks, 350); animLoop(); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
