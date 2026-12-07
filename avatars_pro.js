/* ============================================================================
   THRAXDEB v27 — AVATARES 3D CEL-SHADED (MASCULINO Y FEMENINO SERIE AZUL)
   - Cel-shading de 4 bandas + delineado tinta oscuro
   - Rostro HD 512x512, cabello esculpido y polo blanco + cargo gris
   - Selector 3D interactivo 360 conectado al Lobby, Tuerca y BeastKill Pro
   ============================================================================ */
(function initThraxAvatarsProV27() {
  const STORAGE_KEY = "thrax_pro_avatar_gender_v27";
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
        if (k && /avatar.*gender|gender.*avatar/i.test(k)) {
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
        if (k && /avatar.*gender|gender.*avatar/i.test(k)) localStorage.setItem(k, g);
      }
    } catch (_) {}
    return g;
  }

  const CACHE = { grad: null, faces: {}, cloth: {}, pants: null, inkMat: null };

  function getToonGradient() {
    if (CACHE.grad) return CACHE.grad;
    const c = document.createElement("canvas"); c.width = 4; c.height = 1;
    const x = c.getContext("2d");
    ["#7b8ea6", "#b2c3d8", "#e1eaf4", "#ffffff"].forEach((col, i) => { x.fillStyle = col; x.fillRect(i, 0, 1, 1); });
    const t = new THREE.CanvasTexture(c);
    t.minFilter = THREE.NearestFilter; t.magFilter = THREE.NearestFilter; t.generateMipmaps = false;
    CACHE.grad = t;
    return t;
  }

  function toonMat(hex, mapTex, extra) {
    const cfg = Object.assign({ color: hex, gradientMap: getToonGradient() }, extra || {});
    if (mapTex) cfg.map = mapTex;
    return new THREE.MeshToonMaterial(cfg);
  }

  function getInkMat() {
    if (!CACHE.inkMat) CACHE.inkMat = new THREE.MeshBasicMaterial({ color: 0x0b1120, side: THREE.BackSide });
    return CACHE.inkMat;
  }

  function addOutline(mesh, pad) {
    const s = 1 + (pad || 0.048);
    const out = new THREE.Mesh(mesh.geometry, getInkMat());
    out.scale.set(s, s, s);
    out.userData._isInkOutline = true;
    mesh.add(out);
    return mesh;
  }

  function getPoloTexture(isFemale) {
    const k = isFemale ? "f" : "m";
    if (CACHE.cloth[k]) return CACHE.cloth[k];
    const c = document.createElement("canvas"); c.width = 256; c.height = 256;
    const x = c.getContext("2d");
    x.fillStyle = "#f4f7fb"; x.fillRect(0, 0, 256, 256);
    const gL = x.createLinearGradient(0, 0, 68, 0);
    gL.addColorStop(0, "rgba(148,163,184,0.34)"); gL.addColorStop(1, "rgba(148,163,184,0)");
    x.fillStyle = gL; x.fillRect(0, 0, 68, 256);
    const gR = x.createLinearGradient(188, 0, 256, 0);
    gR.addColorStop(0, "rgba(148,163,184,0)"); gR.addColorStop(1, "rgba(148,163,184,0.34)");
    x.fillStyle = gR; x.fillRect(188, 0, 68, 256);
    x.fillStyle = "rgba(100,116,139,0.22)"; x.fillRect(0, 240, 256, 3);
    x.fillStyle = "#e2e8f0"; x.fillRect(118, 0, 20, 86);
    x.strokeStyle = "rgba(51,65,85,0.45)"; x.lineWidth = 2; x.strokeRect(118, 0, 20, 86);
    [28, 56].forEach(by => {
      x.fillStyle = "#475569"; x.beginPath(); x.arc(128, by, 4, 0, Math.PI * 2); x.fill();
      x.fillStyle = "#f8fafc"; x.beginPath(); x.arc(127, by - 1, 1.4, 0, Math.PI * 2); x.fill();
    });
    if (isFemale) {
      x.strokeStyle = "rgba(148,163,184,0.32)"; x.lineWidth = 3;
      x.beginPath(); x.moveTo(92, 118); x.quadraticCurveTo(96, 178, 86, 232); x.stroke();
      x.beginPath(); x.moveTo(164, 118); x.quadraticCurveTo(160, 178, 170, 232); x.stroke();
    }
    const t = new THREE.CanvasTexture(c);
    CACHE.cloth[k] = t;
    return t;
  }

  function getCargoPantsTexture() {
    if (CACHE.pants) return CACHE.pants;
    const c = document.createElement("canvas"); c.width = 256; c.height = 256;
    const x = c.getContext("2d");
    x.fillStyle = "#2d3542"; x.fillRect(0, 0, 256, 256);
    x.strokeStyle = "rgba(15,23,42,0.55)"; x.lineWidth = 3;
    x.beginPath(); x.moveTo(0, 128); x.lineTo(256, 128); x.stroke();
    x.beginPath(); x.moveTo(0, 146); x.lineTo(256, 146); x.stroke();
    x.fillStyle = "rgba(255,255,255,0.05)"; x.fillRect(108, 0, 40, 256);
    const t = new THREE.CanvasTexture(c);
    CACHE.pants = t;
    return t;
  }

  function getFaceDecalTexture(isFemale) {
    const k = isFemale ? "f" : "m";
    if (CACHE.faces[k]) return CACHE.faces[k];
    const c = document.createElement("canvas"); c.width = 512; c.height = 512;
    const x = c.getContext("2d");
    x.clearRect(0, 0, 512, 512);

    x.fillStyle = isFemale ? "rgba(96, 152, 206, 0.24)" : "rgba(86, 138, 188, 0.16)";
    x.beginPath(); x.ellipse(142, 308, 42, 18, -0.08, 0, Math.PI * 2); x.fill();
    x.beginPath(); x.ellipse(370, 308, 42, 18,  0.08, 0, Math.PI * 2); x.fill();

    if (isFemale) {
      x.fillStyle = "rgba(52, 92, 134, 0.56)";
      [[136,294],[154,302],[168,292],[146,314],[344,292],[358,302],[376,294],[366,314],[244,288],[268,288]].forEach(([fx, fy]) => {
        x.beginPath(); x.arc(fx, fy, 3.6, 0, Math.PI * 2); x.fill();
      });
    }

    x.strokeStyle = isFemale ? "#0f1522" : "#56321d";
    x.lineWidth = isFemale ? 11 : 15; x.lineCap = "round";
    x.beginPath(); x.moveTo(116, 182); x.quadraticCurveTo(164, isFemale ? 160 : 168, 212, 178); x.stroke();
    x.beginPath(); x.moveTo(396, 182); x.quadraticCurveTo(348, isFemale ? 160 : 168, 300, 178); x.stroke();

    const drawEye = (cx, isRightSide) => {
      const cy = 248, rx = isFemale ? 44 : 40, ry = isFemale ? 38 : 30;
      x.fillStyle = "#ffffff"; x.beginPath(); x.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2); x.fill();
      const ig = x.createLinearGradient(cx, cy - ry, cx, cy + ry);
      ig.addColorStop(0, "#0b1324"); ig.addColorStop(0.48, "#1e2e4a"); ig.addColorStop(0.82, "#38bdf8"); ig.addColorStop(1, "#bae6fd");
      x.fillStyle = ig; x.beginPath(); x.ellipse(cx, cy + 2, isFemale ? 27 : 24, isFemale ? 31 : 25, 0, 0, Math.PI * 2); x.fill();
      x.fillStyle = "#060a14"; x.beginPath(); x.arc(cx, cy + 3, isFemale ? 13 : 11.5, 0, Math.PI * 2); x.fill();
      x.fillStyle = "#ffffff";
      x.beginPath(); x.arc(cx - 10, cy - 12, isFemale ? 9.5 : 8, 0, Math.PI * 2); x.fill();
      x.beginPath(); x.arc(cx + 11, cy + 12, isFemale ? 5 : 4.2, 0, Math.PI * 2); x.fill();
      x.strokeStyle = "#090d16"; x.lineWidth = isFemale ? 13 : 10;
      x.beginPath(); x.arc(cx, cy + 4, rx + 2, Math.PI * 1.08, Math.PI * 1.92); x.stroke();
      if (isFemale) {
        const wingX = isRightSide ? (cx + rx - 2) : (cx - rx + 2), dir = isRightSide ? 1 : -1;
        x.lineWidth = 8; x.beginPath(); x.moveTo(wingX, cy - 6); x.lineTo(wingX + dir * 16, cy - 18); x.stroke();
      }
      x.lineWidth = 4; x.strokeStyle = "rgba(15, 23, 42, 0.55)";
      x.beginPath(); x.arc(cx, cy - 2, rx - 4, Math.PI * 0.18, Math.PI * 0.82); x.stroke();
    };
    drawEye(164, false); drawEye(348, true);

    x.strokeStyle = "#3a658f"; x.lineWidth = 6; x.lineCap = "round";
    x.beginPath(); x.moveTo(256, 266); x.lineTo(251, 304); x.lineTo(264, 308); x.stroke();
    x.strokeStyle = isFemale ? "#2d5175" : "#244260"; x.lineWidth = isFemale ? 8 : 8.5;
    x.beginPath();
    if (isFemale) { x.moveTo(214, 362); x.quadraticCurveTo(256, 386, 298, 362); }
    else { x.moveTo(212, 366); x.quadraticCurveTo(258, 382, 302, 358); }
    x.stroke();
    x.strokeStyle = "rgba(52, 92, 134, 0.35)"; x.lineWidth = 4;
    x.beginPath(); x.moveTo(240, 392); x.lineTo(272, 392); x.stroke();

    const t = new THREE.CanvasTexture(c);
    CACHE.faces[k] = t;
    return t;
  }

  function buildProAvatar3D(gender) {
    const isFemale = (normGender(gender) === "female");
    const root = new THREE.Group();
    root.userData._isProAvatarV27 = true;
    root.userData.gender = isFemale ? "female" : "male";

    const skinM  = toonMat(isFemale ? 0xa7d4f4 : 0x9bc9eb);
    const poloM  = toonMat(0xffffff, getPoloTexture(isFemale));
    const colM   = toonMat(0xe2e8f0);
    const pantsM = toonMat(0xffffff, getCargoPantsTexture());
    const pDarkM = toonMat(0x232a36);
    const beltM  = toonMat(0x111827);
    const buckM  = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.85, roughness: 0.22 });
    const shoeM  = toonMat(0x171d29);
    const soleM  = toonMat(0xe2e8f0);
    const hairM  = toonMat(isFemale ? 0x151b29 : 0x6f4328);
    const hairHi = toonMat(isFemale ? 0x26324d : 0x8a5636);
    const packM  = toonMat(0x1b2230);
    const packAc = toonMat(0x2d3748);

    const makeLeg = (sx) => {
      const hip = new THREE.Group(); hip.position.set(sx, 0.90, 0);
      const rTop = isFemale ? 0.094 : 0.106, rMid = isFemale ? 0.078 : 0.088, rBot = isFemale ? 0.064 : 0.074;
      const thigh = addOutline(new THREE.Mesh(new THREE.CylinderGeometry(rTop, rMid, 0.44, 14), pantsM), 0.055);
      thigh.position.y = -0.22; thigh.castShadow = true;
      const pkt = addOutline(new THREE.Mesh(new THREE.BoxGeometry(0.052, 0.145, 0.125), pDarkM), 0.06);
      pkt.position.set(sx > 0 ? rTop * 0.88 : -rTop * 0.88, -0.24, 0.01);
      const flap = new THREE.Mesh(new THREE.BoxGeometry(0.058, 0.038, 0.132), beltM);
      flap.position.set(sx > 0 ? rTop * 0.90 : -rTop * 0.90, -0.17, 0.01);
      const knee = new THREE.Group(); knee.position.y = -0.44;
      const shin = addOutline(new THREE.Mesh(new THREE.CylinderGeometry(rMid * 0.98, rBot, 0.36, 14), pantsM), 0.055);
      shin.position.y = -0.18; shin.castShadow = true;
      const boot = addOutline(new THREE.Mesh(new THREE.BoxGeometry(0.140, 0.105, 0.275), shoeM), 0.055); boot.position.set(0, -0.39, 0.045);
      const sole = new THREE.Mesh(new THREE.BoxGeometry(0.150, 0.036, 0.290), soleM); sole.position.set(0, -0.445, 0.045);
      const cuff = new THREE.Mesh(new THREE.CylinderGeometry(rBot * 1.12, rBot * 1.15, 0.06, 12), beltM); cuff.position.y = -0.33;
      const lace = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.025, 0.08), soleM); lace.position.set(0, -0.335, 0.085);
      knee.add(shin, boot, sole, cuff, lace);
      hip.add(thigh, pkt, flap, knee);
      return { hip, knee };
    };
    const legL = makeLeg(isFemale ? -0.118 : -0.136), legR = makeLeg(isFemale ? 0.118 : 0.136);

    const pelvis = addOutline(new THREE.Mesh(new THREE.CylinderGeometry(isFemale ? 0.195 : 0.212, isFemale ? 0.205 : 0.202, 0.22, 16), pantsM), 0.045);
    pelvis.position.y = 0.90; pelvis.scale.set(isFemale ? 1.12 : 1.16, 1.0, 0.76);
    const belt = new THREE.Mesh(new THREE.CylinderGeometry(isFemale ? 0.202 : 0.220, isFemale ? 0.202 : 0.220, 0.064, 16), beltM);
    belt.position.y = 0.99; belt.scale.set(isFemale ? 1.12 : 1.16, 1.0, 0.78);
    const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.072, 0.050, 0.036), buckM); buckle.position.set(0, 0.99, 0.172);

    const upper = new THREE.Group(); upper.position.y = 0.99;
    const tTop = isFemale ? 0.215 : 0.262, tBot = isFemale ? 0.172 : 0.212;
    const torso = addOutline(new THREE.Mesh(new THREE.CylinderGeometry(tTop, tBot, 0.56, 18), poloM), 0.042);
    torso.position.y = 0.29; torso.scale.set(isFemale ? 1.12 : 1.18, 1.0, isFemale ? 0.68 : 0.70); torso.rotation.y = Math.PI; torso.castShadow = true;

    const colRing = new THREE.Mesh(new THREE.CylinderGeometry(0.112, 0.145, 0.075, 14), colM); colRing.position.set(0, 0.575, -0.005);
    const lapelL = new THREE.Mesh(new THREE.BoxGeometry(0.095, 0.055, 0.045), colM); lapelL.position.set(-0.068, 0.555, 0.115); lapelL.rotation.set(0.28, 0.28, -0.35);
    const lapelR = new THREE.Mesh(new THREE.BoxGeometry(0.095, 0.055, 0.045), colM); lapelR.position.set( 0.068, 0.555, 0.115); lapelR.rotation.set(0.28, -0.28,  0.35);
    upper.add(torso, colRing, lapelL, lapelR);

    if (!isFemale) {
      const pack = addOutline(new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.43, 0.19), packM), 0.05); pack.position.set(0, 0.32, -0.255); pack.castShadow = true;
      const packTop = new THREE.Mesh(new THREE.CylinderGeometry(0.175, 0.175, 0.18, 12, 1, false, 0, Math.PI), packM);
      packTop.rotation.set(0, Math.PI / 2, Math.PI / 2); packTop.position.set(0, 0.53, -0.255);
      const packPkt = addOutline(new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.18, 0.07), packAc), 0.06); packPkt.position.set(0, 0.21, -0.355);
      const zip = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.018, 0.02), buckM); zip.position.set(0, 0.28, -0.392);
      [-0.17, 0.17].forEach(sx => {
        const stFront = new THREE.Mesh(new THREE.BoxGeometry(0.056, 0.46, 0.026), packM); stFront.position.set(sx, 0.34, 0.178); stFront.rotation.x = -0.06;
        const stTop   = new THREE.Mesh(new THREE.BoxGeometry(0.058, 0.032, 0.37), packM); stTop.position.set(sx, 0.578, -0.01);
        const stClip  = new THREE.Mesh(new THREE.BoxGeometry(0.064, 0.042, 0.034), packAc); stClip.position.set(sx, 0.25, 0.182);
        upper.add(stFront, stTop, stClip);
      });
      upper.add(pack, packTop, packPkt, zip);
    }

    const neck = addOutline(new THREE.Mesh(new THREE.CylinderGeometry(0.064, 0.078, 0.12, 12), skinM), 0.06); neck.position.y = 0.625;
    const headGrp = new THREE.Group(); headGrp.position.y = 0.815;
    const headBase = addOutline(new THREE.Mesh(new THREE.SphereGeometry(0.182, 22, 18), skinM), 0.045); headBase.scale.set(0.94, 1.05, 0.95); headBase.castShadow = true;

    const faceGeo = new THREE.SphereGeometry(0.184, 22, 16, Math.PI * 0.72, Math.PI * 0.56, Math.PI * 0.22, Math.PI * 0.56);
    const faceShell = new THREE.Mesh(faceGeo, new THREE.MeshBasicMaterial({ map: getFaceDecalTexture(isFemale), transparent: true, depthWrite: false }));
    faceShell.rotation.y = -Math.PI / 2; faceShell.scale.set(0.94, 1.05, 0.95);

    [-0.172, 0.172].forEach(ex => {
      const ear = addOutline(new THREE.Mesh(new THREE.SphereGeometry(0.040, 10, 8), skinM), 0.08);
      ear.scale.set(0.52, 1.05, 0.78); ear.position.set(ex, -0.012, 0.005); headGrp.add(ear);
    });
    headGrp.add(headBase, faceShell);

    const hairGrp = new THREE.Group();
    const crown = addOutline(new THREE.Mesh(new THREE.SphereGeometry(0.198, 18, 14, 0, Math.PI * 2, 0, Math.PI * 0.56), hairM), 0.048);
    crown.scale.set(0.98, 1.04, 1.00); crown.position.set(0, 0.032, -0.012); hairGrp.add(crown);

    if (isFemale) {
      const backUpper = addOutline(new THREE.Mesh(new THREE.SphereGeometry(0.205, 16, 12), hairM), 0.048); backUpper.scale.set(1.06, 1.05, 0.76); backUpper.position.set(0, 0.01, -0.085);
      const backFlow  = addOutline(new THREE.Mesh(new THREE.CylinderGeometry(0.195, 0.245, 0.44, 16), hairM), 0.048); backFlow.scale.set(1.06, 1.0, 0.54); backFlow.position.set(0, -0.22, -0.105);
      [-1, 1].forEach(s => {
        const lockTop = addOutline(new THREE.Mesh(new THREE.SphereGeometry(0.082, 12, 10), hairM), 0.06); lockTop.scale.set(0.75, 1.65, 0.85); lockTop.position.set(s * 0.168, -0.04, 0.055);
        const lockBot = addOutline(new THREE.Mesh(new THREE.SphereGeometry(0.086, 12, 10), hairM), 0.06); lockBot.scale.set(0.82, 1.60, 0.88); lockBot.position.set(s * 0.192, -0.24, 0.02);
        const bang    = addOutline(new THREE.Mesh(new THREE.SphereGeometry(0.088, 12, 10), hairM), 0.06); bang.scale.set(1.22, 0.62, 0.68); bang.position.set(s * 0.082, 0.145, 0.142); bang.rotation.z = -s * 0.32;
        hairGrp.add(lockTop, lockBot, bang);
      });
      const sheen = new THREE.Mesh(new THREE.TorusGeometry(0.145, 0.012, 6, 20, Math.PI * 0.65), hairHi);
      sheen.rotation.set(Math.PI / 2.2, 0, Math.PI * 0.18); sheen.position.set(0, 0.155, 0.03);
      hairGrp.add(backUpper, backFlow, sheen);
    } else {
      const backH = addOutline(new THREE.Mesh(new THREE.SphereGeometry(0.200, 16, 12), hairM), 0.048); backH.scale.set(1.00, 1.02, 0.78); backH.position.set(0, 0.02, -0.072);
      hairGrp.add(backH);
      [[-0.125,0.162,0.118,0.078,1.1,0.85],[-0.042,0.182,0.136,0.084,1.15,0.82],[0.052,0.178,0.136,0.084,1.15,0.82],
       [0.132,0.156,0.112,0.076,1.05,0.85],[-0.160,0.095,0.068,0.072,0.85,1.20],[0.160,0.095,0.068,0.072,0.85,1.20],
       [-0.085,0.212,0.020,0.092,1.15,0.88],[0.082,0.214,0.018,0.090,1.15,0.88],[0.000,0.218,-0.04,0.096,1.20,0.85]]
        .forEach(([tx, ty, tz, tr, sx, sy], idx) => {
          const tMesh = addOutline(new THREE.Mesh(new THREE.SphereGeometry(tr, 10, 8), idx % 3 === 1 ? hairHi : hairM), 0.058);
          tMesh.scale.set(sx, sy, 0.92); tMesh.position.set(tx, ty, tz); hairGrp.add(tMesh);
        });
    }
    headGrp.add(hairGrp);
    upper.add(neck, headGrp);

    const makeArm = (sx) => {
      const sh = new THREE.Group(); sh.position.set(sx, 0.51, 0);
      const rSlv = isFemale ? 0.068 : 0.080, rArm = isFemale ? 0.048 : 0.060;
      const cap = addOutline(new THREE.Mesh(new THREE.SphereGeometry(rSlv * 1.04, 12, 10), poloM), 0.055);
      const slv = addOutline(new THREE.Mesh(new THREE.CylinderGeometry(rSlv, rSlv * 0.96, 0.19, 12), poloM), 0.055); slv.position.y = -0.095; slv.castShadow = true;
      const uaSkin = addOutline(new THREE.Mesh(new THREE.CylinderGeometry(rArm, rArm * 0.90, 0.14, 12), skinM), 0.055); uaSkin.position.y = -0.24;
      const elbow = new THREE.Group(); elbow.position.y = -0.30;
      const fa = addOutline(new THREE.Mesh(new THREE.CylinderGeometry(rArm * 0.88, rArm * 0.72, 0.24, 12), skinM), 0.058); fa.position.y = -0.12; fa.castShadow = true;
      const hand = addOutline(new THREE.Mesh(new THREE.BoxGeometry(rArm * 1.15, 0.082, 0.086), skinM), 0.065); hand.position.y = -0.27;
      elbow.add(fa, hand);
      sh.add(cap, slv, uaSkin, elbow);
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

  const RT = { rigGroup: null, currentGender: "", lastPos: null, hasLastPos: false, phase: 0, lastTs: performance.now() };

  function applyToRig(rig, gender) {
    if (!window.THREE || !rig) return;
    const g = normGender(gender || getSavedGender());
    rig.children.forEach(ch => {
      if (!ch || (ch.userData && ch.userData._isProAvatarV27)) return;
      if (ch.isLight || ch.isCamera) return;
      ch.visible = false;
      if (ch.userData) ch.userData._hiddenByProV27 = true;
    });
    if (RT.rigGroup && RT.rigGroup.parent === rig && RT.currentGender === g) return;
    if (RT.rigGroup && RT.rigGroup.parent) RT.rigGroup.parent.remove(RT.rigGroup);

    const av = buildProAvatar3D(g);
    av.rotation.y = RIG_LOCAL_ROT_Y;
    rig.add(av);
    RT.rigGroup = av;
    RT.currentGender = g;
  }

  function animLoop() {
    requestAnimationFrame(animLoop);
    if (!window.THREE) return;
    const now = performance.now();
    const dt = Math.min(0.05, Math.max(0.001, (now - RT.lastTs) / 1000));
    RT.lastTs = now;

    const st = gSt(), rig = gRig();
    if (!rig) return;
    applyToRig(rig, getSavedGender());
    rig.children.forEach(ch => { if (ch && ch.userData && ch.userData._hiddenByProV27 && ch.visible) ch.visible = false; });

    if (RT.rigGroup && RT.rigGroup.userData.parts && st && st.player) {
      const pts = RT.rigGroup.userData.parts;
      if (!RT.lastPos) RT.lastPos = new THREE.Vector3();
      let spd = 0;
      if (RT.hasLastPos) spd = Math.hypot(st.player.pos.x - RT.lastPos.x, st.player.pos.z - RT.lastPos.z) / Math.max(dt, 0.008);
      RT.lastPos.copy(st.player.pos); RT.hasLastPos = true;

      if (spd > 0.25) {
        RT.phase += dt * Math.min(13.5, spd * 2.15);
        const ph = RT.phase, sw = Math.sin(ph) * 0.66;
        pts.legL.hip.rotation.x = sw; pts.legL.knee.rotation.x = Math.max(0, -Math.cos(ph)) * 0.72;
        pts.legR.hip.rotation.x = -sw; pts.legR.knee.rotation.x = Math.max(0, Math.cos(ph)) * 0.72;
        pts.armL.sh.rotation.x = -sw * 0.58; pts.armL.elbow.rotation.x = -0.24 - Math.max(0, -sw) * 0.35;
        pts.armR.sh.rotation.x =  sw * 0.58; pts.armR.elbow.rotation.x = -0.24 - Math.max(0,  sw) * 0.35;
        pts.upper.rotation.x = 0.07;
        RT.rigGroup.position.y = Math.abs(Math.sin(ph)) * 0.05;
      } else {
        pts.legL.hip.rotation.x *= 0.78; pts.legL.knee.rotation.x *= 0.78;
        pts.legR.hip.rotation.x *= 0.78; pts.legR.knee.rotation.x *= 0.78;
        pts.armL.sh.rotation.x  *= 0.78; pts.armL.elbow.rotation.x = pts.armL.elbow.rotation.x * 0.78 - 0.06 * 0.22;
        pts.armR.sh.rotation.x  *= 0.78; pts.armR.elbow.rotation.x = pts.armR.elbow.rotation.x * 0.78 - 0.06 * 0.22;
        pts.upper.rotation.x *= 0.80; RT.rigGroup.position.y *= 0.80;
        pts.upper.position.y = 0.99 + Math.sin(now * 0.0026) * 0.012;
      }
    }
  }

  const PREV = { renderer: null, scene: null, camera: null, pivot: null, raf: 0, rotY: 0.25, zoom: false, dragging: false, lastX: 0 };
  function stopPreview() { if (PREV.raf) { cancelAnimationFrame(PREV.raf); PREV.raf = 0; } PREV.dragging = false; }

  function injectModalStyles() {
    if (document.getElementById("thrax-avpro-v27-css")) return;
    const st = document.createElement("style");
    st.id = "thrax-avpro-v27-css";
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
      .avp-grid {
        display: grid; grid-template-columns: minmax(250px, 1.15fr) minmax(240px, 1fr);
        gap: 16px; padding: 16px; overflow-y: auto;
      }
      @media (max-width: 700px) { .avp-grid { grid-template-columns: 1fr; } }
      .avp-stage {
        position: relative; height: 320px; overflow: hidden;
        background:
          radial-gradient(circle at 50% 45%, rgba(125, 211, 252, 0.24), rgba(6, 11, 22, 0.96) 72%),
          linear-gradient(rgba(148, 163, 184, 0.06) 1px, transparent 1px),
          linear-gradient(90deg, rgba(148, 163, 184, 0.06) 1px, transparent 1px);
        background-size: 100% 100%, 24px 24px, 24px 24px;
        border: 1px solid rgba(56, 189, 248, 0.42);
        cursor: grab; touch-action: none;
      }
      .avp-stage:active { cursor: grabbing; }
      .avp-stage canvas { width: 100%; height: 100%; display: block; }
      .avp-card {
        padding: 14px 16px; background: rgba(12, 20, 36, 0.92);
        border: 1.5px solid rgba(71, 85, 105, 0.55); cursor: pointer;
        display: flex; flex-direction: column; gap: 6px;
        transition: border-color 0.15s ease, transform 0.1s ease, box-shadow 0.15s ease;
      }
      .avp-card:hover { border-color: #38bdf8; transform: translateX(2px); }
      .avp-card.is-male.is-sel {
        border-color: #38bdf8; border-left: 4px solid #38bdf8;
        background: linear-gradient(125deg, rgba(2, 132, 199, 0.26), rgba(11, 19, 36, 0.96));
      }
      .avp-card.is-female.is-sel {
        border-color: #f472b6; border-left: 4px solid #f472b6;
        background: linear-gradient(125deg, rgba(219, 39, 119, 0.22), rgba(11, 19, 36, 0.96));
      }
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
        const amb = new THREE.HemisphereLight(0xf0f9ff, 0x1e293b, 1.35);
        const key = new THREE.DirectionalLight(0xffffff, 1.25); key.position.set(2.4, 3.8, 3.6);
        const rim = new THREE.DirectionalLight(0x38bdf8, 1.10); rim.position.set(-2.8, 2.2, -2.5);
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
        const wantY = PREV.zoom ? 1.62 : 1.12, wantZ = PREV.zoom ? 1.55 : 3.28, lookY = PREV.zoom ? 1.58 : 0.96;
        PREV.camera.position.set(0, PREV.camera.position.y + (wantY - PREV.camera.position.y) * 0.14, PREV.camera.position.z + (wantZ - PREV.camera.position.z) * 0.14);
        PREV.camera.lookAt(0, lookY, 0);
        PREV.renderer.render(PREV.scene, PREV.camera);
        PREV.raf = requestAnimationFrame(loop);
      };
      PREV.camera.position.set(0, PREV.zoom ? 1.62 : 1.12, PREV.zoom ? 1.55 : 3.28);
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
            <div style="font-family:ui-monospace,Menlo,monospace;font-size:10px;font-weight:900;letter-spacing:0.16em;color:#38bdf8;">SERIE AZUL // CEL-SHADING HD</div>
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
      { id: "male", cls: "is-male", badge: "#38bdf8", title: "MASCULINO", sub: "SERIE AZUL · EDICIÓN OFICIAL", desc: "Piel azul celeste, cabello castaño ondulado en capas, polo blanco manga corta con cuello y botones, mochila negra con correas y pantalón cargo gris." },
      { id: "female", cls: "is-female", badge: "#f472b6", title: "FEMENINO", sub: "SERIE AZUL · EDICIÓN OFICIAL", desc: "Piel azul celeste con pecas sutiles, melena negra larga ondulada con flequillo abierto, polo blanco entallado manga corta, cinturón y pantalón cargo oscuro." }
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
    const dock = document.getElementById("thrax-lobby-icon-dock");
    if (dock && !document.getElementById("btn-lobby-avpro")) {
      const btn = document.createElement("button");
      btn.id = "btn-lobby-avpro"; btn.type = "button"; btn.className = "thrax-sym-btn";
      btn.style.borderRightColor = "#38bdf8"; btn.title = "Avatares 3D (Masculino / Femenino)";
      btn.innerHTML = `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" stroke-width="2" stroke-linecap="square"><polygon points="8.5,4 12,6 12,9.5 8.5,11.5 5,9.5 5,6" fill="rgba(155,201,235,0.30)"/><path d="M3.5 19v-2l2.5-2h5l2.5 2v2"/><polygon points="16.5,5 19.5,6.8 19.5,10 16.5,11.6 13.5,10 13.5,6.8" fill="rgba(244,114,182,0.24)" stroke="#f472b6"/><path d="M14.5 15h4l2 1.8v2.2" stroke="#f472b6"/></svg>`;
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
  }

  window.ThraxAvatarsPro = { getSavedGender, setGender, buildProAvatar3D, applyToRig, openSelector };
  window.ThraxAvatars = { getSelectedAvatarId: getSavedGender, setSelectedAvatarId: setGender, buildAvatar3D: (g) => buildProAvatar3D(g || getSavedGender()), openAvatarModal: openSelector };

  function boot() { animLoop(); setInterval(mountLobbyAndSettingsHooks, 350); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
