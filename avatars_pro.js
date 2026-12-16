/* ============================================================================
   THRAXDEB v28 — AVATARES 3D PIXEL-ART HD CEL-SHADED (MASCULINO & FEMENINO)
   - Texturas pixel-art nitidas (NearestFilter) fieles a los personajes azules
   - Cel-shading de 4 bandas + delineado tinta oscuro marcado
   - Articulacion completa: cadera, rodillas, hombros, codos, torso y cabeza
   ============================================================================ */
(function initThraxAvatarsProV28() {
  const STORAGE_KEY = "thrax_pro_avatar_gender_v28";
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

  // ==================== 1. TEXTURAS PIXEL-ART NITIDAS (NEAREST FILTER) ====================
  const CACHE = { grad: null, faces: {}, polo: {}, pants: null, hair: {}, pack: null, inkMat: null };

  function makePixelTex(w, h, drawFn) {
    const c = document.createElement("canvas");
    c.width = w; c.height = h;
    const x = c.getContext("2d");
    x.imageSmoothingEnabled = false;
    drawFn(x, (px, py, pw, ph, col) => { x.fillStyle = col; x.fillRect(px, py, pw, ph); });
    const t = new THREE.CanvasTexture(c);
    t.minFilter = THREE.NearestFilter;
    t.magFilter = THREE.NearestFilter;
    t.generateMipmaps = false;
    t.needsUpdate = true;
    return t;
  }

  function getToonGradient() {
    if (CACHE.grad) return CACHE.grad;
    CACHE.grad = makePixelTex(4, 1, (_, p) => {
      p(0, 0, 1, 1, "#7c91ab");
      p(1, 0, 1, 1, "#b4c6dc");
      p(2, 0, 1, 1, "#e2ebf5");
      p(3, 0, 1, 1, "#ffffff");
    });
    return CACHE.grad;
  }

  function toonMat(hex, mapTex, extra) {
    const cfg = Object.assign({ color: hex, gradientMap: getToonGradient() }, extra || {});
    if (mapTex) cfg.map = mapTex;
    return new THREE.MeshToonMaterial(cfg);
  }

  function getInkMat() {
    if (!CACHE.inkMat) CACHE.inkMat = new THREE.MeshBasicMaterial({ color: 0x0b101d, side: THREE.BackSide });
    return CACHE.inkMat;
  }

  function addOutline(mesh, pad) {
    const s = 1 + (pad || 0.052);
    const out = new THREE.Mesh(mesh.geometry, getInkMat());
    out.scale.set(s, s, s);
    out.userData._isInkOutline = true;
    mesh.add(out);
    return mesh;
  }

  function getPixelFaceTex(isFemale) {
    const k = isFemale ? "f" : "m";
    if (CACHE.faces[k]) return CACHE.faces[k];
    CACHE.faces[k] = makePixelTex(64, 64, (x, p) => {
      x.clearRect(0, 0, 64, 64);

      const blush = isFemale ? "rgba(92,150,210,0.42)" : "rgba(80,136,192,0.26)";
      p(11, 36, 9, 4, blush); p(44, 36, 9, 4, blush);

      if (isFemale) {
        const fr = "#34608c";
        [[14,35],[17,37],[20,35],[44,35],[47,37],[50,35],[29,34],[34,34]].forEach(([fx, fy]) => p(fx, fy, 1, 1, fr));
      }

      const brow = isFemale ? "#0d1320" : "#55301b";
      if (isFemale) {
        p(13, 20, 9, 2, brow); p(21, 21, 3, 1, brow);
        p(42, 20, 9, 2, brow); p(40, 21, 3, 1, brow);
      } else {
        p(12, 19, 12, 3, brow); p(40, 19, 12, 3, brow);
      }

      const drawPxEye = (ex, rightSide) => {
        const ey = 26;
        const h = isFemale ? 9 : 7;
        p(ex - 1, ey - 1, 12, 2, "#090d16");
        if (isFemale) {
          p(rightSide ? ex + 10 : ex - 2, ey - 2, 2, 2, "#090d16");
          p(rightSide ? ex + 11 : ex - 3, ey - 3, 2, 1, "#090d16");
        }
        p(ex, ey + 1, 10, h - 1, "#ffffff");
        p(ex + 2, ey + 1, 6, h - 1, "#111b2e");
        p(ex + 3, ey + 2, 4, h - 3, "#1f3558");
        p(ex + 3, ey + h - 2, 4, 2, "#38bdf8");
        p(ex + 4, ey + h - 1, 2, 1, "#bae6fd");
        p(ex + 4, ey + 3, 2, 2, "#050811");
        p(ex + 2, ey + 2, 2, 2, "#ffffff");
        p(ex + 6, ey + h - 3, 1, 1, "#ffffff");
        p(ex + 1, ey + h, 8, 1, "#3b6691");
      };
      drawPxEye(14, false);
      drawPxEye(40, true);

      p(31, 33, 2, 4, "#4b7da8");
      p(30, 36, 4, 1, "#335e86");

      const mouth = "#1d3d5e";
      if (isFemale) {
        p(26, 44, 2, 1, mouth); p(28, 45, 8, 2, mouth); p(36, 44, 2, 1, mouth);
        p(29, 45, 6, 1, "#f4f7fb");
      } else {
        p(25, 45, 2, 1, mouth); p(27, 46, 9, 2, mouth); p(36, 45, 3, 1, mouth);
      }
      p(29, 49, 6, 1, "rgba(51,94,134,0.45)");
    });
    return CACHE.faces[k];
  }

  function getPixelPoloTex(isFemale) {
    const k = isFemale ? "f" : "m";
    if (CACHE.polo[k]) return CACHE.polo[k];
    CACHE.polo[k] = makePixelTex(64, 64, (_, p) => {
      p(0, 0, 64, 64, "#f4f7fb");
      p(0, 0, 12, 64, "#dde5ef"); p(0, 0, 5, 64, "#c7d3e3");
      p(52, 0, 12, 64, "#dde5ef"); p(59, 0, 5, 64, "#c7d3e3");
      p(0, 59, 64, 2, "#cbd5e1");
      p(0, 61, 64, 3, "#1f2937");
      p(28, 0, 8, 24, "#e2e8f0");
      p(28, 0, 1, 24, "#64748b"); p(35, 0, 1, 24, "#64748b"); p(28, 23, 8, 1, "#64748b");
      p(31, 7, 2, 2, "#334155"); p(31, 15, 2, 2, "#334155");
      p(18, 28, 10, 2, "#dce4ef"); p(36, 30, 10, 2, "#dce4ef");
      p(20, 46, 9, 2, "#dce4ef"); p(35, 48, 9, 2, "#dce4ef");
      if (isFemale) {
        p(16, 34, 2, 22, "#cbd5e1"); p(46, 34, 2, 22, "#cbd5e1");
      }
    });
    return CACHE.polo[k];
  }

  function getPixelCargoTex() {
    if (CACHE.pants) return CACHE.pants;
    CACHE.pants = makePixelTex(64, 64, (_, p) => {
      p(0, 0, 64, 64, "#37404e");
      p(0, 0, 10, 64, "#29313d"); p(54, 0, 10, 64, "#29313d");
      p(0, 22, 64, 2, "#1f2631");
      p(0, 34, 64, 2, "#1f2631");
      p(0, 36, 64, 2, "#4b5668");
      p(24, 0, 16, 64, "#404a5a");
      p(0, 60, 64, 4, "#1e2530");
    });
    return CACHE.pants;
  }

  function getPixelHairTex(isFemale) {
    const k = isFemale ? "f" : "m";
    if (CACHE.hair[k]) return CACHE.hair[k];
    CACHE.hair[k] = makePixelTex(32, 32, (_, p) => {
      const base = isFemale ? "#151c2b" : "#78492d";
      const dark = isFemale ? "#0b0f19" : "#4f2e1b";
      const hi   = isFemale ? "#2d3d5e" : "#9c6440";
      p(0, 0, 32, 32, base);
      for (let gx = 0; gx < 32; gx += 4) {
        p(gx, 0, 1, 32, dark);
        if (gx % 8 === 0) p(gx + 1, 6, 2, 12, hi);
      }
      p(0, 9, 32, 3, hi);
    });
    return CACHE.hair[k];
  }

  function getPixelPackTex() {
    if (CACHE.pack) return CACHE.pack;
    CACHE.pack = makePixelTex(32, 32, (_, p) => {
      p(0, 0, 32, 32, "#1b2230");
      p(0, 0, 32, 2, "#0d111a"); p(0, 30, 32, 2, "#0d111a");
      p(0, 0, 2, 32, "#0d111a"); p(30, 0, 2, 32, "#0d111a");
      p(4, 16, 24, 12, "#293346");
      p(5, 17, 22, 2, "#94a3b8");
      p(14, 16, 4, 4, "#cbd5e1");
      p(5, 6, 22, 2, "#334155");
    });
    return CACHE.pack;
  }

  // ==================== 2. CONSTRUCTOR 3D PIXEL-ART ESCULPIDO ====================
  function buildProAvatar3D(gender) {
    const isFemale = (normGender(gender) === "female");
    const root = new THREE.Group();
    root.userData._isProAvatarV28 = true;
    root.userData.gender = isFemale ? "female" : "male";

    const skinM  = toonMat(isFemale ? 0xa6d4f2 : 0x9bcbe8);
    const poloM  = toonMat(0xffffff, getPixelPoloTex(isFemale));
    const colM   = toonMat(0xe5ecf5);
    const pantsM = toonMat(0xffffff, getPixelCargoTex());
    const pDarkM = toonMat(0x232b38);
    const beltM  = toonMat(0x111827);
    const buckM  = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.85, roughness: 0.24 });
    const shoeM  = toonMat(0x171e2b);
    const soleM  = toonMat(0xf1f5f9);
    const hairM  = toonMat(0xffffff, getPixelHairTex(isFemale));
    const hairAc = toonMat(isFemale ? 0x263552 : 0x9a623f);
    const packM  = toonMat(0xffffff, getPixelPackTex());
    const strapM = toonMat(0x161d29);

    const makeLeg = (sx) => {
      const hip = new THREE.Group(); hip.position.set(sx, 0.90, 0);
      const rTop = isFemale ? 0.092 : 0.106, rMid = isFemale ? 0.076 : 0.088, rBot = isFemale ? 0.064 : 0.075;
      const thigh = addOutline(new THREE.Mesh(new THREE.CylinderGeometry(rTop, rMid, 0.44, 12), pantsM), 0.056);
      thigh.position.y = -0.22; thigh.castShadow = true;

      const pkt = addOutline(new THREE.Mesh(new THREE.BoxGeometry(0.056, 0.15, 0.13), pDarkM), 0.065);
      pkt.position.set(sx > 0 ? rTop * 0.88 : -rTop * 0.88, -0.24, 0.01);
      const flap = new THREE.Mesh(new THREE.BoxGeometry(0.062, 0.04, 0.138), beltM);
      flap.position.set(sx > 0 ? rTop * 0.90 : -rTop * 0.90, -0.17, 0.01);

      const knee = new THREE.Group(); knee.position.y = -0.44; knee.add(new THREE.Mesh(new THREE.SphereGeometry(rMid * 0.96, 10, 8), pantsM));
      const shin = addOutline(new THREE.Mesh(new THREE.CylinderGeometry(rMid * 0.98, rBot, 0.36, 12), pantsM), 0.056);
      shin.position.y = -0.18; shin.castShadow = true;

      const boot = addOutline(new THREE.Mesh(new THREE.BoxGeometry(0.144, 0.108, 0.28), shoeM), 0.058); boot.position.set(0, -0.39, 0.045);
      const sole = new THREE.Mesh(new THREE.BoxGeometry(0.154, 0.038, 0.295), soleM); sole.position.set(0, -0.448, 0.045);
      const lace1 = new THREE.Mesh(new THREE.BoxGeometry(0.072, 0.018, 0.024), soleM); lace1.position.set(0, -0.34, 0.085);
      const lace2 = lace1.clone(); lace2.position.set(0, -0.365, 0.125);
      knee.add(shin, boot, sole, lace1, lace2);
      hip.add(thigh, pkt, flap, knee);
      return { hip, knee };
    };
    const legL = makeLeg(isFemale ? -0.118 : -0.136), legR = makeLeg(isFemale ? 0.118 : 0.136);

    const pelvis = addOutline(new THREE.Mesh(new THREE.CylinderGeometry(isFemale ? 0.194 : 0.214, isFemale ? 0.204 : 0.204, 0.22, 14), pantsM), 0.048);
    pelvis.position.y = 0.90; pelvis.scale.set(isFemale ? 1.12 : 1.16, 1.0, 0.76);
    const belt = new THREE.Mesh(new THREE.CylinderGeometry(isFemale ? 0.202 : 0.222, isFemale ? 0.202 : 0.222, 0.066, 14), beltM);
    belt.position.y = 0.99; belt.scale.set(isFemale ? 1.12 : 1.16, 1.0, 0.78);
    const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.076, 0.052, 0.038), buckM); buckle.position.set(0, 0.99, 0.175);

    const upper = new THREE.Group(); upper.position.y = 0.99;
    const tTop = isFemale ? 0.215 : 0.264, tBot = isFemale ? 0.170 : 0.214;
    const torso = addOutline(new THREE.Mesh(new THREE.CylinderGeometry(tTop, tBot, 0.56, 16), poloM), 0.046);
    torso.position.y = 0.29; torso.scale.set(isFemale ? 1.12 : 1.18, 1.0, isFemale ? 0.68 : 0.70);
    torso.rotation.y = Math.PI; torso.castShadow = true;

    const colRing = addOutline(new THREE.Mesh(new THREE.CylinderGeometry(0.114, 0.146, 0.074, 12), colM), 0.05);
    colRing.position.set(0, 0.575, -0.005);
    const lapelL = addOutline(new THREE.Mesh(new THREE.BoxGeometry(0.095, 0.052, 0.044), colM), 0.06);
    lapelL.position.set(-0.068, 0.556, 0.118); lapelL.rotation.set(0.28, 0.28, -0.35);
    const lapelR = addOutline(new THREE.Mesh(new THREE.BoxGeometry(0.095, 0.052, 0.044), colM), 0.06);
    lapelR.position.set( 0.068, 0.556, 0.118); lapelR.rotation.set(0.28, -0.28,  0.35);
    upper.add(torso, colRing, lapelL, lapelR);

    if (!isFemale) {
      const pack = addOutline(new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.44, 0.20), packM), 0.055);
      pack.position.set(0, 0.32, -0.26); pack.castShadow = true;
      const handle = addOutline(new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.016, 6, 10, Math.PI), strapM), 0.08);
      handle.position.set(0, 0.54, -0.26);
      [-0.17, 0.17].forEach(sx => {
        const stFront = addOutline(new THREE.Mesh(new THREE.BoxGeometry(0.058, 0.46, 0.028), strapM), 0.06);
        stFront.position.set(sx, 0.34, 0.180); stFront.rotation.x = -0.06;
        const stTop = addOutline(new THREE.Mesh(new THREE.BoxGeometry(0.060, 0.032, 0.38), strapM), 0.06);
        stTop.position.set(sx, 0.580, -0.01);
        const clip = new THREE.Mesh(new THREE.BoxGeometry(0.066, 0.042, 0.036), buckM);
        clip.position.set(sx, 0.24, 0.185);
        upper.add(stFront, stTop, clip);
      });
      upper.add(pack, handle);
    }

    const neck = addOutline(new THREE.Mesh(new THREE.CylinderGeometry(0.064, 0.078, 0.12, 10), skinM), 0.065);
    neck.position.y = 0.625;

    const headGrp = new THREE.Group(); headGrp.position.y = 0.818;
    const headBase = addOutline(new THREE.Mesh(new THREE.SphereGeometry(0.184, 20, 16), skinM), 0.050);
    headBase.scale.set(0.95, 1.05, 0.96); headBase.castShadow = true;

    const faceGeo = new THREE.SphereGeometry(0.187, 20, 16, Math.PI * 0.72, Math.PI * 0.56, Math.PI * 0.22, Math.PI * 0.56);
    const faceShell = new THREE.Mesh(faceGeo, new THREE.MeshBasicMaterial({ map: getPixelFaceTex(isFemale), transparent: true, depthWrite: false }));
    faceShell.rotation.y = -Math.PI / 2; faceShell.scale.set(0.95, 1.05, 0.96);

    [-0.175, 0.175].forEach(ex => {
      const ear = addOutline(new THREE.Mesh(new THREE.SphereGeometry(0.042, 10, 8), skinM), 0.085);
      ear.scale.set(0.54, 1.06, 0.80); ear.position.set(ex, -0.012, 0.005); headGrp.add(ear);
    });
    headGrp.add(headBase, faceShell);

    const hairGrp = new THREE.Group();
    const crown = addOutline(new THREE.Mesh(new THREE.SphereGeometry(0.200, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.56), hairM), 0.052);
    crown.scale.set(0.99, 1.05, 1.01); crown.position.set(0, 0.034, -0.012); hairGrp.add(crown);

    if (isFemale) {
      const backU = addOutline(new THREE.Mesh(new THREE.SphereGeometry(0.208, 14, 12), hairM), 0.052); backU.scale.set(1.06, 1.05, 0.76); backU.position.set(0, 0.01, -0.085);
      const backF = addOutline(new THREE.Mesh(new THREE.CylinderGeometry(0.198, 0.252, 0.48, 14), hairM), 0.052); backF.scale.set(1.08, 1.0, 0.54); backF.position.set(0, -0.24, -0.105);
      [-1, 1].forEach(s => {
        const lk1 = addOutline(new THREE.Mesh(new THREE.SphereGeometry(0.084, 10, 8), hairM), 0.065); lk1.scale.set(0.75, 1.68, 0.86); lk1.position.set(s * 0.170, -0.04, 0.055);
        const lk2 = addOutline(new THREE.Mesh(new THREE.SphereGeometry(0.088, 10, 8), hairM), 0.065); lk2.scale.set(0.84, 1.65, 0.88); lk2.position.set(s * 0.196, -0.25, 0.025);
        const bng = addOutline(new THREE.Mesh(new THREE.SphereGeometry(0.088, 10, 8), hairM), 0.065); bng.scale.set(1.22, 0.58, 0.68); bng.position.set(s * 0.085, 0.148, 0.142); bng.rotation.z = -s * 0.34;
        hairGrp.add(lk1, lk2, bng);
      });
      const sheen = new THREE.Mesh(new THREE.TorusGeometry(0.148, 0.015, 6, 18, Math.PI * 0.65), hairAc);
      sheen.rotation.set(Math.PI / 2.2, 0, Math.PI * 0.18); sheen.position.set(0, 0.158, 0.032);
      hairGrp.add(backU, backF, sheen);
    } else {
      const backH = addOutline(new THREE.Mesh(new THREE.SphereGeometry(0.204, 14, 12), hairM), 0.052); backH.scale.set(1.02, 1.03, 0.78); backH.position.set(0, 0.02, -0.072);
      hairGrp.add(backH);
      [[-0.128,0.165,0.120,0.080,1.12,0.85],[-0.042,0.184,0.138,0.086,1.15,0.82],[0.054,0.180,0.138,0.086,1.15,0.82],
       [0.134,0.158,0.114,0.078,1.06,0.85],[-0.164,0.095,0.068,0.074,0.85,1.22],[0.164,0.095,0.068,0.074,0.85,1.22],
       [-0.088,0.215,0.020,0.094,1.16,0.88],[0.084,0.216,0.018,0.092,1.16,0.88],[0.000,0.220,-0.04,0.098,1.22,0.86]]
        .forEach(([tx, ty, tz, tr, sx, sy], idx) => {
          const m = addOutline(new THREE.Mesh(new THREE.SphereGeometry(tr, 10, 8), idx % 3 === 1 ? hairAc : hairM), 0.062);
          m.scale.set(sx, sy, 0.92); m.position.set(tx, ty, tz); hairGrp.add(m);
        });
    }
    headGrp.add(hairGrp);
    upper.add(neck, headGrp);

    const makeArm = (sx) => {
      const sh = new THREE.Group(); sh.position.set(sx, 0.51, 0);
      const rSlv = isFemale ? 0.068 : 0.080, rArm = isFemale ? 0.048 : 0.060;
      const cap = addOutline(new THREE.Mesh(new THREE.SphereGeometry(rSlv * 1.05, 10, 8), poloM), 0.058);
      const slv = addOutline(new THREE.Mesh(new THREE.CylinderGeometry(rSlv, rSlv * 0.96, 0.19, 10), poloM), 0.058); slv.position.y = -0.095; slv.castShadow = true;
      const ua  = addOutline(new THREE.Mesh(new THREE.CylinderGeometry(rArm, rArm * 0.90, 0.14, 10), skinM), 0.058); ua.position.y = -0.24;
      const elbow = new THREE.Group(); elbow.position.y = -0.30; elbow.add(new THREE.Mesh(new THREE.SphereGeometry(rArm * 0.86, 10, 8), skinM));
      const fa   = addOutline(new THREE.Mesh(new THREE.CylinderGeometry(rArm * 0.88, rArm * 0.72, 0.24, 10), skinM), 0.060); fa.position.y = -0.12; fa.castShadow = true;
      const hand = addOutline(new THREE.Mesh(new THREE.BoxGeometry(rArm * 1.15, 0.084, 0.088), skinM), 0.068); hand.position.y = -0.27;
      elbow.add(fa, hand);
      sh.add(cap, slv, ua, elbow);
      return { sh, elbow };
    };
    const armX = isFemale ? 0.268 : 0.318;
    const armL = makeArm(-armX), armR = makeArm(armX);
    upper.add(armL.sh, armR.sh);

    root.add(legL.hip, legR.hip, pelvis, belt, buckle, upper);
    root.traverse(o => { o.frustumCulled = false; });
    root.userData.parts = { legL, legR, upper, armL, armR, headGrp };
    return root;
  }

  // ==================== 3. APLICACION Y ANIMACION EN PLAYERRIG ====================
  const RT = { rigGroup: null, currentGender: "", lastPos: null, hasLastPos: false, phase: 0, lastTs: performance.now() };

  function applyToRig(rig, gender) {
    try {
      if (!window.THREE || !rig) return;
      const g = normGender(gender || getSavedGender());
      rig.children.forEach(ch => {
        if (!ch || (ch.userData && ch.userData._isProAvatarV28)) return;
        if (ch.isLight || ch.isCamera) return;
        ch.visible = false;
        if (ch.userData) ch.userData._hiddenByProV28 = true;
      });
      if (RT.rigGroup && RT.rigGroup.parent === rig && RT.currentGender === g) return;
      if (RT.rigGroup && RT.rigGroup.parent) RT.rigGroup.parent.remove(RT.rigGroup);

      const av = buildProAvatar3D(g);
      av.rotation.y = RIG_LOCAL_ROT_Y;
      rig.add(av);
      RT.rigGroup = av;
      RT.currentGender = g;
    } catch (err) { console.error("[AvatarsPro applyToRig]", err); }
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
      rig.children.forEach(ch => { if (ch && ch.userData && ch.userData._hiddenByProV28 && ch.visible) ch.visible = false; });

      if (RT.rigGroup && RT.rigGroup.userData.parts && st && st.player) {
        const pts = RT.rigGroup.userData.parts;
        if (!RT.lastPos) { RT.lastPos = st.player.pos.clone(); RT.smoothSpd = 0; RT.walkW = 0; RT.runW = 0; }
        const rawSpd = Math.hypot(st.player.pos.x - RT.lastPos.x, st.player.pos.z - RT.lastPos.z) / Math.max(dt, 0.008);
        RT.lastPos.copy(st.player.pos);

        // Filtrado exponencial: elimina 100% el temblor y los picos de fotograma
        const clampedSpd = Math.min(18, rawSpd);
        RT.smoothSpd = RT.smoothSpd + (clampedSpd - RT.smoothSpd) * Math.min(1, dt * 11);
        const s = RT.smoothSpd;

        const wantWalk = s > 0.35 ? Math.min(1, (s - 0.35) / 2.2) : 0;
        const wantRun  = s > 6.4  ? Math.min(1, (s - 6.4) / 3.2)  : 0;
        const kBlend = Math.min(1, dt * 10);
        RT.walkW += (wantWalk - RT.walkW) * kBlend;
        RT.runW  += (wantRun  - RT.runW)  * kBlend;

        if (RT.walkW > 0.01) {
          const cadence = 1.85 + RT.runW * 0.45;
          RT.phase += dt * Math.max(2.6, Math.min(15.5, s * cadence));
        }

        const ph = RT.phase;
        const w = RT.walkW, r = RT.runW;
        const stride = (0.48 + r * 0.40) * w;
        const legL_hip = Math.sin(ph) * stride;
        const legR_hip = Math.sin(ph + Math.PI) * stride;
        // Flexion natural de rodilla solo cuando la pierna va hacia atras/eleva
        const legL_kn  = Math.pow(Math.max(0, -Math.cos(ph)), 1.25) * (0.58 + r * 0.44) * w;
        const legR_kn  = Math.pow(Math.max(0,  Math.cos(ph)), 1.25) * (0.58 + r * 0.44) * w;

        const armSw = (0.36 + r * 0.46) * w;
        const elbBase = -0.10 - w * 0.16 - r * 0.62;

        pts.legL.hip.rotation.x  = legL_hip;
        pts.legL.knee.rotation.x = legL_kn;
        pts.legR.hip.rotation.x  = legR_hip;
        pts.legR.knee.rotation.x = legR_kn;
        pts.armL.sh.rotation.x   = -Math.sin(ph) * armSw;
        pts.armL.elbow.rotation.x = elbBase - Math.max(0, -Math.sin(ph)) * 0.22 * w;
        pts.armR.sh.rotation.x   =  Math.sin(ph) * armSw;
        pts.armR.elbow.rotation.x = elbBase - Math.max(0,  Math.sin(ph)) * 0.22 * w;

        // Balanceo natural del torso y cadencia suave de pasos
        pts.upper.rotation.x = (0.045 + r * 0.19) * w;
        pts.upper.rotation.y = Math.sin(ph) * (0.045 + r * 0.04) * w;
        pts.upper.rotation.z = Math.cos(ph) * 0.018 * w;
        const breath = Math.sin(now * 0.0024) * 0.009 * (1 - w);
        pts.upper.position.y = 0.99 + breath;
        RT.rigGroup.position.y = Math.abs(Math.sin(ph)) * (0.026 + r * 0.042) * w;
      }
    } catch (_) {}
  }

  // ==================== 4. SELECTOR 3D INTERACTIVO 360 ====================
  const PREV = { renderer: null, scene: null, camera: null, pivot: null, raf: 0, rotY: 0.25, zoom: false, dragging: false, lastX: 0 };
  function stopPreview() { if (PREV.raf) { cancelAnimationFrame(PREV.raf); PREV.raf = 0; } PREV.dragging = false; }

  function injectModalStyles() {
    if (document.getElementById("thrax-avpro-v28-css")) return;
    const st = document.createElement("style");
    st.id = "thrax-avpro-v28-css";
    st.textContent = `
      #modal-thrax-avpro {
        position: fixed; inset: 0; z-index: 175;
        background: rgba(4, 8, 18, 0.88); backdrop-filter: blur(10px);
        display: flex; align-items: center; justify-content: center;
        padding: 14px; user-select: none; color: #f8fafc;
        font-family: "Inter", "Segoe UI", system-ui, sans-serif;
      }
      #modal-thrax-avpro.hidden { display: none !important; }
      .avp-shell {
        width: 100%; max-width: 820px; max-height: 92vh; overflow: hidden;
        display: flex; flex-direction: column;
        background: linear-gradient(180deg, #0b1326 0%, #060a14 100%);
        border: 1.5px solid rgba(56, 189, 248, 0.65);
        box-shadow: 0 28px 72px rgba(0, 0, 0, 0.88);
      }
      .avp-grid { display: grid; grid-template-columns: minmax(250px, 1.15fr) minmax(240px, 1fr); gap: 16px; padding: 16px; overflow-y: auto; }
      @media (max-width: 700px) { .avp-grid { grid-template-columns: 1fr; } }
      .avp-stage {
        position: relative; height: 320px; overflow: hidden;
        background: radial-gradient(circle at 50% 45%, rgba(125, 211, 252, 0.24), rgba(6, 11, 22, 0.96) 72%),
          linear-gradient(rgba(148, 163, 184, 0.06) 1px, transparent 1px),
          linear-gradient(90deg, rgba(148, 163, 184, 0.06) 1px, transparent 1px);
        background-size: 100% 100%, 24px 24px, 24px 24px;
        border: 1px solid rgba(56, 189, 248, 0.42); cursor: grab; touch-action: none;
      }
      .avp-stage:active { cursor: grabbing; }
      .avp-stage canvas { width: 100%; height: 100%; display: block; }
      .avp-card {
        padding: 14px 16px; background: rgba(12, 20, 36, 0.92);
        border: 1.5px solid rgba(71, 85, 105, 0.55); cursor: pointer;
        display: flex; flex-direction: column; gap: 6px;
        transition: border-color 0.15s ease, transform 0.1s ease;
      }
      .avp-card:hover { border-color: #38bdf8; transform: translateX(2px); }
      .avp-card.is-male.is-sel { border-color: #38bdf8; border-left: 4px solid #38bdf8; background: linear-gradient(125deg, rgba(2, 132, 199, 0.26), rgba(11, 19, 36, 0.96)); }
      .avp-card.is-female.is-sel { border-color: #f472b6; border-left: 4px solid #f472b6; background: linear-gradient(125deg, rgba(219, 39, 119, 0.22), rgba(11, 19, 36, 0.96)); }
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
        const amb = new THREE.HemisphereLight(0xf0f9ff, 0x1e293b, 1.38);
        const key = new THREE.DirectionalLight(0xffffff, 1.28); key.position.set(2.4, 3.8, 3.6);
        const rim = new THREE.DirectionalLight(0x38bdf8, 1.12); rim.position.set(-2.8, 2.2, -2.5);
        const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.80, 0.12, 28), new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.80, roughness: 0.30 })); ped.position.y = -0.06;
        const ring = new THREE.Mesh(new THREE.TorusGeometry(0.72, 0.022, 8, 32), new THREE.MeshBasicMaterial({ color: 0x38bdf8 })); ring.rotation.x = Math.PI / 2; ring.position.y = 0.01;
        PREV.pivot = new THREE.Group();
        PREV.scene.add(amb, key, rim, ped, ring, PREV.pivot);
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
        if (!PREV.dragging) PREV.rotY += 0.007;
        PREV.pivot.rotation.y = PREV.rotY;
        const wantY = PREV.zoom ? 1.64 : 1.12, wantZ = PREV.zoom ? 1.50 : 3.28, lookY = PREV.zoom ? 1.60 : 0.96;
        PREV.camera.position.set(0, PREV.camera.position.y + (wantY - PREV.camera.position.y) * 0.14, PREV.camera.position.z + (wantZ - PREV.camera.position.z) * 0.14);
        PREV.camera.lookAt(0, lookY, 0);
        PREV.renderer.render(PREV.scene, PREV.camera);
        PREV.raf = requestAnimationFrame(loop);
      };
      PREV.camera.position.set(0, PREV.zoom ? 1.64 : 1.12, PREV.zoom ? 1.50 : 3.28);
      PREV.raf = requestAnimationFrame(loop);
    } catch (_) {}
  }

  function ensureModalDOM() {
    if (document.getElementById("modal-thrax-avpro")) return;
    injectModalStyles();
    const mod = document.createElement("div");
    mod.id = "modal-thrax-avpro"; mod.className = "hidden";
    mod.innerHTML = `
      <div class="avp-shell">
        <div style="padding:14px 18px;background:#070c18;border-bottom:1px solid rgba(148,163,184,0.18);display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <div style="font-family:ui-monospace,Menlo,monospace;font-size:10px;font-weight:900;letter-spacing:0.16em;color:#38bdf8;">SERIE AZUL // PIXEL-ART 3D HD</div>
            <h2 style="margin:2px 0 0;font-size:17px;font-weight:900;color:#ffffff;">SELECCIÓN DE AVATAR 3D</h2>
          </div>
          <button id="btn-avp-close" type="button" style="padding:7px 16px;border:none;background:linear-gradient(95deg,#0284c7,#38bdf8);color:#060a14;font-family:ui-monospace,Menlo,monospace;font-size:11px;font-weight:900;cursor:pointer;">CONFIRMAR</button>
        </div>
        <div class="avp-grid">
          <div>
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:6px;">
              <span style="font-family:ui-monospace,Menlo,monospace;font-size:10px;color:#94a3b8;letter-spacing:0.08em;">ARRASTRA PARA GIRAR 360°</span>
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
      { id: "male", cls: "is-male", badge: "#38bdf8", title: "MASCULINO", sub: "SERIE AZUL · PIXEL HD", desc: "Piel azul celeste, cabello castaño ondulado en capas, polo blanco manga corta con detalles pixel-art, mochila negra con correas y pantalón cargo gris." },
      { id: "female", cls: "is-female", badge: "#f472b6", title: "FEMENINO", sub: "SERIE AZUL · PIXEL HD", desc: "Piel azul celeste con pecas sutiles, melena negra larga ondulada con flequillo abierto, polo blanco entallado manga corta, cinturón y pantalón cargo gris." }
    ];
    box.innerHTML = "";
    list.forEach(item => {
      const sel = (item.id === cur);
      const c = document.createElement("div");
      c.className = "avp-card " + item.cls + (sel ? " is-sel" : "");
      c.innerHTML = `
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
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

  function setGender(gender) {
    const g = saveGender(gender);
    const rig = gRig();
    if (rig) applyToRig(rig, g);
  }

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

  function boot() {
    mountLobbyAndSettingsHooks();
    setInterval(mountLobbyAndSettingsHooks, 350);
    animLoop();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
