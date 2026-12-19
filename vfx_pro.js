/* ============================================================================
   THRAXDEB v32 — MOTOR GLOBAL DE EFECTOS 3D (OP7 / ZULA / FREE FIRE)
   - Casquillos metalicos 3D con fisica y rebote
   - Fogonazo 3D, trazadoras y humo de canon
   - Explosiones multicapa (fuego, onda expansiva, escombros, humo y shake)
   - Hitmarker animado, numeros de dano flotantes y alerta de HEADSHOT (2.2x)
   - Selector de calidad grafica (Bajo / Medio / Alto) en Configuracion (M)
   ============================================================================ */
(function initThraxVfxProV32() {
  const QUAL_KEY = "thrax_vfx_quality_v32";
  const PRESETS = {
    low:  { maxShells: 14, maxParts: 40, lightFlash: false, smokeLayers: 3 },
    med:  { maxShells: 32, maxParts: 85, lightFlash: true,  smokeLayers: 6 },
    high: { maxShells: 56, maxParts: 140, lightFlash: true, smokeLayers: 10 }
  };

  let quality = "med";
  try {
    const saved = localStorage.getItem(QUAL_KEY);
    if (saved && PRESETS[saved]) quality = saved;
    else if (window.innerWidth <= 900) quality = "low";
  } catch (_) {}

  const shells = [];
  const parts  = [];
  const flashes = [];
  let audioCtx = null;

  function getAudio() {
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === "suspended") audioCtx.resume();
    } catch (_) {}
    return audioCtx;
  }

  function playVfxSound(kind) {
    const ctx = getAudio();
    if (!ctx) return;
    const t0 = ctx.currentTime;
    try {
      if (kind === "headshot") {
        // Sonido seco metalico estilo Free Fire / Zula / OP7
        [[0, 1480, 920, "triangle", 0.24, 0.08], [0.055, 2150, 1340, "sine", 0.20, 0.11]].forEach(([off, f1, f2, tp, vol, dur]) => {
          const o = ctx.createOscillator(), g = ctx.createGain();
          o.type = tp; o.frequency.setValueAtTime(f1, t0 + off); o.frequency.exponentialRampToValueAtTime(f2, t0 + off + dur);
          g.gain.setValueAtTime(vol, t0 + off); g.gain.exponentialRampToValueAtTime(0.001, t0 + off + dur + 0.02);
          o.connect(g); g.connect(ctx.destination); o.start(t0 + off); o.stop(t0 + off + dur + 0.03);
        });
      } else if (kind === "hit") {
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.type = "square"; o.frequency.setValueAtTime(620, t0); o.frequency.exponentialRampToValueAtTime(240, t0 + 0.045);
        g.gain.setValueAtTime(0.11, t0); g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.05);
        o.connect(g); g.connect(ctx.destination); o.start(t0); o.stop(t0 + 0.055);
      } else if (kind === "shell") {
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.type = "sine"; o.frequency.setValueAtTime(3400 + Math.random() * 900, t0);
        g.gain.setValueAtTime(0.035, t0); g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.04);
        o.connect(g); g.connect(ctx.destination); o.start(t0); o.stop(t0 + 0.045);
      } else if (kind === "explosion") {
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.type = "sawtooth"; o.frequency.setValueAtTime(125, t0); o.frequency.exponentialRampToValueAtTime(28, t0 + 0.55);
        g.gain.setValueAtTime(0.36, t0); g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.60);
        o.connect(g); g.connect(ctx.destination); o.start(t0); o.stop(t0 + 0.62);
      } else if (kind === "shot") {
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.type = "sawtooth"; o.frequency.setValueAtTime(320, t0); o.frequency.exponentialRampToValueAtTime(75, t0 + 0.08);
        g.gain.setValueAtTime(0.20, t0); g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.09);
        o.connect(g); g.connect(ctx.destination); o.start(t0); o.stop(t0 + 0.10);
      }
    } catch (_) {}
  }

  // ==================== 1. CAPA HUD: HITMARKER + DANO FLOTANTE + ALERTA HEADSHOT ====================
  function ensureHudLayer() {
    if (document.getElementById("thrax-vfx-layer")) return;
    const st = document.createElement("style");
    st.id = "thrax-vfx-css";
    st.textContent = `
      #thrax-vfx-layer { position: fixed; inset: 0; pointer-events: none; z-index: 99990; overflow: hidden; font-family: "Inter", system-ui, sans-serif; }
      #tx-hitmarker {
        position: absolute; left: 50%; top: 50%; width: 28px; height: 28px;
        transform: translate(-50%, -50%) scale(0.7); opacity: 0;
        transition: transform 0.09s ease-out, opacity 0.14s ease-out;
      }
      #tx-hitmarker.is-show { opacity: 1; transform: translate(-50%, -50%) scale(1.08); }
      #tx-hitmarker.is-hs { transform: translate(-50%, -50%) scale(1.32); }
      #tx-hs-banner {
        position: absolute; left: 50%; top: 34%; transform: translate(-50%, -50%) scale(0.85);
        padding: 4px 14px; background: linear-gradient(90deg, rgba(153,27,27,0.92), rgba(220,38,38,0.92));
        border: 1.5px solid #facc15; color: #fef08a; font-family: ui-monospace, monospace;
        font-size: 13px; font-weight: 900; letter-spacing: 0.18em; opacity: 0;
        box-shadow: 0 0 22px rgba(239,68,68,0.65); transition: opacity 0.12s ease, transform 0.14s ease;
      }
      #tx-hs-banner.is-show { opacity: 1; transform: translate(-50%, -50%) scale(1.06); }
      #tx-dmg-vignette {
        position: absolute; inset: 0; opacity: 0;
        background: radial-gradient(circle at 50% 50%, transparent 54%, rgba(220,38,38,0.52) 100%);
        transition: opacity 0.18s ease-out;
      }
      .tx-dmg-num {
        position: absolute; font-family: ui-monospace, monospace; font-weight: 900;
        text-shadow: 0 2px 6px rgba(0,0,0,0.92); transform: translate(-50%, -50%);
        animation: txFloatDmg 0.78s ease-out forwards; white-space: nowrap;
      }
      @keyframes txFloatDmg {
        0%   { opacity: 1; transform: translate(-50%, -50%) scale(1.25); }
        100% { opacity: 0; transform: translate(-50%, -145%) scale(0.92); }
      }
    `;
    document.head.appendChild(st);
    const layer = document.createElement("div");
    layer.id = "thrax-vfx-layer";
    layer.innerHTML = `
      <div id="tx-dmg-vignette"></div>
      <div id="tx-hitmarker">
        <svg viewBox="0 0 28 28" width="28" height="28" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="square">
          <path d="M4 4l6 6M24 4l-6 6M4 24l6-6M24 24l-6-6"/>
        </svg>
      </div>
      <div id="tx-hs-banner">HEADSHOT</div>`;
    document.body.appendChild(layer);
  }

  let hmTimer = 0, hsTimer = 0, vgTimer = 0;
  function triggerHitmarker(isHeadshot, isKill) {
    ensureHudLayer();
    const hm = document.getElementById("tx-hitmarker");
    if (hm) {
      const svg = hm.querySelector("svg");
      if (svg) svg.setAttribute("stroke", isHeadshot ? "#facc15" : (isKill ? "#ef4444" : "#ffffff"));
      hm.classList.remove("is-show", "is-hs");
      void hm.offsetWidth;
      hm.classList.add("is-show");
      if (isHeadshot) hm.classList.add("is-hs");
      clearTimeout(hmTimer);
      hmTimer = setTimeout(() => hm.classList.remove("is-show", "is-hs"), isHeadshot ? 260 : 150);
    }
    if (isHeadshot) {
      playVfxSound("headshot");
      const bn = document.getElementById("tx-hs-banner");
      if (bn) {
        bn.textContent = isKill ? "HEADSHOT · ELIMINADO" : "HEADSHOT ×2.2";
        bn.classList.add("is-show");
        clearTimeout(hsTimer);
        hsTimer = setTimeout(() => bn.classList.remove("is-show"), 850);
      }
    } else {
      playVfxSound("hit");
    }
  }

  function triggerDamageVignette() {
    ensureHudLayer();
    const vg = document.getElementById("tx-dmg-vignette");
    if (!vg) return;
    vg.style.opacity = "1";
    clearTimeout(vgTimer);
    vgTimer = setTimeout(() => { vg.style.opacity = "0"; }, 240);
  }

  function showDamageNumber(worldPos, camera, dmg, isHeadshot, extraTag) {
    ensureHudLayer();
    const layer = document.getElementById("thrax-vfx-layer");
    if (!layer) return;
    let sx = window.innerWidth * 0.5 + (Math.random() - 0.5) * 36;
    let sy = window.innerHeight * 0.44 + (Math.random() - 0.5) * 24;
    if (worldPos && camera && window.THREE) {
      const p = worldPos.clone().project(camera);
      if (p.z < 1) {
        sx = (p.x * 0.5 + 0.5) * window.innerWidth + (Math.random() - 0.5) * 18;
        sy = (-p.y * 0.5 + 0.5) * window.innerHeight - 14;
      }
    }
    const el = document.createElement("div");
    el.className = "tx-dmg-num";
    el.style.left = Math.round(sx) + "px";
    el.style.top = Math.round(sy) + "px";
    el.style.fontSize = isHeadshot ? "20px" : "15px";
    el.style.color = isHeadshot ? "#facc15" : (extraTag === "BOOM" ? "#f97316" : "#ffffff");
    el.textContent = "-" + Math.round(dmg) + (isHeadshot ? " HS!" : (extraTag ? (" " + extraTag) : ""));
    layer.appendChild(el);
    setTimeout(() => el.remove(), 800);
  }

  // ==================== 2. CASQUILLOS 3D, FOGONAZOS, TRAZADORAS Y EXPLOSIONES ====================
  let brassGeo = null, brassMat = null, sparkGeo = null;
  function getSharedGeos() {
    if (!window.THREE) return false;
    if (!brassGeo) {
      brassGeo = new THREE.CylinderGeometry(0.011, 0.011, 0.044, 6);
      brassMat = new THREE.MeshStandardMaterial({ color: 0xf5c542, metalness: 0.92, roughness: 0.22 });
      sparkGeo = new THREE.BoxGeometry(0.08, 0.08, 0.08);
    }
    return true;
  }

  function spawnShellCasing(scene, origin, yaw) {
    if (!scene || !getSharedGeos()) return;
    const lim = PRESETS[quality].maxShells;
    if (shells.length >= lim) {
      const old = shells.shift();
      if (old && old.mesh.parent) old.mesh.parent.remove(old.mesh);
    }
    const m = new THREE.Mesh(brassGeo, brassMat);
    const rx = Math.cos(yaw), rz = -Math.sin(yaw);
    const fx = -Math.sin(yaw), fz = -Math.cos(yaw);
    m.position.set(origin.x + rx * 0.24 + fx * 0.30, origin.y - 0.10, origin.z + rz * 0.24 + fz * 0.30);
    m.rotation.set(Math.random() * 3, Math.random() * 3, Math.random() * 3);
    scene.add(m);
    const spdR = 1.6 + Math.random() * 1.1;
    shells.push({
      mesh: m,
      vx: rx * spdR + (Math.random() - 0.5) * 0.5,
      vy: 1.5 + Math.random() * 0.9,
      vz: rz * spdR + (Math.random() - 0.5) * 0.5,
      spinX: 14 + Math.random() * 10,
      spinZ: 10 + Math.random() * 12,
      bounced: false,
      life: 2.2
    });
  }

  function spawnMuzzleAndTracer(scene, origin, dir, endPoint) {
    if (!scene || !window.THREE) return;
    const p = PRESETS[quality];
    const start = origin.clone().addScaledVector(dir, 0.55);
    const star = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.16, 0),
      new THREE.MeshBasicMaterial({ color: 0xfef08a, transparent: true, opacity: 0.95 })
    );
    star.position.copy(start);
    star.scale.set(1.2, 1.2, 2.2);
    scene.add(star);
    flashes.push({ obj: star, life: 0.055, maxLife: 0.055 });

    if (p.lightFlash) {
      const pl = new THREE.PointLight(0xfbbf24, 3.2, 9, 1.5);
      pl.position.copy(start);
      scene.add(pl);
      flashes.push({ obj: pl, life: 0.06, maxLife: 0.06 });
    }

    if (endPoint) {
      const len = Math.max(0.5, start.distanceTo(endPoint));
      const trGeo = new THREE.CylinderGeometry(0.015, 0.015, len, 5);
      trGeo.rotateX(Math.PI / 2);
      const tr = new THREE.Mesh(trGeo, new THREE.MeshBasicMaterial({ color: 0xfde68a, transparent: true, opacity: 0.72 }));
      tr.position.copy(start).lerp(endPoint, 0.5);
      tr.lookAt(endPoint);
      scene.add(tr);
      flashes.push({ obj: tr, life: 0.075, maxLife: 0.075 });
    }
  }

  function spawnImpact(scene, pos, colorHex, count) {
    if (!scene || !getSharedGeos()) return;
    const lim = PRESETS[quality].maxParts;
    const n = Math.min(count || 7, Math.max(2, lim - parts.length));
    const mat = new THREE.MeshBasicMaterial({ color: colorHex || 0xfacc15, transparent: true, opacity: 0.95 });
    for (let i = 0; i < n; i++) {
      const m = new THREE.Mesh(sparkGeo, mat.clone());
      m.position.copy(pos);
      scene.add(m);
      parts.push({
        mesh: m,
        vx: (Math.random() - 0.5) * 6.5,
        vy: 1.8 + Math.random() * 4.5,
        vz: (Math.random() - 0.5) * 6.5,
        grav: 14,
        grow: 0,
        life: 0.34 + Math.random() * 0.22,
        maxLife: 0.55
      });
    }
  }

  function spawnExplosion(scene, pos, radius) {
    if (!scene || !window.THREE) return;
    playVfxSound("explosion");
    const r = radius || 10;
    const p = PRESETS[quality];

    // Bola de fuego central
    const core = new THREE.Mesh(
      new THREE.SphereGeometry(1.4, 14, 12),
      new THREE.MeshBasicMaterial({ color: 0xff7b00, transparent: true, opacity: 0.92 })
    );
    core.position.set(pos.x, pos.y + 1.2, pos.z);
    scene.add(core);
    parts.push({ mesh: core, vx: 0, vy: 1.5, vz: 0, grav: 0, grow: r * 1.15, life: 0.42, maxLife: 0.42 });

    // Onda expansiva horizontal
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(0.6, 1.35, 28),
      new THREE.MeshBasicMaterial({ color: 0xfef08a, transparent: true, opacity: 0.85, side: THREE.DoubleSide })
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(pos.x, pos.y + 0.25, pos.z);
    scene.add(ring);
    parts.push({ mesh: ring, vx: 0, vy: 0, vz: 0, grav: 0, grow: r * 2.4, life: 0.48, maxLife: 0.48 });

    if (p.lightFlash) {
      const pl = new THREE.PointLight(0xff6a00, 9.0, r * 3.5, 1.1);
      pl.position.set(pos.x, pos.y + 2.2, pos.z);
      scene.add(pl);
      flashes.push({ obj: pl, life: 0.35, maxLife: 0.35 });
    }

    // Humo denso en capas ascendentes + escombros incandescentes
    for (let i = 0; i < p.smokeLayers; i++) {
      const sm = new THREE.Mesh(
        new THREE.DodecahedronGeometry(0.95 + Math.random() * 0.7, 0),
        new THREE.MeshBasicMaterial({ color: i % 2 === 0 ? 0x1e293b : 0x334155, transparent: true, opacity: 0.72 })
      );
      sm.position.set(pos.x + (Math.random() - 0.5) * 2.6, pos.y + 0.8 + Math.random() * 1.4, pos.z + (Math.random() - 0.5) * 2.6);
      scene.add(sm);
      parts.push({ mesh: sm, vx: (Math.random() - 0.5) * 3.5, vy: 3.2 + Math.random() * 3.0, vz: (Math.random() - 0.5) * 3.5, grav: -0.6, grow: 2.2, life: 1.55, maxLife: 1.55 });
    }
    spawnImpact(scene, new THREE.Vector3(pos.x, pos.y + 1.4, pos.z), 0xf97316, quality === "low" ? 8 : 18);
  }

  function isHeadshotHit(hitY, baseY, height) {
    const h = height || 1.85;
    return hitY >= (baseY + h * 0.75);
  }

  // Loop global de animacion de casquillos, fogonazos y particulas (en cualquier escena)
  let lastT = performance.now();
  function tickVfx() {
    requestAnimationFrame(tickVfx);
    const now = performance.now();
    const dt = Math.min(0.05, Math.max(0.001, (now - lastT) / 1000));
    lastT = now;

    for (let i = shells.length - 1; i >= 0; i--) {
      const s = shells[i];
      s.life -= dt;
      s.vy -= 14.5 * dt;
      s.mesh.position.x += s.vx * dt;
      s.mesh.position.y += s.vy * dt;
      s.mesh.position.z += s.vz * dt;
      s.mesh.rotation.x += s.spinX * dt;
      s.mesh.rotation.z += s.spinZ * dt;
      if (s.mesh.position.y <= 0.03) {
        s.mesh.position.y = 0.03;
        if (!s.bounced) { s.bounced = true; playVfxSound("shell"); }
        s.vy = Math.abs(s.vy) * 0.34;
        s.vx *= 0.62; s.vz *= 0.62; s.spinX *= 0.5; s.spinZ *= 0.5;
      }
      if (s.life <= 0) {
        if (s.mesh.parent) s.mesh.parent.remove(s.mesh);
        shells.splice(i, 1);
      }
    }

    for (let i = parts.length - 1; i >= 0; i--) {
      const p = parts[i];
      p.life -= dt;
      p.vy -= p.grav * dt;
      p.mesh.position.x += p.vx * dt;
      p.mesh.position.y += p.vy * dt;
      p.mesh.position.z += p.vz * dt;
      if (p.grow > 0) p.mesh.scale.addScalar(p.grow * dt);
      if (p.mesh.material && typeof p.mesh.material.opacity === "number") {
        p.mesh.material.opacity = Math.max(0, (p.life / p.maxLife) * 0.9);
      }
      if (p.life <= 0) {
        if (p.mesh.parent) p.mesh.parent.remove(p.mesh);
        parts.splice(i, 1);
      }
    }

    for (let i = flashes.length - 1; i >= 0; i--) {
      const f = flashes[i];
      f.life -= dt;
      if (f.life <= 0) {
        if (f.obj.parent) f.obj.parent.remove(f.obj);
        flashes.splice(i, 1);
      }
    }
  }

  // Inyectar selector de Calidad Grafica (Bajo / Medio / Alto) dentro del modal de Configuracion (M)
  function injectQualityControl() {
    const mod = document.getElementById("modal-thrax-config");
    if (!mod || mod.classList.contains("hidden") || mod.querySelector("#tx-qual-row")) return;
    const box = mod.querySelector(".tx-cfg-box");
    if (!box) return;
    const row = document.createElement("div");
    row.id = "tx-qual-row";
    row.className = "tx-cfg-row";
    row.innerHTML = `
      <div><div style="font-weight:800;font-size:13px;">Calidad Gráfica y VFX</div><div style="font-size:11px;color:#94a3b8;">Casquillos, luces y partículas</div></div>
      <div class="tx-cfg-seg">
        <button data-q="low"  type="button" class="tx-cfg-opt ${quality === "low"  ? "is-on" : ""}">Bajo</button>
        <button data-q="med"  type="button" class="tx-cfg-opt ${quality === "med"  ? "is-on" : ""}">Medio</button>
        <button data-q="high" type="button" class="tx-cfg-opt ${quality === "high" ? "is-on" : ""}">Alto</button>
      </div>`;
    box.appendChild(row);
    row.querySelectorAll("[data-q]").forEach(b => {
      b.onclick = () => {
        setQuality(b.dataset.q);
        row.querySelectorAll("[data-q]").forEach(x => x.classList.toggle("is-on", x.dataset.q === quality));
      };
    });
  }

  function setQuality(q) {
    if (!PRESETS[q]) return;
    quality = q;
    try { localStorage.setItem(QUAL_KEY, q); } catch (_) {}
  }

  // Hook automatico de casquillos 3D en modos de armas de fuego (Beedrhokp y modos del motor principal)
  function attachGlobalFireCasingHook() {
    const E = () => window.__flakoEngine || {};
    let lastShotTs = 0;
    const tryEject = () => {
      if (window.BeastKillMode && window.BeastKillMode.isActive && window.BeastKillMode.isActive()) return;
      const st = E().getState ? E().getState() : null;
      const sc = E().getScene ? E().getScene() : (typeof scene !== "undefined" ? scene : null);
      if (!st || !st.player || !sc || st.mode !== "PLAYING" || st.modalOpen) return;
      const now = performance.now();
      if (now - lastShotTs < 110) return;
      lastShotTs = now;
      const p = st.player.pos;
      const orig = new THREE.Vector3(p.x, p.y + 1.48, p.z);
      const yaw = st.player.yaw || 0;
      const dir = new THREE.Vector3(-Math.sin(yaw), 0, -Math.cos(yaw)).normalize();
      spawnShellCasing(sc, orig, yaw);
      spawnMuzzleAndTracer(sc, orig, dir, null);
    };
    window.addEventListener("mousedown", (e) => { if (e.button === 0) tryEject(); }, true);
    document.addEventListener("touchstart", (e) => {
      const b = e.target && e.target.closest ? e.target.closest("button") : null;
      if (b && /ATACAR|DISPARAR/i.test(b.textContent || "")) tryEject();
    }, true);
  }

  window.ThraxVFX = {
    getQuality: () => quality,
    setQuality,
    playVfxSound,
    spawnShellCasing,
    spawnMuzzleAndTracer,
    spawnImpact,
    spawnExplosion,
    showDamageNumber,
    triggerHitmarker,
    triggerDamageVignette,
    isHeadshotHit
  };

  function boot() {
    ensureHudLayer();
    attachGlobalFireCasingHook();
    setInterval(injectQualityControl, 300);
    tickVfx();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
