/* ============================================================================
   THRAXDEB v8 — ARMAS 3D EN MANO (1ª/3ª PERSONA), VITRINAS 3D Y ATMÓSFERA
   ============================================================================ */
(function initThraxWeaponsAndPedestalsPro() {
  const E = () => window.__flakoEngine || {};
  const gSt = () => (E().getState ? E().getState() : (typeof state !== "undefined" ? state : null));
  const gCam = () => (E().getCamera ? E().getCamera() : (typeof camera !== "undefined" ? camera : null));
  const gScene = () => (E().getScene ? E().getScene() : (typeof scene !== "undefined" ? scene : null));
  const gRig = () => (E().getPlayerRig ? E().getPlayerRig() : (typeof playerRig !== "undefined" ? playerRig : null));
  const gWeps = () => (E().getWeapons ? E().getWeapons() : null);

  // Materiales compartidos de acabado metalico/tactico
  const MAT = {
    gunDark:  new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.30, metalness: 0.88 }),
    gunMid:   new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.36, metalness: 0.80 }),
    gunLight: new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.25, metalness: 0.92 }),
    wood:     new THREE.MeshStandardMaterial({ color: 0x7c2d12, roughness: 0.68, metalness: 0.08 }),
    copper:   new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.34, metalness: 0.84 }),
    vine:     new THREE.MeshStandardMaterial({ color: 0x166534, roughness: 0.78, metalness: 0.05 }),
    thorn:    new THREE.MeshStandardMaterial({ color: 0x84cc16, roughness: 0.62 }),
    glass:    new THREE.MeshStandardMaterial({ color: 0xdbeafe, transparent: true, opacity: 0.34, roughness: 0.08, metalness: 0.22 }),
    white:    new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.45 }),
    red:      new THREE.MeshBasicMaterial({ color: 0xef4444 })
  };

  // ==================== 1. MODELOS 3D DE LAS 3 PISTOLAS-JERINGA ====================
  // Orientados hacia -Z (estandar para mano en 1a/3a persona y rotacion en vitrinas)
  function buildInjector3D(id) {
    const g = new THREE.Group();
    const isRed   = (id === "inj_life");
    const isBlue  = (id === "inj_stamina");
    const isGreen = (id === "inj_dual");

    const frameCol = isRed ? 0xb91c1c : (isBlue ? 0x0e7490 : 0x3f6212);
    const liqCol   = isRed ? 0xef4444 : (isBlue ? 0x38bdf8 : 0x4ade80);
    const frameM   = new THREE.MeshStandardMaterial({ color: frameCol, roughness: 0.42, metalness: 0.55 });
    const liqM     = new THREE.MeshStandardMaterial({ color: liqCol, emissive: liqCol, emissiveIntensity: 0.55, roughness: 0.20, transparent: true, opacity: 0.90 });

    // Empunadura de madera inclinada + guardamonte
    const grip = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.24, 0.11), MAT.wood);
    grip.position.set(0, -0.15, 0.22); grip.rotation.x = 0.28;
    const guard = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.07, 0.12), MAT.gunDark);
    guard.position.set(0, -0.10, 0.10);
    g.add(grip, guard);

    // Emblema lateral en la empunadura (Cruz medica en la Roja, placa oscura en la Verde)
    if (isRed) {
      [-0.045, 0.045].forEach(sx => {
        const bg = new THREE.Mesh(new THREE.BoxGeometry(0.008, 0.075, 0.075), MAT.white); bg.position.set(sx, -0.15, 0.22); bg.rotation.x = 0.28;
        const c1 = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.052, 0.018), MAT.red); c1.position.set(sx, -0.15, 0.22); c1.rotation.x = 0.28;
        const c2 = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.018, 0.052), MAT.red); c2.position.set(sx, -0.15, 0.22); c2.rotation.x = 0.28;
        g.add(bg, c1, c2);
      });
    } else if (isGreen) {
      [-0.045, 0.045].forEach(sx => {
        const badge = new THREE.Mesh(new THREE.BoxGeometry(0.008, 0.07, 0.06), MAT.gunDark);
        badge.position.set(sx, -0.15, 0.22); badge.rotation.x = 0.28; g.add(badge);
      });
    }

    // Embolo metalico trasero
    const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.22, 8), MAT.gunLight);
    rod.rotation.x = Math.PI / 2; rod.position.set(0, 0.02, 0.38);
    const thumb = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.068, 0.028, 12), MAT.gunLight);
    thumb.rotation.x = Math.PI / 2; thumb.position.set(0, 0.02, 0.49);
    g.add(rod, thumb);

    // Armazon trasero + anillos del cilindro
    const rearBox = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.16, 0.22), frameM);
    rearBox.position.set(0, 0.01, 0.20);
    const frontRing = new THREE.Mesh(new THREE.CylinderGeometry(0.098, 0.098, 0.05, 14), frameM);
    frontRing.rotation.x = Math.PI / 2; frontRing.position.set(0, 0.02, -0.27);
    const midRing = frontRing.clone(); midRing.position.z = 0.09;
    g.add(rearBox, frontRing, midRing);

    // Cilindro de vidrio + suero brillante interior
    const glassTube = new THREE.Mesh(new THREE.CylinderGeometry(0.088, 0.088, 0.34, 14), MAT.glass);
    glassTube.rotation.x = Math.PI / 2; glassTube.position.set(0, 0.02, -0.09);
    const liquid = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.072, 0.28, 12), liqM);
    liquid.rotation.x = Math.PI / 2; liquid.position.set(0, 0.02, -0.11);
    const piston = new THREE.Mesh(new THREE.CylinderGeometry(0.074, 0.074, 0.04, 12), MAT.gunDark);
    piston.rotation.x = Math.PI / 2; piston.position.set(0, 0.02, 0.04);
    g.add(glassTube, liquid, piston);

    // Conductos superiores e inferiores (cobre en Roja/Azul, lianas en Verde)
    const pipeM = isGreen ? MAT.vine : MAT.copper;
    [0.125, -0.085].forEach(py => {
      const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.46, 8), pipeM);
      pipe.rotation.x = Math.PI / 2; pipe.position.set(0, py, -0.04);
      g.add(pipe);
    });

    // Boquilla y aguja afilada hacia -Z
    const nozzle = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.062, 0.11, 10), MAT.gunMid);
    nozzle.rotation.x = Math.PI / 2; nozzle.position.set(0, 0.02, -0.34);
    const needle = new THREE.Mesh(new THREE.ConeGeometry(0.018, 0.36, 8), MAT.gunLight);
    needle.rotation.x = -Math.PI / 2; needle.position.set(0, 0.02, -0.56);
    g.add(nozzle, needle);

    // Enredaderas y espinas 3D en la Bio-Inyeccion Verde
    if (isGreen) {
      for (let i = 0; i < 7; i++) {
        const zPos = 0.16 - i * 0.11;
        const rad = i < 4 ? 0.098 : (0.058 - (i - 4) * 0.014);
        const coil = new THREE.Mesh(new THREE.TorusGeometry(Math.max(0.02, rad), 0.014, 6, 10), MAT.vine);
        coil.position.set(0, 0.02, zPos); coil.rotation.y = (i % 2 ? 0.35 : -0.35);
        g.add(coil);
        if (i >= 2) {
          const sp = new THREE.Mesh(new THREE.ConeGeometry(0.015, 0.065, 5), MAT.thorn);
          const ang = i * 1.45;
          sp.position.set(Math.cos(ang) * (rad + 0.02), 0.02 + Math.sin(ang) * (rad + 0.02), zPos);
          sp.rotation.z = ang - Math.PI / 2;
          g.add(sp);
        }
      }
    }

    g.userData.liquidMat = liqM;
    return g;
  }

  // ==================== 2. MODELOS 3D DE ARMAS DE ALTO CALIBRE Y BOTIQUIN ====================
  function buildWeapon3D(cls, id, colCss) {
    if (id === "inj_life" || id === "inj_stamina" || id === "inj_dual") return buildInjector3D(id);

    const g = new THREE.Group();
    const accHex = parseInt((colCss || "#38bdf8").replace("#", ""), 16) || 0x38bdf8;
    const accM = new THREE.MeshStandardMaterial({ color: accHex, roughness: 0.38, metalness: 0.55 });
    const glowM = new THREE.MeshBasicMaterial({ color: accHex });

    if (cls === "bow") {
      const limb = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.026, 8, 18, Math.PI * 1.05), MAT.wood);
      limb.rotation.set(0, Math.PI / 2, -Math.PI / 2); limb.position.set(0, 0.02, -0.18);
      const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.22, 8), MAT.gunDark);
      grip.position.set(0, 0.02, -0.58);
      const strM = new THREE.MeshBasicMaterial({ color: 0xe2e8f0 });
      const str  = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.84, 5), strM);
      str.position.set(0, 0.02, -0.16);
      const arrow = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.78, 6), MAT.copper);
      arrow.rotation.x = Math.PI / 2; arrow.position.set(0.03, 0.04, -0.45);
      const head  = new THREE.Mesh(new THREE.ConeGeometry(0.034, 0.12, 5), glowM);
      head.rotation.x = -Math.PI / 2; head.position.set(0.03, 0.04, -0.88);
      g.add(limb, grip, str, arrow, head);
      return g;
    }

    if (cls === "claws") {
      const paw = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.14, 0.28), new THREE.MeshStandardMaterial({ color: 0x1a0b0e, roughness: 0.75 }));
      paw.position.set(0, -0.02, 0.05);
      g.add(paw);
      [-0.08, 0, 0.08].forEach(cx => {
        const cl = new THREE.Mesh(new THREE.ConeGeometry(0.028, 0.44, 6), glowM);
        cl.rotation.x = -Math.PI / 2 + 0.18; cl.position.set(cx, 0.01, -0.26);
        g.add(cl);
      });
      return g;
    }

    if (cls === "melee") {
      const hilt = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.028, 0.30, 10), MAT.gunDark);
      hilt.rotation.x = Math.PI / 2; hilt.position.set(0, 0, 0.24);
      const guard = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 0.032), MAT.gunMid);
      guard.position.set(0, 0, 0.08);
      const blade = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.072, 0.88), MAT.gunLight);
      blade.position.set(0, 0.01, -0.36);
      const edge = new THREE.Mesh(new THREE.BoxGeometry(0.026, 0.020, 0.90), glowM);
      edge.position.set(0, 0.045, -0.36);
      const tip = new THREE.Mesh(new THREE.ConeGeometry(0.040, 0.16, 4), MAT.gunLight);
      tip.rotation.x = -Math.PI / 2; tip.position.set(0, 0.01, -0.86);
      g.add(hilt, guard, blade, edge, tip);
      return g;
    }

    if (cls === "medkit") {
      const box = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.24, 0.16), MAT.white);
      const h1 = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.045, 0.17), MAT.red);
      const h2 = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.14, 0.17), MAT.red);
      const handle = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.035, 0.05), MAT.gunDark); handle.position.y = 0.14;
      g.add(box, h1, h2, handle);
      return g;
    }

    let muzzleZ = -0.68;

    if (cls === "pistol") {
      const slide = new THREE.Mesh(new THREE.BoxGeometry(0.072, 0.095, 0.34), MAT.gunDark); slide.position.set(0, 0.04, -0.08);
      const rail  = new THREE.Mesh(new THREE.BoxGeometry(0.064, 0.045, 0.30), MAT.gunMid); rail.position.set(0, -0.02, -0.06);
      const grip  = new THREE.Mesh(new THREE.BoxGeometry(0.066, 0.20, 0.095), MAT.gunDark); grip.position.set(0, -0.13, 0.05); grip.rotation.x = 0.24;
      const sight = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.018, 0.02), glowM); sight.position.set(0, 0.095, -0.22);
      const trim  = new THREE.Mesh(new THREE.BoxGeometry(0.076, 0.022, 0.18), accM); trim.position.set(0, 0.04, -0.10);
      g.add(slide, rail, grip, sight, trim);
      muzzleZ = -0.28;
    } else if (cls === "shotgun") {
      const rec   = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.13, 0.38), MAT.gunDark); rec.position.set(0, 0.02, 0.04);
      const bar   = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.56, 10), MAT.gunMid); bar.rotation.x = Math.PI / 2; bar.position.set(0, 0.055, -0.40);
      const tube  = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.50, 8), MAT.gunDark); tube.rotation.x = Math.PI / 2; tube.position.set(0, -0.005, -0.37);
      const pump  = new THREE.Mesh(new THREE.BoxGeometry(0.105, 0.08, 0.22), accM); pump.position.set(0, -0.015, -0.34);
      const stock = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.14, 0.30), MAT.gunMid); stock.position.set(0, -0.02, 0.35);
      const grip  = new THREE.Mesh(new THREE.BoxGeometry(0.072, 0.17, 0.085), MAT.gunDark); grip.position.set(0, -0.12, 0.16); grip.rotation.x = 0.28;
      g.add(rec, bar, tube, pump, stock, grip);
      muzzleZ = -0.70;
    } else if (cls === "minigun") {
      const motor = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.38, 12), MAT.gunDark); motor.rotation.x = Math.PI / 2; motor.position.set(0, 0.02, 0.06);
      const drum  = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.24, 0.22), accM); drum.position.set(-0.14, -0.14, 0.04);
      const handle = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.022, 8, 12, Math.PI), MAT.gunMid); handle.position.set(0, 0.14, 0.06);
      const barrels = new THREE.Group(); barrels.position.set(0, 0.02, -0.44);
      for (let b = 0; b < 6; b++) {
        const a = (b / 6) * Math.PI * 2;
        const br = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.66, 6), MAT.gunLight);
        br.rotation.x = Math.PI / 2; br.position.set(Math.cos(a) * 0.075, Math.sin(a) * 0.075, 0);
        barrels.add(br);
      }
      const clamp = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.105, 0.04, 12), accM); clamp.rotation.x = Math.PI / 2; clamp.position.z = -0.18;
      barrels.add(clamp);
      g.add(motor, drum, handle, barrels);
      g.userData.spinBarrels = barrels;
      muzzleZ = -0.82;
    } else if (cls === "sniper") {
      const rec   = new THREE.Mesh(new THREE.BoxGeometry(0.095, 0.13, 0.44), MAT.gunDark); rec.position.set(0, 0.02, 0.02);
      const bar   = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.030, 0.78, 10), MAT.gunMid); bar.rotation.x = Math.PI / 2; bar.position.set(0, 0.04, -0.54);
      const brake = new THREE.Mesh(new THREE.BoxGeometry(0.078, 0.068, 0.12), MAT.gunDark); brake.position.set(0, 0.04, -0.94);
      const scope = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.030, 0.34, 10), MAT.gunDark); scope.rotation.x = Math.PI / 2; scope.position.set(0, 0.135, -0.06);
      const lens  = new THREE.Mesh(new THREE.CircleGeometry(0.030, 10), glowM); lens.position.set(0, 0.135, -0.235); lens.rotation.y = Math.PI;
      const mag   = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.16, 0.14), accM); mag.position.set(0, -0.11, -0.06);
      const stock = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.14, 0.34), MAT.gunMid); stock.position.set(0, 0.00, 0.38);
      g.add(rec, bar, brake, scope, lens, mag, stock);
      muzzleZ = -1.02;
    } else if (cls === "launcher") {
      const tube  = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.84, 14), MAT.gunMid); tube.rotation.x = Math.PI / 2; tube.position.set(0, 0.04, -0.10);
      const drum  = new THREE.Mesh(new THREE.CylinderGeometry(0.125, 0.125, 0.22, 12), MAT.gunDark); drum.rotation.x = Math.PI / 2; drum.position.set(0, 0.02, -0.12);
      const cone  = new THREE.Mesh(new THREE.ConeGeometry(0.088, 0.22, 10), accM); cone.rotation.x = -Math.PI / 2; cone.position.set(0, 0.04, -0.60);
      const grip  = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.18, 0.09), MAT.gunDark); grip.position.set(0, -0.12, 0.06);
      g.add(tube, drum, cone, grip);
      muzzleZ = -0.72;
    } else {
      // Rifles tacticos y metralletas (SCAR-H, AK-103, Metralleta Pro, M249, PKM, Vector)
      const isHeavy = (cls === "lmg");
      const rec   = new THREE.Mesh(new THREE.BoxGeometry(0.095, 0.13, 0.42), MAT.gunDark); rec.position.set(0, 0.02, 0.00);
      const guard = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.10, 0.32), MAT.gunMid); guard.position.set(0, 0.03, -0.34);
      const bar   = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.28, 8), MAT.gunLight); bar.rotation.x = Math.PI / 2; bar.position.set(0, 0.04, -0.58);
      const stock = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.13, 0.28), MAT.gunMid); stock.position.set(0, -0.01, 0.32);
      const grip  = new THREE.Mesh(new THREE.BoxGeometry(0.068, 0.16, 0.085), MAT.gunDark); grip.position.set(0, -0.12, 0.10); grip.rotation.x = 0.24;
      const mag   = new THREE.Mesh(new THREE.BoxGeometry(isHeavy ? 0.15 : 0.072, isHeavy ? 0.18 : 0.22, isHeavy ? 0.16 : 0.10), accM);
      mag.position.set(0, -0.13, -0.10); if (!isHeavy) mag.rotation.x = -0.18;
      // Mira holografica con punto brillante
      const holo  = new THREE.Mesh(new THREE.BoxGeometry(0.068, 0.068, 0.11), MAT.gunDark); holo.position.set(0, 0.115, -0.02);
      const dot   = new THREE.Mesh(new THREE.SphereGeometry(0.012, 6, 6), glowM); dot.position.set(0, 0.118, -0.02);
      const sideAccent = new THREE.Mesh(new THREE.BoxGeometry(0.102, 0.024, 0.28), accM); sideAccent.position.set(0, 0.04, -0.10);
      g.add(rec, guard, bar, stock, grip, mag, holo, dot, sideAccent);
      muzzleZ = -0.74;
    }

    // Fogonazo 3D en la boca del canon + haz laser tactico sutil
    const flash = new THREE.Mesh(new THREE.OctahedronGeometry(0.11, 0), new THREE.MeshBasicMaterial({ color: 0xfef08a, transparent: true, opacity: 0.92 }));
    flash.position.set(0, 0.035, muzzleZ); flash.visible = false;
    g.add(flash);
    g.userData.muzzleFlash = flash;

    if (cls === "rifle" || cls === "sniper" || cls === "lmg" || cls === "pistol") {
      const laser = new THREE.Mesh(
        new THREE.CylinderGeometry(0.004, 0.004, 2.2, 5),
        new THREE.MeshBasicMaterial({ color: accHex, transparent: true, opacity: 0.24, depthWrite: false })
      );
      laser.rotation.x = Math.PI / 2;
      laser.position.set(0.04, 0.01, muzzleZ - 1.1);
      laser.userData.isLaser = true;
      g.add(laser);
    }

    return g;
  }

  // ==================== 3. VITRINAS 3D PROFESIONALES CON PRECIOS FISICOS ====================
  function makePriceHologramPlaque(title, tag, priceStr, accentCss) {
    const c = document.createElement("canvas"); c.width = 384; c.height = 148;
    const x = c.getContext("2d");
    x.fillStyle = "rgba(6, 10, 22, 0.94)"; x.fillRect(6, 6, 372, 136);
    x.strokeStyle = accentCss || "#facc15"; x.lineWidth = 5; x.strokeRect(6, 6, 372, 136);
    x.fillStyle = accentCss || "#38bdf8"; x.fillRect(6, 6, 372, 10);

    x.fillStyle = "#94a3b8"; x.font = "800 18px monospace"; x.textAlign = "center";
    x.fillText((tag || "SUMINISTRO TÁCTICO").toUpperCase().slice(0, 26), 192, 42);
    x.fillStyle = "#ffffff"; x.font = "900 26px sans-serif";
    x.fillText((title || "ARTÍCULO").toUpperCase().slice(0, 22), 192, 76);

    x.fillStyle = "rgba(250, 204, 21, 0.16)"; x.fillRect(58, 90, 268, 40);
    x.strokeStyle = "rgba(250, 204, 21, 0.72)"; x.lineWidth = 2; x.strokeRect(58, 90, 268, 40);
    x.fillStyle = "#facc15"; x.font = "900 30px monospace";
    x.fillText(priceStr || "0 🪙", 192, 120);

    const tex = new THREE.CanvasTexture(c);
    const spr = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true }));
    spr.scale.set(2.55, 0.98, 1);
    return spr;
  }

  function buildShowcasePedestal(opts) {
    const grp = new THREE.Group();
    const colHex = opts.hex || 0x38bdf8;
    const baseM = new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.82, roughness: 0.30 });
    const midM  = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.75, roughness: 0.34 });
    const neonM = new THREE.MeshBasicMaterial({ color: colHex });
    const beamM = new THREE.MeshBasicMaterial({ color: colHex, transparent: true, opacity: 0.10, side: THREE.DoubleSide, depthWrite: false });

    // Base octogonal escalonada + anillos luminosos + vitrina holografica
    const step1 = new THREE.Mesh(new THREE.CylinderGeometry(1.18, 1.32, 0.22, 8), baseM); step1.position.y = 0.11;
    const col   = new THREE.Mesh(new THREE.CylinderGeometry(0.86, 0.98, 0.82, 8), midM); col.position.y = 0.62;
    const cap   = new THREE.Mesh(new THREE.CylinderGeometry(1.04, 0.94, 0.12, 8), baseM); cap.position.y = 1.08;
    const ring1 = new THREE.Mesh(new THREE.TorusGeometry(1.04, 0.04, 8, 24), neonM); ring1.rotation.x = Math.PI / 2; ring1.position.y = 1.15;
    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(1.26, 0.03, 6, 24), neonM); ring2.rotation.x = Math.PI / 2; ring2.position.y = 0.04;
    const holoCyl = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 0.95, 1.55, 16, 1, true), beamM); holoCyl.position.y = 1.92;

    const turntable = new THREE.Group();
    turntable.position.y = 1.92;
    if (opts.model3D) {
      opts.model3D.scale.setScalar(opts.modelScale || 1.65);
      opts.model3D.rotation.z = 0.12;
      turntable.add(opts.model3D);
    }

    const plaque = makePriceHologramPlaque(opts.title, opts.tag, opts.priceStr, opts.css);
    plaque.position.y = 3.22;

    const light = new THREE.PointLight(colHex, 1.45, 9);
    light.position.set(0, 2.15, 0.35);

    grp.add(step1, col, cap, ring1, ring2, holoCyl, turntable, plaque, light);
    grp.userData.turntable = turntable;
    return grp;
  }

  // ==================== 4. SISTEMA DE ARMA 3D EN MANO + ATMÓSFERA ====================
  const H = {
    root: null,
    inner: null,
    currentSig: "",
    model: null,
    equipT: 0,
    bobPhase: 0,
    lastPos: new THREE.Vector3(),
    hasLastPos: false,
    lastTs: performance.now(),
    atmoGroup: null,
    atmoItems: [],
    atmoCh: 0
  };

  function resolveActiveHeldSpec() {
    const st = gSt();
    if (!st || st.mode !== "PLAYING" || !st.player) return null;
    if (window.BeastKillMode && window.BeastKillMode.isActive && window.BeastKillMode.isActive()) {
      const bkSpec = window.BeastKillMode.getHeldSpec();
      return (bkSpec && !bkSpec.hidden) ? bkSpec : null;
    }

    if (window.ThraxSurvivalSys && window.ThraxSurvivalSys.isDowned && window.ThraxSurvivalSys.isDowned()) {
      return { sig: "downed_pistol", cls: "pistol", id: "downed_pistol", col: "#facc15", reloading: false };
    }
    if (window.ThraxSurvivalSys && window.ThraxSurvivalSys.isHealing && window.ThraxSurvivalSys.isHealing()) {
      return { sig: "medkit", cls: "medkit", id: "medkit", col: "#10b981", reloading: false };
    }
    if (window.ThraxInjectors && window.ThraxInjectors.getHeldInjectorId) {
      const injId = window.ThraxInjectors.getHeldInjectorId();
      if (injId) return { sig: injId, cls: "injector", id: injId, col: "#4ade80", reloading: false };
    }
    const weps = gWeps();
    if (!weps || !weps.length) return null;
    const w = weps[st.player.activeWeaponIdx] || weps[0];
    if (!w || w.melee) return null;
    const cls = w.kfCls || (w.id === "shotgun" ? "shotgun" : (w.id === "pistol" ? "pistol" : (w.id === "plasma" ? "launcher" : "rifle")));
    const id  = w.kfArsenalId || w.shopWeaponId || w.id || "rifle";
    const col = w.kfColor || "#38bdf8";
    return { sig: id + "_" + cls, cls, id, col, reloading: (w.reloadTimer || 0) > 0 };
  }

  function ensureHeldRoot(sc) {
    if (!H.root) {
      H.root = new THREE.Group(); H.root.userData._isThraxHeldWeapon = true;
      H.inner = new THREE.Group();
      H.root.add(H.inner);
    }
    if (sc && H.root.parent !== sc) sc.add(H.root);
  }

  function ensureAtmosphere(sc) {
    const bdActive = !!(window.BeedrhokpCampaign && window.BeedrhokpCampaign.isActive && window.BeedrhokpCampaign.isActive());
    if (!bdActive || !sc) {
      if (H.atmoGroup && H.atmoGroup.parent) H.atmoGroup.parent.remove(H.atmoGroup);
      H.atmoCh = 0;
      return;
    }
    const titleTxt = (document.getElementById("hud-zone-title")?.textContent || "");
    const m = titleTxt.match(/CAP\.\s*(\d+)/i);
    const ch = m ? parseInt(m[1], 10) : 1;
    if (H.atmoCh === ch && H.atmoGroup && H.atmoGroup.parent === sc) return;

    if (H.atmoGroup && H.atmoGroup.parent) H.atmoGroup.parent.remove(H.atmoGroup);
    H.atmoGroup = new THREE.Group();
    H.atmoItems = [];
    H.atmoCh = ch;

    const isEmber = (ch === 6 || ch === 7);
    const col = isEmber ? 0xf97316 : (ch === 5 ? 0x4ade80 : (ch === 4 ? 0x7dd3fc : 0xe2e8f0));
    const geo = new THREE.SphereGeometry(isEmber ? 0.045 : 0.032, 4, 4);
    const mat = new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: isEmber ? 0.78 : 0.34, depthWrite: false });

    for (let i = 0; i < 36; i++) {
      const msh = new THREE.Mesh(geo, mat);
      const ox = (Math.random() - 0.5) * 24;
      const oy = 0.4 + Math.random() * 4.4;
      const oz = (Math.random() - 0.5) * 24;
      msh.position.set(ox, oy, oz);
      H.atmoGroup.add(msh);
      H.atmoItems.push({ msh, ox, oy, oz, sp: 0.45 + Math.random() * 1.1, ph: Math.random() * 6.28, isEmber });
    }
    sc.add(H.atmoGroup);
  }

  function preRender() {
    const now = performance.now();
    const dt = Math.min(0.05, Math.max(0.001, (now - H.lastTs) / 1000));
    H.lastTs = now;

    const st = gSt(), cam = gCam(), sc = gScene(), rig = gRig();
    if (!sc || !cam) return;

    // 0. NIVELAR HORIZONTE EN 1A PERSONA (cero pantalla torcida, manteniendo punteria exacta)
    const isDownedNow = !!(window.ThraxSurvivalSys && window.ThraxSurvivalSys.isDowned && window.ThraxSurvivalSys.isDowned());
    if (st && st.player && (st.mode === "PLAYING" || st.mode === "LOBBY" || st.mode === "SHOP") && !isDownedNow) {
      if (typeof st.player.lean === "number") st.player.lean = 0;
      if (typeof st.player.leanTarget === "number") st.player.leanTarget = 0;
      if (typeof st.player.roll === "number") st.player.roll = 0;
      const _fwd = new THREE.Vector3();
      cam.getWorldDirection(_fwd);
      if (Math.abs(_fwd.y) < 0.995) {
        cam.up.set(0, 1, 0);
        cam.lookAt(cam.position.x + _fwd.x, cam.position.y + _fwd.y, cam.position.z + _fwd.z);
      }
    }

    // 1. Particulas atmosfericas suaves alrededor del jugador en Beedrhokp
    ensureAtmosphere(sc);
    if (H.atmoGroup && H.atmoGroup.parent === sc && st && st.player) {
      const px = st.player.pos.x, py = st.player.pos.y, pz = st.player.pos.z;
      const tSec = now * 0.001;
      for (let i = 0; i < H.atmoItems.length; i++) {
        const it = H.atmoItems[i];
        it.oy += (it.isEmber ? it.sp * 1.15 : Math.sin(tSec + it.ph) * 0.12) * dt;
        if (it.oy > 5.0) it.oy = 0.25;
        if (it.oy < 0.2) it.oy = 4.6;
        it.msh.position.set(
          px + it.ox + Math.sin(tSec * 0.7 + it.ph) * 0.65,
          py + it.oy,
          pz + it.oz + Math.cos(tSec * 0.6 + it.ph) * 0.65
        );
      }
    }

    // 2. Arma 3D en mano sincronizada (1a y 3a Persona)
    const spec = resolveActiveHeldSpec();
    if (!spec) {
      if (H.root) H.root.visible = false;
      H.hasLastPos = false;
      return;
    }

    ensureHeldRoot(sc);
    H.root.visible = true;

    if (H.currentSig !== spec.sig) {
      if (H.model) H.inner.remove(H.model);
      H.model = buildWeapon3D(spec.cls, spec.id, spec.col);
      H.model.traverse(o => { o.frustumCulled = false; });
      H.inner.add(H.model);
      H.currentSig = spec.sig;
      H.equipT = 1.0;
    }

    const p = st.player;
    let spd = 0;
    if (H.hasLastPos) spd = Math.hypot(p.pos.x - H.lastPos.x, p.pos.z - H.lastPos.z) / Math.max(dt, 0.008);
    H.lastPos.copy(p.pos); H.hasLastPos = true;

    if (spd > 0.35) H.bobPhase += dt * Math.min(13, spd * 1.9);
    if (H.equipT > 0) H.equipT = Math.max(0, H.equipT - dt * 4.2);

    const rec = Math.min(0.45, p.recoil || 0);
    const isFiringNow = (p.fireTimer || 0) > 0 && rec > 0.04;
    if (H.model && H.model.userData) {
      if (H.model.userData.muzzleFlash) {
        H.model.userData.muzzleFlash.visible = isFiringNow;
        if (isFiringNow) H.model.userData.muzzleFlash.rotation.z += dt * 45;
      }
      if (H.model.userData.spinBarrels && isFiringNow) {
        H.model.userData.spinBarrels.rotation.z += dt * 28;
      }
      if (H.model.userData.liquidMat) {
        H.model.userData.liquidMat.emissiveIntensity = 0.45 + 0.25 * Math.sin(now * 0.005);
      }
    }

    const camDistToHead = cam.position.distanceTo(new THREE.Vector3(p.pos.x, p.pos.y + 1.55, p.pos.z));
    const isFirstPerson = !(rig && rig.visible) || (camDistToHead < 1.15);

    // Ocultar cualquier mano/arma heredada pegada a la camara para evitar esferas beige tapando la pantalla
    if (cam.children && cam.children.length) {
      cam.children.forEach(ch => {
        if (ch && !ch.isLight && ch !== H.root) {
          if (isFirstPerson) {
            if (ch.userData._thraxOrigVis === undefined) ch.userData._thraxOrigVis = ch.visible;
            ch.visible = false;
          } else if (ch.userData._thraxOrigVis !== undefined) {
            ch.visible = ch.userData._thraxOrigVis;
            delete ch.userData._thraxOrigVis;
          }
        }
      });
    }
    if (!H.fpHands && H.inner) {
      const hg = new THREE.Group();
      const glvM = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.55, metalness: 0.25 });
      const slvM = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.72 });
      const rHand = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.10, 0.14), glvM); rHand.position.set(0.01, -0.11, 0.10);
      const rArm  = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.068, 0.36, 8), slvM); rArm.rotation.x = Math.PI / 2.2; rArm.position.set(0.07, -0.18, 0.28);
      const lHand = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.09, 0.13), glvM); lHand.position.set(-0.04, -0.06, -0.22);
      const lArm  = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.064, 0.42, 8), slvM); lArm.rotation.set(Math.PI / 2.4, 0, -0.45); lArm.position.set(-0.20, -0.18, -0.06);
      hg.add(rHand, rArm, lHand, lArm);
      H.inner.add(hg);
      H.fpHands = hg;
    }
    if (H.fpHands) H.fpHands.visible = isFirstPerson;
    const swayX = Math.cos(H.bobPhase * 0.5) * (spd > 0.35 ? 0.014 : 0.003);
    const swayY = Math.abs(Math.sin(H.bobPhase)) * (spd > 0.35 ? 0.016 : 0.003);
    const relTilt = spec.reloading ? -0.58 : 0;

    if (isFirstPerson) {
      // Vista tactica en 1a Persona pegada a la camara
      H.root.position.copy(cam.position);
      H.root.quaternion.copy(cam.quaternion);
      H.inner.scale.setScalar(0.56);
      H.inner.position.set(
        0.24 + swayX,
        -0.21 - swayY - H.equipT * 0.22 - (spec.reloading ? 0.08 : 0),
        -0.44 + rec * 0.28
      );
      H.inner.rotation.set(
        rec * 0.45 - H.equipT * 0.55 + relTilt,
        0.04,
        spec.reloading ? 0.42 : (-swayX * 2.0)
      );
    } else {
      // Vista en 3a Persona en la mano derecha del personaje (compatible con DE FRENTE [C])
      const yaw = p.yaw || 0;
      const pitch = Math.max(-0.55, Math.min(0.55, (p.pitch || 0) * 0.65));
      const sinY = Math.sin(yaw), cosY = Math.cos(yaw);
      const fwdX = -sinY, fwdZ = -cosY;
      const rgtX =  cosY, rgtZ = -sinY;

      const isDowned = !!(window.ThraxSurvivalSys && window.ThraxSurvivalSys.isDowned && window.ThraxSurvivalSys.isDowned());
      const handH = isDowned ? 0.44 : 1.18;

      H.root.position.set(
        p.pos.x + rgtX * 0.36 + fwdX * 0.30,
        p.pos.y + handH - swayY * 0.6,
        p.pos.z + rgtZ * 0.36 + fwdZ * 0.30
      );
      H.root.rotation.set(pitch, yaw, 0, "YXZ");
      H.inner.scale.setScalar(0.92);
      H.inner.position.set(0, -H.equipT * 0.18, rec * 0.20);
      H.inner.rotation.set(rec * 0.32 + relTilt, 0, spec.reloading ? 0.35 : 0);
    }
  }

  window.ThraxWeapons3D = {
    buildWeapon3D,
    buildInjector3D,
    buildShowcasePedestal,
    makePriceHologramPlaque,
    preRender
  };
})();
