/* ============================================================================
   THRAXDEB v34 — MOTOR DE LOS 10 ZOMBS 3D PIXEL-ART HD (EXCLUSIVO KILL FLAKO)
   - Texturas Pixel-Art de alto contraste y color vivo (NearestFilter)
   - Movilidad fluida completa: brazos, codos, manos con 5 dedos, rodillas, pies,
     cabeza y mandibula articulada
   - Los 10 Zombs con sus estadisticas y mecanicas unicas exactas
   ============================================================================ */
(function initThraxZombsKFV34() {
  const TEX = {};
  const SHARED = {};

  function makePxTex(key, w, h, drawFn, repX, repY) {
    if (TEX[key]) return TEX[key];
    const c = document.createElement("canvas");
    c.width = w; c.height = h;
    const x = c.getContext("2d");
    x.imageSmoothingEnabled = false;
    const p = (px, py, pw, ph, col) => { x.fillStyle = col; x.fillRect(px, py, pw, ph); };
    drawFn(x, p, w, h);
    const t = new THREE.CanvasTexture(c);
    t.minFilter = THREE.NearestFilter;
    t.magFilter = THREE.NearestFilter;
    t.generateMipmaps = false;
    if (repX || repY) {
      t.wrapS = THREE.RepeatWrapping;
      t.wrapT = THREE.RepeatWrapping;
      t.repeat.set(repX || 1, repY || 1);
    }
    t.needsUpdate = true;
    TEX[key] = t;
    return t;
  }

  function pxMat(tex, extra) {
    const cfg = Object.assign({ map: tex, roughness: 0.64, metalness: 0.06 }, extra || {});
    return new THREE.MeshStandardMaterial(cfg);
  }

  function getShared() {
    if (SHARED.ready) return SHARED;
    SHARED.fingerGeo = new THREE.BoxGeometry(0.016, 0.064, 0.016);
    SHARED.clawGeo   = new THREE.BoxGeometry(0.015, 0.095, 0.015);
    SHARED.thumbGeo  = new THREE.BoxGeometry(0.018, 0.048, 0.018);
    SHARED.toeGeo    = new THREE.BoxGeometry(0.020, 0.022, 0.036);
    SHARED.flameGeo  = new THREE.BoxGeometry(0.09, 0.16, 0.09);
    SHARED.ready = true;
    return SHARED;
  }

  // ==================== CATALOGO OFICIAL DE LOS 10 ZOMBS ====================
  const ZOMB_SPECS = [
    {
      num: 1, id: "z1_runner", name: "Zomb Corredor",
      maxHp: 50, speed: 6.4, dmg: 12, attackCd: 0.72,
      skin: "#b8a99a", skinDark: "#7a6258", hair: "#26201c",
      style: "runner"
    },
    {
      num: 2, id: "z2_triarm", name: "Zomb 3 Brazos",
      maxHp: 75, speed: 5.9, dmg: 10, attackCd: 0.65,
      skin: "#b2b6a4", skinDark: "#706055", hair: "#2a231e",
      style: "triarm", canPin: true, leapCd: 4.5
    },
    {
      num: 3, id: "z3_patient", name: "Zomb Paciente",
      maxHp: 60, speed: 5.5, dmg: 12, attackCd: 0.78,
      skin: "#c4b0a4", skinDark: "#825d58", hair: "#362b24",
      style: "patient"
    },
    {
      num: 4, id: "z4_butcher", name: "Zomb Carnicero",
      maxHp: 55, speed: 4.2, dmg: 20, attackCd: 1.05,
      skin: "#b5b0a2", skinDark: "#6e5c52", hair: "#473f38",
      style: "butcher"
    },
    {
      num: 5, id: "z5_inferno", name: "Zomb Igneo",
      maxHp: 80, minFireHp: 20, fireDecayPerSec: 2.6, speed: 6.3, dmg: 15, attackCd: 0.75,
      skin: "#5a4942", skinDark: "#2a1f1c", hair: "#362018",
      style: "inferno", isBurning: true
    },
    {
      num: 6, id: "z6_crawler", name: "Zomb Acechador",
      maxHp: 65, speed: 4.8, dmg: 14, attackCd: 0.80,
      skin: "#c6cac4", skinDark: "#787c76", hair: "#282624",
      style: "crawler", drunkHeadLeap: true
    },
    {
      num: 7, id: "z7_worker", name: "Zomb Obrero",
      maxHp: 40, speed: 2.7, dmg: 14, attackCd: 1.15,
      skin: "#afa99e", skinDark: "#6d5c54", hair: "#3d352e",
      style: "worker"
    },
    {
      num: 8, id: "z8_soldier", name: "Zomb Granadero",
      maxHp: 80, speed: 5.0, dmg: 14, attackCd: 0.85,
      skin: "#a8a494", skinDark: "#68564c", hair: "#2e2a24",
      style: "soldier", crawlCycles: true, hasGrenade: true, grenadePct: 0.30
    },
    {
      num: 9, id: "z9_swat", name: "Zomb SWAT",
      maxHp: 100, speed: 6.1, dmg: 16, attackCd: 0.76,
      skin: "#b0a69c", skinDark: "#6d4e48", hair: "#222428",
      style: "swat"
    },
    {
      num: 10, id: "z10_office", name: "Zomb Oficinista",
      maxHp: 100, speed: 2.6, dmg: 15, attackCd: 1.10,
      skin: "#b2b8a8", skinDark: "#6d665c", hair: "#332c26",
      style: "office"
    }
  ];

  // ==================== TEXTURAS PIXEL-ART DE ALTO CONTRASTE ====================
  function getSkinTex(spec) {
    return makePxTex("zskin_" + spec.id, 32, 32, (_, p) => {
      p(0, 0, 32, 32, spec.skin);
      // Sombras de musculos y venas marcadas con alto contraste
      for (let i = 0; i < 18; i++) {
        p((i * 7) % 30, (i * 11) % 30, 3, 2, spec.skinDark);
      }
      // Manchas de sangre seca vivas + cortes
      p(4, 6, 4, 3, "#8f1414"); p(5, 7, 2, 2, "#c81e1e");
      p(19, 16, 5, 3, "#7f1111"); p(21, 17, 2, 1, "#dc2626");
      p(10, 24, 6, 2, "#6e1010");
      if (spec.style === "inferno") {
        // Grietas de magma incandescentes de alto contraste
        p(6, 4, 2, 10, "#ff6a00"); p(7, 6, 1, 7, "#ffe066");
        p(18, 12, 3, 12, "#ea580c"); p(19, 14, 1, 8, "#fef08a");
        p(11, 20, 8, 2, "#f97316"); p(13, 20, 4, 1, "#fef08a");
      }
    });
  }

  function getFaceTex(spec) {
    return makePxTex("zface_" + spec.id, 32, 32, (_, p) => {
      p(0, 0, 32, 32, spec.skin);
      // Contorno oscuro de pomulos, frente y ojeras profundas
      p(0, 0, 32, 3, spec.skinDark);
      p(0, 0, 3, 32, spec.skinDark); p(29, 0, 3, 32, spec.skinDark);
      p(4, 9, 9, 7, "#3a1d22"); p(19, 9, 9, 7, "#3a1d22");
      // Ojos infectados de alto contraste
      if (spec.style === "crawler") {
        p(6, 11, 5, 4, "#140b0e"); p(21, 11, 5, 4, "#140b0e");
        p(8, 12, 2, 2, "#d1d5db"); p(23, 12, 2, 2, "#d1d5db");
      } else if (spec.style === "inferno") {
        p(6, 11, 5, 3, "#ff5500"); p(21, 11, 5, 3, "#ff5500");
        p(8, 12, 2, 1, "#fef08a"); p(23, 12, 2, 1, "#fef08a");
      } else {
        p(6, 11, 5, 3, "#f1f5f9"); p(21, 11, 5, 3, "#f1f5f9");
        p(8, 12, 2, 2, spec.style === "patient" ? "#ef4444" : "#cbd5e1");
        p(23, 12, 2, 2, spec.style === "patient" ? "#ef4444" : "#cbd5e1");
      }
      // Cejas fruncidas agresivas
      p(4, 8, 9, 2, "#1c1414"); p(19, 8, 9, 2, "#1c1414");
      // Nariz marcada
      p(14, 15, 4, 4, spec.skinDark); p(15, 18, 2, 1, "#261214");
      // Heridas en mejillas y boca abierta con sangre viva y dientes
      p(4, 18, 5, 4, "#991b1b"); p(23, 19, 4, 3, "#991b1b");
      p(8, 21, 16, 8, "#2b070a");
      p(7, 20, 18, 2, "#991b1b"); p(7, 28, 18, 2, "#b91c1c");
      // Dientes pixelados nitidos
      for (let tx = 10; tx <= 20; tx += 3) {
        p(tx, 22, 2, 2, "#fef3c7");
        p(tx, 26, 2, 2, "#fde68a");
      }
      // Goteo de sangre en menton
      p(12, 29, 3, 3, "#dc2626"); p(18, 29, 2, 3, "#b91c1c");
    });
  }

  function getTorsoTex(spec) {
    return makePxTex("ztorso_" + spec.id, 64, 64, (_, p) => {
      const s = spec.style;
      if (s === "runner") {
        // Sudadera gris oscuro rasgada con cierre metalico y manchas de sangre
        p(0, 0, 64, 64, "#4b4e54");
        p(0, 0, 8, 64, "#32353a"); p(56, 0, 8, 64, "#32353a");
        p(30, 0, 4, 64, "#9ca3af"); p(31, 0, 2, 64, "#1f2937"); // cierre central
        p(14, 40, 14, 14, "#3d4046"); p(36, 40, 14, 14, "#3d4046"); // bolsillos
        p(22, 6, 20, 10, "#d6cfc7"); p(25, 8, 14, 5, "#991b1b"); // cuello camiseta ensangrentada
        p(12, 18, 10, 8, "#8f1414"); p(42, 26, 8, 10, "#b8a99a"); p(44, 28, 4, 6, "#991b1b");
      } else if (s === "triarm") {
        // Sudadera rota sin mangas muy rasgada
        p(0, 0, 64, 64, "#34373c");
        p(0, 0, 10, 64, "#202226"); p(54, 0, 10, 64, "#202226");
        p(14, 12, 12, 14, spec.skin); p(16, 14, 7, 8, "#991b1b");
        p(38, 24, 14, 12, spec.skin); p(40, 26, 8, 6, "#7f1d1d");
        p(0, 56, 64, 8, "#1c1e22");
      } else if (s === "patient") {
        // Bata hospitalaria celeste palido con desgarros en pecho y sangre viva
        p(0, 0, 64, 64, "#c2dedc");
        p(0, 0, 8, 64, "#92b5b3"); p(56, 0, 8, 64, "#92b5b3");
        p(26, 0, 12, 14, spec.skin);
        p(34, 16, 16, 18, spec.skin); p(36, 18, 10, 12, "#8f1414"); // desgarro pecho
        p(14, 12, 10, 14, "#b91c1c"); p(20, 36, 14, 12, "#991b1b");
        p(40, 44, 12, 10, "#7f1d1d");
      } else if (s === "butcher") {
        // Camisa sucia + delantal oscuro grueso cubierto de sangre
        p(0, 0, 64, 64, "#b8ae96");
        p(12, 8, 40, 56, "#2c2e33"); // delantal
        p(16, 0, 5, 14, "#1c1e22"); p(43, 0, 5, 14, "#1c1e22"); // tirantes
        p(20, 22, 24, 16, "#3a3d42"); // bolsillo pecho
        p(16, 18, 26, 20, "#991b1b"); p(22, 24, 18, 12, "#dc2626"); // sangre fresca
        p(26, 42, 18, 16, "#7f1d1d");
      } else if (s === "inferno") {
        // Chaqueta carbonizada abierta + costillas expuestas con fuego/magma
        p(0, 0, 64, 64, "#262324");
        p(18, 6, 28, 52, "#4a3832"); // torso carbonizado central
        for (let ry = 14; ry <= 42; ry += 7) {
          p(20, ry, 24, 3, "#d6c5b3"); // costillas
          p(22, ry + 3, 20, 2, "#ff5500"); // brasas entre costillas
          p(26, ry + 3, 10, 1, "#fef08a");
        }
        p(6, 12, 8, 8, "#ff6a00"); p(8, 14, 4, 4, "#fef08a");
        p(50, 18, 8, 10, "#ea580c"); p(52, 20, 4, 6, "#fde047");
      } else if (s === "crawler") {
        // Camiseta hecha jirones sobre piel palida huesuda
        p(0, 0, 64, 64, spec.skin);
        p(10, 6, 44, 38, "#3e423d");
        p(18, 14, 14, 12, spec.skin); p(36, 22, 12, 16, spec.skin);
        for (let ry = 18; ry <= 46; ry += 6) p(22, ry, 20, 2, spec.skinDark);
        p(12, 42, 40, 6, "#2c302b");
      } else if (s === "worker") {
        // Camisa beige + chaleco naranja de alta visibilidad con franjas plateadas
        p(0, 0, 64, 64, "#c2b699");
        p(6, 0, 22, 60, "#f97316"); p(36, 0, 22, 60, "#f97316"); // chaleco naranja vivo
        p(6, 24, 22, 6, "#e2e8f0"); p(36, 24, 22, 6, "#e2e8f0"); // franja reflectante 1
        p(6, 42, 22, 6, "#e2e8f0"); p(36, 42, 22, 6, "#e2e8f0"); // franja reflectante 2
        p(29, 0, 6, 60, "#9c8e72"); // botones camisa
        p(14, 32, 8, 8, "#7f1d1d"); p(40, 14, 8, 8, "#7f1d1d");
      } else if (s === "soldier") {
        // Uniforme camuflaje militar + chaleco tactico arena con 4 pouches
        p(0, 0, 64, 64, "#566343");
        for (let i = 0; i < 40; i++) {
          p((i * 13) % 58, (i * 17) % 58, 7, 5, i % 3 === 0 ? "#36402a" : (i % 3 === 1 ? "#7a6a4d" : "#262b1e"));
        }
        p(12, 8, 40, 48, "#8c8264"); // chaleco tactico
        p(12, 8, 40, 4, "#4b4534"); p(12, 52, 40, 4, "#4b4534");
        for (let px = 14; px <= 42; px += 9) {
          p(px, 34, 7, 15, "#6e654b"); p(px + 1, 36, 5, 3, "#a89d7c");
        }
        p(16, 16, 10, 8, "#8f1414");
      } else if (s === "swat") {
        // Uniforme azul marino SWAT + chaleco antibalas oscuro con pouches
        p(0, 0, 64, 64, "#243044");
        p(0, 0, 8, 64, "#172030"); p(56, 0, 8, 64, "#172030");
        p(10, 6, 44, 52, "#343b46"); // chaleco antibalas
        p(16, 12, 32, 10, "#475161"); // placa pectoral
        for (let px = 14; px <= 42; px += 9) {
          p(px, 34, 7, 16, "#232830"); p(px + 1, 36, 5, 2, "#64748b");
        }
        p(34, 18, 10, 8, "#991b1b");
      } else {
        // Oficinista: camisa blanca rasgada manchada + corbata a rayas + credencial
        p(0, 0, 64, 64, "#ece7dc");
        p(0, 0, 7, 64, "#c8c1b4"); p(57, 0, 7, 64, "#c8c1b4");
        // Corbata oscura a rayas
        p(28, 4, 8, 46, "#2b303a");
        for (let ty = 8; ty <= 44; ty += 6) p(28, ty, 8, 2, "#64748b");
        // Lanyard y credencial
        p(20, 4, 2, 26, "#7f1d1d"); p(38, 4, 2, 26, "#7f1d1d");
        p(34, 28, 12, 16, "#f8fafc"); p(36, 30, 8, 6, "#64748b"); p(36, 38, 8, 2, "#991b1b");
        // Manchas de sangre contrastadas
        p(12, 14, 12, 10, "#991b1b"); p(16, 44, 14, 12, "#b91c1c"); p(44, 12, 10, 10, "#7f1d1d");
      }
    });
  }

  function getPantsTex(spec) {
    return makePxTex("zpants_" + spec.id, 32, 32, (_, p) => {
      const s = spec.style;
      if (s === "runner") {
        p(0, 0, 32, 32, "#2f3d52"); p(0, 0, 4, 32, "#1f2938");
        p(10, 12, 10, 8, spec.skin); p(12, 14, 6, 4, "#991b1b");
      } else if (s === "soldier") {
        p(0, 0, 32, 32, "#546142");
        for (let i = 0; i < 20; i++) p((i * 7) % 28, (i * 11) % 28, 5, 4, i % 2 === 0 ? "#353e29" : "#78684c");
      } else if (s === "swat") {
        p(0, 0, 32, 32, "#222e42"); p(0, 14, 32, 6, "#161d2b");
        p(8, 8, 6, 6, "#991b1b");
      } else if (s === "inferno") {
        p(0, 0, 32, 32, "#2d2826"); p(10, 12, 8, 8, "#ff5500"); p(12, 14, 4, 4, "#fef08a");
      } else if (s === "worker") {
        p(0, 0, 32, 32, "#38414d"); p(4, 18, 12, 8, "#6e5538"); p(18, 12, 8, 7, spec.skin);
      } else if (s === "office") {
        p(0, 0, 32, 32, "#3c4048"); p(12, 14, 8, 7, spec.skin); p(14, 16, 4, 3, "#991b1b");
      } else if (s === "patient") {
        p(0, 0, 32, 32, spec.skin); p(8, 10, 8, 5, "#8f1414");
      } else {
        p(0, 0, 32, 32, "#3a3836"); p(10, 14, 9, 7, spec.skin); p(12, 16, 5, 3, "#8f1414");
      }
    });
  }

  // ==================== CONSTRUCTOR 3D ARTICULADO (CON DEDOS, PIES Y MANDIBULA) ====================
  function makeArticulatedHand(skinMat, longClaws) {
    const S = getShared();
    const hand = new THREE.Group();
    const palm = new THREE.Mesh(new THREE.BoxGeometry(0.072, 0.082, 0.044), skinMat);
    palm.position.y = -0.04;
    hand.add(palm);

    const fingers = [];
    const fGeo = longClaws ? S.clawGeo : S.fingerGeo;
    const fLen = longClaws ? 0.095 : 0.064;
    // 4 dedos frontales + 1 pulgar articulado en cada mano
    [-0.026, -0.009, 0.009, 0.026].forEach((fx, idx) => {
      const fPivot = new THREE.Group();
      fPivot.position.set(fx, -0.078, 0.008);
      const fm = new THREE.Mesh(fGeo, skinMat);
      fm.position.y = -fLen * 0.5;
      fPivot.add(fm);
      fPivot.rotation.x = 0.28 + (idx % 2) * 0.12;
      hand.add(fPivot);
      fingers.push(fPivot);
    });
    const thumbPivot = new THREE.Group();
    thumbPivot.position.set(0.038, -0.045, 0.014);
    const tm = new THREE.Mesh(S.thumbGeo, skinMat);
    tm.position.set(0.008, -0.022, 0.008);
    thumbPivot.add(tm);
    thumbPivot.rotation.z = -0.45;
    hand.add(thumbPivot);
    fingers.push(thumbPivot);

    return { hand, fingers };
  }

  function makeArticulatedArm(sx, sy, sz, sleeveMat, skinMat, opts) {
    const sh = new THREE.Group();
    sh.position.set(sx, sy, sz);
    const r = (opts && opts.thin) ? 0.048 : ((opts && opts.heavy) ? 0.078 : 0.062);

    const shBall = new THREE.Mesh(new THREE.SphereGeometry(r * 1.05, 8, 8), sleeveMat);
    const ua = new THREE.Mesh(new THREE.CylinderGeometry(r, r * 0.88, 0.30, 8), sleeveMat);
    ua.position.y = -0.15; ua.castShadow = true;

    const elb = new THREE.Group();
    elb.position.y = -0.30;
    const elbBall = new THREE.Mesh(new THREE.SphereGeometry(r * 0.86, 8, 8), skinMat);
    const fa = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.85, r * 0.68, 0.29, 8), skinMat);
    fa.position.y = -0.145; fa.castShadow = true;

    const hPack = makeArticulatedHand(skinMat, opts && opts.longClaws);
    hPack.hand.position.y = -0.29;

    elb.add(elbBall, fa, hPack.hand);
    sh.add(shBall, ua, elb);
    return { sh, elb, hand: hPack.hand, fingers: hPack.fingers };
  }

  function makeArticulatedLeg(sx, pantsMat, skinMat, shoeMat, opts) {
    const S = getShared();
    const hip = new THREE.Group();
    hip.position.set(sx, 0.88, 0);
    const rT = (opts && opts.thin) ? 0.070 : ((opts && opts.heavy) ? 0.112 : 0.092);
    const barefoot = !!(opts && opts.barefoot);
    const thMat = (opts && opts.bareLegs) ? skinMat : pantsMat;

    const th = new THREE.Mesh(new THREE.CylinderGeometry(rT, rT * 0.84, 0.44, 8), thMat);
    th.position.y = -0.22; th.castShadow = true;

    const knee = new THREE.Group();
    knee.position.y = -0.44;
    const knBall = new THREE.Mesh(new THREE.SphereGeometry(rT * 0.86, 8, 8), (opts && opts.kneePad) ? new THREE.MeshStandardMaterial({ color: 0x3f4652, metalness: 0.4, roughness: 0.45 }) : thMat);
    const sh = new THREE.Mesh(new THREE.CylinderGeometry(rT * 0.82, rT * 0.65, 0.38, 8), barefoot ? skinMat : pantsMat);
    sh.position.y = -0.19; sh.castShadow = true;

    // Pie articulado en el tobillo (con dedos del pie si esta descalzo o bota/zapato pixel)
    const foot = new THREE.Group();
    foot.position.set(0, -0.39, 0.02);
    if (barefoot) {
      const fBase = new THREE.Mesh(new THREE.BoxGeometry(0.105, 0.055, 0.21), skinMat);
      fBase.position.set(0, -0.02, 0.045);
      foot.add(fBase);
      [-0.036, -0.012, 0.012, 0.036].forEach(tx => {
        const toe = new THREE.Mesh(S.toeGeo, skinMat);
        toe.position.set(tx, -0.032, 0.155);
        foot.add(toe);
      });
    } else {
      const bootH = (opts && opts.tallBoot) ? 0.22 : 0.105;
      const boot = new THREE.Mesh(new THREE.BoxGeometry(0.138, bootH, 0.265), shoeMat);
      boot.position.set(0, bootH * 0.5 - 0.048, 0.04);
      boot.castShadow = true;
      foot.add(boot);
    }

    knee.add(knBall, sh, foot);
    hip.add(th, knee);
    return { hip, knee, foot };
  }

  function buildZombMesh(typeIdx) {
    const spec = ZOMB_SPECS[Math.max(0, Math.min(ZOMB_SPECS.length - 1, typeIdx || 0))];
    const s = spec.style;
    const isThin   = (s === "crawler" || s === "patient");
    const isHeavy  = (s === "butcher" || s === "worker" || s === "swat");
    const barefoot = (s === "triarm" || s === "patient" || s === "crawler");

    const skinM  = pxMat(getSkinTex(spec), s === "inferno" ? { emissive: 0x3b1204, emissiveIntensity: 0.7 } : null);
    const faceM  = pxMat(getFaceTex(spec), s === "inferno" ? { emissive: 0x2b0a02, emissiveIntensity: 0.5 } : null);
    const torsoM = pxMat(getTorsoTex(spec), s === "inferno" ? { emissive: 0x451204, emissiveIntensity: 0.65 } : null);
    const pantsM = pxMat(getPantsTex(spec));
    const hairM  = new THREE.MeshStandardMaterial({ color: spec.hair, roughness: 0.78 });
    const shoeM  = new THREE.MeshStandardMaterial({ color: s === "runner" ? 0x6b675c : (s === "worker" ? 0x6b4a2b : 0x1e2229), roughness: 0.72 });

    const root = new THREE.Group();
    const legL = makeArticulatedLeg(-0.135, pantsM, skinM, shoeM, { thin: isThin, heavy: isHeavy, barefoot, bareLegs: s === "patient", kneePad: s === "swat", tallBoot: s === "butcher" || s === "swat" });
    const legR = makeArticulatedLeg( 0.135, pantsM, skinM, shoeM, { thin: isThin, heavy: isHeavy, barefoot, bareLegs: s === "patient", kneePad: s === "swat", tallBoot: s === "butcher" || s === "swat" });

    const pelvis = new THREE.Mesh(new THREE.BoxGeometry(isHeavy ? 0.48 : (isThin ? 0.36 : 0.42), 0.20, 0.25), s === "patient" ? torsoM : pantsM);
    pelvis.position.y = 0.88; pelvis.castShadow = true;

    const upper = new THREE.Group();
    upper.position.y = 0.96;
    const tW = isHeavy ? 0.52 : (isThin ? 0.38 : 0.44);
    const torso = new THREE.Mesh(new THREE.BoxGeometry(tW, 0.58, isHeavy ? 0.30 : 0.24), torsoM);
    torso.position.y = 0.29; torso.castShadow = true;
    upper.add(torso);

    // Detalles fisicos especificos por cada uno de los 10 Zombs
    if (s === "patient") {
      // Falda inferior de la bata hospitalaria
      const gown = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.34, 0.42, 10), torsoM);
      gown.position.y = -0.14; upper.add(gown);
    }
    if (s === "crawler") {
      // Espina dorsal huesuda sobresaliendo de la espalda
      for (let i = 0; i < 5; i++) {
        const sp = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.06, 0.08), skinM);
        sp.position.set(0, 0.14 + i * 0.10, -0.14);
        upper.add(sp);
      }
    }
    if (s === "worker") {
      // Cinturon de herramientas con martillo y cinta metrica amarilla
      const belt = new THREE.Mesh(new THREE.BoxGeometry(tW + 0.04, 0.09, 0.34), new THREE.MeshStandardMaterial({ color: 0x5c3a21 }));
      belt.position.y = 0.04;
      const tape = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.09, 0.06), new THREE.MeshStandardMaterial({ color: 0xfacc15 }));
      tape.position.set(-0.08, 0.04, 0.19);
      const hmHandle = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.30, 6), new THREE.MeshStandardMaterial({ color: 0x7c4a26 }));
      hmHandle.position.set(-tW * 0.54, -0.06, 0.02);
      const hmHead = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.045, 0.045), new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.8 }));
      hmHead.position.set(-tW * 0.54, 0.08, 0.02);
      upper.add(belt, tape, hmHandle, hmHead);
    }

    let grenadeLed = null;
    if (s === "soldier") {
      // Granada activa amarrada al pecho del Zomb Granadero
      const grBody = new THREE.Mesh(new THREE.SphereGeometry(0.075, 8, 8), new THREE.MeshStandardMaterial({ color: 0x365314, roughness: 0.45 }));
      grBody.position.set(0.12, 0.24, 0.18);
      const grPin = new THREE.Mesh(new THREE.TorusGeometry(0.032, 0.008, 6, 10), new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.85 }));
      grPin.position.set(0.12, 0.33, 0.18);
      grenadeLed = new THREE.Mesh(new THREE.SphereGeometry(0.028, 6, 6), new THREE.MeshBasicMaterial({ color: 0xef4444 }));
      grenadeLed.position.set(0.12, 0.24, 0.25);
      upper.add(grBody, grPin, grenadeLed);
    }

    if (s === "swat") {
      // Radio tactica y pistolera en cinturon SWAT
      const belt = new THREE.Mesh(new THREE.BoxGeometry(tW + 0.04, 0.08, 0.33), new THREE.MeshStandardMaterial({ color: 0x111827 }));
      belt.position.y = 0.04;
      const radio = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.12, 0.05), new THREE.MeshStandardMaterial({ color: 0x1e293b }));
      radio.position.set(-0.08, 0.05, 0.18);
      const hols = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.16, 0.08), new THREE.MeshStandardMaterial({ color: 0x1f2937 }));
      hols.position.set(-tW * 0.55, 0.0, 0.02);
      upper.add(belt, radio, hols);
    }

    // Cabeza articulada + mandibula movil + accesorios (cascos, visor SWAT, pelo)
    const head = new THREE.Group();
    head.position.y = 0.74;
    const skull = new THREE.Mesh(new THREE.BoxGeometry(0.27, 0.24, 0.27), [skinM, skinM, skinM, skinM, faceM, skinM]);
    skull.position.y = 0.06; skull.castShadow = true;
    const jaw = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.08, 0.22), skinM);
    jaw.position.set(0, -0.08, 0.02);
    head.add(skull, jaw);

    if (s === "worker") {
      const hMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.35 });
      const dome = new THREE.Mesh(new THREE.SphereGeometry(0.19, 10, 8, 0, Math.PI * 2, 0, Math.PI * 0.55), hMat); dome.position.y = 0.16;
      const brim = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.028, 0.40), hMat); brim.position.set(0, 0.16, 0.03);
      head.add(dome, brim);
    } else if (s === "soldier") {
      const cMat = new THREE.MeshStandardMaterial({ color: 0x4d5d3b, roughness: 0.62 });
      const helm = new THREE.Mesh(new THREE.SphereGeometry(0.195, 10, 8, 0, Math.PI * 2, 0, Math.PI * 0.58), cMat); helm.position.y = 0.15;
      const nvg = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.07, 0.06), new THREE.MeshStandardMaterial({ color: 0x1e241b })); nvg.position.set(0, 0.21, 0.18);
      head.add(helm, nvg);
    } else if (s === "swat") {
      const rMat = new THREE.MeshStandardMaterial({ color: 0x262d38, metalness: 0.4, roughness: 0.35 });
      const helm = new THREE.Mesh(new THREE.SphereGeometry(0.20, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.62), rMat); helm.position.y = 0.15;
      const visor = new THREE.Mesh(new THREE.BoxGeometry(0.31, 0.14, 0.03), new THREE.MeshStandardMaterial({ color: 0x93c5fd, transparent: true, opacity: 0.48, roughness: 0.15, metalness: 0.6 }));
      visor.position.set(0, 0.11, 0.185); visor.rotation.x = -0.18;
      head.add(helm, visor);
    } else {
      const topH = new THREE.Mesh(new THREE.BoxGeometry(0.29, 0.09, 0.29), hairM); topH.position.y = 0.19;
      const backH = new THREE.Mesh(new THREE.BoxGeometry(0.28, s === "crawler" ? 0.32 : 0.20, 0.08), hairM); backH.position.set(0, s === "crawler" ? 0.04 : 0.10, -0.14);
      head.add(topH, backH);
    }
    upper.add(head);

    // Brazos articulados con manos de 5 dedos
    const armOpts = { thin: isThin, heavy: isHeavy, longClaws: (s === "triarm" || s === "crawler") };
    const slvM = (s === "triarm" || s === "crawler") ? skinM : torsoM;
    const armL = makeArticulatedArm(-(tW * 0.5 + 0.06), 0.50, 0, slvM, skinM, armOpts);
    const armR = makeArticulatedArm(  tW * 0.5 + 0.06,  0.50, 0, slvM, skinM, armOpts);
    upper.add(armL.sh, armR.sh);

    // Accesorios de brazo por Zomb:
    // #2: TERCER BRAZO articulado completo saliendo de la espalda/hombro superior
    let arm3 = null;
    if (s === "triarm") {
      arm3 = makeArticulatedArm(0.18, 0.58, -0.12, skinM, skinM, { longClaws: true });
      arm3.sh.scale.setScalar(1.06);
      upper.add(arm3.sh);
    }
    // #3: Pulsera hospitalaria + tubo de suero en brazo izquierdo
    if (s === "patient") {
      const band = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.035, 0.08), new THREE.MeshStandardMaterial({ color: 0xf8fafc }));
      band.position.y = -0.24; armR.elb.add(band);
      const tape = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.06, 0.08), new THREE.MeshStandardMaterial({ color: 0xfef3c7 }));
      tape.position.y = -0.14;
      const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.34, 5), new THREE.MeshStandardMaterial({ color: 0xe2e8f0, transparent: true, opacity: 0.85 }));
      tube.position.set(-0.08, -0.16, -0.06); tube.rotation.z = 0.72;
      armL.elb.add(tape, tube);
    }
    // #4: Cuchilla de carnicero ensangrentada en mano derecha
    if (s === "butcher") {
      const clv = new THREE.Group();
      const hdl = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.16, 0.04), new THREE.MeshStandardMaterial({ color: 0x6b4226 }));
      const bld = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.32, 0.14), new THREE.MeshStandardMaterial({ color: 0xd1d5db, metalness: 0.85, roughness: 0.25 }));
      bld.position.set(0, -0.22, 0.04);
      const bldBlood = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.18, 0.07), new THREE.MeshBasicMaterial({ color: 0xb91c1c }));
      bldBlood.position.set(0, -0.26, 0.075);
      clv.add(hdl, bld, bldBlood);
      clv.position.set(0, -0.06, 0.06); clv.rotation.x = Math.PI * 0.45;
      armR.hand.add(clv);
    }

    // #5: Llamas pixeladas vivas y luz calida del Zomb Igneo
    const flameParts = [];
    if (s === "inferno") {
      const S = getShared();
      const fMat1 = new THREE.MeshBasicMaterial({ color: 0xff6a00 });
      const fMat2 = new THREE.MeshBasicMaterial({ color: 0xfef08a });
      [[-0.22, 0.56, 0], [0.22, 0.54, 0.04], [0, 0.42, 0.16], [0, 0.94, 0], [-0.14, 0.22, -0.14]].forEach(([fx, fy, fz], i) => {
        const fm = new THREE.Mesh(S.flameGeo, i % 2 === 0 ? fMat1 : fMat2);
        fm.position.set(fx, fy, fz);
        upper.add(fm);
        flameParts.push({ mesh: fm, baseY: fy, seed: i * 1.7 });
      });
      const pl = new THREE.PointLight(0xff6a00, 2.2, 8.5, 1.3);
      pl.position.set(0, 0.55, 0.25);
      upper.add(pl);
    }

    // Barra de vida pixel-art limpia sobre el Zomb
    const c = document.createElement("canvas"); c.width = 160; c.height = 36;
    const hpCtx = c.getContext("2d"); hpCtx.imageSmoothingEnabled = false;
    const hpTex = new THREE.CanvasTexture(c);
    hpTex.minFilter = THREE.NearestFilter; hpTex.magFilter = THREE.NearestFilter;
    const hpSpr = new THREE.Sprite(new THREE.SpriteMaterial({ map: hpTex, transparent: true }));
    hpSpr.scale.set(0.95, 0.22, 1); hpSpr.position.set(0, 2.15, 0);
    root.add(hpSpr);

    root.add(legL.hip, legR.hip, pelvis, upper);
    root.traverse(o => { o.frustumCulled = false; });
    root.userData.parts = {
      spec, pelvis, upper, head, jaw, legL, legR, armL, armR, arm3,
      flameParts, grenadeLed, hpCtx, hpTex, hpSpr
    };
    refreshZombBar(root, spec.maxHp, spec.maxHp);
    return root;
  }

  function refreshZombBar(mesh, hp, maxHp) {
    const p = mesh && mesh.userData && mesh.userData.parts;
    if (!p || !p.hpCtx) return;
    const hVal = Math.max(0, Math.ceil(hp));
    const sig = hVal + "/" + maxHp;
    if (p._barSig === sig) return;
    p._barSig = sig;
    const x = p.hpCtx;
    x.clearRect(0, 0, 160, 36);
    x.fillStyle = "rgba(8,10,18,0.88)"; x.fillRect(4, 2, 152, 32);
    x.strokeStyle = p.spec.isBurning ? "#f97316" : (p.spec.canPin ? "#ef4444" : "#64748b");
    x.lineWidth = 2; x.strokeRect(4, 2, 152, 32);
    x.fillStyle = "#f8fafc"; x.font = "900 11px monospace"; x.textAlign = "center";
    x.fillText(p.spec.name + " " + hVal + "PH", 80, 15);
    x.fillStyle = "#1e293b"; x.fillRect(14, 21, 132, 8);
    const pct = Math.max(0, Math.min(1, hp / Math.max(1, maxHp)));
    x.fillStyle = pct > 0.5 ? "#22c55e" : (pct > 0.25 ? "#f59e0b" : "#ef4444");
    x.fillRect(14, 21, Math.round(132 * pct), 8);
    p.hpTex.needsUpdate = true;
  }

  // ==================== ANIMADOR FLUIDO (BRAZOS, DEDOS, PIES, CABEZA Y MANDIBULA) ====================
  function animateZomb(z, dt, tSec) {
    const mesh = z.mesh;
    const pts = mesh && mesh.userData && mesh.userData.parts;
    if (!pts) return;
    const spec = pts.spec;
    const spd = z.moveSpeed || 0;
    z.animPhase = (z.animPhase || 0) + dt * Math.max(1.8, spd * 2.05);
    const ph = z.animPhase;
    const atk = z.attackAnimT > 0 ? Math.sin((z.attackAnimT / 0.35) * Math.PI) : 0;

    // 1. Movimiento de dedos en todas las manos (garras que se abren y cierran)
    const animFingers = (arm, seed) => {
      if (!arm || !arm.fingers) return;
      arm.fingers.forEach((fp, fi) => {
        if (fi === 4) fp.rotation.z = -0.45 + Math.sin(tSec * 7 + seed) * 0.22;
        else fp.rotation.x = 0.25 + Math.sin(tSec * 8.5 + seed + fi * 0.6) * 0.32 + atk * 0.45;
      });
    };
    animFingers(pts.armL, 0.2);
    animFingers(pts.armR, 1.8);
    if (pts.arm3) animFingers(pts.arm3, 3.1);

    // 2. Mandibula y cabeza vivas
    pts.jaw.rotation.x = 0.14 + Math.abs(Math.sin(tSec * 4.5 + (z.seed || 0))) * 0.22 + atk * 0.35;
    pts.head.rotation.y = Math.sin(tSec * 2.2 + (z.seed || 0)) * 0.22;

    // 3. Modos de locomocion especiales por tipo de Zomb
    const isCrawling = !!z.isCrawling;
    const isCrouched = spec.style === "crawler";

    if (isCrawling) {
      // Zomb #8 arrastrandose rapido por el suelo
      mesh.rotation.x = 1.28;
      mesh.position.y = (z.baseY || 0) + 0.26;
      const pull = Math.sin(ph * 1.25);
      pts.armL.sh.rotation.x = -2.25 + pull * 0.75; pts.armL.elb.rotation.x = -0.45;
      pts.armR.sh.rotation.x = -2.25 - pull * 0.75; pts.armR.elb.rotation.x = -0.45;
      pts.legL.hip.rotation.x =  0.25 - pull * 0.35; pts.legL.knee.rotation.x = 0.45; pts.legL.foot.rotation.x = 0.4;
      pts.legR.hip.rotation.x =  0.25 + pull * 0.35; pts.legR.knee.rotation.x = 0.45; pts.legR.foot.rotation.x = 0.4;
      pts.head.rotation.x = -0.95;
    } else if (z.isPinning) {
      // Zomb #2 sometiendo al jugador con los 3 brazos atacando rapido
      mesh.rotation.x = 0.55;
      const flurry = Math.sin(tSec * 16);
      pts.armL.sh.rotation.x = -1.65 + flurry * 0.55; pts.armL.elb.rotation.x = -0.65;
      pts.armR.sh.rotation.x = -1.65 - flurry * 0.55; pts.armR.elb.rotation.x = -0.65;
      if (pts.arm3) { pts.arm3.sh.rotation.x = -1.95 + Math.cos(tSec * 18) * 0.65; pts.arm3.elb.rotation.x = -0.50; }
      pts.legL.hip.rotation.x = -0.75; pts.legL.knee.rotation.x = 1.25;
      pts.legR.hip.rotation.x = -0.75; pts.legR.knee.rotation.x = 1.25;
    } else {
      mesh.rotation.x = 0;
      const stride = Math.min(0.88, 0.32 + spd * 0.085);
      const sw = Math.sin(ph) * stride;
      const knL = Math.max(0, -Math.cos(ph)) * (0.65 + spd * 0.05);
      const knR = Math.max(0,  Math.cos(ph)) * (0.65 + spd * 0.05);

      pts.legL.hip.rotation.x  = sw - (isCrouched ? 0.55 : 0);
      pts.legL.knee.rotation.x = knL + (isCrouched ? 0.95 : 0);
      pts.legL.foot.rotation.x = -sw * 0.45 - knL * 0.35;

      pts.legR.hip.rotation.x  = -sw - (isCrouched ? 0.55 : 0);
      pts.legR.knee.rotation.x = knR + (isCrouched ? 0.95 : 0);
      pts.legR.foot.rotation.x =  sw * 0.45 - knR * 0.35;

      // Postura de torso, cabeza borracha (#6) o cojera lenta (#7/#10)
      if (isCrouched) {
        // #6 agachado y tambaleando como borracho
        pts.upper.rotation.x = 0.62;
        pts.upper.rotation.z = Math.sin(tSec * 3.8 + (z.seed || 0)) * 0.28;
        pts.head.rotation.z  = Math.cos(tSec * 4.2 + (z.seed || 0)) * 0.32;
        pts.head.rotation.x  = -0.45;
        mesh.position.y = (z.baseY || 0) - 0.16 + Math.abs(Math.sin(ph)) * 0.05;
      } else if (spec.speed <= 3.0) {
        // #7 y #10 lentos con paso desigual y cabeza inclinada
        pts.upper.rotation.x = 0.16 + Math.sin(ph) * 0.06;
        pts.upper.rotation.z = Math.sin(ph) * 0.14;
        pts.head.rotation.z  = spec.style === "office" ? 0.28 : -0.15;
        pts.head.rotation.x  = 0.14;
        mesh.position.y = (z.baseY || 0) + Math.abs(Math.sin(ph)) * 0.03;
      } else {
        pts.upper.rotation.x = 0.20 + Math.min(0.22, spd * 0.03);
        pts.upper.rotation.z = Math.cos(ph) * 0.05;
        pts.head.rotation.z  = 0;
        pts.head.rotation.x  = -0.08;
        mesh.position.y = (z.baseY || 0) + Math.abs(Math.sin(ph)) * 0.06;
      }

      // Brazos extendidos con zarpazo y cuchilla del carnicero (#4)
      if (spec.style === "butcher") {
        pts.armL.sh.rotation.x = -0.85 - sw * 0.35; pts.armL.elb.rotation.x = -0.35;
        pts.armR.sh.rotation.x = -0.55 - atk * 1.45; pts.armR.elb.rotation.x = -0.30 + atk * 0.25;
      } else {
        pts.armL.sh.rotation.x = -1.25 - sw * 0.45 - atk * 0.75; pts.armL.elb.rotation.x = -0.38;
        pts.armR.sh.rotation.x = -1.25 + sw * 0.45 - atk * 0.95; pts.armR.elb.rotation.x = -0.38;
      }
      if (pts.arm3) {
        pts.arm3.sh.rotation.x = -1.55 + Math.sin(ph * 1.4) * 0.55 - atk * 0.85;
        pts.arm3.sh.rotation.z = -0.28 + Math.cos(tSec * 4) * 0.15;
        pts.arm3.elb.rotation.x = -0.45;
      }
    }

    // 4. Llamas vivas del #5 y LED parpadeante de la granada del #8
    if (pts.flameParts && pts.flameParts.length) {
      pts.flameParts.forEach(fp => {
        fp.mesh.scale.setScalar(0.75 + Math.abs(Math.sin(tSec * 14 + fp.seed)) * 0.55);
        fp.mesh.position.y = fp.baseY + Math.sin(tSec * 11 + fp.seed) * 0.05;
      });
    }
    if (pts.grenadeLed) {
      pts.grenadeLed.visible = Math.sin(tSec * 14) > 0;
    }
    refreshZombBar(mesh, z.hp, z.maxHp);
  }

  // ==================== SISTEMA DE OBJETOS INFLAMABLES (PARA ZOMB #5) ====================
  function createFlammableProp(scene, x, y, z, kind) {
    const g = new THREE.Group();
    g.position.set(x, y, z);
    const isBarrel = kind === "barrel";
    const tex = makePxTex(isBarrel ? "flam_barrel" : "flam_crate", 32, 32, (_, p) => {
      if (isBarrel) {
        p(0, 0, 32, 32, "#b91c1c");
        p(0, 8, 32, 4, "#facc15"); p(0, 20, 32, 4, "#1e293b");
      } else {
        p(0, 0, 32, 32, "#925d32");
        p(0, 0, 32, 3, "#5c381c"); p(0, 29, 32, 3, "#5c381c");
        p(0, 0, 3, 32, "#5c381c"); p(29, 0, 3, 32, "#5c381c");
        p(4, 14, 24, 3, "#6b4222");
      }
    });
    const mesh = isBarrel
      ? new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 1.15, 10), pxMat(tex))
      : new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.1, 1.1), pxMat(tex));
    mesh.position.y = 0.56; mesh.castShadow = true;
    g.add(mesh);

    const fireGrp = new THREE.Group(); fireGrp.visible = false;
    const S = getShared();
    for (let i = 0; i < 4; i++) {
      const fl = new THREE.Mesh(S.flameGeo, new THREE.MeshBasicMaterial({ color: i % 2 === 0 ? 0xff6a00 : 0xfef08a }));
      fl.position.set((i - 1.5) * 0.22, 1.18 + (i % 2) * 0.14, 0);
      fl.scale.set(1.6, 2.1, 1.6);
      fireGrp.add(fl);
    }
    const fPl = new THREE.PointLight(0xff6a00, 2.8, 10, 1.2); fPl.position.set(0, 1.6, 0);
    fireGrp.add(fPl);
    g.add(fireGrp);
    scene.add(g);
    return { mesh: g, fireGrp, pos: new THREE.Vector3(x, y, z), burning: false, burnTime: 0, dmgCd: 0 };
  }

  // ==================== SISTEMA DE SOMETIMIENTO (ZOMB #2 DE 3 BRAZOS) ====================
  const PIN = { activeZomb: null, uiEl: null, struggleCd: 0 };

  function ensurePinUI() {
    if (PIN.uiEl) return PIN.uiEl;
    const el = document.createElement("div");
    el.id = "thrax-zomb-pin-banner";
    el.style.cssText = "position:fixed;left:50%;top:22%;transform:translateX(-50%);z-index:99995;padding:10px 18px;background:rgba(20,5,8,0.92);border:2px solid #ef4444;color:#fecaca;font-family:ui-monospace,monospace;font-size:12px;font-weight:900;text-align:center;display:none;box-shadow:0 0 28px rgba(239,68,68,0.6);pointer-events:none;";
    document.body.appendChild(el);
    PIN.uiEl = el;
    return el;
  }

  function setPinnedBy(zomb, hasKnife) {
    PIN.activeZomb = zomb || null;
    const el = ensurePinUI();
    if (!PIN.activeZomb) { el.style.display = "none"; return; }
    el.style.display = "block";
    el.textContent = hasKnife
      ? "SOMETIDO POR ZOMB 3 BRAZOS — USA CUCHILLO [ATACAR / CLIC] PARA LIBERARTE"
      : "SOMETIDO POR ZOMB 3 BRAZOS — GOLPEA CON PUÑOS [ATACAR / CLIC] PARA LIBERARTE";
  }

  function tryPinStruggleHit(hasKnife, onHitZomb) {
    if (!PIN.activeZomb || PIN.activeZomb.hp <= 0) { setPinnedBy(null); return false; }
    const now = performance.now();
    if (now - PIN.struggleCd < 260) return true;
    PIN.struggleCd = now;
    const dmg = hasKnife ? 26 : 12;
    if (onHitZomb) onHitZomb(PIN.activeZomb, dmg, hasKnife ? "CUCHILLO" : "PUÑO");
    if (PIN.activeZomb.hp <= 0) setPinnedBy(null);
    return true;
  }

  window.ThraxZombsKF = {
    SPECS: ZOMB_SPECS,
    buildZombMesh,
    animateZomb,
    refreshZombBar,
    createFlammableProp,
    pin: {
      get: () => PIN.activeZomb,
      isPinned: () => !!(PIN.activeZomb && PIN.activeZomb.hp > 0),
      setPinnedBy,
      tryStruggleHit: tryPinStruggleHit,
      clear: () => setPinnedBy(null)
    }
  };
})();
