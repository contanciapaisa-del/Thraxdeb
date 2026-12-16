/* THRAXDEB v29 — 20 BOTS CON PERSONALIDAD 3D, PERRO DE WILLY, ENTRENAMIENTO Y LOBBY VIVO */
(function initThraxBotsProV29() {
  const TRAIN_KEY = "thrax_bots_training_v29";
  const E = () => window.__flakoEngine || {};
  const gSt = () => (E().getState ? E().getState() : (typeof state !== "undefined" ? state : null));
  const gWorld = () => (E().getWorldGroup ? E().getWorldGroup() : (typeof worldGroup !== "undefined" ? worldGroup : null));

  const ROSTER = [
    { id: "daniskin", name: "Daniskin", gender: "male", roleAI: "objective", archetype: "Ejecutivo Tactico", css: "#94a3b8", shirt: 0x0f172a, pants: 0x0b101b, skin: 0xe8b896, hair: 0x111827, features: ["suit_tie"], desc: "Hombre elegante con traje negro, camisa blanca y corbata." },
    { id: "anyh", name: "Anyh", gender: "female", roleAI: "distract", archetype: "Agente Infiltradora", css: "#f472b6", shirt: 0x1e293b, pants: 0x0f172a, skin: 0xf1c2a0, hair: 0x8b2e24, features: ["curvy_fit", "cap_bob"], desc: "Mujer voluptuosa estilizada con gorra y cabello corto suelto estilo espia." },
    { id: "yarhixthum", name: "Yarhixthum", gender: "male", roleAI: "support", archetype: "Tirador Tactico", css: "#38bdf8", shirt: 0x1e3a5f, pants: 0x172033, skin: 0xe6b692, hair: 0x0d111a, features: ["long_hair", "glow_contacts", "ammo_belt"], desc: "Hombre de cabello largo con lentes de contacto brillantes y cinturon de municiones." },
    { id: "hallenm", name: "Hallenm", gender: "female", roleAI: "objective", archetype: "Universitaria Agil", css: "#fb7185", shirt: 0x9f1239, pants: 0x1e293b, skin: 0xf3c6a5, hair: 0x4a2511, features: ["curvy_fit", "college_skirt", "long_hair"], desc: "Chica universitaria estilizada con chaqueta varsity y gran habilidad en parkour." },
    { id: "allywyn", name: "ALLYWYN", gender: "male", roleAI: "objective", archetype: "Veterano Estratega", css: "#cbd5e1", shirt: 0x334155, pants: 0x1e293b, skin: 0xdfb08e, hair: 0xd1d5db, features: ["tactical_vest", "gray_beard"], desc: "Hombre con canas plateadas y chaleco tactico blindado; prioriza objetivos." },
    { id: "rickstin", name: "Rickstin", gender: "male", roleAI: "distract", archetype: "Repartidor Veloz", css: "#ef4444", shirt: 0xdc2626, pants: 0x1f2937, skin: 0xeab992, hair: 0x3b2314, features: ["pizza_cap", "pizza_apron"], desc: "Joven vendedor de pizzas con gorra roja, delantal y sprints rapidos." },
    { id: "uvitxz", name: "Uvitxz", gender: "female", roleAI: "objective", archetype: "Bovino Formal", css: "#e2e8f0", shirt: 0xf8fafc, pants: 0x1e293b, skin: 0xf8fafc, hair: 0x111827, features: ["cow_humanoid", "serious_bowtie"], desc: "Vaca humanoide linda con manchas negras, cuernitos y lazo formal de seriedad." },
    { id: "matt", name: "Matt", gender: "male", roleAI: "support", archetype: "Oficial de Guerra", css: "#4ade80", shirt: 0x3f4f36, pants: 0x2a3624, skin: 0xdba984, hair: 0x262626, features: ["military_glasses", "military_beret", "tactical_vest"], desc: "Senor militar de guerra con lentes tacticos oscuros y boina." },
    { id: "willy", name: "Willy", gender: "male", roleAI: "support", archetype: "Nino con Perro", css: "#facc15", shirt: 0x0284c7, pants: 0x334155, skin: 0xf2c5a2, hair: 0x6b3e26, features: ["kid_scale", "dog_companion"], desc: "Nino aventurero acompanado siempre de su perro Max, que ataca a los enemigos." },
    { id: "edwwinn", name: "Edwwinn", gender: "male", roleAI: "objective", archetype: "Maestro de Obra", css: "#f59e0b", shirt: 0x475569, pants: 0x334155, skin: 0xd6a07a, hair: 0x1f1916, features: ["hard_hat", "cigarette_white", "tool_belt"], desc: "Joven albanil con casco amarillo y cigarro encendido a todos lados." },
    { id: "monofu", name: "Monofu", gender: "male", roleAI: "support", archetype: "Tirador Elegante", css: "#a855f7", shirt: 0x312e81, pants: 0x111827, skin: 0xdfb18c, hair: 0x18181b, features: ["brown_cigar", "elegant_shooter"], desc: "Joven adulto con su cigarro marron siempre en boca y disparo sumamente elegante." },
    { id: "raybba", name: "raybba", gender: "male", roleAI: "distract", archetype: "Atleta Ultraesbelto", css: "#22d3ee", shirt: 0x0f766e, pants: 0x1e293b, skin: 0xe6b48f, hair: 0x1c1917, features: ["ultra_slim_fit"], desc: "Hombre musculoso pero muy flaquito con polo y pantalon bien entallados." },
    { id: "dherly", name: "Dherly", gender: "male", roleAI: "support", archetype: "Cibernetico Tactico", css: "#0ea5e9", shirt: 0x1e293b, pants: 0x0f172a, skin: 0xe5b592, hair: 0x171717, features: ["robotic_arm", "military_glasses"], desc: "Hombre con lentes y un brazo derecho robotico metalico con articulacion luminosa." },
    { id: "dahhhrk", name: "Dahhhrk", gender: "female", roleAI: "objective", archetype: "Elegancia Nocturna", css: "#c084fc", shirt: 0x18181b, pants: 0x09090b, skin: 0xf4ccb0, hair: 0x090d16, features: ["long_hair", "elegant_uniform"], desc: "Chica de cabello largo oscuro y uniforme elegante con ribetes dorados." },
    { id: "blanca", name: "blanca", gender: "female", roleAI: "support", archetype: "Guardiana Polar", css: "#bae6fd", shirt: 0xf1f5f9, pants: 0xe2e8f0, skin: 0xf8fafc, hair: 0xf8fafc, features: ["polar_bear", "arm_ribbon"], desc: "Osa polar blanca humanoide fuerte y serena con un lazo atado en el brazo." },
    { id: "kaelen", name: "Kaelen", gender: "male", roleAI: "objective", archetype: "Mecanico Urbano", css: "#fb923c", shirt: 0x4b5563, pants: 0x374151, skin: 0xdba882, hair: 0x3f2314, features: ["welder_goggles", "tool_belt"], desc: "Mecanico de campo con gafas de soldador y mono gris reforzado." },
    { id: "soraia", name: "Soraia", gender: "female", roleAI: "distract", archetype: "Corredora Parkour", css: "#06b6d4", shirt: 0x0e7490, pants: 0x0f172a, skin: 0xeab996, hair: 0x1e293b, features: ["curvy_fit", "neon_visor"], desc: "Especialista en parkour nocturno con visor cian y zancada veloz." },
    { id: "bram", name: "Bram", gender: "male", roleAI: "objective", archetype: "Guardabosques", css: "#84cc16", shirt: 0x365314, pants: 0x292524, skin: 0xd9a27c, hair: 0x5c3620, features: ["red_scarf", "gray_beard"], desc: "Explorador resistente con bufanda roja que domina los atajos del bosque." },
    { id: "milo", name: "Milo", gender: "male", roleAI: "objective", archetype: "Hacker de Red", css: "#818cf8", shirt: 0x1e1b4b, pants: 0x111827, skin: 0xf0c19e, hair: 0x1e293b, features: ["headphones_neck"], desc: "Hacker veloz con audifonos al cuello que activa interruptores rapidamente." },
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

  function makeFaceTex(spec) {
    const c = document.createElement("canvas"); c.width = 256; c.height = 256;
    const x = c.getContext("2d");
    const has = (f) => spec.features.indexOf(f) !== -1;
    x.clearRect(0, 0, 256, 256);

    if (has("cow_humanoid")) {
      x.fillStyle = "#18181b";
      x.beginPath(); x.ellipse(54, 62, 30, 22, 0.25, 0, Math.PI * 2); x.fill();
      x.beginPath(); x.ellipse(208, 84, 24, 18, -0.3, 0, Math.PI * 2); x.fill();
    }
    if (has("gray_beard")) {
      x.fillStyle = "rgba(198,208,220,0.85)";
      x.beginPath(); x.ellipse(128, 206, 62, 34, 0, 0, Math.PI * 2); x.fill();
    }

    // Rubor suave en mejillas
    x.fillStyle = spec.gender === "female" ? "rgba(244,114,148,0.22)" : "rgba(180,105,80,0.12)";
    x.beginPath(); x.ellipse(72, 154, 22, 10, 0, 0, Math.PI * 2); x.fill();
    x.beginPath(); x.ellipse(184, 154, 22, 10, 0, 0, Math.PI * 2); x.fill();

    // Cejas definidas
    x.strokeStyle = has("polar_bear") ? "#64748b" : (has("gray_beard") ? "#cbd5e1" : "#111827");
    x.lineWidth = spec.gender === "female" ? 6 : 8; x.lineCap = "round";
    x.beginPath(); x.moveTo(58, 92); x.quadraticCurveTo(84, 82, 108, 90); x.stroke();
    x.beginPath(); x.moveTo(198, 92); x.quadraticCurveTo(172, 82, 148, 90); x.stroke();

    // Ojos grandes nitidos con brillo doble
    [84, 172].forEach(ex => {
      const ry = spec.gender === "female" ? 18 : 14;
      x.fillStyle = "#ffffff"; x.beginPath(); x.ellipse(ex, 124, 21, ry, 0, 0, Math.PI * 2); x.fill();
      x.fillStyle = has("glow_contacts") ? "#22d3ee" : (spec.gender === "female" ? "#2563eb" : "#1e293b");
      x.beginPath(); x.arc(ex, 125, spec.gender === "female" ? 12 : 10, 0, Math.PI * 2); x.fill();
      x.fillStyle = "#060a14"; x.beginPath(); x.arc(ex, 126, 5.5, 0, Math.PI * 2); x.fill();
      x.fillStyle = "#ffffff";
      x.beginPath(); x.arc(ex - 4.5, 119, 4.0, 0, Math.PI * 2); x.fill();
      x.beginPath(); x.arc(ex + 4.5, 130, 2.0, 0, Math.PI * 2); x.fill();
      x.strokeStyle = "#090d16"; x.lineWidth = spec.gender === "female" ? 6 : 5;
      x.beginPath(); x.arc(ex, 126, 21, Math.PI * 1.08, Math.PI * 1.92); x.stroke();
    });

    if (has("cow_humanoid")) {
      x.fillStyle = "#fbcfe8"; x.beginPath(); x.ellipse(128, 174, 42, 24, 0, 0, Math.PI * 2); x.fill();
      x.fillStyle = "#9d174d";
      x.beginPath(); x.arc(112, 170, 4.5, 0, Math.PI * 2); x.fill();
      x.beginPath(); x.arc(144, 170, 4.5, 0, Math.PI * 2); x.fill();
    } else if (has("polar_bear")) {
      x.fillStyle = "#e2e8f0"; x.beginPath(); x.ellipse(128, 170, 36, 22, 0, 0, Math.PI * 2); x.fill();
      x.fillStyle = "#0f172a"; x.beginPath(); x.ellipse(128, 160, 13, 9, 0, 0, Math.PI * 2); x.fill();
      x.strokeStyle = "#1e293b"; x.lineWidth = 4;
      x.beginPath(); x.moveTo(114, 180); x.quadraticCurveTo(128, 190, 142, 180); x.stroke();
    } else {
      x.strokeStyle = "rgba(120,66,44,0.60)"; x.lineWidth = 4;
      x.beginPath(); x.moveTo(128, 134); x.lineTo(125, 156); x.lineTo(133, 158); x.stroke();
      x.strokeStyle = spec.gender === "female" ? "#be185d" : "#7c3a2b"; x.lineWidth = 5.5;
      x.beginPath(); x.moveTo(106, 188); x.quadraticCurveTo(128, spec.gender === "female" ? 200 : 196, 150, 188); x.stroke();
    }
    return new THREE.CanvasTexture(c);
  }

  function buildBot3D(spec, opts) {
    const has = (f) => spec.features.indexOf(f) !== -1;
    const isFemale = spec.gender === "female", isSlim = has("ultra_slim_fit"), isCurvy = has("curvy_fit"), isKid = has("kid_scale"), isBear = has("polar_bear");
    const root = new THREE.Group();
    const shirtM = new THREE.MeshStandardMaterial({ color: spec.shirt, roughness: 0.58 });
    const pantsM = new THREE.MeshStandardMaterial({ color: spec.pants, roughness: 0.74 });
    const skinM  = new THREE.MeshStandardMaterial({ color: spec.skin,  roughness: 0.56 });
    const hairM  = new THREE.MeshStandardMaterial({ color: spec.hair,  roughness: 0.65 });
    const darkM  = new THREE.MeshStandardMaterial({ color: 0x0f172a,   roughness: 0.52 });
    const metalM = new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.86, roughness: 0.25 });
    const glowM  = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });

    const bodyX = isSlim ? 0.72 : (isBear ? 1.24 : 1.0);
    const bodyZ = isSlim ? 0.72 : (isBear ? 1.18 : 1.0);
    const legSX = (isFemale ? 0.125 : 0.138) * (isSlim ? 0.80 : (isBear ? 1.15 : 1.0));

    const makeLeg = (sx) => {
      const hip = new THREE.Group(); hip.position.set(sx, 0.88, 0);
      const rTop = (isCurvy ? 0.106 : (isSlim ? 0.070 : 0.098)) * (isBear ? 1.22 : 1.0);
      const rBot = (isSlim ? 0.050 : 0.068) * (isBear ? 1.20 : 1.0);
      const th = new THREE.Mesh(new THREE.CylinderGeometry(rTop, rTop * 0.86, 0.44, 10), has("college_skirt") ? skinM : pantsM); th.position.y = -0.22; th.castShadow = true;
      const knee = new THREE.Group(); knee.position.y = -0.44;
      const sh = new THREE.Mesh(new THREE.CylinderGeometry(rTop * 0.82, rBot, 0.38, 10), has("college_skirt") ? new THREE.MeshStandardMaterial({ color: 0xf8fafc }) : pantsM); sh.position.y = -0.19; sh.castShadow = true;
      const bt = new THREE.Mesh(new THREE.BoxGeometry(rBot * 2.1, 0.12, 0.26), darkM); bt.position.set(0, -0.38, 0.045);
      knee.add(sh, bt); hip.add(th, knee);
      return { hip, knee };
    };
    const legL = makeLeg(-legSX), legR = makeLeg(legSX);

    const pelvGrp = new THREE.Group(); pelvGrp.position.y = 0.88;
    if (has("college_skirt")) {
      const sk = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.31, 0.34, 14), pantsM); sk.position.y = -0.09; pelvGrp.add(sk);
    } else {
      const hipW = (isCurvy ? 0.24 : 0.21) * bodyX;
      const pelv = new THREE.Mesh(new THREE.CylinderGeometry(hipW * 0.92, hipW, 0.22, 12), pantsM); pelv.scale.set(1.12, 1, 0.78 * bodyZ); pelvGrp.add(pelv);
    }
    if (has("ammo_belt") || has("tool_belt")) {
      const belt = new THREE.Mesh(new THREE.CylinderGeometry(0.23 * bodyX, 0.23 * bodyX, 0.08, 12), darkM); belt.position.y = 0.08; pelvGrp.add(belt);
      const pm = new THREE.MeshStandardMaterial({ color: has("ammo_belt") ? 0xd97706 : 0x64748b, metalness: 0.6, roughness: 0.4 });
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        const p = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.11, 0.055), pm); p.position.set(Math.cos(a) * 0.23 * bodyX, 0.06, Math.sin(a) * 0.18 * bodyZ); pelvGrp.add(p);
      }
    }

    const upper = new THREE.Group(); upper.position.y = 0.92;
    const tTop = (isFemale ? 0.22 : 0.26) * bodyX, tBot = (isCurvy ? 0.155 : (isFemale ? 0.18 : 0.21)) * bodyX;
    const torso = new THREE.Mesh(new THREE.CylinderGeometry(tTop, tBot, 0.58, 14), shirtM); torso.position.y = 0.30; torso.scale.set(1.14, 1.0, 0.72 * bodyZ); torso.castShadow = true;
    upper.add(torso);

    if (isCurvy) { const bust = new THREE.Mesh(new THREE.SphereGeometry(0.165, 12, 10), shirtM); bust.scale.set(1.22, 0.74, 0.82); bust.position.set(0, 0.41, 0.125); upper.add(bust); }
    if (has("suit_tie")) {
      const sv = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.28, 0.04), new THREE.MeshStandardMaterial({ color: 0xf8fafc })); sv.position.set(0, 0.45, 0.175);
      const ti = new THREE.Mesh(new THREE.BoxGeometry(0.052, 0.34, 0.05), new THREE.MeshStandardMaterial({ color: 0xb91c1c })); ti.position.set(0, 0.37, 0.188); upper.add(sv, ti);
    }
    if (has("tactical_vest")) { const v = new THREE.Mesh(new THREE.BoxGeometry(0.44 * bodyX, 0.46, 0.38 * bodyZ), darkM); v.position.set(0, 0.33, 0); upper.add(v); }
    if (has("pizza_apron")) {
      const apr = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.48, 0.04), new THREE.MeshStandardMaterial({ color: 0xfef2f2 })); apr.position.set(0, 0.24, 0.18);
      const slc = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.14, 3), new THREE.MeshBasicMaterial({ color: 0xfacc15 })); slc.rotation.z = Math.PI; slc.position.set(0, 0.36, 0.205); upper.add(apr, slc);
    }
    if (has("serious_bowtie")) {
      const bM = new THREE.MeshStandardMaterial({ color: 0x111827 });
      const bL = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.12, 4), bM); bL.rotation.z = -Math.PI / 2; bL.position.set(-0.07, 0.56, 0.17);
      const bR = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.12, 4), bM); bR.rotation.z = Math.PI / 2; bR.position.set(0.07, 0.56, 0.17);
      const bC = new THREE.Mesh(new THREE.SphereGeometry(0.032, 8, 8), new THREE.MeshStandardMaterial({ color: 0xdc2626 })); bC.position.set(0, 0.56, 0.18); upper.add(bL, bR, bC);
    }
    if (has("elegant_uniform")) {
      const gM = new THREE.MeshStandardMaterial({ color: 0xfacc15, metalness: 0.85, roughness: 0.25 });
      const tr = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.52, 0.03), gM); tr.position.set(0, 0.31, 0.17);
      const cg = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.018, 6, 14), gM); cg.rotation.x = Math.PI / 2; cg.position.set(0, 0.58, 0); upper.add(tr, cg);
    }
    if (has("red_scarf")) {
      const sM = new THREE.MeshStandardMaterial({ color: 0xb91c1c });
      const s1 = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.055, 8, 14), sM); s1.rotation.x = Math.PI / 2; s1.position.y = 0.59;
      const s2 = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.32, 0.04), sM); s2.position.set(0.08, 0.42, 0.18); upper.add(s1, s2);
    }
    if (has("headphones_neck")) { const hp = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.03, 6, 14), new THREE.MeshStandardMaterial({ color: 0x6366f1 })); hp.rotation.x = Math.PI / 2; hp.position.y = 0.58; upper.add(hp); }
    if (has("short_cape")) { const cp = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.56, 0.04), new THREE.MeshStandardMaterial({ color: 0x881337 })); cp.position.set(0, 0.30, -0.22); cp.rotation.x = 0.14; upper.add(cp); }
    if (has("cow_humanoid")) {
      const sM = new THREE.MeshStandardMaterial({ color: 0x18181b });
      const s1 = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 8), sM); s1.scale.set(1, 0.9, 0.3); s1.position.set(0.12, 0.36, 0.17);
      const s2 = new THREE.Mesh(new THREE.SphereGeometry(0.12, 8, 8), sM); s2.scale.set(1, 0.9, 0.3); s2.position.set(-0.10, 0.24, -0.17); upper.add(s1, s2);
    }

    const head = new THREE.Group(); head.position.y = 0.82;
    const hRad = isBear ? 0.21 : 0.175;
    const headBase = new THREE.Mesh(new THREE.SphereGeometry(hRad * 1.04, 18, 14), skinM); headBase.scale.set(0.95, 1.05, 0.96);
    const faceGeo = new THREE.SphereGeometry(hRad * 1.06, 18, 14, Math.PI * 0.72, Math.PI * 0.56, Math.PI * 0.22, Math.PI * 0.56);
    const faceShell = new THREE.Mesh(faceGeo, new THREE.MeshBasicMaterial({ map: makeFaceTex(spec), transparent: true, depthWrite: false }));
    faceShell.rotation.y = -Math.PI / 2; faceShell.scale.set(0.95, 1.05, 0.96);
    head.add(headBase, faceShell);

    if (has("cow_humanoid")) {
      const hM = new THREE.MeshStandardMaterial({ color: 0xfef3c7 });
      [-0.12, 0.12].forEach(hx => {
        const hn = new THREE.Mesh(new THREE.ConeGeometry(0.036, 0.14, 7), hM); hn.position.set(hx, 0.22, 0.02); hn.rotation.z = hx > 0 ? -0.35 : 0.35;
        const ear = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 6), skinM); ear.scale.set(1.4, 0.65, 0.5); ear.position.set(hx * 1.65, 0.09, -0.02);
        head.add(hn, ear);
      });
    } else if (has("polar_bear")) {
      [-0.15, 0.15].forEach(bx => { const ear = new THREE.Mesh(new THREE.SphereGeometry(0.072, 10, 8), skinM); ear.position.set(bx, 0.21, 0); head.add(ear); });
    } else {
      const topH = new THREE.Mesh(new THREE.SphereGeometry(0.198, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.62), hairM); topH.position.set(0, 0.115, -0.01);
      const bkH  = new THREE.Mesh(new THREE.SphereGeometry(0.192, 12, 10), hairM); bkH.scale.set(0.98, 1.06, 0.70); bkH.position.set(0, 0.01, -0.09);
      head.add(topH, bkH);
      if (has("long_hair")) { const fl = new THREE.Mesh(new THREE.CylinderGeometry(0.185, 0.225, 0.48, 12), hairM); fl.scale.set(1.04, 1, 0.54); fl.position.set(0, -0.22, -0.10); head.add(fl); }
      if (has("cap_bob")) {
        const bL = new THREE.Mesh(new THREE.SphereGeometry(0.075, 8, 8), hairM); bL.scale.set(0.7, 1.45, 0.8); bL.position.set(-0.16, -0.05, 0.02);
        const bR = bL.clone(); bR.position.x = 0.16;
        const cap = new THREE.Mesh(new THREE.SphereGeometry(0.205, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.52), darkM); cap.position.y = 0.13;
        const br = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.026, 0.18), darkM); br.position.set(0, 0.135, 0.18); head.add(bL, bR, cap, br);
      }
      if (has("pizza_cap")) {
        const cM = new THREE.MeshStandardMaterial({ color: 0xdc2626 });
        const cap = new THREE.Mesh(new THREE.SphereGeometry(0.206, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.52), cM); cap.position.y = 0.13;
        const br = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.028, 0.18), cM); br.position.set(0, 0.135, 0.18); head.add(cap, br);
      }
      if (has("hard_hat")) {
        const hM = new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.35 });
        const dm = new THREE.Mesh(new THREE.SphereGeometry(0.215, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.55), hM); dm.position.y = 0.125;
        const rm = new THREE.Mesh(new THREE.CylinderGeometry(0.245, 0.245, 0.028, 14), hM); rm.position.y = 0.125; head.add(dm, rm);
      }
      if (has("military_beret")) { const ber = new THREE.Mesh(new THREE.CylinderGeometry(0.20, 0.19, 0.09, 12), new THREE.MeshStandardMaterial({ color: 0x365314 })); ber.position.set(0.03, 0.21, 0); ber.rotation.z = -0.18; head.add(ber); }
      if (has("welder_goggles")) { const gg = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.07, 0.07), new THREE.MeshStandardMaterial({ color: 0xf97316 })); gg.position.set(0, 0.17, 0.16); head.add(gg); }
    }

    if (has("military_glasses") || has("neon_visor")) {
      const gl = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.068, 0.05), new THREE.MeshStandardMaterial({ color: has("neon_visor") ? 0x22d3ee : 0x090d16, metalness: 0.8, roughness: 0.18, emissive: has("neon_visor") ? 0x0891b2 : 0 }));
      gl.position.set(0, 0.035, 0.175); head.add(gl);
    }

    let smokePuff = null;
    if (has("cigarette_white") || has("brown_cigar")) {
      const isBrown = has("brown_cigar");
      const cig = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.014, isBrown ? 0.14 : 0.11, 6), new THREE.MeshStandardMaterial({ color: isBrown ? 0x7c4a26 : 0xf8fafc }));
      cig.rotation.x = Math.PI / 2; cig.rotation.z = 0.22; cig.position.set(0.045, -0.058, 0.205);
      const emb = new THREE.Mesh(new THREE.SphereGeometry(0.016, 6, 6), new THREE.MeshBasicMaterial({ color: 0xf97316 })); emb.position.set(0.060, -0.058, isBrown ? 0.275 : 0.260);
      smokePuff = new THREE.Mesh(new THREE.SphereGeometry(0.038, 6, 6), new THREE.MeshBasicMaterial({ color: 0xe2e8f0, transparent: true, opacity: 0.42 })); smokePuff.position.set(0.062, -0.01, isBrown ? 0.28 : 0.265);
      head.add(cig, emb, smokePuff);
    }
    upper.add(head);

    const makeArm = (sx, isRight) => {
      const isRobo = isRight && has("robotic_arm");
      const sh = new THREE.Group(); sh.position.set(sx, 0.52, 0);
      const rA = isSlim ? 0.046 : (isBear ? 0.088 : 0.066);
      const ua = new THREE.Mesh(new THREE.CylinderGeometry(rA, rA * 0.86, 0.30, 10), isRobo ? metalM : shirtM); ua.position.y = -0.15; ua.castShadow = true;
      const elbow = new THREE.Group(); elbow.position.y = -0.30;
      const fa = new THREE.Mesh(new THREE.CylinderGeometry(rA * 0.82, rA * 0.70, 0.28, 10), isRobo ? metalM : skinM); fa.position.y = -0.14; fa.castShadow = true;
      const h  = new THREE.Mesh(new THREE.BoxGeometry(rA * 1.2, 0.085, 0.095), isRobo ? darkM : skinM); h.position.y = -0.29;
      if (isRobo) elbow.add(new THREE.Mesh(new THREE.SphereGeometry(rA * 0.95, 8, 8), glowM));
      if (!isRight && has("arm_ribbon")) {
        const rM = new THREE.MeshStandardMaterial({ color: 0xf43f5e });
        const bn = new THREE.Mesh(new THREE.CylinderGeometry(rA * 1.12, rA * 1.12, 0.06, 10), rM); bn.position.y = -0.16;
        const kn = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.07, 0.06), rM); kn.position.set(-rA * 1.1, -0.16, 0.03);
        sh.add(bn, kn);
      }
      elbow.add(fa, h); sh.add(ua, elbow);
      return { sh, elbow };
    };
    const armX = (isFemale ? 0.28 : 0.31) * bodyX;
    const armL = makeArm(-armX, false), armR = makeArm(armX, true);
    upper.add(armL.sh, armR.sh);

    let spr = null, ctx = null, tex = null;
    if (!opts || opts.showTag !== false) {
      const c = document.createElement("canvas"); c.width = 280; c.height = 68;
      ctx = c.getContext("2d"); tex = new THREE.CanvasTexture(c);
      spr = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true }));
      spr.scale.set(1.15, 0.28, 1); spr.position.set(0, 2.34, 0); root.add(spr);
    }

    root.add(legL.hip, legR.hip, pelvGrp, upper);
    if (isKid) root.scale.setScalar(0.84);
    root.userData.parts = { legL, legR, upper, armL, armR, headGrp: head, smokePuff, ctx, tex, spr, css: spec.css, name: spec.name, elegantShooter: has("elegant_shooter") };
    return root;
  }

  function buildCompanionDog3D() {
    const g = new THREE.Group();
    const furM = new THREE.MeshStandardMaterial({ color: 0xc28344, roughness: 0.78 });
    const belM = new THREE.MeshStandardMaterial({ color: 0xf3d5b5, roughness: 0.80 });
    const colM = new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.45 });
    const blkM = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.45 });
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.28, 0.64), furM); body.position.set(0, 0.38, 0); body.castShadow = true;
    const chest = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.22, 0.16), belM); chest.position.set(0, 0.36, 0.28);
    const collar = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.025, 6, 12), colM); collar.position.set(0, 0.48, 0.30);
    const head = new THREE.Group(); head.position.set(0, 0.56, 0.36);
    const skull = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.24, 0.28), furM);
    const snout = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.12, 0.18), belM); snout.position.set(0, -0.04, 0.18);
    const nose  = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.05, 0.04), blkM); nose.position.set(0, 0.0, 0.28);
    [-0.11, 0.11].forEach(ex => {
      const ear = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.16, 0.09), new THREE.MeshStandardMaterial({ color: 0x8a5425 })); ear.position.set(ex, 0.08, -0.02); ear.rotation.z = ex > 0 ? -0.25 : 0.25;
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.026, 6, 6), blkM); eye.position.set(ex * 0.65, 0.04, 0.14); head.add(ear, eye);
    });
    head.add(skull, snout, nose);
    const tail = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.045, 0.28, 6), furM); tail.position.set(0, 0.50, -0.36); tail.rotation.x = -0.65;
    const legs = [];
    [[-0.11, 0.22], [0.11, 0.22], [-0.11, -0.22], [0.11, -0.22]].forEach(([lx, lz]) => {
      const lg = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.042, 0.32, 8), furM); lg.position.set(lx, 0.16, lz); lg.castShadow = true; g.add(lg); legs.push(lg);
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
    x.fillStyle = "#f8fafc"; x.font = "900 19px sans-serif"; x.textAlign = "center";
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
      "# Informe de Avance y Entrenamiento de Bots — Thraxdeb (v29)",
      "",
      "- Partidas globales registradas: **" + db.globalMatches + "**",
      "- Tasa de equilibrio jugador: **" + Math.round(db.playerWinRate * 100) + "%**",
      "- Total de bots activos en rotacion aleatoria: **" + ROSTER.length + "**",
      "",
      "| # | Bot | Arquetipo | Nivel | XP | Partidas | Victorias | Punteria | Evasion | Parkour | Equipo | Rasgos |",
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
          <div style="font-family:monospace;font-size:10px;letter-spacing:0.15em;color:#38bdf8;font-weight:900;">ENTRENAMIENTO PERSISTENTE · PARTIDAS: ${db.globalMatches}</div>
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

  // ==================== 4. BOTS VIVOS CAMINANDO EN EL LOBBY CENTRAL ====================
  const LB = { group: null, list: [], lastTs: performance.now(), builtForWg: null };

  function spawnLobbyRoamers(wg) {
    if (!wg || !window.THREE) return;
    if (LB.group && LB.group.parent) LB.group.parent.remove(LB.group);
    LB.group = new THREE.Group(); LB.group.name = "THRAX_LOBBY_ROAM_BOTS";
    LB.list = [];
    const chosen = pickRandomMatchBots(4);
    const pts = [[-8, 6], [8, 5], [-6, -7], [7, -6]];
    chosen.forEach((spec, i) => {
      const m = buildBot3D(spec, { showTag: true });
      const [sx, sz] = pts[i];
      m.position.set(sx, 0, sz); LB.group.add(m);
      const bot = { spec, name: spec.name, hp: 100, maxHp: 100, alive: true, train: getBotProgress(spec.id), mesh: m, pos: new THREE.Vector3(sx, 0, sz), goal: new THREE.Vector3(sx, 0, sz), waitT: 0.4 + i * 0.5, phase: i * 1.4, dog: null };
      if (spec.features.indexOf("dog_companion") !== -1) {
        const dMesh = buildCompanionDog3D(); dMesh.position.set(sx + 1.1, 0, sz + 0.6); LB.group.add(dMesh);
        bot.dog = { mesh: dMesh, pos: new THREE.Vector3(sx + 1.1, 0, sz + 0.6), phase: 0 };
      }
      refreshBotTag(bot); LB.list.push(bot);
    });
    wg.add(LB.group);
    LB.builtForWg = wg;
  }

  function tickLobbyRoamers() {
    requestAnimationFrame(tickLobbyRoamers);
    try {
      const now = performance.now(), dt = Math.min(0.05, Math.max(0.001, (now - LB.lastTs) / 1000));
      LB.lastTs = now;
      const st = gSt(), wg = gWorld();
      const inLobby = !!(st && st.mode === "LOBBY" && !(window.BeastKillMode && window.BeastKillMode.isActive && window.BeastKillMode.isActive()));
      if (!inLobby || !wg) { if (LB.group) LB.group.visible = false; return; }
      if (!LB.group || LB.group.parent !== wg) spawnLobbyRoamers(wg);
      LB.group.visible = true;

      LB.list.forEach(b => {
        const dx = b.goal.x - b.pos.x, dz = b.goal.z - b.pos.z, d = Math.hypot(dx, dz);
        let spd = 0;
        if (d < 0.75) {
          b.waitT -= dt;
          if (b.waitT <= 0) {
            const ang = Math.random() * Math.PI * 2, rad = 4.2 + Math.random() * 8.5;
            b.goal.set(Math.cos(ang) * rad, 0, Math.sin(ang) * rad);
            b.waitT = 1.4 + Math.random() * 2.8;
          }
        } else {
          spd = d > 6.5 ? 5.2 : 3.2;
          const nx = dx / d, nz = dz / d;
          b.pos.x += nx * spd * dt; b.pos.z += nz * spd * dt;
          const wantY = Math.atan2(nx, nz);
          let diff = ((wantY - b.mesh.rotation.y + Math.PI) % (Math.PI * 2)) - Math.PI;
          if (diff < -Math.PI) diff += Math.PI * 2;
          b.mesh.rotation.y += diff * Math.min(1, dt * 8);
        }
        b.mesh.position.set(b.pos.x, 0, b.pos.z);
        const pts = b.mesh.userData.parts;
        if (pts && pts.legL) {
          if (spd > 0.2) {
            b.phase += dt * spd * 2.1;
            const sw = Math.sin(b.phase) * 0.62;
            pts.legL.hip.rotation.x = sw; pts.legL.knee.rotation.x = Math.max(0, -Math.cos(b.phase)) * 0.65;
            pts.legR.hip.rotation.x = -sw; pts.legR.knee.rotation.x = Math.max(0, Math.cos(b.phase)) * 0.65;
            pts.armL.sh.rotation.x = -sw * 0.55; pts.armR.sh.rotation.x = sw * 0.55;
          } else {
            pts.legL.hip.rotation.x *= 0.8; pts.legR.hip.rotation.x *= 0.8;
            pts.armL.sh.rotation.x *= 0.8; pts.armR.sh.rotation.x *= 0.8;
          }
          if (pts.smokePuff) {
            pts.smokePuff.position.y = -0.01 + ((now * 0.0005) % 0.14);
            pts.smokePuff.material.opacity = 0.45 * (1 - ((now * 0.0005) % 0.14) / 0.14);
          }
        }
        if (b.dog) {
          const ddx = (b.pos.x + 1.1) - b.dog.pos.x, ddz = (b.pos.z + 0.8) - b.dog.pos.z, dd = Math.hypot(ddx, ddz);
          if (dd > 0.6) {
            const ds = Math.min(6.2, dd * 2.4);
            b.dog.pos.x += (ddx / dd) * ds * dt; b.dog.pos.z += (ddz / dd) * ds * dt;
            b.dog.mesh.rotation.y = Math.atan2(ddx, ddz); b.dog.phase += dt * ds * 3.0;
            const dp = b.dog.mesh.userData.parts;
            if (dp) dp.legs.forEach((lg, li) => { lg.rotation.x = Math.sin(b.dog.phase + (li % 2) * Math.PI) * 0.65; });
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
