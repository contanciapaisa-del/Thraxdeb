/* ============================================================================
   THRAXDEB v33 — MOTOR DE CUERPOS 3D REALISTAS PBR (LATHE ANATOMICO + ROSTROS HD)
   - Anatomia esculpida sin bloques primitivos ni bordes de caricatura
   - Materiales PBR con micro-relieve (tela, cargo, cabello, piel, metal)
   - Articulaciones selladas (hombros, codos, rodillas, tobillos) + animador fluido
   ============================================================================ */
(function initThraxBody3DV33() {
  const TEX_CACHE = { fabric: null, denim: null, hair: null, skin: null, faces: {} };

  function makeBumpCanvas(size, drawFn) {
    const c = document.createElement("canvas");
    c.width = size; c.height = size;
    const x = c.getContext("2d");
    drawFn(x, size);
    const t = new THREE.CanvasTexture(c);
    t.wrapS = THREE.RepeatWrapping;
    t.wrapT = THREE.RepeatWrapping;
    t.needsUpdate = true;
    return t;
  }

  function getSharedBumps() {
    if (TEX_CACHE.fabric) return TEX_CACHE;
    // Relieve de tejido fino de algodon / polo / uniforme
    TEX_CACHE.fabric = makeBumpCanvas(128, (x, S) => {
      x.fillStyle = "#808080"; x.fillRect(0, 0, S, S);
      for (let y = 0; y < S; y += 2) {
        x.fillStyle = y % 4 === 0 ? "#8e8e8e" : "#747474";
        x.fillRect(0, y, S, 1);
      }
      for (let i = 0; i < S; i += 3) {
        x.fillStyle = "rgba(255,255,255,0.06)";
        x.fillRect(i, 0, 1, S);
      }
    });
    TEX_CACHE.fabric.repeat.set(3, 3);

    // Relieve de tela cargo / mezclilla resistente
    TEX_CACHE.denim = makeBumpCanvas(128, (x, S) => {
      x.fillStyle = "#7c7c7c"; x.fillRect(0, 0, S, S);
      x.strokeStyle = "rgba(255,255,255,0.10)"; x.lineWidth = 1;
      for (let i = -S; i < S * 2; i += 4) {
        x.beginPath(); x.moveTo(i, 0); x.lineTo(i + S, S); x.stroke();
      }
    });
    TEX_CACHE.denim.repeat.set(3, 4);

    // Relieve de hebras naturales de cabello
    TEX_CACHE.hair = makeBumpCanvas(128, (x, S) => {
      x.fillStyle = "#787878"; x.fillRect(0, 0, S, S);
      for (let i = 0; i < S; i += 2) {
        const v = 96 + Math.floor(Math.sin(i * 0.7) * 32 + (i % 6) * 5);
        x.fillStyle = "rgb(" + v + "," + v + "," + v + ")";
        x.fillRect(i, 0, 1, S);
      }
    });
    TEX_CACHE.hair.repeat.set(4, 2);

    // Microtextura suave de piel
    TEX_CACHE.skin = makeBumpCanvas(64, (x, S) => {
      x.fillStyle = "#808080"; x.fillRect(0, 0, S, S);
      for (let i = 0; i < 420; i++) {
        const v = 122 + (i % 13);
        x.fillStyle = "rgb(" + v + "," + v + "," + v + ")";
        x.fillRect((i * 19) % S, (i * 37) % S, 2, 2);
      }
    });
    return TEX_CACHE;
  }

  function makeLathe(pts, segs) {
    const vecs = pts.map(([r, y]) => new THREE.Vector2(Math.max(0.002, r), y));
    const g = new THREE.LatheGeometry(vecs, segs || 20);
    g.computeVertexNormals();
    return g;
  }

  function hexToRgb(hex) {
    return { r: (hex >> 16) & 255, g: (hex >> 8) & 255, b: hex & 255 };
  }

  function shadeRgba(hex, factor, alpha) {
    const c = hexToRgb(hex);
    return "rgba(" + Math.min(255, Math.max(0, Math.round(c.r * factor))) + ","
      + Math.min(255, Math.max(0, Math.round(c.g * factor))) + ","
      + Math.min(255, Math.max(0, Math.round(c.b * factor))) + "," + alpha + ")";
  }

  // Rostro realista HD 512x512 con sombreado facial suave, iris profundo y bordes difuminados
  function getRealisticFaceTexture(cfg) {
    const feats = cfg.features || [];
    const has = (f) => feats.indexOf(f) !== -1;
    const key = (cfg.id || "u") + "_" + (cfg.gender || "m") + "_" + (cfg.skin || 0) + "_" + feats.join(",");
    if (TEX_CACHE.faces[key]) return TEX_CACHE.faces[key];

    const c = document.createElement("canvas");
    c.width = 512; c.height = 512;
    const x = c.getContext("2d");
    x.clearRect(0, 0, 512, 512);

    const isFemale = cfg.gender === "female";
    const skinHex = cfg.skin || 0xe8b896;

    // Sombreado organico de cuencas oculares, pomulos y menton (da profundidad 3D real)
    const cheekG = (cx, cy, rad) => {
      const g = x.createRadialGradient(cx, cy, 4, cx, cy, rad);
      const col = isFemale ? "rgba(218,118,136,0.22)" : shadeRgba(skinHex, 0.78, 0.18);
      g.addColorStop(0, col); g.addColorStop(1, "rgba(0,0,0,0)");
      x.fillStyle = g; x.beginPath(); x.arc(cx, cy, rad, 0, Math.PI * 2); x.fill();
    };
    cheekG(148, 304, 58); cheekG(364, 304, 58);

    // Sombra suave bajo el puente de las cejas
    [168, 344].forEach(ex => {
      const sg = x.createRadialGradient(ex, 224, 6, ex, 224, 52);
      sg.addColorStop(0, shadeRgba(skinHex, 0.68, 0.28));
      sg.addColorStop(1, "rgba(0,0,0,0)");
      x.fillStyle = sg; x.beginPath(); x.arc(ex, 224, 52, 0, Math.PI * 2); x.fill();
    });

    if (has("cow_humanoid")) {
      x.fillStyle = "rgba(22,24,30,0.92)";
      x.beginPath(); x.ellipse(104, 128, 52, 34, 0.25, 0, Math.PI * 2); x.fill();
      x.beginPath(); x.ellipse(412, 166, 44, 30, -0.30, 0, Math.PI * 2); x.fill();
    }
    if (has("gray_beard")) {
      const bg = x.createRadialGradient(256, 412, 18, 256, 412, 120);
      bg.addColorStop(0, "rgba(205,214,225,0.92)");
      bg.addColorStop(0.75, "rgba(175,186,200,0.72)");
      bg.addColorStop(1, "rgba(175,186,200,0)");
      x.fillStyle = bg; x.beginPath(); x.ellipse(256, 414, 118, 66, 0, 0, Math.PI * 2); x.fill();
    }
    if (has("freckles")) {
      x.fillStyle = shadeRgba(skinHex, 0.56, 0.58);
      [[140,294],[158,302],[174,292],[150,312],[338,292],[354,302],[372,294],[362,312],[244,286],[268,286]].forEach(([fx, fy]) => {
        x.beginPath(); x.arc(fx, fy, 3.2, 0, Math.PI * 2); x.fill();
      });
    }

    // Cejas naturales con degradado de trazo
    const browHex = has("polar_bear") ? "#94a3b8" : (has("gray_beard") ? "#cbd5e1" : (cfg.browColor || (isFemale ? "#151a24" : "#3a2518")));
    x.strokeStyle = browHex;
    x.lineWidth = isFemale ? 9 : 13;
    x.lineCap = "round";
    x.beginPath(); x.moveTo(116, 194); x.quadraticCurveTo(166, isFemale ? 172 : 180, 214, 190); x.stroke();
    x.beginPath(); x.moveTo(396, 194); x.quadraticCurveTo(346, isFemale ? 172 : 180, 298, 190); x.stroke();

    // Ojos realistas con parpado, anillo limbal, iris degradado y doble reflejo
    const irisTop = has("glow_contacts") ? "#06b6d4" : (cfg.eyeColor || (isFemale ? "#1d4ed8" : "#2b3a4a"));
    const irisBot = has("glow_contacts") ? "#a5f3fc" : (isFemale ? "#60a5fa" : "#64748b");
    const drawEye = (cx, isRight) => {
      const cy = 248, rx = isFemale ? 40 : 36, ry = isFemale ? 27 : 22;

      // Pliegue superior del parpado
      x.strokeStyle = shadeRgba(skinHex, 0.62, 0.52); x.lineWidth = 3.5;
      x.beginPath(); x.arc(cx, cy + 6, rx + 8, Math.PI * 1.14, Math.PI * 1.86); x.stroke();

      // Esclerotica con sombreado suave superior
      x.save();
      x.beginPath(); x.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2); x.clip();
      const eg = x.createLinearGradient(cx, cy - ry, cx, cy + ry);
      eg.addColorStop(0, "#cfd8e3"); eg.addColorStop(0.28, "#f8fafc"); eg.addColorStop(1, "#ffffff");
      x.fillStyle = eg; x.fillRect(cx - rx, cy - ry, rx * 2, ry * 2);

      // Iris con anillo oscuro externo y luminosidad inferior
      const irR = isFemale ? 22 : 19;
      x.fillStyle = "#0b1120"; x.beginPath(); x.arc(cx, cy + 1, irR + 2.2, 0, Math.PI * 2); x.fill();
      const ig = x.createLinearGradient(cx, cy - irR, cx, cy + irR);
      ig.addColorStop(0, "#0b1324"); ig.addColorStop(0.45, irisTop); ig.addColorStop(1, irisBot);
      x.fillStyle = ig; x.beginPath(); x.arc(cx, cy + 1, irR, 0, Math.PI * 2); x.fill();

      // Pupila y reflejos especulares reales
      x.fillStyle = "#04070e"; x.beginPath(); x.arc(cx, cy + 1, irR * 0.48, 0, Math.PI * 2); x.fill();
      x.fillStyle = "rgba(255,255,255,0.95)"; x.beginPath(); x.arc(cx - 7, cy - 7, 5.8, 0, Math.PI * 2); x.fill();
      x.fillStyle = "rgba(255,255,255,0.65)"; x.beginPath(); x.arc(cx + 7, cy + 7, 2.8, 0, Math.PI * 2); x.fill();
      x.restore();

      // Linea de pestanas superior definida
      x.strokeStyle = "#0b0f18"; x.lineWidth = isFemale ? 8.5 : 6.5;
      x.beginPath(); x.arc(cx, cy + 3, rx + 1, Math.PI * 1.07, Math.PI * 1.93); x.stroke();
      if (isFemale) {
        const dir = isRight ? 1 : -1;
        const wx = cx + dir * (rx - 1);
        x.lineWidth = 5.5;
        x.beginPath(); x.moveTo(wx, cy - 2); x.lineTo(wx + dir * 13, cy - 11); x.stroke();
      }
      x.strokeStyle = shadeRgba(skinHex, 0.56, 0.45); x.lineWidth = 3;
      x.beginPath(); x.arc(cx, cy - 2, rx - 2, Math.PI * 0.16, Math.PI * 0.84); x.stroke();
    };
    drawEye(170, false); drawEye(342, true);

    // Nariz y boca segun especie o humano realista
    if (has("cow_humanoid")) {
      x.fillStyle = "#f9cfe2"; x.beginPath(); x.ellipse(256, 344, 72, 42, 0, 0, Math.PI * 2); x.fill();
      x.fillStyle = "#9d174d";
      x.beginPath(); x.ellipse(230, 338, 9, 13, -0.25, 0, Math.PI * 2); x.fill();
      x.beginPath(); x.ellipse(282, 338, 9, 13,  0.25, 0, Math.PI * 2); x.fill();
    } else if (has("polar_bear")) {
      x.fillStyle = "#e2e8f0"; x.beginPath(); x.ellipse(256, 338, 62, 38, 0, 0, Math.PI * 2); x.fill();
      x.fillStyle = "#0f172a"; x.beginPath(); x.ellipse(256, 316, 24, 15, 0, 0, Math.PI * 2); x.fill();
      x.strokeStyle = "#1e293b"; x.lineWidth = 5;
      x.beginPath(); x.moveTo(256, 332); x.lineTo(256, 354); x.moveTo(228, 356); x.quadraticCurveTo(256, 372, 284, 356); x.stroke();
    } else {
      // Puente nasal iluminado + sombra suave en la punta y fosas
      const ng = x.createLinearGradient(246, 250, 266, 250);
      ng.addColorStop(0, shadeRgba(skinHex, 0.74, 0.28));
      ng.addColorStop(0.5, "rgba(255,255,255,0.20)");
      ng.addColorStop(1, shadeRgba(skinHex, 0.74, 0.28));
      x.fillStyle = ng; x.fillRect(246, 252, 20, 62);
      x.fillStyle = shadeRgba(skinHex, 0.58, 0.48);
      x.beginPath(); x.ellipse(244, 318, 6.5, 3.6, 0.2, 0, Math.PI * 2); x.fill();
      x.beginPath(); x.ellipse(268, 318, 6.5, 3.6, -0.2, 0, Math.PI * 2); x.fill();

      // Labios realistas con volumen y expresion natural
      const lipCol = isFemale ? "rgba(186,84,108,0.82)" : shadeRgba(skinHex, 0.62, 0.78);
      x.fillStyle = lipCol;
      x.beginPath();
      x.moveTo(212, 368);
      x.quadraticCurveTo(238, 356, 256, 363);
      x.quadraticCurveTo(274, 356, 300, 368);
      x.quadraticCurveTo(256, isFemale ? 390 : 384, 212, 368);
      x.fill();
      x.strokeStyle = shadeRgba(skinHex, 0.44, 0.72); x.lineWidth = 3.8;
      x.beginPath(); x.moveTo(212, 368); x.quadraticCurveTo(256, isFemale ? 378 : 374, 300, 368); x.stroke();
      x.fillStyle = "rgba(255,255,255,0.22)";
      x.beginPath(); x.ellipse(256, 377, 16, 4.5, 0, 0, Math.PI * 2); x.fill();
    }

    const tex = new THREE.CanvasTexture(c);
    tex.needsUpdate = true;
    TEX_CACHE.faces[key] = tex;
    return tex;
  }

  // ==================== CONSTRUCTOR ANATOMICO 3D PBR REALISTA ====================
  function buildRealisticHuman(cfg) {
    const B = getSharedBumps();
    const feats = cfg.features || [];
    const has = (f) => feats.indexOf(f) !== -1;

    const isFemale = cfg.gender === "female";
    const isSlim   = has("ultra_slim_fit");
    const isCurvy  = has("curvy_fit");
    const isKid    = has("kid_scale");
    const isBear   = has("polar_bear");

    const root = new THREE.Group();
    root.userData._isRealisticV33 = true;
    root.userData.gender = isFemale ? "female" : "male";

    const skinM  = new THREE.MeshStandardMaterial({ color: cfg.skin  || 0xe8b896, bumpMap: B.skin,   bumpScale: 0.005, roughness: 0.56, metalness: 0.02 });
    const shirtM = new THREE.MeshStandardMaterial({ color: cfg.shirt || 0xf1f5f9, bumpMap: B.fabric, bumpScale: 0.014, roughness: 0.72, metalness: 0.03 });
    const colM   = new THREE.MeshStandardMaterial({ color: cfg.collarColor || 0xe2e8f0, bumpMap: B.fabric, bumpScale: 0.010, roughness: 0.66 });
    const pantsM = new THREE.MeshStandardMaterial({ color: cfg.pants || 0x2d3645, bumpMap: B.denim,  bumpScale: 0.018, roughness: 0.80, metalness: 0.04 });
    const hairM  = new THREE.MeshStandardMaterial({ color: cfg.hair  || 0x1b1e28, bumpMap: B.hair,   bumpScale: 0.018, roughness: 0.46, metalness: 0.08 });
    const darkM  = new THREE.MeshStandardMaterial({ color: 0x111723, roughness: 0.46, metalness: 0.22 });
    const shoeM  = new THREE.MeshStandardMaterial({ color: cfg.shoeColor || 0x181f2c, roughness: 0.42, metalness: 0.14 });
    const soleM  = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.55 });
    const metalM = new THREE.MeshStandardMaterial({ color: 0xb0becf, metalness: 0.88, roughness: 0.22 });
    const glowM  = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });

    const bodyX = isSlim ? 0.76 : (isBear ? 1.22 : 1.0);
    const bodyZ = isSlim ? 0.78 : (isBear ? 1.16 : 1.0);
    const hipOff = (isFemale ? 0.118 : 0.132) * (isSlim ? 0.84 : (isBear ? 1.15 : 1.0));

    // ---- 1. PIERNAS ANATOMICAS ESCULPIDAS (MUSLO + RODILLA SELLADA + PANTORRILLA + ZAPATILLA) ----
    const rLegScale = (isSlim ? 0.78 : (isBear ? 1.20 : (isCurvy ? 1.05 : 0.98)));
    const thighGeo = makeLathe([
      [0.072 * rLegScale, -0.44],
      [0.084 * rLegScale, -0.32],
      [0.102 * rLegScale, -0.14],
      [0.108 * rLegScale, -0.02],
      [0.092 * rLegScale,  0.03]
    ], 16);
    const shinGeo = makeLathe([
      [0.056 * rLegScale, -0.39],
      [0.068 * rLegScale, -0.28],
      [0.084 * rLegScale, -0.14],
      [0.078 * rLegScale, -0.03],
      [0.072 * rLegScale,  0.02]
    ], 16);

    const makeLeg = (sx) => {
      const hip = new THREE.Group(); hip.position.set(sx, 0.92, 0);
      const thMat = has("college_skirt") ? skinM : pantsM;
      const shMat = has("college_skirt") ? new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.65 }) : pantsM;

      const hipBall = new THREE.Mesh(new THREE.SphereGeometry(0.095 * rLegScale, 12, 10), thMat);
      const thigh   = new THREE.Mesh(thighGeo, thMat); thigh.castShadow = true;

      if (!has("college_skirt") && has("cargo_pockets")) {
        const pkt = new THREE.Mesh(new THREE.BoxGeometry(0.044, 0.15, 0.125), new THREE.MeshStandardMaterial({ color: 0x222936, bumpMap: B.denim, bumpScale: 0.015, roughness: 0.84 }));
        pkt.position.set(sx > 0 ? 0.092 * rLegScale : -0.092 * rLegScale, -0.23, 0.01);
        const flap = new THREE.Mesh(new THREE.BoxGeometry(0.048, 0.034, 0.130), darkM);
        flap.position.set(sx > 0 ? 0.094 * rLegScale : -0.094 * rLegScale, -0.16, 0.01);
        hip.add(pkt, flap);
      }

      const knee = new THREE.Group(); knee.position.y = -0.44;
      const kneeBall = new THREE.Mesh(new THREE.SphereGeometry(0.074 * rLegScale, 12, 10), thMat);
      const shin = new THREE.Mesh(shinGeo, shMat); shin.castShadow = true;

      // Zapatilla / bota deportiva esculpida multiparte
      const foot = new THREE.Group(); foot.position.set(0, -0.40, 0.03);
      const heel = new THREE.Mesh(new THREE.BoxGeometry(0.126 * rLegScale, 0.095, 0.155), shoeM); heel.position.set(0, 0.0, -0.03); heel.castShadow = true;
      const toe  = new THREE.Mesh(new THREE.SphereGeometry(0.068 * rLegScale, 12, 10), shoeM); toe.scale.set(0.95, 0.68, 1.45); toe.position.set(0, -0.012, 0.085);
      const sole = new THREE.Mesh(new THREE.BoxGeometry(0.136 * rLegScale, 0.032, 0.275), soleM); sole.position.set(0, -0.056, 0.035);
      const tongue = new THREE.Mesh(new THREE.BoxGeometry(0.075 * rLegScale, 0.062, 0.055), darkM); tongue.position.set(0, 0.045, 0.042); tongue.rotation.x = 0.35;
      foot.add(heel, toe, sole, tongue);

      knee.add(kneeBall, shin, foot);
      hip.add(hipBall, thigh, knee);
      return { hip, knee };
    };
    const legL = makeLeg(-hipOff), legR = makeLeg(hipOff);

    // ---- 2. CADERA, CINTURON Y TORSO ANATOMICO ESCULPIDO ----
    const pelvGrp = new THREE.Group(); pelvGrp.position.y = 0.92;
    if (has("college_skirt")) {
      const sk = new THREE.Mesh(makeLathe([[0.30, -0.25], [0.24, -0.10], [0.175, 0.06]], 18), pantsM);
      sk.scale.set(1.06, 1, 0.84); pelvGrp.add(sk);
    } else {
      const pW = (isCurvy ? 0.228 : (isFemale ? 0.206 : 0.208)) * bodyX;
      const pelv = new THREE.Mesh(makeLathe([[pW * 0.86, -0.10], [pW, 0.0], [pW * 0.92, 0.11]], 18), pantsM);
      pelv.scale.set(1.12, 1, 0.78 * bodyZ); pelv.castShadow = true;
      pelvGrp.add(pelv);
    }

    const beltR = (isFemale ? 0.194 : 0.208) * bodyX;
    const belt = new THREE.Mesh(new THREE.CylinderGeometry(beltR, beltR, 0.054, 18), darkM);
    belt.position.y = 0.085; belt.scale.set(1.12, 1, 0.78 * bodyZ);
    const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.064, 0.046, 0.028), metalM);
    buckle.position.set(0, 0.085, beltR * 0.78 * bodyZ + 0.008);
    pelvGrp.add(belt, buckle);

    if (has("ammo_belt") || has("tool_belt")) {
      const pm = new THREE.MeshStandardMaterial({ color: has("ammo_belt") ? 0xc27816 : 0x64748b, metalness: 0.55, roughness: 0.42 });
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        const p = new THREE.Mesh(new THREE.BoxGeometry(0.062, 0.105, 0.052), pm);
        p.position.set(Math.cos(a) * beltR * 1.12, 0.06, Math.sin(a) * beltR * 0.82 * bodyZ);
        pelvGrp.add(p);
      }
    }

    // Torso con silueta humana realista (cintura, caja toracica, pecho, trapecios)
    const upper = new THREE.Group(); upper.position.y = 1.00;
    const wWaist = (isCurvy ? 0.148 : (isFemale ? 0.158 : 0.192)) * bodyX;
    const wChest = (isFemale ? 0.208 : 0.252) * bodyX;
    const torsoGeo = makeLathe([
      [wWaist * 1.06, 0.00],
      [wWaist,        0.13],
      [wChest * 0.88, 0.28],
      [wChest,        0.44],
      [wChest * 0.92, 0.53],
      [0.108,         0.59]
    ], 22);
    const torso = new THREE.Mesh(torsoGeo, shirtM);
    torso.scale.set(1.14, 1.0, (isFemale ? 0.68 : 0.72) * bodyZ);
    torso.castShadow = true;
    upper.add(torso);

    if (isFemale) {
      const bRad = isCurvy ? 0.135 : 0.102;
      [-0.072 * bodyX, 0.072 * bodyX].forEach(bx => {
        const b = new THREE.Mesh(new THREE.SphereGeometry(bRad, 14, 12), shirtM);
        b.scale.set(0.95, 0.84, 0.78);
        b.position.set(bx, 0.39, (isCurvy ? 0.118 : 0.095) * bodyZ);
        upper.add(b);
      });
    }

    // Cuello polo / camisa con botones o accesorios especificos
    if (has("polo_collar")) {
      const cr = new THREE.Mesh(new THREE.TorusGeometry(0.098, 0.022, 10, 18), colM);
      cr.rotation.x = Math.PI / 2; cr.position.y = 0.585;
      const plk = new THREE.Mesh(new THREE.BoxGeometry(0.056, 0.18, 0.022), colM);
      plk.position.set(0, 0.47, wChest * 0.68 * bodyZ + 0.004);
      [0.52, 0.45].forEach(by => {
        const bt = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.012, 8), darkM);
        bt.rotation.x = Math.PI / 2; bt.position.set(0, by, wChest * 0.68 * bodyZ + 0.015);
        upper.add(bt);
      });
      upper.add(cr, plk);
    }

    if (has("backpack")) {
      const packM = new THREE.MeshStandardMaterial({ color: 0x1b2230, bumpMap: B.denim, bumpScale: 0.016, roughness: 0.62 });
      const packP = new THREE.MeshStandardMaterial({ color: 0x2a3447, bumpMap: B.denim, bumpScale: 0.014, roughness: 0.66 });
      const pk = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.42, 0.18), packM); pk.position.set(0, 0.33, -0.245); pk.castShadow = true;
      const pkt = new THREE.Mesh(new THREE.BoxGeometry(0.27, 0.17, 0.065), packP); pkt.position.set(0, 0.21, -0.345);
      const zip = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.016, 0.016), metalM); zip.position.set(0, 0.285, -0.382);
      const topR = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.17, 12, 1, false, 0, Math.PI), packM);
      topR.rotation.set(0, Math.PI / 2, Math.PI / 2); topR.position.set(0, 0.53, -0.245);
      upper.add(pk, pkt, zip, topR);
      [-0.165, 0.165].forEach(sx => {
        const stF = new THREE.Mesh(new THREE.BoxGeometry(0.052, 0.44, 0.022), darkM); stF.position.set(sx, 0.34, 0.172); stF.rotation.x = -0.05;
        const stT = new THREE.Mesh(new THREE.BoxGeometry(0.054, 0.026, 0.36), darkM); stT.position.set(sx, 0.568, -0.01);
        const clp = new THREE.Mesh(new THREE.BoxGeometry(0.060, 0.036, 0.030), metalM); clp.position.set(sx, 0.25, 0.178);
        upper.add(stF, stT, clp);
      });
    }

    if (has("suit_tie")) {
      const sv = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.28, 0.03), new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.6 })); sv.position.set(0, 0.45, 0.168);
      const ti = new THREE.Mesh(new THREE.BoxGeometry(0.048, 0.33, 0.036), new THREE.MeshStandardMaterial({ color: 0xb91c1c, roughness: 0.45 })); ti.position.set(0, 0.37, 0.178);
      upper.add(sv, ti);
    }
    if (has("tactical_vest")) {
      const vM = new THREE.MeshStandardMaterial({ color: 0x161d29, bumpMap: B.denim, bumpScale: 0.02, roughness: 0.65 });
      const v = new THREE.Mesh(new THREE.BoxGeometry(0.42 * bodyX, 0.42, 0.35 * bodyZ), vM); v.position.set(0, 0.34, 0); upper.add(v);
    }
    if (has("pizza_apron")) {
      const apr = new THREE.Mesh(new THREE.BoxGeometry(0.30, 0.46, 0.03), new THREE.MeshStandardMaterial({ color: 0xfef2f2, roughness: 0.7 })); apr.position.set(0, 0.24, 0.175);
      const slc = new THREE.Mesh(new THREE.ConeGeometry(0.075, 0.13, 3), new THREE.MeshBasicMaterial({ color: 0xfacc15 })); slc.rotation.z = Math.PI; slc.position.set(0, 0.36, 0.195);
      upper.add(apr, slc);
    }
    if (has("serious_bowtie")) {
      const bM = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.5 });
      const bL = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.11, 4), bM); bL.rotation.z = -Math.PI / 2; bL.position.set(-0.065, 0.56, 0.16);
      const bR = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.11, 4), bM); bR.rotation.z = Math.PI / 2; bR.position.set(0.065, 0.56, 0.16);
      const bC = new THREE.Mesh(new THREE.SphereGeometry(0.028, 8, 8), new THREE.MeshStandardMaterial({ color: 0xdc2626 })); bC.position.set(0, 0.56, 0.17);
      upper.add(bL, bR, bC);
    }
    if (has("elegant_uniform")) {
      const gM = new THREE.MeshStandardMaterial({ color: 0xfacc15, metalness: 0.85, roughness: 0.25 });
      const tr = new THREE.Mesh(new THREE.BoxGeometry(0.026, 0.50, 0.026), gM); tr.position.set(0, 0.31, 0.162);
      const cg = new THREE.Mesh(new THREE.TorusGeometry(0.118, 0.016, 8, 16), gM); cg.rotation.x = Math.PI / 2; cg.position.set(0, 0.58, 0);
      upper.add(tr, cg);
    }
    if (has("red_scarf")) {
      const sM = new THREE.MeshStandardMaterial({ color: 0xb91c1c, bumpMap: B.fabric, bumpScale: 0.016, roughness: 0.78 });
      const s1 = new THREE.Mesh(new THREE.TorusGeometry(0.138, 0.048, 10, 18), sM); s1.rotation.x = Math.PI / 2; s1.position.y = 0.59;
      const s2 = new THREE.Mesh(new THREE.BoxGeometry(0.095, 0.30, 0.036), sM); s2.position.set(0.075, 0.42, 0.17);
      upper.add(s1, s2);
    }
    if (has("headphones_neck")) {
      const hp = new THREE.Mesh(new THREE.TorusGeometry(0.145, 0.028, 8, 16), new THREE.MeshStandardMaterial({ color: 0x6366f1, roughness: 0.35, metalness: 0.4 }));
      hp.rotation.x = Math.PI / 2; hp.position.y = 0.58; upper.add(hp);
    }
    if (has("short_cape")) {
      const cp = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.56, 0.034), new THREE.MeshStandardMaterial({ color: 0x881337, bumpMap: B.fabric, bumpScale: 0.012, roughness: 0.72 }));
      cp.position.set(0, 0.30, -0.21); cp.rotation.x = 0.14; upper.add(cp);
    }
    if (has("cow_humanoid")) {
      const sM = new THREE.MeshStandardMaterial({ color: 0x18181b, roughness: 0.8 });
      const s1 = new THREE.Mesh(new THREE.SphereGeometry(0.10, 10, 8), sM); s1.scale.set(1, 0.9, 0.28); s1.position.set(0.11, 0.36, 0.155);
      const s2 = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 8), sM); s2.scale.set(1, 0.9, 0.28); s2.position.set(-0.09, 0.24, -0.155);
      upper.add(s1, s2);
    }

    // ---- 3. CUELLO, CABEZA ESCULPIDA (MANDIBULA SUAVE) + ROSTRO REALISTA HD + CABELLO FLUIDO ----
    const neck = new THREE.Mesh(makeLathe([[0.076, 0.0], [0.062, 0.06], [0.066, 0.13]], 14), skinM);
    neck.position.y = 0.57;
    upper.add(neck);

    const headGrp = new THREE.Group(); headGrp.position.y = 0.815;
    const hSc = isBear ? 1.14 : 1.0;
    const headGeo = makeLathe([
      [0.055 * hSc, -0.165 * hSc],
      [0.118 * hSc, -0.135 * hSc],
      [0.154 * hSc, -0.075 * hSc],
      [0.168 * hSc,  0.005 * hSc],
      [0.172 * hSc,  0.075 * hSc],
      [0.148 * hSc,  0.142 * hSc],
      [0.088 * hSc,  0.182 * hSc],
      [0.002,        0.194 * hSc]
    ], 24);
    const headBase = new THREE.Mesh(headGeo, skinM);
    headBase.scale.set(0.95, 1.0, 1.02);
    headBase.castShadow = true;

    // Casco frontal transparente de rostro realista HD (sin costuras)
    const faceGeo = new THREE.SphereGeometry(0.175 * hSc, 22, 18, Math.PI * 0.72, Math.PI * 0.56, Math.PI * 0.23, Math.PI * 0.55);
    const faceShell = new THREE.Mesh(faceGeo, new THREE.MeshBasicMaterial({ map: getRealisticFaceTexture(cfg), transparent: true, depthWrite: false }));
    faceShell.rotation.y = -Math.PI / 2;
    faceShell.scale.set(0.95, 1.03, 1.01);

    // Orejas esculpidas
    [-0.162 * hSc, 0.162 * hSc].forEach(ex => {
      const ear = new THREE.Mesh(new THREE.SphereGeometry(0.036 * hSc, 10, 8), skinM);
      ear.scale.set(0.48, 1.15, 0.78); ear.position.set(ex, -0.015, -0.005);
      headGrp.add(ear);
    });
    headGrp.add(headBase, faceShell);

    // Cabello realista en capas suaves (TubeGeometry / mallas contorneadas, sin bolitas)
    const hairGrp = new THREE.Group();
    if (has("cow_humanoid")) {
      const hM = new THREE.MeshStandardMaterial({ color: 0xfef3c7, roughness: 0.45 });
      [-0.115, 0.115].forEach(hx => {
        const hn = new THREE.Mesh(new THREE.ConeGeometry(0.034, 0.14, 10), hM); hn.position.set(hx, 0.21, 0.02); hn.rotation.z = hx > 0 ? -0.35 : 0.35;
        const ear = new THREE.Mesh(new THREE.SphereGeometry(0.058, 10, 8), skinM); ear.scale.set(1.45, 0.62, 0.48); ear.position.set(hx * 1.68, 0.09, -0.02);
        hairGrp.add(hn, ear);
      });
    } else if (has("polar_bear")) {
      [-0.145, 0.145].forEach(bx => {
        const ear = new THREE.Mesh(new THREE.SphereGeometry(0.068, 12, 10), skinM); ear.position.set(bx, 0.20, -0.01); hairGrp.add(ear);
      });
    } else {
      const crown = new THREE.Mesh(new THREE.SphereGeometry(0.186, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.56), hairM);
      crown.scale.set(0.98, 1.05, 1.05); crown.position.set(0, 0.028, -0.012);
      const backH = new THREE.Mesh(new THREE.SphereGeometry(0.184, 18, 12), hairM);
      backH.scale.set(0.98, 1.06, 0.76); backH.position.set(0, 0.005, -0.068);
      hairGrp.add(crown, backH);

      const addLock = (pts, rad) => {
        const curve = new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(p[0], p[1], p[2])));
        const m = new THREE.Mesh(new THREE.TubeGeometry(curve, 10, rad, 8, false), hairM);
        m.castShadow = true; hairGrp.add(m);
      };

      if (has("long_hair") || isFemale) {
        if (has("cap_bob")) {
          // Melena corta suelta estilo agente + gorra tactica
          addLock([[-0.14, 0.12, 0.06], [-0.175, -0.02, 0.05], [-0.155, -0.15, 0.02]], 0.042);
          addLock([[ 0.14, 0.12, 0.06], [ 0.175, -0.02, 0.05], [ 0.155, -0.15, 0.02]], 0.042);
          const cap = new THREE.Mesh(new THREE.SphereGeometry(0.194, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.52), darkM); cap.position.y = 0.055;
          const brim = new THREE.Mesh(new THREE.BoxGeometry(0.21, 0.022, 0.17), darkM); brim.position.set(0, 0.068, 0.175);
          hairGrp.add(cap, brim);
        } else {
          // Melena larga ondulada realista con flequillo abierto en cortina (ojos 100% despejados)
          const capeFlow = new THREE.Mesh(makeLathe([[0.228, -0.42], [0.215, -0.22], [0.185, 0.0]], 18), hairM);
          capeFlow.scale.set(1.04, 1.0, 0.56); capeFlow.position.set(0, -0.02, -0.095); capeFlow.castShadow = true;
          hairGrp.add(capeFlow);
          [-1, 1].forEach(s => {
            addLock([[s * 0.02, 0.185, 0.105], [s * 0.105, 0.142, 0.155], [s * 0.158, 0.035, 0.120]], 0.036);
            addLock([[s * 0.145, 0.06, 0.04], [s * 0.182, -0.11, 0.065], [s * 0.172, -0.29, 0.035], [s * 0.190, -0.40, 0.00]], 0.046);
          });
        }
      } else {
        // Peinado masculino ondulado natural en mechones esculpidos (sin bolitas sueltas)
        addLock([[-0.08, 0.195, 0.06], [-0.125, 0.165, 0.135], [-0.155, 0.085, 0.105]], 0.042);
        addLock([[-0.02, 0.205, 0.08], [-0.035, 0.172, 0.158], [-0.065, 0.138, 0.168]], 0.044);
        addLock([[ 0.04, 0.205, 0.08], [ 0.065, 0.172, 0.156], [ 0.105, 0.132, 0.152]], 0.044);
        addLock([[ 0.10, 0.190, 0.05], [ 0.148, 0.150, 0.115], [ 0.160, 0.075, 0.085]], 0.040);
      }

      if (has("pizza_cap")) {
        const cM = new THREE.MeshStandardMaterial({ color: 0xdc2626, bumpMap: B.fabric, bumpScale: 0.012, roughness: 0.65 });
        const cap = new THREE.Mesh(new THREE.SphereGeometry(0.198, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.52), cM); cap.position.y = 0.06;
        const br = new THREE.Mesh(new THREE.BoxGeometry(0.21, 0.024, 0.175), cM); br.position.set(0, 0.075, 0.18);
        hairGrp.add(cap, br);
      }
      if (has("hard_hat")) {
        const hM = new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.28, metalness: 0.12 });
        const dm = new THREE.Mesh(new THREE.SphereGeometry(0.208, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.55), hM); dm.position.y = 0.07;
        const rm = new THREE.Mesh(new THREE.CylinderGeometry(0.238, 0.238, 0.026, 18), hM); rm.position.y = 0.07;
        hairGrp.add(dm, rm);
      }
      if (has("military_beret")) {
        const ber = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.18, 0.085, 16), new THREE.MeshStandardMaterial({ color: 0x365314, bumpMap: B.fabric, bumpScale: 0.012, roughness: 0.78 }));
        ber.position.set(0.03, 0.185, 0); ber.rotation.z = -0.18; hairGrp.add(ber);
      }
      if (has("welder_goggles")) {
        const gg = new THREE.Mesh(new THREE.BoxGeometry(0.23, 0.068, 0.065), new THREE.MeshStandardMaterial({ color: 0xf97316, metalness: 0.5, roughness: 0.3 }));
        gg.position.set(0, 0.145, 0.16); hairGrp.add(gg);
      }
    }

    if (has("military_glasses") || has("neon_visor")) {
      const gl = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.062, 0.042), new THREE.MeshStandardMaterial({ color: has("neon_visor") ? 0x22d3ee : 0x0b101b, metalness: 0.85, roughness: 0.14, emissive: has("neon_visor") ? 0x0891b2 : 0 }));
      gl.position.set(0, 0.025, 0.168); headGrp.add(gl);
    }

    let smokePuff = null;
    if (has("cigarette_white") || has("brown_cigar")) {
      const isBrown = has("brown_cigar");
      const cig = new THREE.Mesh(new THREE.CylinderGeometry(0.010, 0.013, isBrown ? 0.14 : 0.11, 8), new THREE.MeshStandardMaterial({ color: isBrown ? 0x7c4a26 : 0xf8fafc, roughness: 0.85 }));
      cig.rotation.x = Math.PI / 2; cig.rotation.z = 0.22; cig.position.set(0.042, -0.062, 0.205);
      const emb = new THREE.Mesh(new THREE.SphereGeometry(0.014, 8, 8), new THREE.MeshBasicMaterial({ color: 0xf97316 })); emb.position.set(0.056, -0.062, isBrown ? 0.275 : 0.258);
      smokePuff = new THREE.Mesh(new THREE.SphereGeometry(0.036, 8, 8), new THREE.MeshBasicMaterial({ color: 0xe2e8f0, transparent: true, opacity: 0.42 })); smokePuff.position.set(0.058, -0.012, isBrown ? 0.28 : 0.262);
      headGrp.add(cig, emb, smokePuff);
    }
    headGrp.add(hairGrp);
    upper.add(headGrp);

    // ---- 4. BRAZOS ANATOMICOS ESCULPIDOS (MANGA + BICEPS + CODO SELLADO + ANTEBRAZO + MANO) ----
    const rArmSc = isSlim ? 0.78 : (isBear ? 1.24 : (isFemale ? 0.86 : 1.0));
    const upperArmGeo = makeLathe([[0.048 * rArmSc, -0.29], [0.058 * rArmSc, -0.15], [0.064 * rArmSc, -0.02], [0.056 * rArmSc, 0.03]], 14);
    const sleeveGeo   = makeLathe([[0.068 * rArmSc, -0.18], [0.074 * rArmSc, -0.06], [0.066 * rArmSc, 0.03]], 14);
    const forearmGeo  = makeLathe([[0.038 * rArmSc, -0.25], [0.050 * rArmSc, -0.09], [0.048 * rArmSc, 0.02]], 14);

    const makeArm = (sx, isRight) => {
      const isRobo = isRight && has("robotic_arm");
      const sh = new THREE.Group(); sh.position.set(sx, 0.51, 0);
      const shCap = new THREE.Mesh(new THREE.SphereGeometry(0.068 * rArmSc, 12, 10), isRobo ? metalM : shirtM);
      const slv   = new THREE.Mesh(sleeveGeo, isRobo ? metalM : shirtM); slv.castShadow = true;
      const ua    = new THREE.Mesh(upperArmGeo, isRobo ? metalM : (has("short_sleeve") ? skinM : shirtM)); ua.castShadow = true;

      const elbow = new THREE.Group(); elbow.position.y = -0.29;
      const elbJ  = new THREE.Mesh(new THREE.SphereGeometry(0.048 * rArmSc, 10, 8), isRobo ? glowM : (has("short_sleeve") ? skinM : shirtM));
      const fa    = new THREE.Mesh(forearmGeo, isRobo ? metalM : skinM); fa.castShadow = true;

      // Mano esculpida (palma + dedos)
      const hand = new THREE.Group(); hand.position.y = -0.265;
      const palm = new THREE.Mesh(new THREE.BoxGeometry(0.058 * rArmSc, 0.068, 0.074 * rArmSc), isRobo ? darkM : skinM);
      const fingers = new THREE.Mesh(new THREE.BoxGeometry(0.052 * rArmSc, 0.046, 0.046 * rArmSc), isRobo ? darkM : skinM);
      fingers.position.set(0, -0.042, 0.012); fingers.rotation.x = 0.25;
      hand.add(palm, fingers);

      if (!isRight && has("arm_ribbon")) {
        const rM = new THREE.MeshStandardMaterial({ color: 0xf43f5e, roughness: 0.5 });
        const bn = new THREE.Mesh(new THREE.CylinderGeometry(0.072 * rArmSc, 0.072 * rArmSc, 0.055, 12), rM); bn.position.y = -0.16;
        const kn = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.065, 0.055), rM); kn.position.set(-0.072 * rArmSc, -0.16, 0.025);
        sh.add(bn, kn);
      }

      elbow.add(elbJ, fa, hand);
      sh.add(shCap, slv, ua, elbow);
      return { sh, elbow };
    };
    const armX = (isFemale ? 0.252 : 0.294) * bodyX;
    const armL = makeArm(-armX, false), armR = makeArm(armX, true);
    upper.add(armL.sh, armR.sh);

    root.add(legL.hip, legR.hip, pelvGrp, upper);
    if (isKid) root.scale.setScalar(0.84);
    root.traverse(o => { o.frustumCulled = false; });
    root.userData.parts = { legL, legR, upper, armL, armR, headGrp, smokePuff, css: cfg.css || "#38bdf8", name: cfg.name || "User", elegantShooter: has("elegant_shooter") };
    return root;
  }

  // ==================== ANIMADOR BIOMECANICO SUAVE Y NATURAL ====================
  function animateHuman(root, st, dt, tSec) {
    const pts = root && root.userData && root.userData.parts;
    if (!pts || !pts.legL || !pts.legL.hip) return;

    const spd = Math.min(18, st.speed || 0);
    if (st._smSpd === undefined) { st._smSpd = 0; st._walkW = 0; st._runW = 0; st._phase = st.phase || 0; }
    st._smSpd += (spd - st._smSpd) * Math.min(1, dt * 11);
    const s = st._smSpd;

    const wantW = s > 0.30 ? Math.min(1, (s - 0.30) / 2.2) : 0;
    const wantR = s > 6.2  ? Math.min(1, (s - 6.2) / 3.0)  : 0;
    const kb = Math.min(1, dt * 10);
    st._walkW += (wantW - st._walkW) * kb;
    st._runW  += (wantR - st._runW)  * kb;

    if (st._walkW > 0.01) st._phase += dt * Math.max(2.5, Math.min(15.5, s * (1.82 + st._runW * 0.44)));
    const ph = st._phase, w = st._walkW, r = st._runW;

    if (st.crouching) {
      root.scale.y += ((st.baseScale || 1) * 0.80 - root.scale.y) * Math.min(1, dt * 9);
    } else {
      root.scale.y += ((st.baseScale || 1) - root.scale.y) * Math.min(1, dt * 9);
    }

    if (st.inAir) {
      // Pose atletica natural al saltar
      pts.legL.hip.rotation.x  += (-0.42 - pts.legL.hip.rotation.x) * Math.min(1, dt * 12);
      pts.legL.knee.rotation.x += ( 0.72 - pts.legL.knee.rotation.x) * Math.min(1, dt * 12);
      pts.legR.hip.rotation.x  += ( 0.24 - pts.legR.hip.rotation.x) * Math.min(1, dt * 12);
      pts.legR.knee.rotation.x += ( 0.42 - pts.legR.knee.rotation.x) * Math.min(1, dt * 12);
      pts.armL.sh.rotation.x   += (-0.55 - pts.armL.sh.rotation.x) * Math.min(1, dt * 10);
      pts.armR.sh.rotation.x   += (-0.45 - pts.armR.sh.rotation.x) * Math.min(1, dt * 10);
    } else {
      const stride = (0.48 + r * 0.40) * w;
      pts.legL.hip.rotation.x  = Math.sin(ph) * stride - (st.crouching ? 0.34 : 0);
      pts.legL.knee.rotation.x = Math.pow(Math.max(0, -Math.cos(ph)), 1.25) * (0.58 + r * 0.44) * w + (st.crouching ? 0.65 : 0);
      pts.legR.hip.rotation.x  = Math.sin(ph + Math.PI) * stride - (st.crouching ? 0.34 : 0);
      pts.legR.knee.rotation.x = Math.pow(Math.max(0,  Math.cos(ph)), 1.25) * (0.58 + r * 0.44) * w + (st.crouching ? 0.65 : 0);

      const armSw = (0.36 + r * 0.46) * w;
      const elbB  = -0.10 - w * 0.16 - r * 0.62;
      if (st.interacting) {
        pts.armL.sh.rotation.x = -0.95 + Math.sin(tSec * 9) * 0.15; pts.armL.elbow.rotation.x = -0.65;
        pts.armR.sh.rotation.x = -1.05 - Math.sin(tSec * 9) * 0.15; pts.armR.elbow.rotation.x = -0.65;
      } else if (st.weapon === "bow" || st.weapon === "rifle") {
        const eleg = pts.elegantShooter ? 0.18 : 0;
        pts.armL.sh.rotation.x = -1.32; pts.armL.elbow.rotation.x = -0.22;
        pts.armR.sh.rotation.x = -1.26 - (st.atkSwing || 0) * 0.25; pts.armR.elbow.rotation.x = -0.78;
        pts.upper.rotation.y = eleg;
      } else if (st.weapon === "sword") {
        pts.armR.sh.rotation.x = -0.58 - (st.atkSwing || 0) * 1.38; pts.armR.elbow.rotation.x = -0.35;
        pts.armL.sh.rotation.x = -Math.sin(ph) * armSw; pts.armL.elbow.rotation.x = elbB;
      } else {
        pts.armL.sh.rotation.x   = -Math.sin(ph) * armSw;
        pts.armL.elbow.rotation.x = elbB - Math.max(0, -Math.sin(ph)) * 0.20 * w;
        pts.armR.sh.rotation.x   =  Math.sin(ph) * armSw - (st.atkSwing || 0) * 1.1;
        pts.armR.elbow.rotation.x = elbB - Math.max(0,  Math.sin(ph)) * 0.20 * w;
      }
      pts.upper.rotation.x = (0.045 + r * 0.20) * w + (st.crouching ? 0.22 : 0) + (st.interacting ? 0.14 : 0);
      if (st.weapon !== "bow" && st.weapon !== "rifle") pts.upper.rotation.y = Math.sin(ph) * (0.045 + r * 0.04) * w;
      pts.upper.rotation.z = Math.cos(ph) * 0.018 * w;
      pts.upper.position.y = 1.00 + Math.sin(tSec * 2.5) * 0.009 * (1 - w);
      if (st.applyBob !== false) root.position.y = (st.baseY || 0) + Math.abs(Math.sin(ph)) * (0.025 + r * 0.042) * w;
    }

    // Giro natural de cabeza (escaneo de entorno o mirada al objetivo)
    if (pts.headGrp) {
      const targetLook = st.headYaw || 0;
      pts.headGrp.rotation.y += (targetLook - pts.headGrp.rotation.y) * Math.min(1, dt * 7);
    }
    if (pts.smokePuff) {
      const cyc = (tSec * 0.45) % 0.14;
      pts.smokePuff.position.y = -0.012 + cyc;
      pts.smokePuff.material.opacity = 0.45 * (1 - cyc / 0.14);
    }
  }

  window.ThraxBody3D = { buildRealisticHuman, animateHuman, getRealisticFaceTexture };
})();
