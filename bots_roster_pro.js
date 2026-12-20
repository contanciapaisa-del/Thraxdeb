/* ============================================================================
   THRAXDEB v33 — 20 USUARIOS CON CUERPO 3D REALISTA PBR, ENTRENAMIENTO Y LOBBY VIVO
   ============================================================================ */
(function initThraxBotsProV33() {
  const TRAIN_KEY = "thrax_bots_training_v29";
  const E = () => window.__flakoEngine || {};
  const gSt = () => (E().getState ? E().getState() : (typeof state !== "undefined" ? state : null));
  const gWorld = () => (E().getWorldGroup ? E().getWorldGroup() : (typeof worldGroup !== "undefined" ? worldGroup : null));

  const ROSTER = [
    { id: "daniskin", name: "Daniskin", gender: "male", roleAI: "objective", archetype: "Ejecutivo Tactico", css: "#94a3b8", shirt: 0x0f172a, pants: 0x0b101b, skin: 0xe8b896, hair: 0x111827, features: ["suit_tie"], desc: "Hombre elegante con traje negro, camisa blanca y corbata." },
    { id: "anyh", name: "Anyh", gender: "female", roleAI: "distract", archetype: "Agente Infiltradora", css: "#f472b6", shirt: 0x1e293b, pants: 0x0f172a, skin: 0xf1c2a0, hair: 0x8b2e24, features: ["curvy_fit", "cap_bob", "short_sleeve"], desc: "Mujer voluptuosa estilizada con gorra y cabello corto suelto estilo espia." },
    { id: "yarhixthum", name: "Yarhixthum", gender: "male", roleAI: "support", archetype: "Tirador Tactico", css: "#38bdf8", shirt: 0x1e3a5f, pants: 0x172033, skin: 0xe6b692, hair: 0x0d111a, features: ["long_hair", "glow_contacts", "ammo_belt", "cargo_pockets"], desc: "Hombre de cabello largo con lentes de contacto brillantes y cinturon de municiones." },
    { id: "hallenm", name: "Hallenm", gender: "female", roleAI: "objective", archetype: "Universitaria Agil", css: "#fb7185", shirt: 0x9f1239, pants: 0x1e293b, skin: 0xf3c6a5, hair: 0x4a2511, features: ["curvy_fit", "college_skirt", "long_hair", "short_sleeve"], desc: "Chica universitaria estilizada con chaqueta varsity y gran agilidad." },
    { id: "allywyn", name: "ALLYWYN", gender: "male", roleAI: "objective", archetype: "Veterano Estratega", css: "#cbd5e1", shirt: 0x334155, pants: 0x1e293b, skin: 0xdfb08e, hair: 0xd1d5db, features: ["tactical_vest", "gray_beard", "cargo_pockets"], desc: "Hombre con canas plateadas y chaleco tactico blindado; prioriza objetivos." },
    { id: "rickstin", name: "Rickstin", gender: "male", roleAI: "distract", archetype: "Repartidor Veloz", css: "#ef4444", shirt: 0xdc2626, pants: 0x1f2937, skin: 0xeab992, hair: 0x3b2314, features: ["pizza_cap", "pizza_apron", "short_sleeve"], desc: "Joven vendedor de pizzas con gorra roja, delantal y sprints rapidos." },
    { id: "uvitxz", name: "Uvitxz", gender: "female", roleAI: "objective", archetype: "Bovino Formal", css: "#e2e8f0", shirt: 0xf8fafc, pants: 0x1e293b, skin: 0xf8fafc, hair: 0x111827, features: ["cow_humanoid", "serious_bowtie", "short_sleeve"], desc: "Vaca humanoide linda con manchas negras, cuernitos y lazo formal de seriedad." },
    { id: "matt", name: "Matt", gender: "male", roleAI: "support", archetype: "Oficial de Guerra", css: "#4ade80", shirt: 0x3f4f36, pants: 0x2a3624, skin: 0xdba984, hair: 0x262626, features: ["military_glasses", "military_beret", "tactical_vest", "cargo_pockets"], desc: "Senor militar de guerra con lentes tacticos oscuros y boina." },
    { id: "willy", name: "Willy", gender: "male", roleAI: "support", archetype: "Nino con Perro", css: "#facc15", shirt: 0x0284c7, pants: 0x334155, skin: 0xf2c5a2, hair: 0x6b3e26, features: ["kid_scale", "dog_companion", "short_sleeve"], desc: "Nino aventurero acompanado siempre de su perro Max, que ataca a los enemigos." },
    { id: "edwwinn", name: "Edwwinn", gender: "male", roleAI: "objective", archetype: "Maestro de Obra", css: "#f59e0b", shirt: 0x475569, pants: 0x334155, skin: 0xd6a07a, hair: 0x1f1916, features: ["hard_hat", "cigarette_white", "tool_belt", "short_sleeve"], desc: "Joven albanil con casco amarillo y cigarro encendido a todos lados." },
    { id: "monofu", name: "Monofu", gender: "male", roleAI: "support", archetype: "Tirador Elegante", css: "#a855f7", shirt: 0x312e81, pants: 0x111827, skin: 0xdfb18c, hair: 0x18181b, features: ["brown_cigar", "elegant_shooter", "short_sleeve"], desc: "Joven adulto con su cigarro marron siempre en boca y disparo sumamente elegante." },
    { id: "raybba", name: "raybba", gender: "male", roleAI: "distract", archetype: "Atleta Ultraesbelto", css: "#22d3ee", shirt: 0x0f766e, pants: 0x1e293b, skin: 0xe6b48f, hair: 0x1c1917, features: ["ultra_slim_fit", "short_sleeve"], desc: "Hombre musculoso pero muy flaquito con polo y pantalon bien entallados." },
    { id: "dherly", name: "Dherly", gender: "male", roleAI: "support", archetype: "Cibernetico Tactico", css: "#0ea5e9", shirt: 0x1e293b, pants: 0x0f172a, skin: 0xe5b592, hair: 0x171717, features: ["robotic_arm", "military_glasses", "short_sleeve", "cargo_pockets"], desc: "Hombre con lentes y un brazo derecho robotico metalico con articulacion luminosa." },
    { id: "dahhhrk", name: "Dahhhrk", gender: "female", roleAI: "objective", archetype: "Elegancia Nocturna", css: "#c084fc", shirt: 0x18181b, pants: 0x09090b, skin: 0xf4ccb0, hair: 0x090d16, features: ["long_hair", "elegant_uniform"], desc: "Chica de cabello largo oscuro y uniforme elegante con ribetes dorados." },
    { id: "blanca", name: "blanca", gender: "female", roleAI: "support", archetype: "Guardiana Polar", css: "#bae6fd", shirt: 0xf1f5f9, pants: 0xe2e8f0, skin: 0xf8fafc, hair: 0xf8fafc, features: ["polar_bear", "arm_ribbon", "short_sleeve"], desc: "Osa polar blanca humanoide fuerte y serena con un lazo atado en el brazo." },
    { id: "kaelen", name: "Kaelen", gender: "male", roleAI: "objective", archetype: "Mecanico Urbano", css: "#fb923c", shirt: 0x4b5563, pants: 0x374151, skin: 0xdba882, hair: 0x3f2314, features: ["welder_goggles", "tool_belt", "cargo_pockets"], desc: "Mecanico de campo con gafas de soldador y mono gris reforzado." },
    { id: "soraia", name: "Soraia", gender: "female", roleAI: "distract", archetype: "Corredora Parkour", css: "#06b6d4", shirt: 0x0e7490, pants: 0x0f172a, skin: 0xeab996, hair: 0x1e293b, features: ["curvy_fit", "neon_visor", "short_sleeve"], desc: "Especialista en parkour nocturno con visor cian y zancada veloz." },
    { id: "bram", name: "Bram", gender: "male", roleAI: "objective", archetype: "Guardabosques", css: "#84cc16", shirt: 0x365314, pants: 0x292524, skin: 0xd9a27c, hair: 0x5c3620, features: ["red_scarf", "gray_beard", "cargo_pockets"], desc: "Explorador resistente con bufanda roja que domina los atajos del bosque." },
    { id: "milo", name: "Milo", gender: "male", roleAI: "objective", archetype: "Hacker de Red", css: "#818cf8", shirt: 0x1e1b4b, pants: 0x111827, skin: 0xf0c19e, hair: 0x1e293b, features: ["headphones_neck", "short_sleeve"], desc: "Hacker veloz con audifonos al cuello que activa interruptores rapidamente." },
    { id: "vexia", name: "Vexia", gender: "female", roleAI: "support", archetype: "Esgrimista Carmesi", css: "#f43f5e", shirt: 0x4c0519, pants: 0x18181b, skin: 0xf5cfb6, hair: 0x1f2937, features: ["short_cape", "long_hair"], desc: "Esgrimista precisa con capa corta granate, letal con la Espada Runica." }
  ];

  function defaultTrain(s) {
    return { id: s.id, level: 1, xp: 0, matches: 0, wins: 0, aim: 50, evasion: 50, parkour: 50, teamwork: 50, trait: s.archetype };
  }
  function getDB() {
    let db = { globalMatches: 0, playerWinRate: 0.5, playerSprintHabit: 0.5, bots: {} };
    try { const raw = JSON.parse(localStorage.getItem(TRAIN_KEY) || "null"); if (raw && typeof raw === "object") db = Object.assign(db, raw); } catch (_) {}
    if (!db.bots) db.bots = {};
    ROSTER.forEach(s => { if (!db.bots[s.id]) db.bots[s.id] = defaultTrain(s); });
    return db;
  }
  function saveDB(db) { try { localStorage.setItem(TRAIN_KEY, JSON.stringify(db)); } catch (_) {} }
  function getBotProgress(id) { const db = getDB(); const s = ROSTER.find(r => r.id === id) || ROSTER[0]; return Object.assign(defaultTrain(s), db.bots[id] || {}); }

  function recordMatchExperience(info) {
    const db = getDB();
    db.globalMatches += 1;
    db.playerWinRate = db.playerWinRate * 0.78 + (info && info.playerWon ? 0.22 : 0);
    if (info && typeof info.sprintRatio === "number") db.playerSprintHabit = db.playerSprintHabit * 0.75 + info.sprintRatio * 0.25;
    const adapt = db.playerWinRate > 0.60 ? 2.5 : 1.4;
    const summary = [];
    ((info && info.botIds) || []).forEach(id => {
      const s = ROSTER.find(r => r.id === id); if (!s) return;
      const b = db.bots[id] || defaultTrain(s);
      b.matches += 1;
      const botWon = (info.beastId === id) ? !info.playerWon : !!info.playerWon;
      if (botWon) b.wins += 1;
      const xpGain = 45 + (botWon ? 35 : 15) + Math.min(45, Math.round((info.durationSec || 30) * 0.4));
      b.xp += xpGain;
      while (b.xp >= b.level * 100 && b.level < 50) { b.xp -= b.level * 100; b.level += 1; }
      b.aim      = Math.min(99, Math.round((b.aim      + adapt * (s.roleAI === "support" ? 1.35 : 0.85)) * 10) / 10);
      b.evasion  = Math.min(99, Math.round((b.evasion  + adapt * (s.roleAI === "distract" ? 1.4 : 0.9)) * 10) / 10);
      b.parkour  = Math.min(99, Math.round((b.parkour  + adapt * (0.85 + db.playerSprintHabit * 0.8)) * 10) / 10);
      b.teamwork = Math.min(99, Math.round((b.teamwork + adapt * (s.roleAI === "objective" ? 1.4 : 0.9)) * 10) / 10);
      b.trait = b.level >= 10 ? (s.archetype + " · Maestro") : (b.level >= 5 ? (s.archetype + " · Veterano") : (b.level >= 2 ? (s.archetype + " · Entrenado") : s.archetype));
      db.bots[id] = b;
      summary.push({ name: s.name, xpGain, level: b.level });
    });
    saveDB(db);
    return summary;
  }

  function pickRandomMatchBots(count) {
    const arr = ROSTER.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = arr[i]; arr[i] = arr[j]; arr[j] = t;
    }
    return arr.slice(0, Math.min(count || 4, arr.length));
  }

  function buildBot3D(spec, opts) {
    const root = (window.ThraxBody3D && window.ThraxBody3D.buildRealisticHuman)
      ? window.ThraxBody3D.buildRealisticHuman(spec)
      : new THREE.Group();

    if (!opts || opts.showTag !== false) {
      const c = document.createElement("canvas"); c.width = 280; c.height = 68;
      const ctx = c.getContext("2d"), tex = new THREE.CanvasTexture(c);
      const spr = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true }));
      spr.scale.set(1.12, 0.27, 1); spr.position.set(0, 2.30, 0);
      root.add(spr);
      if (root.userData && root.userData.parts) {
        root.userData.parts.ctx = ctx; root.userData.parts.tex = tex; root.userData.parts.spr = spr;
      }
    }
    return root;
  }

  function buildCompanionDog3D() {
    const g = new THREE.Group();
    const furM = new THREE.MeshStandardMaterial({ color: 0xc28344, roughness: 0.72 });
    const belM = new THREE.MeshStandardMaterial({ color: 0xf3d5b5, roughness: 0.78 });
    const colM = new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.42 });
    const blkM = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.35 });
    const body = new THREE.Mesh(new THREE.SphereGeometry(0.24, 14, 12), furM); body.scale.set(0.76, 0.72, 1.48); body.position.set(0, 0.38, 0); body.castShadow = true;
    const chest = new THREE.Mesh(new THREE.SphereGeometry(0.18, 12, 10), belM); chest.position.set(0, 0.37, 0.25);
    const collar = new THREE.Mesh(new THREE.TorusGeometry(0.135, 0.024, 8, 14), colM); collar.position.set(0, 0.47, 0.28);
    const head = new THREE.Group(); head.position.set(0, 0.56, 0.36);
    const skull = new THREE.Mesh(new THREE.SphereGeometry(0.16, 14, 12), furM); skull.scale.set(0.92, 0.90, 1.05);
    const snout = new THREE.Mesh(new THREE.SphereGeometry(0.09, 10, 8), belM); snout.scale.set(0.88, 0.72, 1.28); snout.position.set(0, -0.035, 0.16);
    const nose  = new THREE.Mesh(new THREE.SphereGeometry(0.036, 8, 8), blkM); nose.position.set(0, -0.01, 0.26);
    [-0.11, 0.11].forEach(ex => {
      const ear = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.14, 8), new THREE.MeshStandardMaterial({ color: 0x8a5425, roughness: 0.75 }));
      ear.position.set(ex, 0.12, -0.02); ear.rotation.z = ex > 0 ? -0.28 : 0.28;
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.024, 8, 8), blkM); eye.position.set(ex * 0.62, 0.04, 0.13);
      head.add(ear, eye);
    });
    head.add(skull, snout, nose);
    const tail = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.042, 0.28, 8), furM); tail.position.set(0, 0.50, -0.35); tail.rotation.x = -0.65;
    const legs = [];
    [[-0.105, 0.21], [0.105, 0.21], [-0.105, -0.21], [0.105, -0.21]].forEach(([lx, lz]) => {
      const lg = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.036, 0.33, 10), furM); lg.position.set(lx, 0.165, lz); lg.castShadow = true; g.add(lg); legs.push(lg);
    });
    g.add(body, chest, collar, head, tail);
    g.userData.parts = { legs, tail, head };
    return g;
  }

  function refreshBotTag(bot) {
    const p = bot.mesh && bot.mesh.userData && bot.mesh.userData.parts;
    if (!p || !p.ctx) return;
    const lv = bot.train ? bot.train.level : 1;
    const sig = Math.round((bot.hp || 100) / 8) + "_" + (bot.alive === false ? 0 : 1) + "_" + (bot.weapon || "") + "_" + lv;
    if (bot._tagSig === sig) return;
    bot._tagSig = sig;
    const x = p.ctx;
    x.clearRect(0, 0, 280, 68);
    x.fillStyle = "rgba(8,12,24,0.88)"; x.fillRect(6, 4, 268, 60);
    x.strokeStyle = bot.alive === false ? "#ef4444" : p.css; x.lineWidth = 4; x.strokeRect(6, 4, 268, 60);
    x.fillStyle = "#f8fafc"; x.font = "900 18px sans-serif"; x.textAlign = "center";
    const pref = bot.alive === false ? "X " : (bot.weapon === "sword" ? "ESP " : (bot.weapon === "bow" ? "ARC " : ""));
    x.fillText(pref + bot.name + " · Nv." + lv, 140, 31);
    x.fillStyle = "#1e293b"; x.fillRect(24, 42, 232, 10);
    const ratio = Math.max(0, Math.min(1, (bot.hp || 100) / (bot.maxHp || 100)));
    x.fillStyle = ratio > 0.5 ? "#22c55e" : (ratio > 0.25 ? "#f59e0b" : "#ef4444");
    x.fillRect(24, 42, Math.round(232 * ratio), 10);
    p.tex.needsUpdate = true;
  }

  function buildReportMarkdown() {
    const db = getDB();
    const lines = [
      "# Perfiles de Usuarios (20) — Thraxdeb (v33)", "",
      "- Partidas globales registradas: **" + db.globalMatches + "**",
      "- Equilibrio de partidas: **" + Math.round(db.playerWinRate * 100) + "%**", "",
      "| # | Usuario | Arquetipo | Nivel | XP | Partidas | Victorias | Punteria | Evasion | Parkour | Equipo | Rasgos |",
      "| :-: | :--- | :--- | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :--- |"
    ];
    ROSTER.forEach((s, i) => {
      const b = db.bots[s.id] || defaultTrain(s);
      lines.push("| " + (i + 1) + " | **" + s.name + "** | " + b.trait + " | " + b.level + " | " + b.xp + " | " + b.matches + " | " + b.wins + " | " + b.aim + " | " + b.evasion + " | " + b.parkour + " | " + b.teamwork + " | " + s.desc + " |");
    });
    return lines.join(String.fromCharCode(10));
  }

  function openBotsReportModal() {
    let mod = document.getElementById("thrax-bots-report-modal");
    if (!mod) {
      mod = document.createElement("div");
      mod.id = "thrax-bots-report-modal";
      mod.style.cssText = "position:fixed;inset:0;z-index:99999;background:rgba(4,8,18,0.92);backdrop-filter:blur(10px);display:flex;align-items:center;justify-content:center;padding:14px;color:#f8fafc;font-family:Inter,system-ui,sans-serif;";
      document.body.appendChild(mod);
    }
    const db = getDB();
    const rows = ROSTER.map((s, i) => {
      const b = db.bots[s.id] || defaultTrain(s);
      return `<tr style="border-bottom:1px solid rgba(71,85,105,0.32);">
        <td style="padding:7px 8px;color:#94a3b8;font-family:monospace;">${i + 1}</td>
        <td style="padding:7px 8px;font-weight:900;color:${s.css};">${s.name}</td>
        <td style="padding:7px 8px;font-family:monospace;color:#4ade80;">Nv.${b.level} (${b.xp} XP)</td>
        <td style="padding:7px 8px;font-family:monospace;">${b.matches}P / ${b.wins}V</td>
        <td style="padding:7px 8px;font-family:monospace;color:#38bdf8;">${b.aim}/${b.evasion}/${b.parkour}</td>
        <td style="padding:7px 8px;font-size:11.5px;color:#cbd5e1;">${s.desc}</td>
      </tr>`;
    }).join("");
    mod.innerHTML = `<div style="width:100%;max-width:960px;max-height:90vh;display:flex;flex-direction:column;background:#070d1c;border:1.5px solid rgba(56,189,248,0.65);box-shadow:0 24px 64px rgba(0,0,0,0.88);">
      <div style="padding:14px 18px;border-bottom:1px solid rgba(148,163,184,0.2);display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
        <div>
          <div style="font-family:monospace;font-size:10px;letter-spacing:0.15em;color:#38bdf8;font-weight:900;">EXPERIENCIA PERSISTENTE · PARTIDAS: ${db.globalMatches}</div>
          <h2 style="margin:2px 0 0;font-size:17px;font-weight:900;">PERFILES DE USUARIOS (20) — THRAXDEB</h2>
        </div>
        <div style="display:flex;gap:8px;">
          <button id="btn-dl-bots-md" type="button" style="padding:7px 12px;border:1px solid #38bdf8;background:#0c2238;color:#7dd3fc;font-family:monospace;font-size:11px;font-weight:900;cursor:pointer;">DESCARGAR .MD</button>
          <button id="btn-cl-bots-md" type="button" style="padding:7px 14px;border:none;background:#ef4444;color:#fff;font-family:monospace;font-size:11px;font-weight:900;cursor:pointer;">CERRAR</button>
        </div>
      </div>
      <div style="overflow:auto;padding:12px;">
        <table style="width:100%;border-collapse:collapse;font-size:12px;">
          <thead><tr style="text-align:left;color:#94a3b8;font-family:monospace;border-bottom:1.5px solid rgba(148,163,184,0.35);">
            <th style="padding:6px 8px;">#</th><th style="padding:6px 8px;">USER</th><th style="padding:6px 8px;">NIVEL</th><th style="padding:6px 8px;">HISTORIAL</th><th style="padding:6px 8px;">PUNT/EV/PK</th><th style="padding:6px 8px;">PERFIL Y RASGOS</th>
          </tr></thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    </div>`;
    mod.style.display = "flex";
    mod.querySelector("#btn-cl-bots-md").onclick = () => { mod.style.display = "none"; };
    mod.querySelector("#btn-dl-bots-md").onclick = () => {
      const blob = new Blob([buildReportMarkdown()], { type: "text/markdown;charset=utf-8" });
      const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "INFORME_BOTS_BEASTKILL.md"; a.click();
    };
  }

  // ==================== USUARIOS CON COMPORTAMIENTO HUMANO EN EL LOBBY ====================
  const LB = { group: null, list: [], lastTs: performance.now() };
  const LOBBY_POIS = [[-9.5, 4.5], [9.5, 4.5], [-8.2, -7.2], [8.2, -7.2], [0, -10.5], [0, 8.8], [-11.5, -1.5], [11.5, -1.5]];

  function spawnLobbyRoamers(wg) {
    if (!wg || !window.THREE) return;
    if (LB.group && LB.group.parent) LB.group.parent.remove(LB.group);
    LB.group = new THREE.Group(); LB.group.name = "THRAX_LOBBY_ROAM_USERS";
    LB.list = [];
    const chosen = pickRandomMatchBots(4);
    chosen.forEach((spec, i) => {
      const m = buildBot3D(spec, { showTag: true });
      const [sx, sz] = LOBBY_POIS[i];
      m.position.set(sx, 0, sz); LB.group.add(m);
      const u = {
        spec, name: spec.name, hp: 100, maxHp: 100, alive: true, train: getBotProgress(spec.id),
        mesh: m, pos: new THREE.Vector3(sx, 0, sz), goal: new THREE.Vector3(sx, 0, sz),
        vy: 0, waitT: 0.8 + i * 0.7, sprintBurst: 0, scanSeed: i * 2.1,
        animState: { baseScale: spec.features.indexOf("kid_scale") !== -1 ? 0.84 : 1.0 },
        dog: null
      };
      if (spec.features.indexOf("dog_companion") !== -1) {
        const dMesh = buildCompanionDog3D(); dMesh.position.set(sx + 1.1, 0, sz + 0.6); LB.group.add(dMesh);
        u.dog = { mesh: dMesh, pos: new THREE.Vector3(sx + 1.1, 0, sz + 0.6), phase: 0 };
      }
      refreshBotTag(u); LB.list.push(u);
    });
    wg.add(LB.group);
  }

  function tickLobbyRoamers() {
    requestAnimationFrame(tickLobbyRoamers);
    try {
      const now = performance.now(), tSec = now * 0.001;
      const dt = Math.min(0.04, Math.max(0.001, (now - LB.lastTs) / 1000));
      LB.lastTs = now;
      const st = gSt(), wg = gWorld();
      const inLobby = !!(st && st.mode === "LOBBY" && !(window.BeastKillMode && window.BeastKillMode.isActive && window.BeastKillMode.isActive()));
      if (!inLobby || !wg) { if (LB.group) LB.group.visible = false; return; }
      if (!LB.group || LB.group.parent !== wg) spawnLobbyRoamers(wg);
      LB.group.visible = true;

      const pPos = st && st.player ? st.player.pos : null;
      LB.list.forEach((b, idx) => {
        const dx = b.goal.x - b.pos.x, dz = b.goal.z - b.pos.z, d = Math.hypot(dx, dz);
        let spd = 0;
        if (d < 0.85) {
          b.waitT -= dt;
          if (b.waitT <= 0) {
            const poi = LOBBY_POIS[Math.floor(Math.random() * LOBBY_POIS.length)];
            b.goal.set(poi[0] + (Math.random() - 0.5) * 3.0, 0, poi[1] + (Math.random() - 0.5) * 3.0);
            b.waitT = 2.0 + Math.random() * 3.2;
            b.sprintBurst = Math.random() < 0.45 ? (1.4 + Math.random() * 1.4) : 0;
            if (Math.random() < 0.22 && b.pos.y <= 0.01) b.vy = 6.2;
          }
        } else {
          if (b.sprintBurst > 0) b.sprintBurst -= dt;
          spd = b.sprintBurst > 0 ? 6.8 : 3.4;
          let vx = (dx / d) * spd, vz = (dz / d) * spd;
          // Separacion humana de otros usuarios
          LB.list.forEach((o, oi) => {
            if (oi === idx) return;
            const sx = b.pos.x - o.pos.x, sz = b.pos.z - o.pos.z, sd = Math.hypot(sx, sz);
            if (sd > 0.01 && sd < 1.9) { vx += (sx / sd) * 2.4; vz += (sz / sd) * 2.4; }
          });
          b.pos.x += vx * dt; b.pos.z += vz * dt;
          const wantY = Math.atan2(vx, vz);
          let diff = ((wantY - b.mesh.rotation.y + Math.PI) % (Math.PI * 2)) - Math.PI;
          if (diff < -Math.PI) diff += Math.PI * 2;
          b.mesh.rotation.y += diff * Math.min(1, dt * 8);
        }

        // Salto ocasional natural en el Lobby
        if (b.pos.y > 0 || b.vy > 0) {
          b.vy -= 19.5 * dt;
          b.pos.y = Math.max(0, b.pos.y + b.vy * dt);
          if (b.pos.y === 0) b.vy = 0;
        }
        b.mesh.position.set(b.pos.x, b.pos.y, b.pos.z);

        // Mirar al jugador cuando pasa cerca o escanear el Lobby
        let headLook = Math.sin(tSec * 1.1 + b.scanSeed) * 0.42;
        if (pPos && Math.hypot(pPos.x - b.pos.x, pPos.z - b.pos.z) < 6.5) {
          let rel = ((Math.atan2(pPos.x - b.pos.x, pPos.z - b.pos.z) - b.mesh.rotation.y + Math.PI) % (Math.PI * 2)) - Math.PI;
          if (rel < -Math.PI) rel += Math.PI * 2;
          headLook = Math.max(-0.8, Math.min(0.8, rel));
        }

        if (window.ThraxBody3D) {
          b.animState.speed = spd;
          b.animState.inAir = b.pos.y > 0.08;
          b.animState.baseY = b.pos.y;
          b.animState.headYaw = headLook;
          window.ThraxBody3D.animateHuman(b.mesh, b.animState, dt, tSec);
        }

        if (b.dog) {
          const ddx = (b.pos.x + 1.1) - b.dog.pos.x, ddz = (b.pos.z + 0.8) - b.dog.pos.z, dd = Math.hypot(ddx, ddz);
          if (dd > 0.65) {
            const ds = Math.min(6.4, dd * 2.4);
            b.dog.pos.x += (ddx / dd) * ds * dt; b.dog.pos.z += (ddz / dd) * ds * dt;
            b.dog.mesh.rotation.y = Math.atan2(ddx, ddz); b.dog.phase += dt * ds * 3.0;
            const dp = b.dog.mesh.userData.parts;
            if (dp) { dp.legs.forEach((lg, li) => { lg.rotation.x = Math.sin(b.dog.phase + (li % 2) * Math.PI) * 0.65; }); dp.tail.rotation.z = Math.sin(tSec * 9) * 0.35; }
          }
          b.dog.mesh.position.copy(b.dog.pos);
        }
      });
    } catch (_) {}
  }

  window.ThraxBotsPro = { ROSTER, getDB, getBotProgress, recordMatchExperience, pickRandomMatchBots, buildBot3D, buildCompanionDog3D, refreshBotTag, buildReportMarkdown, openBotsReportModal };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", tickLobbyRoamers);
  else tickLobbyRoamers();
})();
