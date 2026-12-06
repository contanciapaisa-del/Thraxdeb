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

    const WEAPON_SPRITE_CACHE = {};
  function drawWeaponPixelArt(w) {
    const key = w.id + "_" + (w.col || "");
    if (WEAPON_SPRITE_CACHE[key]) return WEAPON_SPRITE_CACHE[key];
    const c = document.createElement("canvas");
    c.width = 76; c.height = 30;
    const x = c.getContext("2d");
    x.imageSmoothingEnabled = false;
    const px = (gx, gy, gw, gh, col) => { x.fillStyle = col; x.fillRect(gx, gy, gw, gh); };

    const acc = w.col || "#38bdf8";
    const id = w.id || "";
    const cls = w.cls || "rifle";

    if (cls === "melee") {
      // Espada / Katana tactica de tienda con filo luminoso
      px(6, 14, 15, 4, "#090d16"); px(7, 15, 13, 2, "#334155");
      px(20, 10, 4, 12, "#090d16"); px(21, 11, 2, 10, acc);
      px(24, 13, 44, 5, "#090d16"); px(24, 14, 42, 3, "#cbd5e1");
      px(24, 14, 43, 1, acc); px(66, 15, 5, 2, "#f8fafc");
    } else if (cls === "sniper") {
      // Francotirador largo con mira telescopica y freno de boca
      px(3, 13, 14, 6, "#090d16"); px(4, 14, 12, 4, "#1e293b");
      px(16, 11, 26, 7, "#090d16"); px(17, 12, 24, 5, "#1f2937"); px(18, 12, 22, 2, "#475569");
      px(22, 6, 17, 4, "#090d16"); px(23, 7, 15, 2, "#334155"); px(37, 7, 2, 2, acc);
      px(42, 12, 28, 3, "#090d16"); px(42, 13, 26, 1, "#94a3b8"); px(68, 11, 5, 5, acc);
      px(26, 18, 8, 7, "#090d16"); px(27, 18, 6, 6, acc);
      px(18, 18, 5, 8, "#090d16"); px(19, 18, 3, 7, "#334155");
    } else if (cls === "launcher") {
      // Lanzador pesado / Canon de energia o plasma
      px(6, 10, 52, 10, "#090d16"); px(7, 11, 50, 8, "#334155"); px(8, 11, 48, 2, "#64748b");
      px(22, 9, 14, 12, "#1e293b"); px(25, 12, 8, 6, acc);
      px(58, 9, 12, 12, "#090d16"); px(59, 10, 10, 10, acc);
      px(18, 20, 6, 7, "#090d16"); px(19, 20, 4, 6, "#1e293b");
    } else if (cls === "minigun") {
      // Minigun rotativa multicanon
      px(8, 10, 26, 11, "#090d16"); px(9, 11, 24, 9, "#1e293b"); px(12, 7, 16, 3, "#475569");
      px(34, 10, 36, 9, "#090d16");
      px(34, 11, 35, 2, "#94a3b8"); px(34, 14, 35, 2, "#64748b"); px(34, 17, 35, 2, "#94a3b8");
      px(54, 10, 4, 9, acc); px(16, 20, 12, 8, "#090d16"); px(17, 21, 10, 6, acc);
    } else if (id === "std_pistol" || id === "deagle" || cls === "pistol") {
      const isDeag = id === "deagle";
      const sDark = isDeag ? "#475569" : "#18181b";
      const sMid  = isDeag ? "#cbd5e1" : "#334155";
      const sHi   = isDeag ? "#f8fafc" : "#64748b";
      // Corredera y canon
      px(20, 7, isDeag ? 36 : 30, 8, "#090d16");
      px(21, 8, isDeag ? 34 : 28, 6, sDark);
      px(22, 8, isDeag ? 32 : 26, 2, sHi);
      px(22, 10, isDeag ? 31 : 25, 3, sMid);
      if (isDeag) { px(50, 9, 7, 4, "#eab308"); px(44, 8, 2, 5, "#0f172a"); }
      else { px(25, 9, 1, 4, "#0f172a"); px(27, 9, 1, 4, "#0f172a"); px(29, 9, 1, 4, "#0f172a"); }
      // Mira frontal brillante + riel tactico
      px(isDeag ? 52 : 47, 6, 2, 2, acc);
      px(36, 14, isDeag ? 14 : 11, 2, "#1e293b");
      // Empunadura y gatillo
      px(21, 15, 9, 12, "#090d16");
      px(22, 15, 7, 11, "#1e293b");
      px(23, 17, 5, 7, isDeag ? "#0f172a" : "#334155");
      px(20, 23, 8, 4, "#1e293b");
      px(29, 15, 7, 5, "#090d16");
      px(30, 16, 5, 3, "#0b1120");
      px(32, 16, 2, 2, "#94a3b8");
      px(34, 10, 8, 2, acc);
    } else if (id === "spas12" || cls === "shotgun") {
      // Culata plegable con gancho + cajon
      px(4, 12, 15, 4, "#090d16"); px(5, 13, 13, 2, "#475569");
      px(5, 10, 4, 3, "#64748b");
      px(17, 10, 22, 9, "#090d16");
      px(18, 11, 20, 7, "#1e293b");
      px(19, 11, 18, 2, "#475569");
      // Empunadura + gatillo
      px(19, 19, 6, 8, "#090d16"); px(20, 19, 4, 7, "#334155");
      px(25, 19, 6, 4, "#090d16"); px(26, 20, 4, 2, "#0b1120");
      // Canon superior perforado + tubo inferior + guardamanos rojo tactico
      px(38, 10, 32, 4, "#090d16"); px(39, 11, 30, 2, "#64748b");
      for (let i = 41; i < 64; i += 4) px(i, 11, 2, 1, "#0f172a");
      px(38, 14, 27, 4, "#090d16"); px(39, 15, 25, 2, "#334155");
      px(42, 14, 14, 5, "#7f1d1d"); px(43, 15, 12, 3, acc);
      px(66, 9, 2, 2, "#f8fafc");
    } else if (id === "ak103") {
      // Culata polimero negra + cajon AK
      px(4, 13, 15, 7, "#090d16"); px(5, 14, 13, 5, "#1e293b"); px(6, 14, 11, 2, "#334155");
      px(18, 11, 22, 8, "#090d16"); px(19, 12, 20, 6, "#1f2937"); px(20, 12, 18, 2, "#475569");
      // Guardamanos + tubo de gases + canon + freno de boca
      px(40, 11, 14, 6, "#090d16"); px(41, 12, 12, 4, "#78350f"); px(42, 12, 10, 2, acc);
      px(40, 10, 15, 2, "#475569");
      px(54, 12, 17, 3, "#090d16"); px(54, 13, 15, 1, "#94a3b8");
      px(65, 9, 2, 4, "#334155"); px(69, 12, 3, 3, "#64748b");
      // Cargador curvo caracteristico + empunadura
      px(23, 19, 5, 8, "#090d16"); px(24, 19, 3, 7, "#334155");
      px(35, 19, 6, 6, "#090d16"); px(36, 19, 4, 5, "#451a03");
      px(37, 24, 6, 4, "#090d16"); px(38, 24, 4, 3, acc);
    } else if (id === "scarh") {
      // Culata tactica SCAR + receptor monolitico dorado/arena
      px(4, 12, 16, 8, "#090d16"); px(5, 13, 14, 6, "#713f12"); px(6, 13, 12, 2, "#ca8a04");
      px(19, 9, 34, 9, "#090d16"); px(20, 10, 32, 7, "#a16207"); px(21, 10, 30, 2, acc);
      px(20, 14, 32, 3, "#1e293b");
      // Riel superior + mira holografica
      px(22, 8, 28, 1, "#334155");
      px(27, 5, 10, 4, "#090d16"); px(28, 6, 8, 2, "#1e293b"); px(31, 6, 2, 2, "#38bdf8");
      // Canon + supresor tactico
      px(53, 11, 18, 4, "#090d16"); px(53, 12, 16, 2, "#475569"); px(66, 11, 5, 4, "#1e293b");
      // Cargador recto 7.62 + empunadura
      px(24, 18, 5, 8, "#090d16"); px(25, 18, 3, 7, "#1e293b");
      px(35, 18, 7, 9, "#090d16"); px(36, 18, 5, 8, "#854d0e"); px(37, 19, 3, 6, acc);
    } else {
      // Metralleta Tactica Pro (std_smg / LMG)
      px(5, 12, 14, 6, "#090d16"); px(6, 13, 12, 4, "#1e293b"); px(7, 13, 10, 1, "#475569");
      px(18, 9, 33, 9, "#090d16"); px(19, 10, 31, 7, "#1e293b"); px(20, 10, 29, 2, "#475569");
      px(22, 13, 25, 2, acc);
      // Mira holografica cian + riel
      px(27, 5, 9, 4, "#090d16"); px(28, 6, 7, 2, "#334155"); px(31, 6, 2, 2, acc);
      // Canon tactico con perforaciones
      px(51, 11, 19, 4, "#090d16"); px(51, 12, 17, 2, "#64748b"); px(66, 11, 4, 4, "#334155");
      // Empunadura + cargador extendido
      px(23, 18, 5, 8, "#090d16"); px(24, 18, 3, 7, "#334155");
      px(35, 18, 8, 9, "#090d16"); px(36, 18, 6, 8, "#0f172a"); px(37, 19, 4, 6, acc);
    }

    const url = c.toDataURL("image/png");
    WEAPON_SPRITE_CACHE[key] = url;
    return url;
  }

  // Visor Fisico 3D de Inspeccion de Cerca (solo activo mientras el modal esta abierto)
  const INSP = {
    renderer: null,
    scene: null,
    camera: null,
    pivot: null,
    raf: 0,
    rotY: 0.55,
    rotX: 0.14,
    zoomed: false,
    dragging: false,
    lastX: 0,
    lastY: 0,
    weaponId: null
  };

  function stopInspector3D() {
    if (INSP.raf) { cancelAnimationFrame(INSP.raf); INSP.raf = 0; }
    INSP.dragging = false;
  }

  function mountInspector3D(stageEl, w) {
    stopInspector3D();
    if (!stageEl || !w) return;
    INSP.weaponId = w.id;

    if (!window.THREE || !window.ThraxWeapons3D || !window.ThraxWeapons3D.buildWeapon3D) {
      stageEl.innerHTML = `<div class="w-full h-full flex items-center justify-center p-4"><img src="${drawWeaponPixelArt(w)}" class="thrax-px-img w-64 h-28" alt="${w.name}" /></div>`;
      return;
    }

    try {
      if (!INSP.renderer) {
        INSP.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        INSP.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        INSP.scene = new THREE.Scene();
        INSP.camera = new THREE.PerspectiveCamera(34, 16 / 9, 0.05, 30);
        const amb = new THREE.HemisphereLight(0xe0f2fe, 0x0f172a, 1.35);
        const key = new THREE.DirectionalLight(0xffffff, 1.45); key.position.set(2.5, 3.0, 3.2);
        const rim = new THREE.DirectionalLight(0x38bdf8, 1.15); rim.position.set(-3.0, 1.4, -2.5);
        const warm = new THREE.PointLight(0xf97316, 1.0, 10); warm.position.set(1.8, -1.0, 2.0);
        INSP.scene.add(amb, key, rim, warm);
        INSP.pivot = new THREE.Group();
        INSP.scene.add(INSP.pivot);
      }

      while (INSP.pivot.children.length) INSP.pivot.remove(INSP.pivot.children[0]);
      const model = window.ThraxWeapons3D.buildWeapon3D(w.cls, w.id, w.col);
      // Centrar y escalar el arma para vista cercana espectacular
      model.traverse(o => { if (o && o.userData && o.userData.isLaser) o.visible = false; });
      const box = new THREE.Box3().setFromObject(model);
      const center = box.getCenter(new THREE.Vector3());
      const size = box.getSize(new THREE.Vector3());
      const maxDim = Math.max(size.x, size.y, size.z, 0.35);
      const targetScale = 1.78 / maxDim;
      model.position.sub(center);
      const holder = new THREE.Group();
      holder.add(model);
      holder.scale.setScalar(targetScale);
      holder.rotation.y = Math.PI / 2; // Mostrar perfil lateral nitido
      INSP.pivot.add(holder);

      stageEl.innerHTML = "";
      stageEl.appendChild(INSP.renderer.domElement);

      const resize = () => {
        const rw = Math.max(180, stageEl.clientWidth || 340);
        const rh = Math.max(140, stageEl.clientHeight || 185);
        INSP.renderer.setSize(rw, rh, false);
        INSP.camera.aspect = rw / rh;
        INSP.camera.updateProjectionMatrix();
      };
      resize();

      const startDrag = (cx, cy) => { INSP.dragging = true; INSP.lastX = cx; INSP.lastY = cy; };
      const moveDrag  = (cx, cy) => {
        if (!INSP.dragging) return;
        INSP.rotY += (cx - INSP.lastX) * 0.012;
        INSP.rotX = Math.max(-0.75, Math.min(0.75, INSP.rotX + (cy - INSP.lastY) * 0.009));
        INSP.lastX = cx; INSP.lastY = cy;
      };
      const endDrag = () => { INSP.dragging = false; };

      stageEl.onmousedown = (e) => { e.preventDefault(); startDrag(e.clientX, e.clientY); };
      stageEl.onmousemove = (e) => moveDrag(e.clientX, e.clientY);
      stageEl.onmouseup   = endDrag;
      stageEl.onmouseleave = endDrag;
      stageEl.ontouchstart = (e) => { if (e.touches[0]) startDrag(e.touches[0].clientX, e.touches[0].clientY); };
      stageEl.ontouchmove  = (e) => { if (e.touches[0]) { e.preventDefault(); moveDrag(e.touches[0].clientX, e.touches[0].clientY); } };
      stageEl.ontouchend   = endDrag;

      const loop = () => {
        const mod = document.getElementById("modal-thrax-armamento");
        if (!mod || mod.classList.contains("hidden")) { stopInspector3D(); return; }
        if (!INSP.dragging) INSP.rotY += 0.0075;
        INSP.pivot.rotation.set(INSP.rotX, INSP.rotY, 0);
        const wantZ = INSP.zoomed ? 1.72 : 2.52;
        INSP.camera.position.set(0, 0.08, INSP.camera.position.z + (wantZ - INSP.camera.position.z) * 0.14);
        INSP.camera.lookAt(0, 0, 0);
        INSP.renderer.render(INSP.scene, INSP.camera);
        INSP.raf = requestAnimationFrame(loop);
      };
      INSP.camera.position.set(0, 0.08, INSP.zoomed ? 1.72 : 2.52);
      INSP.raf = requestAnimationFrame(loop);
    } catch (_) {
      stageEl.innerHTML = `<div class="w-full h-full flex items-center justify-center p-4"><img src="${drawWeaponPixelArt(w)}" class="thrax-px-img w-64 h-28" alt="${w.name}" /></div>`;
    }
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

  function toCssCol(c, fb) {
    if (typeof c === "number") return "#" + c.toString(16).padStart(6, "0");
    if (typeof c === "string" && c.trim()) return c.trim();
    return fb || "#f59e0b";
  }

  function inferShopWeaponClass(it) {
    const raw = ((it.cls || it.type || it.category || it.kind || "") + " " + (it.id || "") + " " + (it.name || "")).toLowerCase();
    if (it.melee || /melee|espada|katana|sable|cuchillo|hacha|blade|sword|taka/.test(raw)) return "melee";
    if (/pistol|revolver|deagle|glock|usp|sidearm|secundaria/.test(raw)) return "pistol";
    if (/shotgun|escopeta|spas|aa12|ksg/.test(raw)) return "shotgun";
    if (/sniper|franco|awp|barrett|svd|cheytac|rail/.test(raw)) return "sniper";
    if (/launcher|rpg|plasma|laser|cohete|granada|canon|cañón|bazooka|blaster/.test(raw)) return "launcher";
    if (/minigun|gatling|rotat|vulcan/.test(raw)) return "minigun";
    if (/lmg|metralleta|ametralladora|m249|pkm|smg|vector|mp5/.test(raw)) return "lmg";
    return "rifle";
  }

  function isNonWeaponShopItem(it) {
    const raw = ((it.id || "") + " " + (it.name || "") + " " + (it.type || "") + " " + (it.category || "")).toLowerCase();
    return /night_visor|visor|gafas|skin|avatar|sombrero|hat|cape|aura|emote|pet|mascota|inj_|inyecc|botiquin|medkit|chaleco|armor|shield_pack/.test(raw);
  }

  function getAllOwnedShopIds() {
    const owned = new Set();
    const harvest = (val) => {
      if (!val) return;
      if (typeof val === "string") { owned.add(val); return; }
      if (Array.isArray(val)) {
        val.forEach(v => {
          if (typeof v === "string") owned.add(v);
          else if (v && typeof v === "object" && (v.id || v.weaponId)) owned.add(v.id || v.weaponId);
        });
        return;
      }
      if (typeof val === "object") {
        ["ownedWeapons", "owned", "weapons", "items", "purchased", "unlockedWeapons", "unlocked", "inventory", "shopWeapons", "takaWeapons"].forEach(k => {
          if (val[k]) harvest(val[k]);
        });
        ["equippedWeapon", "equippedShopWeapon", "activeShopWeapon", "selectedWeapon"].forEach(k => {
          if (typeof val[k] === "string" && val[k]) owned.add(val[k]);
        });
        // Mapa booleano tipo { weapon_id: true }
        Object.keys(val).forEach(k => {
          if (val[k] === true && k !== "hasNightVisor" && k !== "giftClaimed") owned.add(k);
        });
      }
    };

    harvest(readBank());
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (!k || k === STORE_KEY || k === "thrax_inbox_rewards_v2" || k === "beedrhokp_unlocked_ch_v1") continue;
        if (/flako|thrax|shop|weapon|arsenal|taka|inv|arm/i.test(k)) {
          try { harvest(JSON.parse(localStorage.getItem(k))); } catch (_) {}
        }
      }
    } catch (_) {}
    return owned;
  }

  function collectOwnedShopWeapons() {
    const ownedIds = getAllOwnedShopIds();
    const baseIds = new Set(PRIMARY_CATALOG.concat(SECONDARY_CATALOG).map(w => w.id));
    const rawCatalog = [];

    if (Array.isArray(window.__thraxShopCatalogs)) {
      window.__thraxShopCatalogs.forEach(it => { if (it && typeof it === "object") rawCatalog.push(it); });
    }
    if (window.FlakoShopCombat && Array.isArray(window.FlakoShopCombat.CATALOG)) {
      window.FlakoShopCombat.CATALOG.forEach(it => rawCatalog.push(it));
    }
    if (window.FlakoEconomy && Array.isArray(window.FlakoEconomy.CATALOG)) {
      window.FlakoEconomy.CATALOG.forEach(it => rawCatalog.push(it));
    }

    const seen = new Set();
    const out = [];
    rawCatalog.forEach(it => {
      const id = it.id || it.weaponId || it.key;
      if (!id || seen.has(id) || baseIds.has(id)) return;
      if (!ownedIds.has(id)) return;
      if (isNonWeaponShopItem(it)) return;
      seen.add(id);

      const cls = inferShopWeaponClass(it);
      const isMelee = cls === "melee";
      const dmg = Number(it.damage || it.dmg || (cls === "sniper" ? 135 : (cls === "launcher" ? 150 : (isMelee ? 85 : 52)))) || 50;
      const cd  = Number(it.cooldown || it.cd || (cls === "sniper" ? 0.62 : (cls === "shotgun" ? 0.42 : (cls === "launcher" ? 0.70 : (isMelee ? 0.34 : 0.12))))) || 0.14;
      const mag = Number(it.magSize || it.mag || (cls === "pistol" ? 12 : (cls === "sniper" ? 6 : (cls === "shotgun" ? 8 : (cls === "launcher" ? 4 : (isMelee ? 999 : 32)))))) || 30;
      const pellets = Number(it.pellets || (cls === "shotgun" ? 6 : 1)) || 1;
      const range = Number(it.range || (isMelee ? 4.2 : (cls === "shotgun" ? 30 : (cls === "sniper" ? 90 : 68)))) || 65;
      const col = toCssCol(it.css || it.color || it.col || it.accent, "#f59e0b");

      out.push({
        id,
        name: it.name || it.title || id,
        cls,
        cal: it.cal || (isMelee ? "Cuerpo a cuerpo" : (it.tag || "Tienda Oficial")),
        dmg, cd, mag,
        mags: Number(it.mags || 5) || 5,
        spread: Number(it.spread != null ? it.spread : (cls === "shotgun" ? 0.08 : (cls === "sniper" ? 0.005 : 0.018))),
        pellets, range, col,
        recoil: Number(it.recoil || (cls === "sniper" ? 0.24 : 0.13)),
        blast: Number(it.blast || (cls === "launcher" ? 5.6 : 0)) || 0,
        pierce: !!(it.pierce || cls === "sniper"),
        melee: isMelee,
        fromShop: true,
        baseOwned: true,
        desc: it.desc || it.description || "Arma adquirida en la Tienda Oficial. Permanente en tu inventario."
      });
    });

    // Respaldo: si hay un ID comprado que no estaba en rawCatalog, mostrarlo igual para nunca perderlo
    ownedIds.forEach(id => {
      if (!id || seen.has(id) || baseIds.has(id)) return;
      if (isNonWeaponShopItem({ id })) return;
      if (/^(true|false|\d+)$/i.test(id)) return;
      if (id.length < 3 || id.length > 42) return;
      // Evitar claves que claramente no son armas (como escenarios o logros)
      if (/^(terror|lobby|shop|menu|beedrhokp|cap|ach_|logro|badge|gift_|mail_)/i.test(id)) return;
      // Solo agregar respaldo si existe evidencia de que proviene de ownedWeapons del banco
      const bankOwned = readBank().ownedWeapons || [];
      if (!Array.isArray(bankOwned) || !bankOwned.includes(id)) return;
      seen.add(id);
      const cls = inferShopWeaponClass({ id });
      const pretty = id.replace(/[_-]+/g, " ").replace(/\w/g, m => m.toUpperCase());
      out.push({
        id, name: pretty, cls, cal: "Tienda Oficial",
        dmg: cls === "sniper" ? 130 : (cls === "launcher" ? 145 : 54),
        cd: cls === "sniper" ? 0.62 : 0.13, mag: 30, mags: 5, spread: 0.02, pellets: 1,
        range: cls === "melee" ? 4.2 : 68, col: "#f59e0b", recoil: 0.13,
        blast: cls === "launcher" ? 5.5 : 0, pierce: cls === "sniper", melee: cls === "melee",
        fromShop: true, baseOwned: true,
        desc: "Arma adquirida en la Tienda Oficial. Permanente en tu inventario."
      });
    });

    return out;
  }

  function getOwnedPrimariesList() {
    const base = PRIMARY_CATALOG.filter(isWeaponOwned);
    const shop = collectOwnedShopWeapons().filter(w => w.cls !== "pistol");
    return base.concat(shop);
  }

  function getOwnedSecondariesList() {
    const base = SECONDARY_CATALOG.filter(isWeaponOwned);
    const shop = collectOwnedShopWeapons().filter(w => w.cls === "pistol");
    return base.concat(shop);
  }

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
      /* Columna tactica superior-derecha exclusiva del Lobby (sin estorbar controles) */
      #thrax-lobby-icon-dock {
        position: fixed; right: 14px; top: 118px; z-index: 64;
        display: flex; flex-direction: column; align-items: center; gap: 8px;
        user-select: none;
      }
      @media (max-height: 520px) {
        #thrax-lobby-icon-dock { right: 10px; top: 108px; gap: 6px; }
        .thrax-sym-btn { width: 40px !important; height: 40px !important; }
      }
      #thrax-lobby-icon-dock.hidden { display: none !important; }
      .thrax-sym-btn {
        position: relative; width: 44px; height: 44px;
        display: flex; align-items: center; justify-content: center;
        background: linear-gradient(155deg, rgba(9, 14, 26, 0.94), rgba(20, 30, 48, 0.90));
        border: 1px solid rgba(148, 163, 184, 0.36);
        border-right: 2.5px solid #38bdf8;
        box-shadow: 0 8px 22px rgba(0, 0, 0, 0.62);
        color: #e2e8f0; cursor: pointer; touch-action: manipulation;
        backdrop-filter: blur(8px);
        clip-path: polygon(0 0, 100% 0, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0 100%);
        transition: transform 0.1s ease, border-color 0.15s ease, box-shadow 0.15s ease;
      }
      .thrax-sym-btn:hover { border-color: #f97316; border-right-color: #f97316; transform: translateX(-2px); box-shadow: 0 8px 24px rgba(249, 115, 22, 0.32); }
      .thrax-sym-btn:active { transform: scale(0.93); }
      .thrax-sym-btn.is-gift-ready { border-right-color: #facc15; box-shadow: 0 8px 24px rgba(250, 204, 21, 0.25); }
      .thrax-sym-badge {
        position: absolute; top: -5px; left: -5px; min-width: 18px; height: 18px;
        padding: 0 4px; border-radius: 9999px;
        background: linear-gradient(135deg, #ef4444, #f97316);
        border: 1.5px solid #090d16; color: #ffffff;
        font-family: ui-monospace, Menlo, monospace; font-size: 10px; font-weight: 900;
        display: flex; align-items: center; justify-content: center;
        box-shadow: 0 0 10px rgba(239, 68, 68, 0.75);
      }
      .thrax-sym-badge.hidden { display: none !important; }
      .thrax-claimed-hide { display: none !important; }
      .thrax-inbox-tab {
        padding: 7px 14px; font-family: ui-monospace, Menlo, monospace; font-size: 11px;
        font-weight: 900; letter-spacing: 0.1em; text-transform: uppercase;
        background: rgba(15, 23, 42, 0.72); border: 1px solid rgba(71, 85, 105, 0.45);
        color: #94a3b8; cursor: pointer;
      }
      .thrax-inbox-tab.is-active {
        background: rgba(249, 115, 22, 0.18); border-color: #f97316; color: #fed7aa;
      }
      .thrax-mail-row {
        padding: 12px 14px; background: rgba(12, 19, 34, 0.90);
        border: 1px solid rgba(71, 85, 105, 0.45); border-left: 3px solid #f59e0b;
        display: flex; flex-direction: column; gap: 8px;
      }
      .thrax-mail-row.is-history { border-left-color: #475569; opacity: 0.84; }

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
      .thrax-insp-panel {
        display: grid; grid-template-columns: minmax(220px, 1.35fr) minmax(200px, 1fr);
        gap: 12px; padding: 12px;
        background: radial-gradient(circle at 32% 45%, rgba(30, 41, 59, 0.92), rgba(6, 10, 20, 0.98));
        border: 1px solid rgba(56, 189, 248, 0.42);
      }
      @media (max-width: 680px) { .thrax-insp-panel { grid-template-columns: 1fr; } }
      .thrax-insp-stage {
        position: relative; height: 185px; overflow: hidden;
        background:
          radial-gradient(circle at 50% 55%, rgba(56, 189, 248, 0.14), rgba(5, 8, 16, 0.94) 72%),
          linear-gradient(rgba(148, 163, 184, 0.06) 1px, transparent 1px),
          linear-gradient(90deg, rgba(148, 163, 184, 0.06) 1px, transparent 1px);
        background-size: 100% 100%, 24px 24px, 24px 24px;
        border: 1px solid rgba(71, 85, 105, 0.55);
        cursor: grab; touch-action: none;
      }
      .thrax-insp-stage:active { cursor: grabbing; }
      .thrax-insp-stage canvas { width: 100%; height: 100%; display: block; }
      .thrax-insp-bar { height: 5px; background: rgba(30, 41, 59, 0.95); overflow: hidden; margin-top: 3px; }
      .thrax-insp-bar > div { height: 100%; }
      .thrax-wep-preview-box {
        display: flex; align-items: center; justify-content: center;
        height: 58px; padding: 6px;
        background: radial-gradient(circle at 50% 50%, rgba(30, 41, 59, 0.72), rgba(6, 10, 20, 0.92));
        border: 1px solid rgba(71, 85, 105, 0.35);
      }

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
      <!-- Columna superior tactica del Lobby: Armamento e Inbox/Regalos -->
      <div id="thrax-lobby-icon-dock" class="hidden">
        <button id="btn-lobby-armamento" type="button" class="thrax-sym-btn" title="Armamento e Inventario">
          <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" stroke-width="2" stroke-linecap="square">
            <path d="M7 7V5a3 3 0 0 1 3-3h4a3 3 0 0 1 3 3v2"/>
            <rect x="4" y="7" width="16" height="14" rx="2"/>
            <path d="M4 13h16M9 13v3M15 13v3"/>
          </svg>
        </button>
        <button id="btn-lobby-gift" type="button" class="thrax-sym-btn" title="Bandeja de Regalos y Correo">
          <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="#facc15" stroke-width="2" stroke-linecap="square">
            <rect x="3" y="8" width="18" height="4"/>
            <path d="M5 12v9h14v-9M12 8v13"/>
            <path d="M12 8c-1.5-3-5-3-5-1s2.5 1 5 1c2.5 0 5 1 5-1s-3.5-2-5 1Z"/>
          </svg>
          <span id="thrax-gift-badge" class="thrax-sym-badge hidden">0</span>
        </button>
        <button id="btn-lobby-beastkill" type="button" class="thrax-sym-btn" style="border-right-color:#ef4444;" title="Modo BEASTKILL (Emparejamiento)">
          <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="#ef4444" stroke-width="2.2" stroke-linecap="round">
            <path d="M5 4l3 15M12 3l1 17M19 5l-3 14"/>
          </svg>
        </button>
      </div>

      <!-- Modal de Bandeja de Correo, Regalos e Historial (30 dias) -->
      <div id="modal-thrax-gift" class="thrax-pro-modal hidden">
        <div class="thrax-pro-box" style="max-width:640px;border-color:rgba(249,115,22,0.72);">
          <div class="px-5 py-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between gap-2">
            <div>
              <div class="text-[10px] font-mono font-black tracking-widest text-amber-400">CENTRO DE COMUNICACIONES // THRAXDEB</div>
              <h2 class="text-base font-black text-white tracking-wide mt-0.5">BANDEJA DE REGALOS Y CORREO</h2>
            </div>
            <button id="btn-gift-close" type="button" class="w-8 h-8 bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 text-xs font-black cursor-pointer">✕</button>
          </div>
          <div class="px-5 py-2.5 bg-slate-900/80 border-b border-slate-800 flex items-center justify-between gap-2 flex-wrap">
            <div class="flex items-center gap-2">
              <button id="btn-inbox-tab-pend" type="button" class="thrax-inbox-tab is-active">PENDIENTES (<span id="inbox-cnt-pend">0</span>)</button>
              <button id="btn-inbox-tab-hist" type="button" class="thrax-inbox-tab">HISTORIAL 30D (<span id="inbox-cnt-hist">0</span>)</button>
            </div>
            <span class="text-[10px] font-mono text-slate-400">Sin reclamar: permanente · Reclamado: 30 días</span>
          </div>
          <div id="thrax-inbox-body" class="p-4 space-y-3 overflow-y-auto" style="max-height:60vh;"></div>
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
    const xs = [-4.4, 0.0, 4.4];
    const pz = 8.4;

    INJECTORS.forEach((inj, idx) => {
      const px = xs[idx];
      let grp = null, turntable = null;

      if (window.ThraxWeapons3D && window.ThraxWeapons3D.buildShowcasePedestal) {
        const model3D = window.ThraxWeapons3D.buildInjector3D(inj.id);
        grp = window.ThraxWeapons3D.buildShowcasePedestal({
          title: inj.name,
          tag: inj.tag + " · 1 USO",
          priceStr: inj.price + " 🪙",
          css: inj.css,
          hex: inj.hex,
          model3D,
          modelScale: 1.72
        });
        turntable = grp.userData.turntable;
      } else {
        grp = new THREE.Group();
        const base = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 1.15, 1.05, 16), new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.72, roughness: 0.35 }));
        base.position.y = 0.525;
        const pricePlaque = makePhysicalPricePlaque(inj.name, inj.price + " 🪙", inj.css);
        pricePlaque.position.y = 3.05;
        grp.add(base, pricePlaque);
      }

      grp.position.set(px, 0, pz);
      wg.add(grp);
      runtime.shopStands.push({ inj, x: px, z: pz, grp, turntable });
    });
    runtime.shopStandsMounted = true;
  }

  // ==================== REGALOS, TIENDA Y ARMAMENTO ====================
  const INBOX_KEY = "thrax_inbox_rewards_v2";
  const DAYS_30_MS = 30 * 24 * 60 * 60 * 1000;
  let activeInboxTab = "pending";

  function loadInbox() {
    const now = Date.now();
    const defaults = [
      {
        id: "gift_coins_1000",
        kind: "gift",
        title: "Obsequio de Bienvenida · +1,000 Monedas",
        body: "Fondos tácticos acreditados por despliegue inicial en Thraxdeb. Úsalos en la Tienda Oficial o para reponer inyecciones.",
        rewardText: "+1,000 🪙",
        status: "pending",
        createdAt: now,
        claimedAt: null
      },
      {
        id: "gift_injectors_3",
        kind: "gift",
        title: "Paquete Oficial · 3 Inyecciones Tácticas",
        body: "Incluye ×1 Cura de Vida (100%), ×1 Stamina Rápida (barra azul 2 min) y ×1 Bio-Inyección Verde. Equípalas desde Armamento.",
        rewardText: "×1 de cada inyección",
        status: data.giftClaimed ? "claimed" : "pending",
        createdAt: now,
        claimedAt: data.giftClaimed ? now : null
      },
      {
        id: "mail_beedrhokp_brief",
        kind: "mail",
        title: "Directiva Operativa · Campaña Beedrhokp",
        body: "Escuadrón de 5 sobrevivientes asignado. Completa los 7 capítulos en orden para asegurar el Refugio Final y desbloquear armamento.",
        rewardText: "Comunicado oficial",
        status: "pending",
        createdAt: now,
        claimedAt: null
      }
    ];

    let items = null;
    try {
      const raw = JSON.parse(localStorage.getItem(INBOX_KEY) || "null");
      if (Array.isArray(raw)) items = raw;
    } catch (_) {}

    if (!items) {
      items = defaults;
    } else {
      defaults.forEach(defItem => {
        if (!items.some(it => it.id === defItem.id)) {
          // Solo insertar si no fue purgado previamente por antiguedad
          const purged = readPurgedIds();
          if (!purged.includes(defItem.id)) items.push(defItem);
        }
      });
    }

    // Sincronizar si las inyecciones ya se habian reclamado antes
    const injIt = items.find(it => it.id === "gift_injectors_3");
    if (injIt && data.giftClaimed && injIt.status === "pending") {
      injIt.status = "claimed";
      injIt.claimedAt = injIt.claimedAt || now;
    }

    // Purgar SOLO items reclamados con mas de 30 dias; los pendientes permanecen siempre
    const purgedIds = readPurgedIds();
    const cleaned = items.filter(it => {
      if (it.status === "claimed" && it.claimedAt && (now - it.claimedAt) >= DAYS_30_MS) {
        if (!purgedIds.includes(it.id)) purgedIds.push(it.id);
        return false;
      }
      return true;
    });
    savePurgedIds(purgedIds);
    saveInbox(cleaned);
    return cleaned;
  }

  function readPurgedIds() {
    try { const r = JSON.parse(localStorage.getItem(INBOX_KEY + "_purged") || "[]"); return Array.isArray(r) ? r : []; }
    catch (_) { return []; }
  }
  function savePurgedIds(arr) {
    try { localStorage.setItem(INBOX_KEY + "_purged", JSON.stringify(arr)); } catch (_) {}
  }
  function saveInbox(items) {
    try { localStorage.setItem(INBOX_KEY, JSON.stringify(items)); } catch (_) {}
  }

  let inboxItems = loadInbox();

  function findTopCoinGiftButton() {
    const btns = document.querySelectorAll("button");
    for (let i = 0; i < btns.length; i++) {
      const b = btns[i];
      if (b.closest("#modal-thrax-gift") || b.closest("#thrax-inj-ui-root")) continue;
      const txt = (b.textContent || "").trim();
      if (/Reclamar\s*\+?\s*1[,.]?000/i.test(txt)) return b;
    }
    return null;
  }

  function markInboxItemClaimed(id, skipNativeGrant) {
    const item = inboxItems.find(it => it.id === id);
    if (!item || item.status === "claimed") return false;

    if (id === "gift_injectors_3") {
      if (!data.giftClaimed) {
        data.giftClaimed = true;
        INJECTORS.forEach(inj => { data.stock[inj.id] = (data.stock[inj.id] || 0) + 1; });
        saveState(data);
      }
      playInjectSound("inj_dual");
      gToast("🎁 Reclamado: ×1 de cada Inyección Táctica (guardado 30 días en Historial).", 3200);
    } else if (id === "gift_coins_1000") {
      if (!skipNativeGrant) {
        const topBtn = findTopCoinGiftButton();
        if (topBtn && !topBtn.dataset.thraxAutoClicked) {
          topBtn.dataset.thraxAutoClicked = "1";
          topBtn.click();
        } else {
          try {
            const b = readBank();
            b.coins = Math.floor((b.coins || 0) + 1000);
            localStorage.setItem(BANK_KEY, JSON.stringify(b));
            if (window.FlakoEconomy && window.FlakoEconomy.refreshUI) window.FlakoEconomy.refreshUI();
          } catch (_) {}
        }
      }
      const topBtn2 = findTopCoinGiftButton();
      if (topBtn2) topBtn2.classList.add("thrax-claimed-hide");
      playInjectSound("inj_stamina");
      gToast("🪙 +1,000 monedas reclamadas (movido al Historial por 30 días).", 3000);
    } else {
      if (E().playClick) E().playClick();
      gToast("📨 Comunicado archivado en el Historial (30 días).", 2000);
    }

    item.status = "claimed";
    item.claimedAt = Date.now();
    saveInbox(inboxItems);
    renderHotbar();
    renderInboxModal();
    syncInboxAndTopCoinGift(true);
    return true;
  }

  function syncInboxAndTopCoinGift(inLobby) {
    const dock = document.getElementById("thrax-lobby-icon-dock");
    const gBtn = document.getElementById("btn-lobby-gift");
    const badge = document.getElementById("thrax-gift-badge");

    if (dock) dock.classList.toggle("hidden", !inLobby);

    // Enlazar y controlar la notificacion superior "Reclamar +1,000"
    const coinItem = inboxItems.find(it => it.id === "gift_coins_1000");
    const coinClaimed = !coinItem || coinItem.status === "claimed";
    const topBtn = findTopCoinGiftButton();
    if (topBtn) {
      if (coinClaimed) {
        topBtn.classList.add("thrax-claimed-hide");
      } else if (!topBtn.dataset.thraxInboxBound) {
        topBtn.dataset.thraxInboxBound = "1";
        topBtn.addEventListener("click", () => {
          setTimeout(() => markInboxItemClaimed("gift_coins_1000", true), 60);
        });
      }
    }

    const pendingCount = inboxItems.filter(it => it.status === "pending").length;
    if (gBtn) gBtn.classList.toggle("is-gift-ready", pendingCount > 0);
    if (badge) {
      badge.textContent = String(pendingCount);
      badge.classList.toggle("hidden", pendingCount <= 0);
    }
  }

  function renderInboxModal() {
    const body = document.getElementById("thrax-inbox-body");
    const tPend = document.getElementById("btn-inbox-tab-pend");
    const tHist = document.getElementById("btn-inbox-tab-hist");
    const cPend = document.getElementById("inbox-cnt-pend");
    const cHist = document.getElementById("inbox-cnt-hist");
    if (!body) return;

    inboxItems = loadInbox();
    const pendList = inboxItems.filter(it => it.status === "pending");
    const histList = inboxItems.filter(it => it.status === "claimed").sort((a, b) => (b.claimedAt || 0) - (a.claimedAt || 0));

    if (cPend) cPend.textContent = String(pendList.length);
    if (cHist) cHist.textContent = String(histList.length);
    if (tPend) tPend.classList.toggle("is-active", activeInboxTab === "pending");
    if (tHist) tHist.classList.toggle("is-active", activeInboxTab === "history");

    const list = activeInboxTab === "pending" ? pendList : histList;
    body.innerHTML = "";

    if (!list.length) {
      body.innerHTML = `<div class="py-8 text-center text-xs font-mono text-slate-400 border border-dashed border-slate-800">${activeInboxTab === "pending" ? "NO TIENES REGALOS NI CORREOS PENDIENTES." : "EL HISTORIAL DE LOS ÚLTIMOS 30 DÍAS ESTÁ VACÍO."}</div>`;
      return;
    }

    const now = Date.now();
    list.forEach(it => {
      const row = document.createElement("div");
      row.className = "thrax-mail-row" + (it.status === "claimed" ? " is-history" : "");

      let extraVisual = "";
      if (it.id === "gift_injectors_3") {
        extraVisual = `<div class="grid grid-cols-3 gap-2 pt-1">${INJECTORS.map(inj => `
          <div class="p-1.5 bg-slate-950/80 border border-slate-800 flex flex-col items-center gap-1">
            <img src="${drawInjectorPixelArt(inj.id)}" class="thrax-px-img w-20 h-9" alt="${inj.name}" />
            <span class="text-[9.5px] font-mono font-bold" style="color:${inj.css}">${inj.short} ×1</span>
          </div>`).join("")}</div>`;
      }

      let footerRight = "";
      if (it.status === "pending") {
        const labelBtn = it.kind === "mail" ? "MARCAR LEÍDO" : "RECLAMAR PREMIO";
        footerRight = `<button type="button" data-claim-id="${it.id}" class="px-3.5 py-1.5 bg-gradient-to-r from-amber-400 to-orange-500 hover:from-amber-300 hover:to-orange-400 text-slate-950 text-[11px] font-mono font-black cursor-pointer">${labelBtn}</button>`;
      } else {
        const leftMs = Math.max(0, DAYS_30_MS - (now - (it.claimedAt || now)));
        const leftDays = Math.max(1, Math.ceil(leftMs / (24 * 60 * 60 * 1000)));
        const dtStr = new Date(it.claimedAt || now).toLocaleDateString();
        footerRight = `<span class="text-[10px] font-mono text-slate-400">✓ Reclamado ${dtStr} · Expira en <b class="text-sky-300">${leftDays}d</b></span>`;
      }

      row.innerHTML = `
        <div class="flex items-start justify-between gap-2 flex-wrap">
          <div>
            <div class="text-[9.5px] font-mono font-black tracking-widest ${it.kind === "mail" ? "text-sky-400" : "text-amber-400"}">${it.kind === "mail" ? "CORREO DEL SISTEMA" : "OBSEQUIO / RECOMPENSA"}</div>
            <div class="text-sm font-black text-white mt-0.5">${it.title}</div>
          </div>
          <span class="px-2 py-0.5 text-[10px] font-mono font-black bg-slate-900 border border-slate-700 text-amber-300">${it.rewardText}</span>
        </div>
        <div class="text-[11.5px] text-slate-300 leading-relaxed">${it.body}</div>
        ${extraVisual}
        <div class="flex items-center justify-between gap-2 pt-1 border-t border-slate-800/80">
          <span class="text-[10px] font-mono text-slate-500">${it.status === "pending" ? "Permanece hasta reclamar" : "Guardado en historial (30 días)"}</span>
          ${footerRight}
        </div>`;

      const cBtn = row.querySelector("[data-claim-id]");
      if (cBtn) {
        cBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          markInboxItemClaimed(it.id, false);
        });
      }
      body.appendChild(row);
    });
  }

  function openGiftModal() {
    renderInboxModal();
    const mod = document.getElementById("modal-thrax-gift");
    if (mod) mod.classList.remove("hidden");
    const st = gSt(); if (st) st.modalOpen = true;
    try { if (document.pointerLockElement) document.exitPointerLock(); } catch (_) {}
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

  function renderArmamentoBody(inspectWeapon) {
    const body = document.getElementById("arm-body");
    const cBadge = document.getElementById("arm-coins-badge");
    if (!body) return;
    if (cBadge) cBadge.textContent = readCoins() + " 🪙";
    body.innerHTML = "";

    const ownedPrim = getOwnedPrimariesList();
    const ownedSec  = getOwnedSecondariesList();
    const allOwned  = ownedPrim.concat(ownedSec);
    const activeWep = inspectWeapon
      || allOwned.find(w => w.id === INSP.weaponId)
      || ownedPrim.find(w => w.id === data.primaryId)
      || ownedPrim[0];

    // Visor fisico 3D de inspeccion de cerca
    if (activeWep) {
      const isPrim = ownedPrim.some(w => w.id === activeWep.id);
      const isEq   = (isPrim && data.primaryId === activeWep.id) || (!isPrim && data.secondaryId === activeWep.id);
      const dmgPow = Math.min(100, Math.round((activeWep.dmg * (activeWep.pellets || 1) / 170) * 100));
      const rofPow = Math.min(100, Math.round((0.08 / activeWep.cd) * 100));
      const rngPow = Math.min(100, Math.round((activeWep.range / 80) * 100));

      const inspBox = document.createElement("div");
      inspBox.className = "thrax-insp-panel";
      inspBox.innerHTML = `
        <div>
          <div class="flex items-center justify-between gap-2 mb-1.5">
            <span class="text-[10px] font-mono font-black tracking-widest text-sky-400">INSPECCIÓN FÍSICA 3D · ARRASTRA PARA GIRAR 360°</span>
            <button id="btn-arm-zoom" type="button" class="px-2 py-0.5 text-[10px] font-mono font-black bg-slate-900 hover:bg-slate-800 border border-sky-400/60 text-sky-300 cursor-pointer">${INSP.zoomed ? "🔍 Alejar" : "🔍 Ver de cerca"}</button>
          </div>
          <div id="arm-3d-stage" class="thrax-insp-stage"></div>
        </div>
        <div class="flex flex-col justify-between gap-2">
          <div>
            <div class="flex items-center justify-between gap-2">
              <span class="text-[10px] font-mono font-black px-2 py-0.5 bg-slate-900 border border-slate-700" style="color:${activeWep.col}">${activeWep.cal}</span>
              <span class="text-[10px] font-mono font-black ${isEq ? "text-amber-300" : "text-slate-400"}">${isEq ? (isPrim ? "✓ EQUIPADA · RANURA 1" : "✓ EQUIPADA · RANURA 2") : "EN PROPIEDAD"}</span>
            </div>
            <div class="text-base font-black text-white mt-1.5">${activeWep.name}</div>
            <div class="text-[11px] text-slate-300 mt-0.5 leading-snug">${activeWep.desc}</div>
          </div>
          <div class="space-y-1.5 text-[10.5px] font-mono text-slate-300">
            <div>
              <div class="flex justify-between"><span>POTENCIA</span><b class="text-white">${activeWep.dmg}${activeWep.pellets > 1 ? "×" + activeWep.pellets : ""}</b></div>
              <div class="thrax-insp-bar"><div style="width:${dmgPow}%;background:${activeWep.col}"></div></div>
            </div>
            <div>
              <div class="flex justify-between"><span>CADENCIA</span><b class="text-sky-300">${Math.round(1 / activeWep.cd)} disp/s</b></div>
              <div class="thrax-insp-bar"><div style="width:${rofPow}%;background:#38bdf8"></div></div>
            </div>
            <div>
              <div class="flex justify-between"><span>CARGADOR / ALCANCE</span><b class="text-amber-300">${activeWep.mag} ×${activeWep.mags} · ${activeWep.range}m</b></div>
              <div class="thrax-insp-bar"><div style="width:${rngPow}%;background:#facc15"></div></div>
            </div>
          </div>
        </div>`;
      body.appendChild(inspBox);

      const stage = inspBox.querySelector("#arm-3d-stage");
      const zBtn  = inspBox.querySelector("#btn-arm-zoom");
      if (zBtn) {
        zBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          INSP.zoomed = !INSP.zoomed;
          zBtn.textContent = INSP.zoomed ? "🔍 Alejar" : "🔍 Ver de cerca";
        });
      }
      setTimeout(() => mountInspector3D(stage, activeWep), 20);
    }

    const renderOwnedWeaponSection = (title, ownedList, currentKey, slotLabel) => {
      const sec = document.createElement("div");
      sec.innerHTML = `<div class="thrax-arm-sec-title">${title} (${ownedList.length})</div><div class="thrax-arm-grid"></div>`;
      const grid = sec.querySelector(".thrax-arm-grid");
      ownedList.forEach(w => {
        const eq = data[currentKey] === w.id;
        const c = document.createElement("div");
        c.className = "thrax-arm-card" + (eq ? " is-eq" : "");
        c.innerHTML = `
          <div class="thrax-wep-preview-box">
            <img src="${drawWeaponPixelArt(w)}" class="thrax-px-img w-36 h-12" alt="${w.name}" />
          </div>
          <div class="flex items-center justify-between gap-2">
            <div class="text-xs font-black text-white">${w.name}</div>
            <span class="text-[10px] font-mono font-bold" style="color:${w.col}">${w.fromShop ? "★ TIENDA · " : ""}${w.cal}</span>
          </div>
          <div class="flex items-center justify-between gap-2 text-[10px] font-mono">
            <span class="text-slate-300">Daño ${w.dmg}${w.pellets > 1 ? "×" + w.pellets : ""} · ${w.mag}×${w.mags}</span>
            <span class="font-black ${eq ? "text-amber-300" : "text-sky-300"}">${eq ? "✓ " + slotLabel : "Equipar y ver"}</span>
          </div>`;
        c.addEventListener("click", () => {
          data[currentKey] = w.id; saveState(data);
          if (E().playClick) E().playClick();
          renderArmamentoBody(w);
        });
        grid.appendChild(c);
      });
      body.appendChild(sec);
    };

    renderOwnedWeaponSection("🔫 1. ARMA PRIMARIA · SOLO ARMAS EN TU PODER", ownedPrim, "primaryId", "RANURA 1");
    renderOwnedWeaponSection("🔫 2. ARMA SECUNDARIA · SOLO ARMAS EN TU PODER", ownedSec, "secondaryId", "RANURA 2");

    // Seccion 3: Inyecciones Tacticas (fisico y diseño 100% intactos)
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
    stopInspector3D();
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
    const inFight = !!(st && st.mode === "PLAYING" && !st.modalOpen && !(window.BeastKillMode && window.BeastKillMode.isActive && window.BeastKillMode.isActive()));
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
    const prims = getOwnedPrimariesList();
    const secs  = getOwnedSecondariesList();
    const p = prims.find(w => w.id === data.primaryId) || prims[0] || PRIMARY_CATALOG[0];
    const s = secs.find(w => w.id === data.secondaryId) || secs[0] || SECONDARY_CATALOG[0];
    return [p, s];
  }

  function ensureDefaultWeaponsInMatch() {
    const st = gSt(), weps = E().getWeapons ? E().getWeapons() : null;
    if (!st || !weps || st.mode !== "PLAYING" || (window.BeastKillMode && window.BeastKillMode.isActive && window.BeastKillMode.isActive())) return;
    const [pCfg, sCfg] = getEquippedLoadoutConfigs();
    let shopWep = weps.find(w => w && w.shopWeaponId) || null;
    weps.length = 0;
    weps.push(buildPermanentWeapon(pCfg, 1));
    weps.push(buildPermanentWeapon(sCfg, 2));
    if (shopWep && shopWep.shopWeaponId !== pCfg.id && shopWep.shopWeaponId !== sCfg.id) { shopWep.key = "3"; weps.push(shopWep); }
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
    drawWeaponPixelArt,
    drawInjectorPixelArt,
    getStock: () => Object.assign({}, data.stock),
    getEquippedInjectors: () => (data.equippedInjectors || []).slice(),
    openInboxModal: openGiftModal,
    ensureDefaultWeaponsInMatch,
    openArmamentoModal,
    makePhysicalPricePlaque,
    isHoldingInjector: () => !!runtime.heldInjectorId,
    getHeldInjectorId: () => runtime.heldInjectorId,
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
          if (s.turntable) { s.turntable.rotation.y = now * 0.55 + i * 1.2; s.turntable.position.y = 1.92 + Math.sin(now * 1.4 + i) * 0.10; }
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
    const bkBtn = document.getElementById("btn-lobby-beastkill"); if (bkBtn) bkBtn.addEventListener("click", (e) => { e.stopPropagation(); if (window.BeastKillMode) window.BeastKillMode.enterSpawn(); });
    document.getElementById("btn-arm-close").addEventListener("click", closeArmamentoModal);
    document.getElementById("btn-gift-close").addEventListener("click", () => {
      document.getElementById("modal-thrax-gift").classList.add("hidden");
      const st = gSt(); if (st) st.modalOpen = false;
    });
    const tPendBtn = document.getElementById("btn-inbox-tab-pend");
    const tHistBtn = document.getElementById("btn-inbox-tab-hist");
    if (tPendBtn) tPendBtn.addEventListener("click", (e) => { e.stopPropagation(); activeInboxTab = "pending"; renderInboxModal(); });
    if (tHistBtn) tHistBtn.addEventListener("click", (e) => { e.stopPropagation(); activeInboxTab = "history"; renderInboxModal(); });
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
      syncInboxAndTopCoinGift(inLobby);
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
