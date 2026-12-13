/**
 * 월세기사 김민준 V6.0 — 메인 게임 루프 & UI 통합 컨트롤러
 * - 공식 원화 HD 기본 렌더링 ↔ 레트로 도트 설정/퀵토글 전환
 * - 12페이즈(60fps) 서브프레임 보간 + 오른손 무기 소켓 연속 회전 전투
 * - 캐릭터·용병·무기·보스 호버 라이브 모션 & 클릭 플로팅 액션 미니 플레이어
 * - 8종 바이옴/보스/지하감옥/피버 1.2초 크로스페이드 BGM + 16종 노이즈 타격음 + 개별 볼륨 제어
 */
(function () {
  const D = window.GAME_DATA;
  const P = window.PixelEngine;
  const V6 = window.WolseV6;
  const SAVE_KEY = 'WOLSE_KNIGHT_MINJUN_V4_LIVE';
  const BACKUP_SAVE_KEY = 'WOLSE_KNIGHT_MINJUN_V4_BACKUP';
  const LEGACY_SAVE_KEY = 'WOLSE_KNIGHT_MINJUN_V4_LETHAL';
  const AUTO_PREFS_KEY = 'WOLSE_KNIGHT_MINJUN_V6_AUTO';
  const AUTO_FLAG_KEYS = ['autoAnvil', 'autoArmorAI', 'autoDungeonAI', 'autoBox', 'autoPromote', 'autoQuest', 'autoRebirth', 'autoAwaken', 'autoCook', 'autoBoss'];
  const APP_VERSION = '11.3.3';
  const PROMO_URL = 'https://somsonpops.github.io/wolse-knight-minjun/';
  const PLAY_URL = 'https://somsonpops.github.io/wolse-knight-minjun/play/?v=1133';
  const WAVES_PER_STAGE = 25; // Rich 25-wave district progression (24 normal waves + 25/25 epic Boss showdown!)
  const KAKAO_JS_KEY = 'db6ad8e6c41a02d5897b62f425497cba';

  const isNewerVer = (remoteV, localV) => {
    const a = String(remoteV || '').split('.').map(n => parseInt(n, 10) || 0);
    const b = String(localV || '').split('.').map(n => parseInt(n, 10) || 0);
    for (let i = 0; i < Math.max(a.length, b.length); i++) {
      if ((a[i] || 0) > (b[i] || 0)) return true;
      if ((a[i] || 0) < (b[i] || 0)) return false;
    }
    return false;
  };

  // Auto-refresh stale GitHub Pages mobile browser cache ONLY when remote version is strictly newer (one-shot, 100% offline-safe)
  if (location.protocol === 'https:' && navigator.onLine) {
    try {
      fetch('./version.json?ts=' + Date.now(), { cache: 'no-store' })
        .then(r => r.ok ? r.json() : null)
        .then(info => {
          if (info && info.version && isNewerVer(info.version, APP_VERSION)) {
            const guardKey = 'wolse_reloaded_' + info.version;
            if (!sessionStorage.getItem(guardKey)) {
              sessionStorage.setItem(guardKey, '1');
              const u = new URL(location.href);
              u.searchParams.set('v', info.version);
              location.replace(u.toString());
            }
          }
        }).catch(() => {});
    } catch (_) {}
  }

  const gfx = new V6.GraphicsManagerV6();
  gfx.applyDOM();
  V6.gfx = gfx;

  const sound = new V6.SoundEngineV6();
  V6.sound = sound;

  const actionPlayer = new V6.CharacterActionPlayerModal(document.getElementById('action-player-modal'));
  V6.actionPlayer = actionPlayer;

  // Resilient WebAudio unlock for Mobile WebView (Android/iOS) & Desktop
  const tryUnlockAudio = () => {
    sound.ensureContext();
    if (sound.ctx && sound.ctx.state === 'running') {
      window.removeEventListener('pointerdown', tryUnlockAudio);
      window.removeEventListener('touchstart', tryUnlockAudio);
      window.removeEventListener('click', tryUnlockAudio);
      window.removeEventListener('keydown', tryUnlockAudio);
    }
  };
  window.addEventListener('pointerdown', tryUnlockAudio, { passive: true });
  window.addEventListener('touchstart', tryUnlockAudio, { passive: true });
  window.addEventListener('click', tryUnlockAudio, { passive: true });
  window.addEventListener('keydown', tryUnlockAudio);

  let lastTs = performance.now();
  // Mobile background / screen-off audio & loop protection
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) sound.suspend();
    else { lastTs = performance.now(); sound.resumeIfActive(); }
  });
  window.addEventListener('pagehide', () => sound.suspend());
  window.addEventListener('pageshow', () => { lastTs = performance.now(); sound.resumeIfActive(); });

  function createInitialArmor() {
    const eq = {};
    D.ARMOR_SLOTS.forEach(s => {
      eq[s.slot] = { tier: 0, rarity: 'D', prefix: '[남향집]', prefMult: 1.0, plus: 0, dupeCount: 1 };
    });
    return eq;
  }

  const defaultState = () => ({
    heroNameIdx: 0,
    cash: 450,
    stones: 18,
    boxes: 6,
    boxesOpened: 0,
    tickets: 3,
    ticketProg: 0,
    relicPts: 0,
    rebirthCount: 0,
    claimedDistrictLots: 0,
    stoneAlchemyCount: 0,
    stage: 1,
    wave: 1,
    maxStage: 1,
    autoBoss: true,
    rankIdx: 0,
    rankStep: 1,
    rankTranscend: 0,
    inflationMult: 1.0,
    grudgeStacks: 0,
    weaponTier: 0,
    weaponQuality: 0,
    weaponPlus: 0,
    transcendStars: 0,
    pity: 0,
    anvilCombo: 0,
    feverCharge: 0,
    feverTimer: 0,
    unlockedSwords: [0],
    autoAnvil: false,
    autoArmorAI: false,
    autoDungeonAI: false,
    autoBox: false,
    autoPromote: false,
    autoQuest: false,
    autoRebirth: false,
    autoAwaken: false,
    autoCook: false,
    ingredients: 30,
    cookingBuffs: {},
    rentFeverTimer: 0,
    estateVaultSec: 0,
    overtakenRivals: [],
    claimedStories: [],
    seenStories: [],
    raidMode: 'mine',
    buyMult: 1,
    activeTab: 'forge',
    subTabForge: 'anvil',
    subTabEstate: 'map',
    equippedArmor: createInitialArmor(),
    discoveredArmorKeys: ['helm_0', 'shoulder_0', 'chest_0', 'glove_0', 'boots_0', 'sub_0'],
    realEstates: {},
    companions: {},
    companionSkins: {},
    companionAwaken: {},
    pets: {},
    petAwaken: {},
    equippedPets: [],
    selectedHeroSkin: null,
    selectedWeaponSkin: null,
    subTabEnchant: 'enchant',
    subTabComp: 'companions',
    qKills: 0,
    qBoss: 0,
    qEnhance: 0,
    qBoxes: 0,
    qPromote: 0,
    repeatQuestLv: {},
    relics: {},
    landmarks: {},
    enchants: [
      { type: 'atkPct', grade: 'B', val: 20, locked: false },
      { type: 'cashPct', grade: 'B', val: 25, locked: false },
      { type: 'critChance', grade: 'B', val: 4, locked: false }
    ],
    mineLv: 1,
    vaultLv: 1,
    towerFloor: 0,
    questStep: 0,
    marketIdx: 0,
    marketTimer: 40,
    lastSavedAt: Date.now()
  });

  function safeNum(v, fallback, minV, maxV) {
    const n = Number(v);
    if (v === null || v === undefined || !isFinite(n)) return fallback;
    let out = n;
    if (typeof minV === 'number' && out < minV) out = minV;
    if (typeof maxV === 'number' && out > maxV) out = maxV;
    return out;
  }

  function sanitizeNumMap(obj, maxVal) {
    const res = {};
    if (!obj || typeof obj !== 'object' || Array.isArray(obj)) return res;
    Object.keys(obj).forEach(k => {
      const n = Number(obj[k]);
      if (obj[k] !== null && isFinite(n) && n >= 0) {
        res[k] = typeof maxVal === 'number' ? Math.min(maxVal, n) : n;
      }
    });
    return res;
  }

  function sanitizeState(rawObj) {
    const def = defaultState();
    const s = (rawObj && typeof rawObj === 'object') ? Object.assign(def, rawObj) : def;
    s.cash = safeNum(s.cash, 0, 0, 1e300);
    s.stones = safeNum(s.stones, 0, 0, 1e300);
    s.boxes = safeNum(s.boxes, 0, 0, 1e9);
    s.boxesOpened = safeNum(s.boxesOpened, 0, 0, 1e12);
    s.tickets = safeNum(s.tickets, 3, 0, 99);
    s.ticketProg = safeNum(s.ticketProg, 0, 0, 1);
    s.relicPts = safeNum(s.relicPts, 0, 0, 1e15);
    s.rebirthCount = Math.floor(safeNum(s.rebirthCount, 0, 0, 1e9));
    s.claimedDistrictLots = Math.floor(safeNum(s.claimedDistrictLots, 0, 0, 1e9));
    s.stoneAlchemyCount = Math.floor(safeNum(s.stoneAlchemyCount, 0, 0, 1e9));
    s.stage = Math.floor(safeNum(s.stage, 1, 1, 1e9));
    s.maxStage = Math.max(s.stage, Math.floor(safeNum(s.maxStage, s.stage, 1, 1e9)));
    s.wave = Math.floor(safeNum(s.wave, 1, 1, WAVES_PER_STAGE));
    s.rankIdx = Math.floor(safeNum(s.rankIdx, 0, 0, 1e6));
    s.rankStep = Math.floor(safeNum(s.rankStep, 1, 1, 10));
    s.rankTranscend = Math.floor(safeNum(s.rankTranscend, 0, 0, 1e6));
    s.inflationMult = safeNum(s.inflationMult, 1.0, 1.0, 1e12);
    s.grudgeStacks = Math.floor(safeNum(s.grudgeStacks, 0, 0, 1e6));
    s.weaponTier = Math.floor(safeNum(s.weaponTier, 0, 0, 1e6));
    s.weaponQuality = Math.floor(safeNum(s.weaponQuality, 0, 0, 4));
    s.weaponPlus = Math.floor(safeNum(s.weaponPlus, 0, 0, 12));
    s.transcendStars = Math.floor(safeNum(s.transcendStars, 0, 0, 1e6));
    s.pity = safeNum(s.pity, 0, 0, 100);
    s.anvilCombo = Math.floor(safeNum(s.anvilCombo, 0, 0, 1e9));
    s.feverCharge = safeNum(s.feverCharge, 0, 0, 100);
    s.feverTimer = safeNum(s.feverTimer, 0, 0, 3600);
    s.mineLv = Math.floor(safeNum(s.mineLv, 1, 1, 1e9));
    s.vaultLv = Math.floor(safeNum(s.vaultLv, 1, 1, 1e9));
    s.towerFloor = Math.floor(safeNum(s.towerFloor, 0, 0, 1e9));
    s.ingredients = Math.floor(safeNum(s.ingredients, 30, 0, 1e9));
    s.rentFeverTimer = safeNum(s.rentFeverTimer, 0, 0, 300);
    s.estateVaultSec = safeNum(s.estateVaultSec, 0, 0, 3600);
    s.cookingBuffs = sanitizeNumMap(s.cookingBuffs, 86400);
    if (!Array.isArray(s.overtakenRivals)) s.overtakenRivals = [];
    if (!Array.isArray(s.claimedStories)) s.claimedStories = [];
    if (!Array.isArray(s.seenStories)) s.seenStories = [];
    if (!['mine', 'vault', 'tower'].includes(s.raidMode)) s.raidMode = 'mine';
    s.questStep = Math.floor(safeNum(s.questStep, 0, 0, 1e9));
    s.marketIdx = Math.floor(safeNum(s.marketIdx, 0, 0, 20));
    s.marketTimer = safeNum(s.marketTimer, 40, 1, 300);
    s.qKills = Math.floor(safeNum(s.qKills, 0, 0, 1e12));
    s.qBoss = Math.floor(safeNum(s.qBoss, 0, 0, 1e12));
    s.qEnhance = Math.floor(safeNum(s.qEnhance, 0, 0, 1e12));
    s.qBoxes = Math.floor(safeNum(s.qBoxes, 0, 0, 1e12));
    s.qPromote = Math.floor(safeNum(s.qPromote, 0, 0, 1e12));
    s.lastSavedAt = safeNum(s.lastSavedAt, Date.now(), 0, Date.now() + 86400000);

    if (!Array.isArray(s.unlockedSwords) || s.unlockedSwords.length === 0) s.unlockedSwords = [0];
    else {
      s.unlockedSwords = s.unlockedSwords.map(x => Math.floor(safeNum(x, 0, 0, 1e6))).filter((v, i, a) => a.indexOf(v) === i);
      if (!s.unlockedSwords.includes(s.weaponTier)) s.unlockedSwords.push(s.weaponTier);
    }
    if (!Array.isArray(s.discoveredArmorKeys) || s.discoveredArmorKeys.length === 0) {
      s.discoveredArmorKeys = ['helm_0', 'shoulder_0', 'chest_0', 'glove_0', 'boots_0', 'sub_0'];
    }
    const initArm = createInitialArmor();
    if (!s.equippedArmor || typeof s.equippedArmor !== 'object') s.equippedArmor = initArm;
    D.ARMOR_SLOTS.forEach(sm => {
      const it = s.equippedArmor[sm.slot];
      if (!it || typeof it !== 'object') {
        s.equippedArmor[sm.slot] = initArm[sm.slot];
      } else {
        it.tier = Math.floor(safeNum(it.tier, 0, 0, 15));
        it.plus = Math.floor(safeNum(it.plus, 0, 0, 1e12));
        it.dupeCount = Math.floor(safeNum(it.dupeCount, 0, 0, 1e12));
        it.prefMult = safeNum(it.prefMult, 1.0, 0.5, 10);
        if (!it.rarity) it.rarity = 'D';
        if (!it.prefix) it.prefix = '[남향집]';
      }
    });
    if (!Array.isArray(s.enchants) || s.enchants.length === 0) {
      s.enchants = def.enchants;
    } else {
      s.enchants = s.enchants.map((en, i) => (en && typeof en === 'object' && en.type) ? {
        type: en.type,
        grade: en.grade || 'B',
        val: safeNum(en.val, 10, 0, 1e6),
        locked: !!en.locked
      } : (def.enchants[i] || def.enchants[0]));
    }
    s.realEstates = sanitizeNumMap(s.realEstates, 1e7);
    s.companions = sanitizeNumMap(s.companions, 1e7);
    s.companionSkins = sanitizeNumMap(s.companionSkins, 2);
    s.companionAwaken = sanitizeNumMap(s.companionAwaken, 10000);
    s.pets = sanitizeNumMap(s.pets, 1e7);
    s.petAwaken = sanitizeNumMap(s.petAwaken, 10000);
    s.relics = sanitizeNumMap(s.relics, 1e7);
    s.landmarks = sanitizeNumMap(s.landmarks, 1e7);
    s.repeatQuestLv = sanitizeNumMap(s.repeatQuestLv, 1e7);
    if (!Array.isArray(s.equippedPets)) s.equippedPets = [];
    if (s.rankIdx === 15 && (s.rankTranscend || 0) > 0 && D.SOCIAL_RANKS.length > 16) {
      const extraRanks = D.SOCIAL_RANKS.length - 1 - 15;
      const moveUp = Math.min(extraRanks, s.rankTranscend);
      s.rankIdx += moveUp;
      s.rankTranscend -= moveUp;
    }
    return s;
  }

  function encodeSavePayload(stateObj) {
    const clean = sanitizeState(stateObj);
    const jsonStr = JSON.stringify(clean);
    const bytes = new TextEncoder().encode(jsonStr);
    let bin = '';
    for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  function decodeSavePayload(inputStr) {
    let raw = String(inputStr || '').trim();
    const hashIdx = raw.indexOf('#save=');
    if (hashIdx >= 0) raw = raw.slice(hashIdx + 6);
    const qIdx = raw.indexOf('save=');
    if (qIdx >= 0 && raw.startsWith('http')) raw = raw.slice(qIdx + 5).split('&')[0];
    if (raw.startsWith('WK7:')) raw = raw.slice(4);
    raw = raw.replace(/\s+/g, '');
    if (!raw) throw new Error('EMPTY_CODE');
    // Accept raw JSON paste directly too
    if (raw.startsWith('{')) return sanitizeState(JSON.parse(raw));
    const pad = raw.length % 4 === 0 ? '' : '='.repeat(4 - (raw.length % 4));
    const b64 = raw.replace(/-/g, '+').replace(/_/g, '/') + pad;
    const bin = atob(b64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    const jsonStr = new TextDecoder().decode(bytes);
    return sanitizeState(JSON.parse(jsonStr));
  }

  let S = defaultState();
  let loadedExistingSave = false;
  let restoredFromLinkMsg = '';

  // 1) Check #save=... URL hash first (1-tap KakaoTalk <-> Safari <-> Android transfer!)
  try {
    const h = String(location.hash || '');
    if (h.startsWith('#save=') && h.length > 16) {
      S = decodeSavePayload(h);
      loadedExistingSave = true;
      restoredFromLinkMsg = `✅ 이동 링크에서 제 ${S.stage}지구 세이브를 자동 복원했습니다!`;
      try {
        const ser = JSON.stringify(S);
        localStorage.setItem(SAVE_KEY, ser);
        localStorage.setItem(BACKUP_SAVE_KEY, ser);
      } catch (_) {}
      try {
        if (history && history.replaceState) {
          history.replaceState(null, document.title, location.pathname + location.search);
        }
      } catch (_) {}
    }
  } catch (_) {}

  // 2) Otherwise load from primary / backup / legacy localStorage with full auto-repair
  if (!loadedExistingSave) {
    const candidates = [SAVE_KEY, BACKUP_SAVE_KEY, LEGACY_SAVE_KEY];
    for (let ci = 0; ci < candidates.length; ci++) {
      try {
        const raw = localStorage.getItem(candidates[ci]);
        if (!raw) continue;
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') {
          S = sanitizeState(parsed);
          loadedExistingSave = true;
          break;
        }
      } catch (_) {}
    }
  }

  // Dedicated auto-mode preference store (always persists immediately & survives rapid reloads / tab switches)
  try {
    const autoRaw = localStorage.getItem(AUTO_PREFS_KEY);
    if (autoRaw) {
      const parsedAuto = JSON.parse(autoRaw);
      AUTO_FLAG_KEYS.forEach(k => {
        if (typeof parsedAuto[k] === 'boolean') S[k] = parsedAuto[k];
      });
    }
  } catch (_) {}

  let isHardResetting = false;
  function saveStateNow() {
    if (isHardResetting) return;
    S.lastSavedAt = Date.now();
    // Clamp critical live values before serializing so Infinity NEVER becomes null in JSON!
    if (!isFinite(S.cash) || S.cash < 0) S.cash = 1e300;
    else if (S.cash > 1e300) S.cash = 1e300;
    if (!isFinite(S.stones) || S.stones < 0) S.stones = 1e300;
    else if (S.stones > 1e300) S.stones = 1e300;
    if (!isFinite(S.inflationMult) || S.inflationMult < 1) S.inflationMult = 1.0;
    else if (S.inflationMult > 1e12) S.inflationMult = 1e12;
    try {
      const ser = JSON.stringify(S);
      localStorage.setItem(SAVE_KEY, ser);
      if ((S.maxStage || 1) >= 2 || (S.cash || 0) > 0 || (S.rankIdx || 0) > 0) {
        localStorage.setItem(BACKUP_SAVE_KEY, ser);
      }
    } catch (_) {}
    try {
      const prefs = {};
      AUTO_FLAG_KEYS.forEach(k => { prefs[k] = !!S[k]; });
      localStorage.setItem(AUTO_PREFS_KEY, JSON.stringify(prefs));
    } catch (_) {}
  }

  const UNITS = ['', '만', '억', '조', '경', '해', '자', '양', '구', '간', '정', '재', '극'];
  function getCompactUnit(u) {
    if (u < UNITS.length) return UNITS[u];
    // Beyond 극 (10^48): compact 1~2 letter Idle RPG suffixes (A=10^52, B=10^56 ... Z, AA, AB...) so numbers stay <= 6 chars!
    let idx = u - UNITS.length; // 0 -> A, 25 -> Z, 26 -> AA
    if (idx < 26) return String.fromCharCode(65 + idx);
    idx -= 26;
    const first = Math.floor(idx / 26);
    const second = idx % 26;
    return String.fromCharCode(65 + (first % 26)) + String.fromCharCode(65 + second);
  }
  function fmtKR(n, suffix = '원') {
    if (!isFinite(n) || n < 0) n = 0;
    if (n < 10000) return Math.floor(n).toLocaleString() + suffix;
    const u = Math.floor(Math.log10(n) / 4);
    const val = n / Math.pow(10, u * 4);
    const str = val >= 100 ? Math.floor(val).toString() : val.toFixed(val >= 10 ? 1 : 2);
    return str + getCompactUnit(u) + suffix;
  }
  function fmtNum(n) {
    if (!isFinite(n) || n < 0) n = 0;
    if (n < 10000) return n >= 100 ? Math.floor(n).toLocaleString() : (Number.isInteger(n) ? n.toString() : n.toFixed(1));
    return fmtKR(n, '');
  }

  function getRarityObj(id) {
    return D.ARMOR_RARITIES.find(r => r.id === id) || D.ARMOR_RARITIES[0];
  }
  const WEAPON_QUALITIES = [
    { id: 0, label: '일반',        prefix: '',           atkMult: 1.00, costMult: 1.00, gleam: 0, color: '#ffffff', glow: '' },
    { id: 1, label: '단련된',      prefix: '단련된 ',     atkMult: 1.45, costMult: 1.28, gleam: 0, color: '#e2e8f0', glow: '' },
    { id: 2, label: '강력한',      prefix: '강력한 ',     atkMult: 2.15, costMult: 1.65, gleam: 1, color: '#fde68a', glow: '#f59e0b' },
    { id: 3, label: '예리한',      prefix: '예리한 ',     atkMult: 3.30, costMult: 2.15, gleam: 2, color: '#7dd3fc', glow: '#38bdf8' },
    { id: 4, label: '예리한 [극]', prefix: '예리한 [극] ', atkMult: 5.20, costMult: 2.85, gleam: 3, color: '#fef08a', glow: '#facc15' }
  ];
  function getWeaponQualityMeta(qual) {
    return WEAPON_QUALITIES[Math.max(0, Math.min(WEAPON_QUALITIES.length - 1, qual || 0))];
  }
  function drawStar4(ctx, cx, cy, rOuter, rInner, rot) {
    ctx.beginPath();
    for (let i = 0; i < 8; i++) {
      const a = rot + (i * Math.PI) / 4;
      const r = (i % 2 === 0) ? rOuter : rInner;
      const px = cx + Math.cos(a) * r;
      const py = cy + Math.sin(a) * r;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
  }
  function drawBladeSparkles(ctx, ox, oy, wSz, qualLv, t) {
    const stg = getWeaponQualityMeta(qualLv);
    if (stg.gleam <= 0) return;
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    // Sweeping light sheen riding up the diagonal blade (from hilt 0.34,0.66 to tip 0.86,0.14)
    if (stg.gleam >= 2) {
      const sweep = (t * (stg.gleam >= 3 ? 1.4 : 1.0)) % 1;
      const sx = ox + wSz * (0.34 + sweep * 0.52);
      const sy = oy + wSz * (0.66 - sweep * 0.52);
      const rad = wSz * (stg.gleam >= 3 ? 0.22 : 0.16);
      const g = ctx.createRadialGradient(sx, sy, 1, sx, sy, rad);
      g.addColorStop(0, 'rgba(255,255,255,0.92)');
      g.addColorStop(0.45, stg.gleam >= 3 ? 'rgba(253,224,71,0.55)' : 'rgba(125,211,252,0.55)');
      g.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(sx, sy, rad, 0, Math.PI * 2); ctx.fill();
    }
    // Twinkling 4-point anime starlight glints along blade
    const count = stg.gleam >= 3 ? 6 : (stg.gleam === 2 ? 4 : 2);
    for (let i = 0; i < count; i++) {
      const frac = 0.38 + (i / Math.max(1, count - 1)) * 0.48;
      const jitter = Math.sin(t * 2.5 + i * 2.1) * 0.04;
      const px = ox + wSz * (frac + jitter);
      const py = oy + wSz * (1.0 - frac + jitter);
      const pulse = 0.25 + 0.75 * Math.pow(Math.max(0, Math.sin(t * (4.2 + i * 0.7) + i * 1.7)), 2);
      const rOut = wSz * (stg.gleam >= 3 ? 0.115 : (stg.gleam === 2 ? 0.095 : 0.068)) * pulse;
      if (rOut < 1.2) continue;
      ctx.globalAlpha = 0.45 + 0.55 * pulse;
      ctx.fillStyle = (i % 2 === 0) ? '#ffffff' : stg.color;
      drawStar4(ctx, px, py, rOut, rOut * 0.24, t * 0.9 + i);
    }
    ctx.restore();
  }
  function getArmorPlusCost(tier, plus) {
    return Math.max(5, Math.floor((8 + tier * 12) * (1 + plus * 0.40 + Math.pow(plus, 1.65) * 0.15)));
  }
  function sumArmorRangeCost(tier, fromPlus, count) {
    if (count <= 0) return 0;
    if (count <= 120) {
      let s = 0;
      for (let i = 0; i < count; i++) s += getArmorPlusCost(tier, fromPlus + i);
      return s;
    }
    const bins = 16, step = count / bins;
    let s = 0;
    for (let i = 0; i < bins; i++) s += getArmorPlusCost(tier, fromPlus + (i + 0.5) * step) * step;
    return Math.floor(s);
  }
  function calcMaxArmorPlus(tier, curPlus, budget) {
    const first = getArmorPlusCost(tier, curPlus);
    if (!isFinite(budget) || budget < first) return { count: 0, cost: first };
    let lo = 1, hi = 1;
    while (hi < 1e14 && sumArmorRangeCost(tier, curPlus, hi) <= budget) hi *= 2;
    while (lo < hi) {
      const mid = Math.floor((lo + hi + 1) / 2);
      if (sumArmorRangeCost(tier, curPlus, mid) <= budget) lo = mid;
      else hi = mid - 1;
    }
    return { count: lo, cost: sumArmorRangeCost(tier, curPlus, lo) };
  }
  function previewEvenArmorUpgrade(budget) {
    const slots = D.ARMOR_SLOTS.map(sm => ({ slot: sm.slot, tier: S.equippedArmor[sm.slot].tier, plus: S.equippedArmor[sm.slot].plus }));
    const minP = Math.min(...slots.map(s => s.plus));
    const costForTarget = (tgt) => slots.reduce((acc, s) => acc + (tgt > s.plus ? sumArmorRangeCost(s.tier, s.plus, tgt - s.plus) : 0), 0);
    if (!isFinite(budget) || costForTarget(minP + 1) > budget) return { targetPlus: minP, totalLevels: 0, totalCost: costForTarget(minP + 1) };
    let lo = minP + 1, hi = minP + 2;
    while (hi - minP < 1e14 && costForTarget(hi) <= budget) hi = minP + (hi - minP) * 2;
    while (lo < hi) {
      const mid = Math.floor((lo + hi + 1) / 2);
      if (costForTarget(mid) <= budget) lo = mid;
      else hi = mid - 1;
    }
    const totalLevels = slots.reduce((acc, s) => acc + Math.max(0, lo - s.plus), 0);
    return { targetPlus: lo, totalLevels, totalCost: costForTarget(lo) };
  }
  function previewStoneAlchemy(budget) {
    let n = S.stoneAlchemyCount || 0, steps = 0, cost = 0;
    const unitCost = idx => Math.floor(800 * Math.pow(1.30, idx));
    while (steps < 500) {
      const next = unitCost(n + steps);
      if (!isFinite(next) || cost + next > budget) break;
      cost += next;
      steps++;
    }
    return { steps, cost: steps > 0 ? cost : unitCost(n), ptsGain: steps * 15, nextCost: unitCost(n) };
  }
  function getStageBaseHp(stg) {
    const s = Math.max(1, Math.floor(stg || 1));
    // V11.3.0 Reinforced 8-Segment HP Curve (Stage 1..10,500+) + 25 Waves/District:
    // Substantially beefier mobs & bosses so every district feels meaningful and upgrades pay off!
    if (s <= 12)   return 580.0 * Math.pow(1.52, s - 1);
    const h12      = 580.0 * Math.pow(1.52, 11);
    if (s <= 40)   return h12 * Math.pow(1.38, s - 12);
    const h40      = h12 * Math.pow(1.38, 28);
    if (s <= 100)  return h40 * Math.pow(1.20, s - 40);
    const h100     = h40 * Math.pow(1.20, 60);
    if (s <= 350)  return h100 * Math.pow(1.078, s - 100);
    const h350     = h100 * Math.pow(1.078, 250);
    if (s <= 1000) return h350 * Math.pow(1.0285, s - 350);
    const h1000    = h350 * Math.pow(1.0285, 650);
    if (s <= 1600) return h1000 * Math.pow(1.0190, s - 1000);
    const h1600    = h1000 * Math.pow(1.0190, 600);
    if (s <= 3000) return h1600 * Math.pow(1.0100, s - 1600);
    const h3000    = h1600 * Math.pow(1.0100, 1400);
    return Math.min(1e180, h3000 * Math.pow(1.0088, s - 3000));
  }

  function getCurrentQuest() {
    const step = S.questStep || 0;
    const kind = step % 5;
    const cycle = Math.floor(step / 5) + 1;
    if (kind === 0) {
      const targetStage = cycle * 4;
      return { title: `제 ${targetStage}지구 돌파`, cur: S.maxStage, max: targetStage, rewardTxt: `💎${fmtNum(15 * cycle * cycle)} + 📦3`, claim() { S.stones += 15 * cycle * cycle; S.boxes += 3; } };
    } else if (kind === 1) {
      const targetBoxes = cycle * 12;
      return { title: `택배 상자 누적 ${targetBoxes}회 개봉`, cur: S.boxesOpened, max: targetBoxes, rewardTxt: `📦+${3 + cycle}상자`, claim() { S.boxes += 3 + cycle; } };
    } else if (kind === 2) {
      const targetTier = Math.min(24, cycle + 1);
      return { title: `집행검 T${targetTier} 진화 달성`, cur: S.weaponTier + 1, max: targetTier, rewardTxt: `🎫토벌권+1 · 💎${fmtNum(30 * cycle * cycle)}`, claim() { S.tickets = Math.min(12, S.tickets + 1); S.stones += 30 * cycle * cycle; } };
    } else if (kind === 3) {
      const targetTower = cycle * 2;
      return { title: `지하감옥 무한의 탑 ${targetTower}층 등반`, cur: S.towerFloor, max: targetTower, rewardTxt: `🏅가점석 +${2 + cycle}`, claim() { S.relicPts += 2 + cycle; } };
    }
    const targetRankSteps = cycle * 6;
    const curSteps = S.rankIdx * 10 + S.rankStep + (S.rankTranscend || 0) * 160;
    return { title: `신분 계급 누적 ${targetRankSteps}호봉 달성`, cur: curSteps, max: targetRankSteps, rewardTxt: `📦+5 · 🎫토벌권+1`, claim() { S.boxes += 5; S.tickets = Math.min(12, S.tickets + 1); } };
  }

  function getCompMaxAwaken(lv) { return Math.floor((lv || 0) / 50); }
  function getCompAwakenCost(curAw) { return 10 + (curAw || 0) * 10; }
  function getPetMaxAwaken(lv) { return Math.floor((lv || 0) / 25); }
  function getPetAwakenCost(curAw) { return 10 + (curAw || 0) * 10; }

  function awakenAllEligible(mode = 'both', silent = false) {
    if (!S.companionAwaken) S.companionAwaken = {};
    if (!S.petAwaken) S.petAwaken = {};
    let compDone = 0, petDone = 0, spent = 0, guard = 0;
    let progressed = true;
    while (progressed && guard < 80) {
      progressed = false;
      guard++;
      if (mode === 'both' || mode === 'companions') {
        D.COMPANIONS.forEach(c => {
          const lv = S.companions[c.id] || 0;
          const curAw = S.companionAwaken[c.id] || 0;
          const maxAw = getCompMaxAwaken(lv);
          const cost = getCompAwakenCost(curAw);
          if (curAw < maxAw && (S.relicPts || 0) >= cost) {
            S.relicPts -= cost;
            S.companionAwaken[c.id] = curAw + 1;
            compDone++; spent += cost; progressed = true;
          }
        });
      }
      if (mode === 'both' || mode === 'pets') {
        (D.PETS || []).forEach(p => {
          const lv = (S.pets && S.pets[p.id]) || 0;
          const curAw = S.petAwaken[p.id] || 0;
          const maxAw = getPetMaxAwaken(lv);
          const cost = getPetAwakenCost(curAw);
          if (curAw < maxAw && (S.relicPts || 0) >= cost) {
            S.relicPts -= cost;
            S.petAwaken[p.id] = curAw + 1;
            petDone++; spent += cost; progressed = true;
          }
        });
      }
    }
    if (compDone > 0 || petDone > 0) {
      saveStateNow();
      if (!silent) {
        sound.playSfx('anvil_god3');
        const parts = [];
        if (compDone > 0) parts.push(`용병 +${compDone}회`);
        if (petDone > 0) parts.push(`펫 +${petDone}회`);
        showToast(`🌟 일괄 각성 완료! (${parts.join(' · ')} · 🏅-${fmtNum(spent)})`);
      }
    }
    return { compDone, petDone, spent };
  }

  function getStats() {
    const mkt = D.MARKET_CYCLES[S.marketIdx % D.MARKET_CYCLES.length];
    const ench = { atkPct: 0, critChance: 0, critDmg: 0, cashPct: 0, stonePct: 0, bossDmg: 0 };
    S.enchants.forEach(e => { if (e && ench[e.type] !== undefined) ench[e.type] += e.val; });

    const relLv = id => S.relics[id] || 0;
    const lmLv  = id => (S.landmarks && S.landmarks[id]) || 0;
    const reLv  = id => S.realEstates[id] || 0;
    const compLv = id => S.companions[id] || 0;
    const compAw = id => (S.companionAwaken && S.companionAwaken[id]) || 0;
    const petLv = id => (S.pets && S.pets[id]) || 0;
    const petAw = id => (S.petAwaken && S.petAwaken[id]) || 0;

    let totalCompAw = 0, totalPetAw = 0;
    D.COMPANIONS.forEach(c => { totalCompAw += compAw(c.id); });

    // Aggregate all 10 SD Companion Pets stackable passive buffs (multiplied by Pet Awakening!)
    let petAtkPct = 0, petCashPct = 0, petStonePct = 0, petCritChance = 0, petCritDmg = 0;
    let petAtkSpeedPct = 0, petBossDmgPct = 0, petBoxDrop = 0;
    (D.PETS || []).forEach(p => {
      const lv = petLv(p.id);
      if (lv <= 0) return;
      const aw = petAw(p.id);
      totalPetAw += aw;
      const val = lv * p.perLv * (1 + aw * 1.0);
      if (p.buffType === 'atkPct') petAtkPct += val;
      else if (p.buffType === 'cashPct') petCashPct += val;
      else if (p.buffType === 'stonePct') petStonePct += val;
      else if (p.buffType === 'critChance') petCritChance += val;
      else if (p.buffType === 'critDmg') petCritDmg += val;
      else if (p.buffType === 'atkSpeed') petAtkSpeedPct += val;
      else if (p.buffType === 'bossDmg') petBossDmgPct += val;
      else if (p.buffType === 'boxDrop') petBoxDrop += val;
      else if (p.buffType === 'allCashStone') { petCashPct += val; petStonePct += val; }
      else if (p.buffType === 'allAtkMult') { petAtkPct += val; petCritDmg += val * 0.6; }
    });
    const compAwakAtkMult = 1 + totalCompAw * 0.22;
    const petAwakAtkMult = 1 + totalPetAw * 0.18;
    const awakEconMult = 1 + (totalCompAw + totalPetAw) * 0.08;

    const totalSubCount = (S.rebirthCount || 0) + (S.claimedDistrictLots || 0);
    const subAtkMult = 1 + totalSubCount * 0.16 + Math.pow(totalSubCount, 1.12) * 0.04;
    const subCashMult = 1 + totalSubCount * 0.12;
    const subStoneMult = 1 + totalSubCount * 0.14;
    const lmAtkMult = (1 + lmLv('lm_skip') * 0.15) * (1 + lmLv('lm_skyline') * 0.22);
    const lmCashMult = 1 + lmLv('lm_finance') * 0.18;
    const lmStoneMult = (1 + lmLv('lm_finance') * 0.16) * (1 + lmLv('lm_forge') * 0.18);
    const lmCostDisc = Math.max(0.25, Math.pow(0.92, Math.min(50, lmLv('lm_forge'))));

    let minArmorTier = 15, weakestSlot = 'helm', armorAtkRaw = 0, armorCapRaw = 0, totalArmorPlus = 0;
    let creditScore = 350 + (S.discoveredArmorKeys ? S.discoveredArmorKeys.length : 6) * 8
      + relLv('rel_credit') * 40 + (S.towerFloor || 0) * 15 + reLv('re_8') * 15 + compLv('al_9') * 12;

    D.ARMOR_SLOTS.forEach(slotMeta => {
      const item = S.equippedArmor[slotMeta.slot];
      const isUnequipped = !!(S.unequippedArmor && S.unequippedArmor[slotMeta.slot]);
      if (!item || isUnequipped) {
        if (-1 < minArmorTier) { minArmorTier = -1; weakestSlot = slotMeta.slot; }
        return;
      }
      if (item.tier < minArmorTier) { minArmorTier = item.tier; weakestSlot = slotMeta.slot; }
      const rar = getRarityObj(item.rarity);
      totalArmorPlus += (item.plus || 0);
      const plusTerm = 1 + Math.min(150, item.plus || 0) * 0.04 + Math.sqrt(Math.max(0, (item.plus || 0) - 150)) * 0.20;
      const piecePower = Math.pow(1.14, item.tier) * rar.mult * (item.prefMult || 1.0) * plusTerm;
      armorAtkRaw += piecePower;
      armorCapRaw += Math.pow(piecePower, 0.40) * 0.15;
      creditScore += item.tier * 14 + Math.min(2000, (item.plus || 0) * 3);
    });

    const avgArmorPlus = Math.floor(totalArmorPlus / D.ARMOR_SLOTS.length);
    const armorPolishMult = 1 + Math.min(200, avgArmorPlus) * 0.008;
    const setResonanceMult = 1.0
      + (minArmorTier >= 3 ? 0.20 : 0)
      + (minArmorTier >= 7 ? 0.40 : 0)
      + (minArmorTier >= 11 ? 0.60 : 0)
      + (minArmorTier >= 15 ? 0.80 : 0);
    if (minArmorTier >= 3) creditScore += (minArmorTier + 1) * 18;

    const armorAtkMult = (1 + armorAtkRaw * 0.18) * (1 + compLv('al_6') * 0.04) * setResonanceMult * armorPolishMult;
    const armorCapitalMult = (1 + Math.pow(armorCapRaw, 0.70)) * setResonanceMult * (1 + Math.min(200, avgArmorPlus) * 0.005);

    const rankObj = D.getSocialRank(S.rankIdx);
    const rankAwakAtkMult = 1 + (rankObj.awakening || 0) * 0.80;
    const rankAwakCashMult = 1 + (rankObj.awakening || 0) * 0.80;
    const wData = D.getWeaponData(S.weaponTier);
    const qualMeta = getWeaponQualityMeta(S.weaponQuality);
    // V9.0.0 + V11.3.0: World-spanning Culinary Buffs + Menu R&D (레시피 개발 레벨!)
    const cb = S.cookingBuffs || {};
    const rlv = S.recipeLv || {};
    const recMult = (id) => 1 + (rlv[id] || 0) * 0.25;
    const totalRecipeDevLv = Object.values(rlv).reduce((a, b) => a + (b || 0), 0);
    const gourmetPassiveMult = 1 + totalRecipeDevLv * 0.05; // Permanent passive ATK + Rent per R&D Lv!
    const activeCookList = (D.COOKING_RECIPES || []).filter(r => (cb[r.id] || 0) > 0);
    const cookAtkMult = ((cb.cook_gimbap || 0) > 0 ? (1 + 0.35 * recMult('cook_gimbap')) : 1.0)
      * ((cb.cook_michelin || 0) > 0 ? (1 + 0.55 * recMult('cook_michelin')) : 1.0)
      * ((cb.cook_ambrosia || 0) > 0 ? (1 + 0.80 * recMult('cook_ambrosia')) : 1.0)
      * gourmetPassiveMult;
    const cookCashMult = ((cb.cook_ramen || 0) > 0 ? (1 + 0.45 * recMult('cook_ramen')) : 1.0)
      * ((cb.cook_michelin || 0) > 0 ? (1 + 0.55 * recMult('cook_michelin')) : 1.0)
      * gourmetPassiveMult;
    const cookBossCritAdd = ((cb.cook_chicken || 0) > 0 ? Math.round(60 * recMult('cook_chicken')) : 0)
      + ((cb.cook_ambrosia || 0) > 0 ? Math.round(90 * recMult('cook_ambrosia')) : 0);
    const cookCeilingAdd = (cb.cook_omakase || 0) > 0 ? Math.min(25, Math.round(10 * recMult('cook_omakase'))) : 0;
    const cookStoneMult = ((cb.cook_omakase || 0) > 0 ? (1 + 0.40 * recMult('cook_omakase')) : 1.0)
      * ((cb.cook_ambrosia || 0) > 0 ? (1 + 0.60 * recMult('cook_ambrosia')) : 1.0);
    const rentFeverMult = (S.rentFeverTimer || 0) > 0 ? 2.5 : 1.0;

    // V9.0.0: Lower Weapon Collection Passive Synergy (every unlocked sword grants permanent ATK + Rent + Crit!)
    const unlockedCnt = Math.max(1, (S.unlockedSwords || [0]).length);
    const weaponCollAtkPct = (unlockedCnt - 1) * 10;
    const weaponCollCashPct = (unlockedCnt - 1) * 6;
    const weaponCollCritPct = Math.min(15, Number(((unlockedCnt - 1) * 0.5).toFixed(1)));

    // Grounded weapon baseAtk curve (Monte Carlo V10.0.0 verified)
    const wBaseAtk = Math.floor(16 * Math.pow(1.175, Math.min(100, S.weaponTier)) * Math.pow(1.088, Math.max(0, S.weaponTier - 100)));
    const rankBaseAtkMult = Math.pow(1.065, Math.min(120, S.rankIdx)) * Math.pow(1.045, Math.max(0, S.rankIdx - 120)) * (1 + (S.rankStep - 1) * 0.04) * (1 + (S.rankTranscend || 0) * 0.65);
    const atk = Math.min(1e180, Math.floor(
      wBaseAtk
      * (1 + (S.transcendStars || 0) * 0.55)
      * Math.pow(1.07, S.weaponPlus)
      * qualMeta.atkMult
      * (1 + weaponCollAtkPct / 100)
      * armorAtkMult
      * (1 + reLv('re_10') * 0.08 + reLv('re_14') * 0.12)
      * (1 + compLv('al_10') * 0.08 + compLv('al_4') * 0.03)
      * (1 + relLv('rel_padding') * 0.25)
      * subAtkMult
      * lmAtkMult
      * (1 + (S.towerFloor || 0) * 0.05)
      * rankBaseAtkMult
      * rankAwakAtkMult
      * compAwakAtkMult
      * petAwakAtkMult
      * (1 + ench.atkPct / 100)
      * (1 + petAtkPct / 100)
      * cookAtkMult
    ));
    const critChance = Math.min(95, Number((12 + ench.critChance + compLv('al_7') * 1.5 + petCritChance + weaponCollCritPct).toFixed(1)));
    const critDmg = Math.round(200 + ench.critDmg + compLv('al_8') * 18 + petCritDmg + totalPetAw * 18 + S.grudgeStacks * 12 + cookBossCritAdd);
    const atkMin = Math.max(1, Math.floor(atk * 0.90));
    const atkMax = Math.max(2, Math.floor(atk * 1.15));
    const critMin = Math.max(2, Math.floor(atkMin * (critDmg / 100)));
    const critMax = Math.max(3, Math.floor(atkMax * (critDmg / 100)));

    const rankTransCashMult = (1 + (S.rankTranscend || 0) * 0.60) * rankAwakCashMult;
    const capitalMult = (1 + relLv('rel_passbook') * 0.25) * (1 + compLv('al_3') * 0.05) * (1 + ench.cashPct / 100) * (1 + petCashPct / 100) * (1 + weaponCollCashPct / 100) * armorCapitalMult * subCashMult * lmCashMult * rankTransCashMult * awakEconMult * mkt.cashM * cookCashMult * rentFeverMult * 1.20;
    const stoneMult = (1 + relLv('rel_stone') * 0.25 + reLv('re_12') * 0.08) * (1 + compLv('al_5') * 0.05) * (1 + ench.stonePct / 100) * (1 + petStonePct / 100) * subStoneMult * lmStoneMult * awakEconMult * mkt.stoneM * cookStoneMult * 1.25;
    const costDiscount = Math.max(0.25, (1 - Math.min(13, relLv('rel_rate')) * 0.05) * mkt.costM);

    // Grounded Korean-unit economy (Monte Carlo V10.0.0 verified across 1..10,000+ stages!)
    const baseCashPerSec = (14 + S.rankIdx * 12) * Math.pow(1.0095, Math.min(1600, Math.max(0, S.maxStage - 1))) * Math.pow(1.0042, Math.max(0, S.maxStage - 1600));
    const baseStonePerSec = 0.55 + S.maxStage * 0.08 + S.rankIdx * 0.20;
    let cashPerSec = baseCashPerSec, stonePerSec = baseStonePerSec;
    D.REAL_ESTATES.forEach(re => {
      const lv = reLv(re.id);
      if (lv > 0) {
        cashPerSec += re.cashPerSec * lv * (1 + Math.floor(lv / 10) * 0.20);
        stonePerSec += re.stonePerSec * lv * (1 + Math.floor(lv / 10) * 0.18);
      }
    });
    cashPerSec = Math.min(1e180, cashPerSec * capitalMult);
    stonePerSec = Math.min(1e180, stonePerSec * stoneMult);

    const atStep10 = S.rankStep >= 10;
    const isCeilingGate = atStep10 && !!rankObj.ceiling;
    // 120 full ranks (1,200 steps) before 1차 각성: Korea (1..40) -> World (41..80) -> Cosmos (81..120)!
    const promoteBase = 320 * Math.pow(1.80, Math.min(40, S.rankIdx))
      * Math.pow(1.42, Math.min(40, Math.max(0, S.rankIdx - 40)))
      * Math.pow(1.40, Math.max(0, S.rankIdx - 80));
    const promoteCost = Math.min(1e180, Math.floor(promoteBase * Math.pow(1.14, S.rankStep - 1) * S.inflationMult));

    let ceilingPassRate = 100, ceilingName = '';
    if (isCeilingGate) {
      const cMeta = rankObj.ceiling || { name: '초월 유리천장: 반포 프라이빗 가문 심사', baseRate: 1.2, jump: 1.08 };
      ceilingName = cMeta.name;
      const creditBonus = Math.max(0, (creditScore - 350) * 0.014);
      ceilingPassRate = Math.min(95, Number((cMeta.baseRate + creditBonus + S.grudgeStacks * 2.2 + relLv('rel_hammer') * 1.8 + cookCeilingAdd + (mkt.id === 'rally' ? 8.0 : 0)).toFixed(1)));
    }

    const boxDropChance = Math.min(85, (16 + compLv('al_1') * 1.5 + relLv('rel_box') * 2.5 + petBoxDrop) * mkt.boxM);
    const autoAnvilSpeed = (1 + reLv('re_6') * 0.06) * (S.feverTimer > 0 ? 1.8 : 1.0);
    const successRate = Math.min(100, Math.round(Math.max(35, 96 - S.weaponPlus * 4.5) + relLv('rel_anvil') * 2.2 + mkt.anvilAdd));

    let rawStoneCost = (6 + S.weaponTier * 4 + S.weaponPlus * 3) * Math.pow(1.155, Math.min(96, S.weaponTier)) * Math.pow(1.105, Math.max(0, S.weaponTier - 96)) * qualMeta.costMult * lmCostDisc;
    if (S.weaponPlus >= 12) rawStoneCost *= 2.2;
    else if (S.weaponPlus >= 10) rawStoneCost *= 1.32;
    if (S.feverTimer > 0) rawStoneCost *= 0.75;

    const activeHeroSkin = (typeof S.selectedHeroSkin === 'number' && S.selectedHeroSkin >= 0 && S.selectedHeroSkin < 48)
      ? S.selectedHeroSkin : rankObj.skin;
    const activeWeaponSkin = (typeof S.selectedWeaponSkin === 'number' && S.selectedWeaponSkin >= 0)
      ? S.selectedWeaponSkin : S.weaponTier;

    return {
      atk, atkMin, atkMax, critChance, critDmg, critMin, critMax,
      petAtkSpeedMult: 1 + Math.min(2.0, petAtkSpeedPct / 100),
      activeHeroSkin, activeWeaponSkin,
      laborEff: rankObj.laborEff, capitalMult, stoneMult, costDiscount,
      cashPerSec, stonePerSec, rankObj, creditScore: Math.floor(creditScore),
      atStep10, isCeilingGate, promoteCost, ceilingPassRate, ceilingName,
      boxDropChance, autoAnvilSpeed, successRate, enhanceStoneCost: Math.max(3, Math.floor(rawStoneCost)),
      minArmorTier, weakestSlot, setResonanceMult, avgArmorPlus, armorPolishMult, armorAtkMult, armorCapitalMult, mkt,
      bossDmgPct: ench.bossDmg + compLv('al_4') * 12 + lmLv('lm_skyline') * 25 + petBossDmgPct + cookBossCritAdd, wData,
      activeCookList, cookAtkMult, cookCashMult, cookBossCritAdd, cookCeilingAdd, cookStoneMult, rentFeverMult,
      weaponCollAtkPct, weaponCollCashPct, weaponCollCritPct,
      totalSubCount, subAtkMult, subCashMult, lmAtkMult, lmCashMult, lmStoneMult,
      lmSkipLv: lmLv('lm_skip'), lmForgeLv: lmLv('lm_forge'),
      totalCompAw, totalPetAw, compAwakAtkMult, petAwakAtkMult,
      feverDur: 15.0 + lmLv('lm_forge') * 1.5
    };
  }

  let toastTimer = null;
  function showToast(msg) {
    const bar = document.getElementById('toast-banner');
    const txt = document.getElementById('dos-log-text');
    if (txt) txt.textContent = msg;
    else if (bar) bar.textContent = msg;
    if (bar) {
      bar.classList.remove('flash');
      void bar.offsetWidth;
      bar.classList.add('flash');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => bar.classList.remove('flash'), 420);
    }
  }

  function checkOfflineRewards() {
    const now = Date.now();
    const elapsedSec = Math.min(86400, Math.floor((now - (S.lastSavedAt || now)) / 1000));
    S.lastSavedAt = now;
    if (elapsedSec < 45) return;
    const st = getStats();
    const earnedCash = Math.floor(st.cashPerSec * elapsedSec * 0.85);
    const earnedStones = Math.floor(st.stonePerSec * elapsedSec * 0.85);
    const earnedBoxes = Math.max(1, Math.floor(elapsedSec / 95));
    const earnedTickets = Math.floor(elapsedSec / 900);
    if (earnedCash <= 0 && earnedStones <= 0) return;

    S.cash += earnedCash; S.stones += earnedStones; S.boxes += earnedBoxes;
    S.tickets = Math.min(12, (S.tickets || 0) + earnedTickets);
    document.getElementById('offline-body').innerHTML = `
      <div style="font-size:12px;color:#cbd5e1;margin-bottom:8px;">부재중 방치 시간: <strong style="color:#ffd166;">${Math.floor(elapsedSec / 60)}분 ${elapsedSec % 60}초</strong></div>
      <div style="background:#090e1a;border:1px solid #28385c;border-radius:8px;padding:10px;font-size:12px;line-height:1.7;">
        <div>💰 자동 수금 월세: <strong style="color:#ffd166;">+${fmtKR(earnedCash)}</strong></div>
        <div>💎 자동 채굴 강화석: <strong style="color:#38bdf8;">+${fmtNum(earnedStones)}개</strong></div>
        <div>📦 새벽배송 택배상자: <strong style="color:#c084fc;">+${earnedBoxes}개</strong></div>
        <div>🎫 충전된 지하감옥 토벌권: <strong style="color:#fb923c;">+${earnedTickets}장</strong></div>
      </div>`;
    document.getElementById('offline-modal').classList.add('open');
  }

  function tryPromote() {
    const st = getStats();
    if (S.cash < st.promoteCost) { showToast('💰 심사 예치금이 부족합니다!'); return; }
    S.cash -= st.promoteCost;
    if (!st.atStep10) {
      S.rankStep++;
      S.qPromote = (S.qPromote || 0) + 1;
      sound.playSfx('deed_stamp');
      showToast(`📈 주거 호봉 상승! [${st.rankObj.title} ${S.rankStep}/10호봉]`);
      updateHUD(); return;
    }
    if (!st.isCeilingGate) {
      S.rankStep = 1;
      S.rankIdx++;
      S.qPromote = (S.qPromote || 0) + 1;
      const nextR = D.getSocialRank(S.rankIdx);
      sound.playSfx('anvil_great2');
      showToast(`🎉 신분 계급 승격! [계급 ${S.rankIdx + 1}: ${nextR.title}] 입성!`);
      checkStoryUnlockPopup();
      shakeAmount = 6; updateHUD(); renderActiveTab(); return;
    }
    if (Math.random() * 100 < st.ceilingPassRate) {
      sound.playSfx('glass_shatter');
      S.rankStep = 1; S.inflationMult = 1.0;
      S.grudgeStacks = Math.floor(S.grudgeStacks * 0.35);
      const breakRelicBonus = 10 + Math.min(200, S.rankIdx * 2);
      S.relicPts = (S.relicPts || 0) + breakRelicBonus;
      S.rankIdx++;
      S.qPromote = (S.qPromote || 0) + 1;
      const nextR = D.getSocialRank(S.rankIdx);
      if (nextR.awakening > 0 && nextR.rankInCycle === 1) {
        showToast(`🌟 [${nextR.awakening}차 각성] 돌입!! ${nextR.shortTitle}부터 초월 승급! (🏅+${breakRelicBonus})`);
      } else {
        showToast(`💥 유리천장 파쇄!! [${nextR.awakening > 0 ? (nextR.awakening + '차 각성 ') : ''}${nextR.rankInCycle}급: ${nextR.shortTitle}] 등극! (🏅+${breakRelicBonus})`);
      }
      checkStoryUnlockPopup();
      shakeAmount = 11;
    } else {
      sound.playSfx('glass_crack');
      const cMeta = st.rankObj.ceiling || { jump: 1.08 };
      S.inflationMult *= Math.max(1.015, cMeta.jump - (S.companions['al_9'] || 0) * 0.002);
      S.grudgeStacks++; glassFlash = 0.7; shakeAmount = 6;
      showToast(`❌ 심사 반려! 집주인이 호가를 올립니다! (💢설움 균열 +${S.grudgeStacks}스택)`);
    }
    updateHUD(); renderActiveTab();
  }

  function openArmorBoxes(count, silent = false) {
    const n = Math.min(count, Math.floor(S.boxes));
    if (n <= 0) { if (!silent) showToast('📦 택배 보급상자가 없습니다!'); return; }
    S.boxes -= n;
    S.qBoxes = (S.qBoxes || 0) + n;
    let upgradedCount = 0, goldenTriggered = 0, bestDropMsg = '';
    const maxDropTier = Math.min(15, Math.floor(S.maxStage / 15));

    for (let i = 0; i < n; i++) {
      S.boxesOpened = (S.boxesOpened || 0) + 1;
      const isGolden = (S.boxesOpened % 50 === 0);
      if (isGolden) goldenTriggered++;

      const slotMeta = D.ARMOR_SLOTS[Math.floor(Math.random() * D.ARMOR_SLOTS.length)];
      const cur = S.equippedArmor[slotMeta.slot];
      const dropTier = isGolden ? maxDropTier : (Math.random() < 0.25 ? Math.min(maxDropTier, cur.tier) : Math.floor(Math.random() * (maxDropTier + 1)));

      let chosenRar = D.ARMOR_RARITIES[0];
      if (isGolden) {
        const gr = Math.random() * 7.0;
        chosenRar = gr < 0.6 ? D.ARMOR_RARITIES[6] : (gr < 2.6 ? D.ARMOR_RARITIES[5] : D.ARMOR_RARITIES[4]);
      } else {
        let rRoll = Math.random() * 100;
        for (const r of D.ARMOR_RARITIES) { if (rRoll < r.weight) { chosenRar = r; break; } rRoll -= r.weight; }
      }

      let pRoll = Math.random() * 100, chosenPref = D.ARMOR_PREFIXES[0];
      for (const pf of D.ARMOR_PREFIXES) { if (pRoll < pf.weight) { chosenPref = pf; break; } pRoll -= pf.weight; }

      const discKey = slotMeta.slot + '_' + dropTier;
      if (!S.discoveredArmorKeys.includes(discKey)) S.discoveredArmorKeys.push(discKey);

      const curScore = Math.pow(1.34, cur.tier) * getRarityObj(cur.rarity).mult * (cur.prefMult || 1.0);
      const newScore = Math.pow(1.34, dropTier) * chosenRar.mult * chosenPref.mult;
      if (newScore > curScore) {
        S.equippedArmor[slotMeta.slot] = { tier: dropTier, rarity: chosenRar.id, prefix: chosenPref.tag, prefMult: chosenPref.mult, plus: cur.plus, dupeCount: (cur.dupeCount || 0) + 1 };
        upgradedCount++;
        bestDropMsg = `${chosenPref.tag} ${slotMeta.tiers[dropTier]} (${chosenRar.name})`;
      } else {
        cur.dupeCount = (cur.dupeCount || 0) + 1;
      }
    }

    if (!silent || upgradedCount > 0) {
      if (!silent) sound.playSfx(goldenTriggered > 0 ? 'goblin_catch' : 'box_open');
      showToast(goldenTriggered > 0 && upgradedCount > 0 ? `🎁 로켓 황금택배 잭팟!! ${bestDropMsg}` : (upgradedCount > 0 ? `📦 최고 스펙 자동장착! ${bestDropMsg}` : `📦 택배 ${n}개 개봉! (황금천장 ${S.boxesOpened % 50}/50)`));
    }
    updateHUD();
    if (S.activeTab === 'armor' || (S.activeTab === 'forge' && S.subTabForge === 'armor')) renderActiveTab();
  }

  function synthesizeAllArmor() {
    let synthTotal = 0, recycledPts = 0;
    const maxSynthTier = Math.min(15, Math.floor(S.maxStage / 15) + 1);
    D.ARMOR_SLOTS.forEach(slotMeta => {
      const item = S.equippedArmor[slotMeta.slot];
      while (item.dupeCount >= 5 && item.tier < maxSynthTier) {
        item.dupeCount -= 5; item.tier++;
        const discKey = slotMeta.slot + '_' + item.tier;
        if (!S.discoveredArmorKeys.includes(discKey)) S.discoveredArmorKeys.push(discKey);
        synthTotal++;
      }
      // Convert excess T16 dupes (25 dupes -> 1 Relic Pt) so endgame dupes never rot!
      if (item.tier >= 15 && item.dupeCount >= 25) {
        const chunks = Math.floor(item.dupeCount / 25);
        item.dupeCount -= chunks * 25;
        recycledPts += chunks;
      }
    });
    if (recycledPts > 0) S.relicPts = (S.relicPts || 0) + recycledPts;
    if (synthTotal > 0 || recycledPts > 0) {
      sound.playSfx('anvil_great2');
      const parts = [];
      if (synthTotal > 0) parts.push(`티어 진화 ${synthTotal}회`);
      if (recycledPts > 0) parts.push(`T16 잉여 분해 🏅+${fmtNum(recycledPts)}점`);
      showToast(`✨ 갑주 합성 완료! (${parts.join(' · ')})`);
      updateHUD(); renderActiveTab();
    } else {
      showToast('합성·분해 가능 조각이 없습니다 (T16 미만 5개 / T16 잉여 25개 필요).');
    }
  }

  // ============================================================================
  // V6 12-PHASE MOTION & DUAL GRAPHICS COMBAT ENGINE
  // ============================================================================
  const bCanvas = document.getElementById('battle-canvas');
  const bCtx = bCanvas.getContext('2d');
  const wPreview = document.getElementById('weapon-preview-canvas');
  const LOGICAL_W = 460;
  const LOGICAL_H = 360;
  const GROUND_Y = 326;
  let battleView = { cssW: 460, cssH: 360, scale: 1, offX: 0, offY: 0, viewW: 460, viewH: 360, dpr: 2 };

  function syncBattleCanvasViewport() {
    const wrap = bCanvas.parentElement;
    if (!wrap) return;
    const rect = wrap.getBoundingClientRect();
    const cssW = Math.max(240, Math.round(rect.width));
    const cssH = Math.max(180, Math.round(rect.height));
    const dpr = Math.min(2.5, Math.max(1.5, window.devicePixelRatio || 2));
    const targetW = Math.round(cssW * dpr);
    const targetH = Math.round(cssH * dpr);
    if (bCanvas.width !== targetW || bCanvas.height !== targetH) {
      bCanvas.width = targetW;
      bCanvas.height = targetH;
    }
    const scale = Math.min(cssW / LOGICAL_W, cssH / LOGICAL_H);
    const viewW = cssW / scale;
    const viewH = cssH / scale;
    const offX = (viewW - LOGICAL_W) * 0.5;
    const offY = viewH - LOGICAL_H;
    battleView = { cssW, cssH, scale, offX, offY, viewW, viewH, dpr };
  }
  window.addEventListener('resize', syncBattleCanvasViewport);
  window.addEventListener('orientationchange', () => setTimeout(syncBattleCanvasViewport, 120));
  if (typeof ResizeObserver !== 'undefined' && bCanvas.parentElement) {
    new ResizeObserver(() => syncBattleCanvasViewport()).observe(bCanvas.parentElement);
  }
  syncBattleCanvasViewport();

  let slowMoFactor = gfx.slowMo || 1.0;
  let scrollX = 0, heroAnimTimer = 0, calmFloatTime = 0;
  let attackAnimDur = 0.42, attackAnimElapsed = 999, waveReleasedInSwing = true;
  let visSwingDur = 0.46, visSwingElapsed = 999;
  let attackCooldown = 0, swordOrbitTimer = 0, hitStopTimer = 0, shakeAmount = 0, glassFlash = 0, dustTimer = 0;
  let quipText = D.QUIPS[0], quipTimer = 4.0, autoAnvilProg = 0;
  let autoBoxTimer = 0, autoArmorTimer = 0, autoDungeonTimer = 0, autoPromoteTimer = 0, autoQuestTimer = 0, autoRebirthTimer = 0, autoAwakenTimer = 0;
  let gameStarted = false;
  let inBossFight = false, bossTimer = 35.0;
  let goldenGoblin = null, goblinSpawnTimer = 55;

  let enemies = [], deadCorpses = [], heroAfterimages = [], compMotion = {};
  let projectiles = [], floatTexts = [], particles = [], lightningBolts = [];
  // V9.0.0: Satirical Battlefield Speech Bubbles, Rival Cut-in & Parallel Raid Live State
  let speechTimer = 2.2, speechSide = 'hero', speechText = '보증금 돌려줘!!', speechLife = 3.2;
  let rivalCutinTimer = 0;
  let autoCookTimer = 0;
  let pRaid = { hp: 100, maxHp: 100, timer: 18, swingP: 0, hitFlash: 0, lootMsg: '', lootLife: 0 };

  function triggerRentFever(reasonLabel) {
    S.rentFeverTimer = Math.max(S.rentFeverTimer || 0, 25.0);
    showToast(`🔥 [입주 축하 열일 피버!] ${reasonLabel} — 25초간 월세 ×2.5배 폭주!`);
  }

  function showRivalCutin(rv) {
    const el = document.getElementById('rival-cutin');
    if (!el) return;
    el.innerHTML = `<div style="font-size:13px;font-weight:900;color:#9a3412;">🏆 라이벌 추월 완료!!</div><div><strong>${rv.ico} ${rv.name}</strong> (제${rv.stage}지구) 격파!</div><div style="color:#047857;font-size:10px;margin-top:2px;">보너스: 💎+${fmtNum(rv.stones)} · 🏅+${fmtNum(rv.relics)} · 🥬+${fmtNum(rv.ingr)}</div>`;
    el.classList.add('show');
    rivalCutinTimer = 3.6;
  }

  function checkRivalOvertake() {
    if (!Array.isArray(S.overtakenRivals)) S.overtakenRivals = [];
    (D.RIVALS || []).forEach(rv => {
      if (S.maxStage >= rv.stage && !S.overtakenRivals.includes(rv.id)) {
        S.overtakenRivals.push(rv.id);
        S.stones += rv.stones;
        S.relicPts = (S.relicPts || 0) + rv.relics;
        S.ingredients = (S.ingredients || 0) + rv.ingr;
        sound.playSfx('anvil_god3');
        showRivalCutin(rv);
      }
    });
  }

  let currentStoryEp = null;
  function openStoryModal(ep) {
    if (!ep) return;
    currentStoryEp = ep;
    const m = document.getElementById('story-comic-modal');
    if (!m) return;
    document.getElementById('story-comic-title').textContent = '📖 ' + ep.title;
    document.getElementById('story-comic-img').src = ep.img;
    (ep.panels || []).forEach((txt, i) => {
      const cap = document.getElementById('sc-cap-' + i);
      if (cap) cap.textContent = txt;
    });
    const claimed = (S.claimedStories || []).includes(ep.id);
    document.getElementById('story-comic-reward').textContent = claimed
      ? '✅ 이미 돌파 보상을 수령한 에피소드입니다 (언제든 재감상 가능!)'
      : ('🎁 돌파 보상: ' + ep.rewardTxt);
    const btn = document.getElementById('btn-claim-story');
    if (btn) btn.textContent = claimed ? '✓ 닫기' : '🎁 확인 및 보상 받기';
    m.classList.add('open');
  }

  function checkStoryUnlockPopup() {
    if (!Array.isArray(S.seenStories)) S.seenStories = [];
    const nextEp = (D.STORY_EPISODES || []).find(ep =>
      ((S.rankIdx || 0) >= ep.unlockRank || (S.maxStage || 1) >= ep.unlockStage) && !S.seenStories.includes(ep.id)
    );
    if (nextEp) {
      S.seenStories.push(nextEp.id);
      saveStateNow();
      openStoryModal(nextEp);
    }
  }

  function cookDish(recipeId, silent = false) {
    const rec = (D.COOKING_RECIPES || []).find(r => r.id === recipeId);
    if (!rec) return false;
    if ((S.maxStage || 1) < (rec.unlockStage || 1)) {
      if (!silent) showToast(`🔒 제 ${rec.unlockStage}지구 돌파 시 [${rec.name}] 레시피가 해금됩니다!`);
      return false;
    }
    if (!S.cookingBuffs) S.cookingBuffs = {};
    const activeKeys = Object.keys(S.cookingBuffs).filter(k => (S.cookingBuffs[k] || 0) > 0);
    const isAlreadyActive = (S.cookingBuffs[recipeId] || 0) > 0;
    let replacedName = '';
    if (!isAlreadyActive && activeKeys.length >= 3) {
      if (silent) return false;
      activeKeys.sort((a, b) => (S.cookingBuffs[a] || 0) - (S.cookingBuffs[b] || 0));
      const dropId = activeKeys[0];
      const dropRec = (D.COOKING_RECIPES || []).find(r => r.id === dropId);
      replacedName = dropRec ? dropRec.name : '';
      delete S.cookingBuffs[dropId];
    }
    if ((S.ingredients || 0) < rec.cost) {
      if (!silent) showToast(`🥬 식재료가 부족합니다! (필요 ${rec.cost} / 보유 ${S.ingredients || 0})`);
      return false;
    }
    S.ingredients -= rec.cost;
    S.cookingBuffs[recipeId] = Math.min(14400, (S.cookingBuffs[recipeId] || 0) + rec.durSec);
    if (!silent) {
      sound.playSfx('goblin_catch');
      showToast(replacedName
        ? `🔄 [${replacedName}] → ${rec.icon} [${rec.name}] 교체 완료! (${rec.buffLabel})`
        : `${rec.icon} [${rec.name}] 조리 완료! ${rec.buffLabel} (+${Math.round(rec.durSec / 60)}분 누적)`);
    }
    saveStateNow();
    return true;
  }

  function spawnWave() {
    enemies = [];
    const isBoss = (S.wave >= WAVES_PER_STAGE);
    inBossFight = isBoss;
    if (isBoss) bossTimer = 55.0;
    sound.updateContextTheme(S.stage, inBossFight, S.feverTimer > 0, S.activeTab);

    const hpBase = Math.floor(getStageBaseHp(S.stage) * (1 + (S.wave - 1) * 0.03));
    if (isBoss) {
      const bIdx = (S.stage - 1) % D.BOSSES.length;
      const vIdx = (S.stage - 1) % D.MONSTER_VARIANTS.length;
      const vObj = D.MONSTER_VARIANTS[vIdx];
      // True Boss-grade HP (18.0x normal + Time-Windowed Armor Resilience -> minimum ~17s, normal 22s-42s!)
      const bossHp = Math.max(8500, Math.floor(hpBase * 18.0));
      enemies.push({ x: 432, y: GROUND_Y + 4, hp: bossHp, maxHp: bossHp, dmgBudget: bossHp * 0.06, isBoss: true, type: bIdx, variantIdx: vIdx, flash: 0, name: (vObj.tag || '') + D.BOSSES[bIdx], breathPhase: Math.random() * 6.28, knockVx: 0, hitSkew: 0, squashY: 1.0, lungeTimer: 1.4, lungeOffset: 0 });
    } else {
      // 1:1 (One-by-One) meaty duel! Time-windowed resilience prevents 15-bullet instant melting (minimum ~3.0s/mob!)
      const mIdx = (S.stage * 4 + S.wave) % D.MONSTERS.length;
      const vIdx = (S.stage + S.wave) % D.MONSTER_VARIANTS.length;
      const vObj = D.MONSTER_VARIANTS[vIdx];
      const pref = S.stage >= 4 ? D.ELITE_PREFIXES[(S.stage + S.wave) % D.ELITE_PREFIXES.length] : '';
      const mobHp = Math.max(150, Math.floor(hpBase * (pref ? 1.18 : 1.00)));
      enemies.push({ x: 424, y: GROUND_Y + 2, hp: mobHp, maxHp: mobHp, dmgBudget: mobHp * 0.25, isBoss: false, type: mIdx, variantIdx: vIdx, flash: 0, name: vObj.tag + pref + D.MONSTERS[mIdx], breathPhase: Math.random() * 6.28, knockVx: 0, hitSkew: 0, squashY: 1.0, lungeTimer: 1.1, lungeOffset: 0 });
    }
  }

  function addFloatText(x, y, text, color, big = false, target = null) {
    if (floatTexts.length >= 5) floatTexts.shift();
    // Stagger Y slightly if another recent text is nearby so numbers stay readable above monster heads
    let fy = y;
    for (let i = floatTexts.length - 1; i >= Math.max(0, floatTexts.length - 3); i--) {
      if (Math.abs(floatTexts[i].x - x) < 56 && Math.abs(floatTexts[i].y - fy) < 16) {
        fy -= 16;
      }
    }
    const offX = target ? (x - (target.x + (target.lungeOffset || 0))) : 0;
    floatTexts.push({ x, y: fy, offX, target, text, color, big, life: 0.68, maxLife: 0.68 });
  }
  function spawnSparks(x, y, color, cnt = 3) {
    const addCnt = Math.min(cnt, 6);
    for (let i = 0; i < addCnt; i++) {
      if (particles.length >= 24) particles.shift();
      const ang = Math.random() * Math.PI * 2;
      const rad = 14 + Math.random() * 18;
      const spd = 45 + Math.random() * 85;
      particles.push({
        x: x + Math.cos(ang) * rad,
        y: y + Math.sin(ang) * rad,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 24,
        color,
        size: 1.6 + Math.random() * 1.4,
        life: 0.28,
        maxLife: 0.28
      });
    }
  }

  function popGoldenGoblin(stats) {
    if (!goldenGoblin) return;
    sound.playSfx('anvil_god3');
    sound.playSfx('goblin_catch');
    const bonusBoxes = 15 + Math.floor(Math.random() * 11); // 15~25 boxes!
    const bonusCash = Math.max(2500, Math.floor(stats.cashPerSec * 450 + 500)); // 7.5 minutes grounded idle cash!
    const bonusStones = Math.max(150, Math.floor(stats.stonePerSec * 450 + 120)); // 7.5 minutes stone mining!
    const bonusRelics = 20 + Math.floor(Math.random() * 21); // 20~40 relic pts!
    S.boxes += bonusBoxes; S.cash += bonusCash; S.stones += bonusStones;
    S.relicPts = (S.relicPts || 0) + bonusRelics;
    S.tickets = Math.min(12, (S.tickets || 0) + 2);
    // Instant Anvil Fever activation!
    S.feverCharge = 0;
    S.feverTimer = Math.max(S.feverTimer || 0, stats.feverDur || 15.0);
    sound.updateContextTheme(S.stage, inBossFight, true, S.activeTab);
    spawnSparks(goldenGoblin.x, goldenGoblin.y, '#fde047', 28);
    spawnSparks(goldenGoblin.x, goldenGoblin.y - 20, '#38bdf8', 16);
    addFloatText(goldenGoblin.x - 36, goldenGoblin.y - 34, `👑황금고블린 초대박!! 📦+${bonusBoxes}`, '#fde047', true);
    showToast(`👑 황금 고블린 대박!! 💰+${fmtKR(bonusCash)} · 💎+${fmtNum(bonusStones)} · 📦+${bonusBoxes} · 🏅+${bonusRelics} · 🔥피버 즉시발동!`);
    goldenGoblin = null; shakeAmount = 0; updateHUD();
  }

  function getEnemyVisualSize(en) {
    const extIdx = en.isBoss
      ? D.BOSS_MONSTER_SPRITE_IDS[en.type % D.BOSS_MONSTER_SPRITE_IDS.length]
      : D.NORMAL_MONSTER_SPRITE_IDS[en.type % D.NORMAL_MONSTER_SPRITE_IDS.length];
    if (en.isBoss) {
      const bMul = (D.BOSS_SCALE_BY_ID && D.BOSS_SCALE_BY_ID[extIdx]) || 1.05;
      return Math.round(172 * bMul);
    }
    const nMul = (D.MONSTER_SCALE_BY_ID && D.MONSTER_SCALE_BY_ID[extIdx]) || 1.0;
    return Math.round(88 * nMul);
  }

  function damageEnemy(enemy, rawDmg, isCrit, stats, colorOverride, ignoreCap = false) {
    let dmg = rawDmg * (0.90 + Math.random() * 0.25);
    if (enemy.isBoss) {
      // Boss Heavy Armor (0.72) + smooth soft-capped Boss Bonus (max x1.65)
      const rawBossBonus = Math.max(0, (stats.bossDmgPct || 0) / 100);
      const effBossMult = 1 + Math.min(0.65, rawBossBonus / (1 + rawBossBonus * 0.70));
      dmg *= effBossMult * 0.72;
    }
    if (isCrit) dmg *= (stats.critDmg / 100);
    // V11.3.2 Time-Windowed Armor Resilience (Immune to 15-projectile volley melting! Manual Lightning bypasses via ignoreCap=true!)
    // Guarantees >= ~3.0s per normal mob (~80s for 24 waves) & >= ~17s per Boss (~100s+ per district!)
    if (!ignoreCap && enemy.maxHp > 0) {
      if (typeof enemy.dmgBudget !== 'number') enemy.dmgBudget = enemy.maxHp * (enemy.isBoss ? 0.06 : 0.25);
      if (enemy.dmgBudget < enemy.maxHp * (enemy.isBoss ? 0.012 : 0.05)) return;
      const avail = Math.max(1, Math.floor(enemy.dmgBudget));
      if (dmg > avail) dmg = avail;
      enemy.dmgBudget = Math.max(0, enemy.dmgBudget - dmg);
    }
    dmg = Math.max(1, Math.floor(dmg));

    enemy.hp -= dmg;
    // Keep monster artwork 100% crisp & undistorted on hit (zero bright white bleach, zero squash/skew!)
    enemy.flash = 0;
    const kbPower = enemy.isBoss ? (isCrit ? 18 : 10) : (isCrit ? 42 : 24);
    enemy.knockVx = Math.min(72, enemy.knockVx + kbPower);
    enemy.hitSkew = 0;
    enemy.squashY = 1.0;

    sound.playSfx(isCrit ? 'hit_crit' : 'hit_normal');
    // Place CRIT text dynamically right above each monster/boss's actual head height!
    const enVisSz = getEnemyVisualSize(enemy);
    const critY = Math.max(106, enemy.y - enVisSz - 16);
    addFloatText((enemy.x + enemy.lungeOffset) + (Math.random() * 8 - 4), critY, (isCrit ? 'CRIT! ' : '') + fmtNum(dmg), colorOverride || (isCrit ? '#fde047' : '#ffffff'), isCrit, enemy);
    spawnSparks(enemy.x, enemy.y - Math.round(enVisSz * 0.50), stats.wData.waveColor, isCrit ? 3 : 2);

    if (enemy.hp <= 0) {
      deadCorpses.push({ x: enemy.x, y: enemy.y - Math.round(enVisSz * 0.48), vx: (enemy.isBoss ? 140 : 195) + Math.random() * 75, vy: -(enemy.isBoss ? 170 : 210) - Math.random() * 45, rot: 0, vRot: 7.5 + Math.random() * 5.5, type: enemy.type, isBoss: enemy.isBoss, sz: enVisSz, life: 0.62, maxLife: 0.62 });
      sound.playSfx('coin_drop');

      S.qKills = (S.qKills || 0) + 1;
      if (enemy.isBoss) S.qBoss = (S.qBoss || 0) + 1;

      // Grounded economy-proportional kill drops (stays cleanly in Korean units!)
      const cashDrop = Math.max(15, Math.floor(stats.cashPerSec * (enemy.isBoss ? 14 : 1.8) + (enemy.isBoss ? 120 : 20)));
      S.cash += cashDrop;
      addFloatText(enemy.x, enemy.y - 46, '+' + fmtKR(cashDrop), '#34d399', false);

      if (enemy.isBoss || Math.random() < 0.50) {
        const stDrop = Math.max(1, Math.floor(stats.stonePerSec * (enemy.isBoss ? 12 : 1.6) + (enemy.isBoss ? 5 : 1)));
        S.stones += stDrop;
      }
      // V9.0.0: Drop Cooking Ingredients for 자취 밥상 야식 버프!
      const ingrDrop = enemy.isBoss ? (6 + Math.floor(Math.random() * 5)) : (Math.random() < 0.65 ? 2 : 1);
      S.ingredients = (S.ingredients || 0) + ingrDrop;
      if (enemy.isBoss && S.stage >= 10) {
        const bossRelicPts = Math.max(1, Math.floor(S.stage / 15));
        S.relicPts = (S.relicPts || 0) + bossRelicPts;
        addFloatText(enemy.x, enemy.y - 90, `🏅+${bossRelicPts}`, '#f472b6', false);
      }
      if (enemy.isBoss || Math.random() * 100 < stats.boxDropChance) {
        const bCnt = enemy.isBoss ? 2 : 1;
        S.boxes += bCnt;
        addFloatText(enemy.x - 10, enemy.y - 68, '📦+' + bCnt, '#d8b4fe', false);
      }

      // V10.0.1: Always progress cleanly 1/10 -> 2/10 -> ... -> 9/10 -> 10/10 [BOSS] (zero premature wave skipping!)
      enemies = enemies.filter(e => e !== enemy);
      if (enemies.length === 0) {
        if (inBossFight) {
          const prevZone = D.getZoneInfo(S.stage);
          const prevRoom = D.getMyRoomStage(S.rankIdx, S.maxStage);
          S.stage++;
          if (S.stage > S.maxStage) S.maxStage = S.stage;
          checkRivalOvertake();
          checkStoryUnlockPopup();
          const nextZone = D.getZoneInfo(S.stage);
          const nextRoom = D.getMyRoomStage(S.rankIdx, S.maxStage);
          S.wave = 1;
          if (nextRoom && prevRoom && nextRoom.id > prevRoom.id) {
            showToast(`🏠 새 보금자리 해금!! [${nextRoom.name}] 보금자리 탭에서 구경하세요!`);
          } else if (nextZone.name !== prevZone.name) {
            showToast(`🚀 새 구역 [${nextZone.name}] 입성! ${nextZone.fact}`);
          } else {
            showToast(`🎉 제 ${S.stage - 1}지구 돌파!`);
          }
          if (S.activeTab === 'realestate' || S.activeTab === 'myroom') renderActiveTab();
        } else {
          S.wave++;
          if (S.wave === WAVES_PER_STAGE && !S.autoBoss) S.wave = WAVES_PER_STAGE - 1;
        }
        spawnWave();
      }
    }
  }

  bCanvas.addEventListener('pointerdown', (ev) => {
    const rect = bCanvas.getBoundingClientRect();
    const cx = ((ev.clientX - rect.left) / Math.max(0.01, battleView.scale)) - battleView.offX;
    const stats = getStats();
    sound.playSfx('anvil_god3');

    // If Golden Goblin is present and tapped near it, smite & collect mega jackpot!
    if (goldenGoblin && Math.abs(cx - goldenGoblin.x) < 95) {
      lightningBolts.push({ x: goldenGoblin.x, life: 0.34, maxLife: 0.34, divine: true });
      popGoldenGoblin(stats);
      return;
    }
    const target = enemies[0];
    const strikeX = target ? (target.x + target.lungeOffset) : cx;
    lightningBolts.push({ x: strikeX, life: 0.34, maxLife: 0.34, divine: true });
    const tapCash = Math.max(15, Math.floor((35 + stats.cashPerSec * 0.25 + (S.companions['al_2'] || 0) * 45) * stats.laborEff));
    S.cash += tapCash;
    autoAnvilProg = Math.min(1, autoAnvilProg + 0.20);
    if (target) {
      // DIVINE LIGHTNING ONE-SHOT SMITE! Any normal mob or boss gets instantly obliterated by the player's god-like touch!
      spawnSparks(strikeX, target.y - 54, '#fde047', 18);
      spawnSparks(strikeX, target.y - 36, '#38bdf8', 14);
      addFloatText(strikeX - 38, target.y - (target.isBoss ? 168 : 112), '⚡ 신의 천벌! 즉사!', '#fde047', true);
      const smiteDmg = Math.max(target.maxHp * 3 + 100, stats.atk * 999);
      damageEnemy(target, smiteDmg, true, stats, '#fde047', true);
    }
  });

  function tryEnhanceWeapon(silentFail = false) {
    const stats = getStats();
    if (S.stones < stats.enhanceStoneCost) { if (!silentFail) showToast('💎 강화석이 부족합니다!'); return; }
    S.stones -= stats.enhanceStoneCost;
    S.qEnhance = (S.qEnhance || 0) + 1;

    if (S.feverTimer <= 0) {
      S.feverCharge = Math.min(100, (S.feverCharge || 0) + 9);
      if (S.feverCharge >= 100) {
        S.feverCharge = 0; S.feverTimer = stats.feverDur || 15.0;
        sound.playSfx('fever_start');
        sound.updateContextTheme(S.stage, inBossFight, true, S.activeTab);
        showToast(`🔥 모루 피버 발동!! (${(stats.feverDur || 15).toFixed(0)}초간 강화석 25% 할인 & 전장 공속 폭주!)`);
      }
    }

    if (S.weaponPlus >= 12) {
      S.anvilCombo = (S.anvilCombo || 0) + 1;
      const curQ = S.weaponQuality || 0;
      if (curQ < WEAPON_QUALITIES.length - 1) {
        S.weaponQuality = curQ + 1;
        S.weaponPlus = 0; S.pity = 0;
        const nq = getWeaponQualityMeta(S.weaponQuality);
        const wNow = D.getWeaponData(S.weaponTier);
        const fullWName = (wNow.awakeningTag || '') + nq.prefix + (wNow.baseName || wNow.name);
        sound.playSfx(S.weaponQuality >= 3 ? 'anvil_god3' : 'anvil_great2');
        showToast(`✨ 초월 품질 진화!! [${fullWName}] 개방! (공격력 ×${nq.atkMult.toFixed(2)})`);
      } else {
        S.weaponTier++; S.weaponQuality = 0; S.weaponPlus = 0; S.pity = 0;
        if (!S.unlockedSwords.includes(S.weaponTier)) S.unlockedSwords.push(S.weaponTier);
        const nextW = D.getWeaponData(S.weaponTier);
        sound.playSfx('anvil_god3');
        showToast(`⚡ 신화 초월 진화!! [T${S.weaponTier + 1} ${nextW.name}] 각성!`);
      }
      shakeAmount = 9; updateHUD();
      if (S.activeTab === 'enchant') renderActiveTab();
      return;
    }

    const wasPityMax = S.pity >= 100;
    if (wasPityMax || Math.random() * 100 < stats.successRate) {
      S.anvilCombo = (S.anvilCombo || 0) + 1;
      const r = Math.random() * 100;
      let jump = 1;
      if (r < 3.0) {
        jump = 3;
        const refund = Math.floor(stats.enhanceStoneCost * 0.5);
        S.stones += refund;
        sound.playSfx('anvil_god3');
        showToast(`🌈 신들린 모루질!! (+3강 도약 & 💎${fmtNum(refund)} 환급!! ${S.anvilCombo}콤보!)`);
      } else if (r < (wasPityMax ? 38.0 : 16.0)) {
        jump = 2;
        sound.playSfx('anvil_great2');
        showToast(`⚡ 모루 대성공!! (+2강 스트레이트 도약! ${S.anvilCombo}콤보!)`);
      } else {
        sound.playSfx('anvil_hit');
      }
      S.weaponPlus = Math.min(12, S.weaponPlus + jump);
      S.pity = 0;
    } else {
      S.anvilCombo = 0;
      S.pity = Math.min(100, S.pity + 35);
      if (!silentFail) {
        sound.playSfx('anvil_bounce');
        showToast(`🔨 강화 실패(무파괴) — 장인의 분노 +35% (${S.pity}%)`);
      }
    }
    updateHUD();
  }

  let previewAngle = 0;
  function renderWeaponPreview(dt, stats) {
    previewAngle += dt * (S.feverTimer > 0 ? 4.2 : 1.8);
    const ctx = wPreview.getContext('2d');
    const pw = wPreview.width, ph = wPreview.height;
    const isHD = gfx.mode === 'ARTWORK_HD';
    ctx.imageSmoothingEnabled = isHD;
    if (isHD) ctx.imageSmoothingQuality = 'high';
    ctx.clearRect(0, 0, pw, ph);
    ctx.save();
    ctx.translate(pw * 0.5, ph * 0.5);
    ctx.rotate(previewAngle);
    ctx.strokeStyle = S.feverTimer > 0 ? '#f43f5e' : stats.wData.aura;
    ctx.lineWidth = S.feverTimer > 0 ? 3.2 : 2.2;
    ctx.setLineDash([7, 5]);
    ctx.beginPath(); ctx.arc(0, 0, pw * 0.38, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
    ctx.globalAlpha = 1.0;
    const pad = pw * 0.03;
    const wBobY = pad + Math.sin(previewAngle * 2) * 3;
    const drawSz = pw - pad * 2;
    const visWpnId = (stats && typeof stats.activeWeaponSkin === 'number') ? stats.activeWeaponSkin : S.weaponTier;
    const qMeta = getWeaponQualityMeta(S.weaponQuality);
    if (qMeta.gleam >= 2) {
      ctx.save();
      ctx.shadowColor = qMeta.glow;
      ctx.shadowBlur = qMeta.gleam >= 3 ? 16 : 10;
      ctx.drawImage(P.getWeaponSprite(visWpnId), pad, wBobY, drawSz, drawSz);
      ctx.restore();
    } else {
      ctx.drawImage(P.getWeaponSprite(visWpnId), pad, wBobY, drawSz, drawSz);
    }
    drawBladeSparkles(ctx, pad, wBobY, drawSz, S.weaponQuality, heroAnimTimer);
  }

  function computeHeroKinematics12Phase() {
    const baseFootX = 198, baseFootY = GROUND_Y;
    // Charming SD 2.5-head Gundam-SD / Kim Bong-sik proportion!
    const heroW = 98, heroH = 98;
    const inVisSwing = visSwingElapsed < visSwingDur;
    const visP = inVisSwing ? (visSwingElapsed / visSwingDur) : 0;
    const pose = inVisSwing
      ? V6.MotionEngine.evaluate12PhasePose('attack', visP)
      : V6.MotionEngine.evaluate12PhasePose('idle', (calmFloatTime * 0.85) % 1);

    // Commercial Idle-RPG stability: Hero BODY stays rooted & razor-sharp (zero high-speed blur/jitter!)
    // while the right-hand sword performs smooth, eye-friendly slashes at a capped human-readable tempo!
    const calmBreathY = Math.sin(calmFloatTime * 2.2) * 1.5;
    const gentleLeanX = inVisSwing ? Math.sin(visP * Math.PI) * 2.4 : 0;
    const footX = baseFootX + gentleLeanX;
    const footY = baseFootY + calmBreathY;
    const drawX = footX - heroW * 0.5;
    const drawY = footY - heroH;

    return {
      pose,
      drawX, drawY, heroW, heroH, footX, footY,
      sockX: drawX + heroW * pose.socket.rx,
      sockY: drawY + heroH * pose.socket.ry,
      sockAngle: pose.socket.angle,
      motionLabel: pose.label
    };
  }

  function resolveBiomeKey(stage, tab, isBoss) {
    // Always keep the current stage's true Korea/World/Space background smoothly without flashing to underground!
    return D.getZoneInfo(stage).bg || 'kr_rural';
  }

  function getDistrictBiomeLabel(stage) {
    return D.getZoneInfo(stage).name || '노량진 밤골목';
  }

  function renderBattlefield(dt, stats) {
    syncBattleCanvasViewport();
    const W = LOGICAL_W, H = LOGICAL_H;
    const VW = battleView.viewW, VH = battleView.viewH;
    const isHD = gfx.mode === 'ARTWORK_HD';
    bCtx.save();
    bCtx.setTransform(battleView.scale * battleView.dpr, 0, 0, battleView.scale * battleView.dpr, 0, 0);
    bCtx.imageSmoothingEnabled = isHD;
    if (isHD) bCtx.imageSmoothingQuality = 'high';
    // Decay shakeAmount cleanly without EVER shaking the background!
    if (shakeAmount > 0.05) shakeAmount *= 0.80;
    else shakeAmount = 0;

    // 10-Biome Seamless Mirrored Parallax Artwork Background (Full-bleed aspect-safe cover scaling!)
    const biomeKey = resolveBiomeKey(S.stage, S.activeTab, inBossFight);
    const bgImg = isHD ? P.getBiomeBgImage(biomeKey) : null;
    if (bgImg) {
      const tileW = Math.round(VH * (bgImg.naturalWidth / Math.max(1, bgImg.naturalHeight)));
      const span = Math.max(VW, tileW);
      const cycle = span * 2;
      const bgScroll = ((scrollX * 0.28) % cycle + cycle) % cycle;
      for (let tileIdx = -1; tileIdx <= 2; tileIdx++) {
        const drawX = tileIdx * span - bgScroll;
        if (drawX + span < 0 || drawX > VW) continue;
        const mirror = Math.abs(tileIdx) % 2 === 1;
        bCtx.save();
        if (mirror) {
          bCtx.translate(drawX + span, 0);
          bCtx.scale(-1, 1);
          bCtx.drawImage(bgImg, 0, 0, span + 1, VH);
        } else {
          bCtx.drawImage(bgImg, drawX, 0, span + 1, VH);
        }
        bCtx.restore();
      }
      // Subtle top vignette for sky HUD legibility + light battle mood tint
      const topVig = bCtx.createLinearGradient(0, 0, 0, Math.min(165, VH * 0.36));
      topVig.addColorStop(0, 'rgba(4, 7, 16, 0.56)');
      topVig.addColorStop(1, 'rgba(4, 7, 16, 0)');
      bCtx.fillStyle = topVig;
      bCtx.fillRect(0, 0, VW, Math.min(165, VH * 0.36));
      if (S.feverTimer > 0) {
        bCtx.fillStyle = 'rgba(72, 12, 46, 0.08)';
        bCtx.fillRect(0, 0, VW, VH);
      }
      // Fast foreground road markers for crisp parallax contrast
      const roadScroll = (scrollX * 1.15) % 60;
      bCtx.fillStyle = biomeKey === 'underground' ? 'rgba(56, 189, 248, 0.28)' : 'rgba(255, 224, 130, 0.26)';
      for (let rx = -roadScroll; rx < VW + 60; rx += 60) {
        bCtx.fillRect(rx, battleView.offY + GROUND_Y + 9, 28, 3);
      }
    } else {
      const skyGrad = bCtx.createLinearGradient(0, 0, 0, VH);
      skyGrad.addColorStop(0, S.feverTimer > 0 ? '#2e0f29' : (S.stage >= 106 ? '#1c1036' : '#080e22'));
      skyGrad.addColorStop(0.76, '#142138');
      skyGrad.addColorStop(1, '#1b2436');
      bCtx.fillStyle = skyGrad;
      bCtx.fillRect(0, 0, VW, VH);

      const retroGround = battleView.offY + GROUND_Y;
      const skyScroll = (scrollX * 0.20) % 240;
      const bldCols = Math.ceil(VW / 120) + 2;
      for (let i = -1; i < bldCols; i++) {
        const bx = i * 120 - (skyScroll % 120);
        const bh = 110 + ((Math.abs(i) * 37) % 64);
        const by = retroGround - bh;
        bCtx.fillStyle = '#10182b'; bCtx.fillRect(bx, by, 48, bh);
        bCtx.fillStyle = '#0c1322'; bCtx.fillRect(bx + 56, by + 20, 44, bh - 20);
        bCtx.fillStyle = S.stage >= 54 ? '#38bdf8' : '#fbbf24';
        for (let wy = by + 10; wy < retroGround - 12; wy += 14) {
          for (let wx = bx + 8; wx < bx + 40; wx += 12) {
            if ((wx + wy) % 3 !== 0) { bCtx.globalAlpha = 0.55; bCtx.fillRect(wx, wy, 6, 6); }
          }
        }
        bCtx.globalAlpha = 1;
      }
      bCtx.fillStyle = '#1b2234'; bCtx.fillRect(0, retroGround - 4, VW, VH - retroGround + 4);
      bCtx.fillStyle = '#2b3654'; bCtx.fillRect(0, retroGround - 4, VW, 3);
    }

    // Translate into centered, bottom-anchored 460x360 logical combat arena (zero sprite distortion!)
    bCtx.translate(battleView.offX, battleView.offY);

    // ALL HIRED FEMALE SD HEROINES (Up to all 10 simultaneously, with REAL 3-stage costume illustration evolution!)
    const activeComps = D.COMPANIONS
      .map((c, idx) => ({ c, idx, lv: S.companions[c.id] || 0 }))
      .filter(x => x.lv > 0);
    const squadSlots = [
      { x: 24,  y: GROUND_Y - 26, sz: 56 },
      { x: 54,  y: GROUND_Y - 24, sz: 56 },
      { x: 84,  y: GROUND_Y - 22, sz: 56 },
      { x: 114, y: GROUND_Y - 20, sz: 56 },
      { x: 142, y: GROUND_Y - 18, sz: 56 },
      { x: 30,  y: GROUND_Y + 4,  sz: 62 },
      { x: 60,  y: GROUND_Y + 6,  sz: 62 },
      { x: 90,  y: GROUND_Y + 6,  sz: 62 },
      { x: 120, y: GROUND_Y + 6,  sz: 62 },
      { x: 148, y: GROUND_Y + 4,  sz: 62 }
    ];
    activeComps.forEach(({ c, idx, lv }, slotIdx) => {
      const slot = squadSlots[slotIdx % squadSlots.length];
      const maxEvo = lv >= 35 ? 2 : (lv >= 15 ? 1 : 0);
      const userPick = S.companionSkins && typeof S.companionSkins[c.id] === 'number' ? S.companionSkins[c.id] : null;
      const evoIdx = (userPick !== null && userPick <= maxEvo) ? userPick : maxEvo;
      const spr = P.getCompanionSprite(idx, null, evoIdx);
      const cm = compMotion[c.id] || { recoil: 0 };
      // Relaxed, leisurely pet-like floating bob (completely decoupled from attack speed!)
      const gentleFloat = Math.sin(calmFloatTime * 2.0 + slotIdx * 0.85) * 3.0;
      const footX = slot.x;
      const footY = slot.y;
      const cSz = slot.sz;

      bCtx.fillStyle = 'rgba(0,0,0,0.42)';
      bCtx.beginPath(); bCtx.ellipse(footX, footY + 2, 16, 4, 0, 0, Math.PI * 2); bCtx.fill();

      // Stage 2 (Lv.15+) Shimmer Aura, Stage 3 (Lv.35+) Goddess Halo & Awakened Celestial Ring!
      const cAw = (S.companionAwaken && S.companionAwaken[c.id]) || 0;
      if (evoIdx >= 1 || cAw > 0) {
        bCtx.save();
        bCtx.globalAlpha = cAw > 0 ? 0.78 : (evoIdx === 2 ? 0.65 : 0.40);
        bCtx.strokeStyle = cAw > 0 ? '#38bdf8' : (evoIdx === 2 ? '#fde047' : (c.color || '#f472b6'));
        bCtx.lineWidth = cAw > 0 ? 2.2 : (evoIdx === 2 ? 2.0 : 1.3);
        bCtx.beginPath();
        bCtx.ellipse(footX, footY + 1, cAw > 0 ? 21 : 18, 4.8, 0, 0, Math.PI * 2);
        bCtx.stroke();
        bCtx.restore();
      }

      bCtx.save();
      bCtx.globalAlpha = 1.0;
      bCtx.translate(footX, footY + gentleFloat);
      if (cAw > 0) {
        bCtx.shadowColor = '#38bdf8';
        bCtx.shadowBlur = 10;
      } else if (evoIdx >= 2) {
        bCtx.shadowColor = '#fde047';
        bCtx.shadowBlur = 7;
      }
      bCtx.drawImage(spr, -cSz * 0.5, -cSz, cSz, cSz);
      if (cAw > 0) {
        bCtx.shadowBlur = 0;
        bCtx.fillStyle = '#fde047';
        bCtx.globalAlpha = 0.88;
        drawStar4(bCtx, 0, -cSz - 3, 5.2, 1.8, calmFloatTime * 1.4 + slotIdx);
      }
      bCtx.restore();

      if (cm.recoil > 0.10) {
        bCtx.save();
        bCtx.globalAlpha = (cm.recoil / 0.22) * 0.30;
        bCtx.fillStyle = c.projColor || '#fde047';
        bCtx.beginPath(); bCtx.arc(footX + 16, footY - cSz * 0.52 + gentleFloat, 3.6, 0, Math.PI * 2); bCtx.fill();
        bCtx.restore();
      }
    });

    // Rear Layer Projectiles (Translucent companion skills & flying rear swords so monsters & hero stay clearly visible!)
    projectiles.forEach(pr => {
      if (pr.kind === 'wave') return;
      bCtx.save();
      bCtx.globalAlpha = pr.kind === 'sword' ? 0.34 : 0.30;
      bCtx.translate(pr.x, pr.y);
      if (pr.kind === 'sword') {
        bCtx.rotate(0.75);
        bCtx.drawImage(P.getWeaponSprite(pr.wid), -15, -15, 30, 30);
      } else {
        bCtx.fillStyle = pr.color;
        bCtx.beginPath(); bCtx.arc(0, 0, 3.6, 0, Math.PI * 2); bCtx.fill();
      }
      bCtx.restore();
    });

    // Hero 12-Phase Combat Rendering (100% SOLID + Clean Right-Fist Weapon, ZERO dizzying afterimages!)
    const hk = computeHeroKinematics12Phase();

    if (stats.minArmorTier >= 3) {
      bCtx.strokeStyle = stats.minArmorTier >= 11 ? '#22d3ee' : '#fbbf24';
      bCtx.lineWidth = 2.5;
      bCtx.beginPath(); bCtx.ellipse(hk.footX, hk.footY + 1, 40, 8.5, 0, 0, Math.PI * 2); bCtx.stroke();
    }

    // Subtle Orbiting Graduated Swords behind Hero's upper back (calm float!)
    const gradSwords = S.unlockedSwords.filter(id => id !== S.weaponTier).slice(-4);
    gradSwords.forEach((wid, i) => {
      const fanAng = -0.75 + i * 0.36;
      const floatY = Math.sin(calmFloatTime * 2.0 + i * 1.3) * 3.5;
      bCtx.save();
      bCtx.globalAlpha = 0.50;
      bCtx.translate(hk.footX - 36 + i * 7, hk.drawY + 24 + floatY);
      bCtx.rotate(fanAng);
      bCtx.drawImage(P.getWeaponSprite(wid), -14, -14, 28, 28);
      bCtx.restore();
    });

    // Crisp Ground Contact Shadow
    bCtx.fillStyle = 'rgba(0,0,0,0.52)';
    bCtx.beginPath(); bCtx.ellipse(hk.footX, hk.footY + 2, 36, 7.5, 0, 0, Math.PI * 2); bCtx.fill();

    // SD 2.5-HEAD HERO COMBAT RENDERING (32 Selectable Costumes — Rock-Steady Body + Smooth Readable Weapon Swing!)
    const heroSpr = P.getSdHeroSprite ? P.getSdHeroSprite(stats.activeHeroSkin) : P.getHeroSprite(stats.activeHeroSkin, hk.pose.keyFrame);
    const eqSpr = P.getWeaponSprite(stats.activeWeaponSkin);
    const sdAtkP = visSwingElapsed < visSwingDur ? (visSwingElapsed / visSwingDur) : -1;
    let wAng = 0.14;
    if (sdAtkP >= 0) {
      if (sdAtkP < 0.36) wAng = 0.14 - (sdAtkP / 0.36) * 1.25;
      else if (sdAtkP < 0.72) wAng = -1.11 + ((sdAtkP - 0.36) / 0.36) * 2.00;
      else wAng = 0.89 - ((sdAtkP - 0.72) / 0.28) * 0.75;
    } else {
      wAng = 0.10 + Math.sin(calmFloatTime * 2.2) * 0.06;
    }
    const wSize = Math.round(hk.heroW * 0.94);

    bCtx.save();
    bCtx.globalAlpha = 1.0;
    bCtx.translate(hk.footX, hk.footY);
    const smoothTilt = sdAtkP >= 0 ? Math.sin(sdAtkP * Math.PI) * 0.035 : 0;
    bCtx.rotate(smoothTilt);
    bCtx.drawImage(heroSpr, -hk.heroW * 0.5, -hk.heroH, hk.heroW, hk.heroH);
    // Weapon anchored tightly to SD Hero's right fist (rx=0.80, ry=0.58)!
    bCtx.save();
    bCtx.translate(-hk.heroW * 0.5 + hk.heroW * 0.80, -hk.heroH + hk.heroH * 0.58);
    bCtx.rotate(wAng);
    const wOffX = -wSize * 0.22, wOffY = -wSize * 0.78;
    const bQual = getWeaponQualityMeta(S.weaponQuality);
    if (bQual.gleam >= 2) {
      bCtx.save();
      bCtx.shadowColor = bQual.glow;
      bCtx.shadowBlur = bQual.gleam >= 3 ? 14 : 8;
      bCtx.drawImage(eqSpr, wOffX, wOffY, wSize, wSize);
      bCtx.restore();
    } else {
      bCtx.drawImage(eqSpr, wOffX, wOffY, wSize, wSize);
    }
    drawBladeSparkles(bCtx, wOffX, wOffY, wSize, S.weaponQuality, calmFloatTime);
    bCtx.restore();
    bCtx.restore();

    // ALL 10 ADOPTED SD COMPANION PETS SIMULTANEOUSLY VISIBLE ON BATTLEFIELD (Relaxed calm floating!)
    const adoptedPets = (D.PETS || []).filter(p => (S.pets && S.pets[p.id] || 0) > 0);
    const petSlotsById = [
      { x: 162, y: GROUND_Y + 14, amp: 2.6, freq: 2.6, air: false }, // 0: Cheese Cat
      { x: 192, y: GROUND_Y + 16, amp: 2.8, freq: 2.8, air: false }, // 1: Shiba Inu
      { x: 222, y: GROUND_Y + 15, amp: 3.4, freq: 2.4, air: false }, // 2: Gold Slime
      { x: 130, y: GROUND_Y - 92, amp: 4.5, freq: 2.1, air: true  }, // 3: Wise Owl
      { x: 164, y: GROUND_Y - 102,amp: 5.0, freq: 2.3, air: true  }, // 4: Baby Dragon
      { x: 198, y: GROUND_Y - 108,amp: 5.0, freq: 2.2, air: true  }, // 5: Mini Pegasus
      { x: 250, y: GROUND_Y + 13, amp: 2.6, freq: 2.5, air: false }, // 6: Space Corgi
      { x: 232, y: GROUND_Y - 100,amp: 5.2, freq: 2.0, air: true  }, // 7: Nebula Phoenix
      { x: 96,  y: GROUND_Y - 94, amp: 4.6, freq: 2.4, air: true  }, // 8: Saturn Star Fairy
      { x: 62,  y: GROUND_Y - 90, amp: 4.4, freq: 1.9, air: true  }  // 9: Cosmic Unicorn
    ];
    adoptedPets.forEach((pet, pi) => {
      const ps = petSlotsById[pet.spriteId % petSlotsById.length];
      const pSpr = P.getPetSprite ? P.getPetSprite(pet.spriteId) : null;
      if (!pSpr) return;
      const px = ps.x + (ps.air ? Math.cos(calmFloatTime * 1.1 + pi * 1.1) * 4.2 : 0);
      const py = ps.y + Math.sin(calmFloatTime * ps.freq + pi * 1.7) * ps.amp;
      const pSz = ps.air ? 38 : 36;
      const pAw = (S.petAwaken && S.petAwaken[pet.id]) || 0;
      bCtx.save();
      if (!ps.air) {
        bCtx.globalAlpha = 0.36;
        bCtx.fillStyle = '#000';
        bCtx.beginPath(); bCtx.ellipse(px, ps.y + 1, 11, 2.8, 0, 0, Math.PI * 2); bCtx.fill();
      }
      if (pAw > 0) {
        bCtx.globalAlpha = 0.65;
        bCtx.strokeStyle = '#fde047';
        bCtx.lineWidth = 1.6;
        bCtx.beginPath();
        bCtx.ellipse(px, py - pSz * 0.46, pSz * 0.52, pSz * 0.22, Math.sin(calmFloatTime + pi) * 0.15, 0, Math.PI * 2);
        bCtx.stroke();
        bCtx.shadowColor = '#fde047';
        bCtx.shadowBlur = 7;
      }
      bCtx.globalAlpha = 1.0;
      bCtx.drawImage(pSpr, px - pSz * 0.5, py - pSz, pSz, pSz);
      if (pAw > 0) {
        bCtx.shadowBlur = 0;
        bCtx.fillStyle = '#7dd3fc';
        drawStar4(bCtx, px, py - pSz - 2, 4.2, 1.5, calmFloatTime * 1.8 + pi);
      }
      bCtx.restore();
    });

    // Sleek Translucent Crescent Slash Arc (Lets monsters & hero artwork shine cleanly!)
    if (hk.pose.slashArcAlpha > 0.02) {
      bCtx.save();
      bCtx.translate(hk.footX + 22, hk.footY - 62);
      const startA = -1.62;
      const sweepA = 2.45 * Math.min(1, hk.pose.slashArcProgress * 1.12);
      const endA = startA + sweepA;
      bCtx.lineCap = 'round';
      bCtx.strokeStyle = stats.wData.aura || stats.wData.waveColor;
      bCtx.globalAlpha = hk.pose.slashArcAlpha * 0.14;
      bCtx.lineWidth = 14;
      bCtx.beginPath(); bCtx.arc(0, 0, 74, startA, endA); bCtx.stroke();
      bCtx.strokeStyle = stats.wData.waveColor;
      bCtx.globalAlpha = hk.pose.slashArcAlpha * 0.30;
      bCtx.lineWidth = 6.5;
      bCtx.beginPath(); bCtx.arc(0, 0, 72, startA + 0.08, endA); bCtx.stroke();
      bCtx.strokeStyle = '#ffffff';
      bCtx.globalAlpha = hk.pose.slashArcAlpha * 0.32;
      bCtx.lineWidth = 2.0;
      bCtx.beginPath(); bCtx.arc(0, 0, 76, startA + 0.28, endA); bCtx.stroke();
      bCtx.restore();
    }

    if (goldenGoblin) {
      const gSpr = P.getGoldenGoblinSprite();
      const gy = goldenGoblin.y + Math.abs(Math.sin(calmFloatTime * 5.2)) * -10;
      bCtx.save();
      bCtx.globalAlpha = 1.0;
      bCtx.drawImage(gSpr, goldenGoblin.x - 38, gy - 72, 76, 76);
      bCtx.font = 'bold 11px DungGeunMo, sans-serif';
      bCtx.fillStyle = '#000'; bCtx.fillText(`💰터치!(${goldenGoblin.life.toFixed(0)}s)`, goldenGoblin.x - 31, gy - 75);
      bCtx.fillStyle = '#fde047'; bCtx.fillText(`💰터치!(${goldenGoblin.life.toFixed(0)}s)`, goldenGoblin.x - 32, gy - 76);
      bCtx.restore();
    }

    // 100% SOLID, CRISP, UNDISTORTED SD ENEMIES & BOSSES (4-tier true creature scale + towering Bosses!)
    enemies.forEach(en => {
      const extIdx = en.isBoss
        ? D.BOSS_MONSTER_SPRITE_IDS[en.type % D.BOSS_MONSTER_SPRITE_IDS.length]
        : D.NORMAL_MONSTER_SPRITE_IDS[en.type % D.NORMAL_MONSTER_SPRITE_IDS.length];
      const spr = P.getMonsterSprite(en.type, en.isBoss);
      const sz = getEnemyVisualSize(en);
      const flipDir = (D.MONSTER_FLIP_X && D.MONSTER_FLIP_X[extIdx]) ? -1 : 1;
      const idleBob = Math.sin(calmFloatTime * 2.2 + en.breathPhase) * 1.6;
      const footX = en.x + en.lungeOffset, footY = en.y;
      const vObj = (D.MONSTER_VARIANTS && D.MONSTER_VARIANTS[en.variantIdx || 0]) || { hue: 0, sat: 1 };

      bCtx.fillStyle = 'rgba(0,0,0,0.48)';
      bCtx.beginPath(); bCtx.ellipse(footX, footY + 2, sz * 0.34, en.isBoss ? 10 : 6, 0, 0, Math.PI * 2); bCtx.fill();

      bCtx.save();
      bCtx.globalAlpha = 1.0;
      bCtx.translate(footX, footY + idleBob);
      bCtx.scale(flipDir, 1);
      if (vObj.hue) bCtx.filter = `hue-rotate(${vObj.hue}deg) saturate(${vObj.sat})`;
      bCtx.drawImage(spr, -sz * 0.5, -sz, sz, sz);
      bCtx.restore();

      const bw = en.isBoss ? 124 : Math.min(82, Math.max(50, Math.round(sz * 0.65)));
      const bx = footX - bw / 2;
      const by = Math.max(114, footY - sz - 8);
      bCtx.fillStyle = 'rgba(6, 9, 16, 0.9)'; bCtx.fillRect(bx, by, bw, 6);
      bCtx.fillStyle = en.isBoss ? '#f43f5e' : '#ef4444';
      bCtx.fillRect(bx + 1, by + 1, Math.max(0, (bw - 2) * (en.hp / en.maxHp)), 4);
    });

    deadCorpses.forEach(dc => {
      const spr = P.getMonsterSprite(dc.type, dc.isBoss);
      bCtx.save();
      bCtx.globalAlpha = Math.max(0, (dc.life / dc.maxLife) * 0.75);
      bCtx.translate(dc.x, dc.y);
      bCtx.rotate(dc.rot);
      bCtx.drawImage(spr, -dc.sz * 0.5, -dc.sz * 0.5, dc.sz, dc.sz);
      bCtx.restore();
    });

    // Forward Layer Projectiles (Translucent Sword Waves — lets monster artwork remain clearly visible!)
    projectiles.forEach(pr => {
      if (pr.kind !== 'wave') return;
      bCtx.save();
      bCtx.translate(pr.x, pr.y);
      bCtx.globalAlpha = 0.26;
      bCtx.strokeStyle = pr.color; bCtx.lineWidth = 3.2;
      bCtx.beginPath(); bCtx.arc(-10, 0, 24, -0.74, 0.74); bCtx.stroke();
      bCtx.globalAlpha = 0.20;
      bCtx.strokeStyle = '#ffffff'; bCtx.lineWidth = 1.2;
      bCtx.beginPath(); bCtx.arc(-8, 0, 24, -0.52, 0.52); bCtx.stroke();
      bCtx.restore();
    });

    // V9.0.0: Crisp 1-Line Satirical Comic Speech Bubbles (Hero & Monster Banter!)
    if (speechLife > 0 && speechText) {
      const drawBubble = (cx, cy, txt, isHero) => {
        bCtx.save();
        bCtx.font = 'bold 10.5px "Malgun Gothic", sans-serif';
        const tw = Math.min(185, bCtx.measureText(txt).width + 18);
        const th = 22;
        const bx = Math.max(8, Math.min(W - tw - 8, cx - tw * 0.5));
        const by = Math.max(106, cy - th);
        const alpha = Math.min(1, speechLife * 2.2);
        bCtx.globalAlpha = alpha;
        bCtx.fillStyle = isHero ? '#fffbeb' : '#fef2f2';
        bCtx.strokeStyle = isHero ? '#78350f' : '#991b1b';
        bCtx.lineWidth = 1.6;
        bCtx.beginPath();
        bCtx.roundRect(bx, by, tw, th, 8);
        bCtx.fill(); bCtx.stroke();
        // Little pointer tail
        const tx = Math.max(bx + 12, Math.min(bx + tw - 12, cx));
        bCtx.beginPath();
        bCtx.moveTo(tx - 4, by + th);
        bCtx.lineTo(tx, by + th + 5);
        bCtx.lineTo(tx + 4, by + th);
        bCtx.closePath();
        bCtx.fill(); bCtx.stroke();
        bCtx.fillStyle = isHero ? '#451a03' : '#7f1d1d';
        bCtx.textAlign = 'center';
        bCtx.textBaseline = 'middle';
        bCtx.fillText(txt, bx + tw * 0.5, by + th * 0.5 + 0.5, tw - 10);
        bCtx.restore();
      };
      if (speechSide === 'hero') {
        drawBubble(hk.footX + 6, hk.drawY - 8, speechText, true);
      } else if (enemies.length > 0) {
        const fe = enemies[0];
        const fSz = getEnemyVisualSize(fe);
        drawBubble(fe.x + fe.lungeOffset, Math.max(128, fe.y - fSz - 24), speechText, false);
      }
    }

    if (stats.isCeilingGate || glassFlash > 0) {
      const alpha = stats.isCeilingGate ? (0.22 + Math.min(0.35, S.grudgeStacks * 0.015) + glassFlash * 0.4) : glassFlash * 0.5;
      bCtx.strokeStyle = `rgba(125, 211, 252, ${alpha})`;
      bCtx.lineWidth = 2.5; bCtx.strokeRect(W - 22, 0, 20, H);
      const cracks = Math.min(14, S.grudgeStacks + (glassFlash > 0 ? 3 : 0));
      for (let c = 0; c < cracks; c++) {
        const cy = 24 + ((c * 34) % (H - 48));
        bCtx.beginPath(); bCtx.moveTo(W - 3, cy); bCtx.lineTo(W - 18 - (c % 3) * 6, cy + (c % 2 === 0 ? 12 : -12)); bCtx.lineTo(W - 30, cy + 5); bCtx.stroke();
      }
    }

    lightningBolts.forEach(lb => {
      const a = Math.max(0, lb.life / (lb.maxLife || 0.25));
      bCtx.save();
      bCtx.globalAlpha = a;
      bCtx.lineCap = 'round';
      bCtx.lineJoin = 'round';
      const drawPath = () => {
        bCtx.beginPath();
        bCtx.moveTo(lb.x - 14, -battleView.offY);
        bCtx.lineTo(lb.x + 16, 70);
        bCtx.lineTo(lb.x - 18, 155);
        bCtx.lineTo(lb.x + 12, 240);
        bCtx.lineTo(lb.x, GROUND_Y);
      };
      // Outer golden-cyan god aura
      bCtx.strokeStyle = lb.divine ? '#fde047' : '#38bdf8';
      bCtx.lineWidth = lb.divine ? 18 : 8;
      drawPath(); bCtx.stroke();
      // Mid electric cyan
      bCtx.strokeStyle = '#38bdf8';
      bCtx.lineWidth = lb.divine ? 9 : 4.5;
      drawPath(); bCtx.stroke();
      // Inner blinding white core
      bCtx.strokeStyle = '#ffffff';
      bCtx.lineWidth = lb.divine ? 4 : 2;
      drawPath(); bCtx.stroke();
      // Impact shockwave ring on ground
      if (lb.divine) {
        const rad = 22 + (1 - a) * 58;
        bCtx.strokeStyle = '#fde047';
        bCtx.lineWidth = 3.5;
        bCtx.beginPath(); bCtx.ellipse(lb.x, GROUND_Y, rad, rad * 0.28, 0, 0, Math.PI * 2); bCtx.stroke();
      }
      bCtx.restore();
    });
    particles.forEach(pt => {
      bCtx.save();
      bCtx.globalAlpha = Math.max(0, Math.min(0.34, (pt.life / (pt.maxLife || 0.28)) * 0.34));
      bCtx.fillStyle = pt.color;
      bCtx.fillRect(pt.x, pt.y, pt.size, pt.size);
      bCtx.restore();
    });
    floatTexts.forEach(ft => {
      bCtx.save();
      bCtx.globalAlpha = Math.max(0, Math.min(0.90, ft.life / ft.maxLife));
      bCtx.textAlign = 'center';
      bCtx.font = (ft.big ? '900 15px ' : '700 12px ') + 'DungGeunMo, Malgun Gothic, sans-serif';
      bCtx.lineWidth = 3.0;
      bCtx.strokeStyle = '#090b12';
      const drawFx = Math.max(46, Math.min(LOGICAL_W - 46, ft.x));
      bCtx.strokeText(ft.text, drawFx, ft.y);
      bCtx.fillStyle = ft.color;
      bCtx.fillText(ft.text, drawFx, ft.y);
      bCtx.restore();
    });
    bCtx.restore();
  }

  function runAutoSystems(stepDt) {
    if (!gameStarted || !isFinite(stepDt) || stepDt <= 0) return;
    const stats = getStats();

    if (S.autoAnvil) {
      try {
        autoAnvilProg += stepDt * 1.85 * stats.autoAnvilSpeed;
        if (autoAnvilProg >= 1) {
          autoAnvilProg = 0;
          // Turbo Auto-Anvil: rockets through surplus Enhancement Stones cleanly (up to 15 strikes/tick!)
          const firstCost = stats.enhanceStoneCost;
          const burstCap = S.stones >= firstCost * 200 ? 15 : (S.stones >= firstCost * 20 ? 5 : 1);
          for (let b = 0; b < burstCap; b++) {
            const stCur = getStats();
            if (S.stones < stCur.enhanceStoneCost) break;
            tryEnhanceWeapon(burstCap > 1);
          }
        }
      } catch (_) {}
    }

    if (S.autoBox || S.autoArmorAI) {
      try {
        autoBoxTimer += stepDt;
        if (autoBoxTimer >= 1.2) {
          autoBoxTimer = 0;
          const boxBatch = S.autoArmorAI ? 120 : 25;
          if (Math.floor(S.boxes) >= 1) {
            openArmorBoxes(Math.min(boxBatch, Math.floor(S.boxes)), true);
          }
          const maxSynthTier = Math.min(15, Math.floor(S.maxStage / 15) + 1);
          let didSynth = false, autoRecycledPts = 0;
          D.ARMOR_SLOTS.forEach(slotMeta => {
            const item = S.equippedArmor[slotMeta.slot];
            while (item && item.dupeCount >= 5 && item.tier < maxSynthTier) {
              item.dupeCount -= 5; item.tier++;
              const discKey = slotMeta.slot + '_' + item.tier;
              if (!S.discoveredArmorKeys.includes(discKey)) S.discoveredArmorKeys.push(discKey);
              didSynth = true;
            }
            if (item && item.tier >= 15 && item.dupeCount >= 25) {
              const chunks = Math.floor(item.dupeCount / 25);
              item.dupeCount -= chunks * 25;
              autoRecycledPts += chunks;
            }
          });
          if (autoRecycledPts > 0) S.relicPts = (S.relicPts || 0) + autoRecycledPts;
          if (didSynth || autoRecycledPts > 0) {
            if (didSynth) showToast('🤖 자동 5→1 갑주 상위 합성 완료!');
            updateHUD();
            if (S.activeTab === 'armor') renderActiveTab();
          }
        }
      } catch (_) {}
    }

    if (S.autoArmorAI) {
      try {
        autoArmorTimer += stepDt;
        if (autoArmorTimer >= 1.1) {
          autoArmorTimer = 0;
          const stNow = getStats();
          const reserveStones = S.autoAnvil ? stNow.enhanceStoneCost : 0;
          const surplus = Math.max(0, S.stones - reserveStones);
          if (surplus > 0) {
            let changed = false;
            const ev = previewEvenArmorUpgrade(surplus * 0.55);
            if (ev.totalLevels > 0 && S.stones >= ev.totalCost) {
              S.stones -= ev.totalCost;
              D.ARMOR_SLOTS.forEach(sm => {
                const it = S.equippedArmor[sm.slot];
                if (it && it.plus < ev.targetPlus) it.plus = ev.targetPlus;
              });
              changed = true;
            }
            const remSurplus = Math.max(0, S.stones - reserveStones);
            const ap = previewStoneAlchemy(remSurplus * 0.65);
            if (ap.steps > 0 && S.stones >= ap.cost) {
              S.stones -= ap.cost;
              S.stoneAlchemyCount = (S.stoneAlchemyCount || 0) + ap.steps;
              S.relicPts = (S.relicPts || 0) + ap.ptsGain;
              changed = true;
            }
            if (changed) {
              updateHUD();
              if (S.activeTab === 'armor') renderActiveTab();
            }
          }
        }
      } catch (_) {}
    }

    if (S.autoDungeonAI) {
      try {
        autoDungeonTimer += stepDt;
        if (autoDungeonTimer >= 1.1) {
          autoDungeonTimer = 0;
          let didDungeon = false;
          let climbed = 0, towerGainPts = 0;
          let curAtk = getStats().atk;
          while (climbed < 15) {
            const req = Math.floor(180 * Math.pow(1.38, S.towerFloor || 0));
            if (!isFinite(req) || curAtk < req) break;
            S.towerFloor = (S.towerFloor || 0) + 1;
            const pts = 2 + Math.floor(S.towerFloor / 5);
            S.relicPts = (S.relicPts || 0) + pts;
            towerGainPts += pts;
            climbed++;
            curAtk = getStats().atk;
          }
          if (climbed > 0) didDungeon = true;

          if ((S.tickets || 0) >= 1) {
            S.tickets -= 1;
            const stNow = getStats();
            if ((S.mineLv || 1) <= (S.vaultLv || 1)) {
              const mRew = Math.max(25, Math.floor(stNow.stonePerSec * 210 + (S.mineLv || 1) * 18));
              S.stones += mRew;
              S.mineLv = (S.mineLv || 1) + 1;
            } else {
              const vBox = 8 + Math.min(28, (S.vaultLv || 1) * 2);
              S.boxes += vBox;
              S.cash += Math.floor(stNow.cashPerSec * 120 + 500);
              S.vaultLv = (S.vaultLv || 1) + 1;
            }
            didDungeon = true;
          }
          if (didDungeon) {
            if (climbed >= 5) showToast(`🤖 AI 토벌: 무한의 탑 +${climbed}층 돌파 (${S.towerFloor}F · 🏅+${fmtNum(towerGainPts)})`);
            updateHUD();
            if (S.activeTab === 'dungeon') renderActiveTab();
          }
        }
      } catch (_) {}
    }

    if (S.autoPromote) {
      try {
        autoPromoteTimer += stepDt;
        if (autoPromoteTimer >= 0.75) {
          autoPromoteTimer = 0;
          const stNow = getStats();
          // Handles BOTH regular step promotions AND Glass Ceiling breakthroughs automatically!
          if (S.cash >= stNow.promoteCost) {
            tryPromote();
          }
        }
      } catch (_) {}
    }

    if (S.autoQuest) {
      try {
        autoQuestTimer += stepDt;
        if (autoQuestTimer >= 0.85) {
          autoQuestTimer = 0;
          let claimedCnt = 0;
          const stQ = getStats();
          for (let pass = 0; pass < 15; pass++) {
            let stepHit = false;
            const qNow = getCurrentQuest();
            if (qNow.cur >= qNow.max) {
              qNow.claim();
              S.questStep = (S.questStep || 0) + 1;
              claimedCnt++; stepHit = true;
            }
            (D.REPEAT_QUESTS || []).forEach(rq => {
              const curLv = (S.repeatQuestLv && S.repeatQuestLv[rq.id]) || 0;
              const goal = Math.max(1, Math.floor(rq.baseGoal * Math.pow(rq.goalMult, curLv)));
              const curVal = S[rq.statKey] || 0;
              if (curVal >= goal) {
                S.cash += Math.max(250, Math.floor(stQ.cashPerSec * rq.cashSec * (1 + curLv * 0.25)));
                S.stones += Math.max(15, Math.floor(stQ.stonePerSec * rq.stoneSec * (1 + curLv * 0.25)));
                S.boxes += rq.boxes;
                S.relicPts = (S.relicPts || 0) + rq.relicPts;
                if (!S.repeatQuestLv) S.repeatQuestLv = {};
                S.repeatQuestLv[rq.id] = curLv + 1;
                claimedCnt++; stepHit = true;
              }
            });
            if (!stepHit) break;
          }
          if (claimedCnt > 0) {
            sound.playSfx('goblin_catch');
            showToast(`🤖 퀘스트 완료 보상 ${claimedCnt}건 자동 일괄 수령 완료!`);
            updateHUD();
            if (S.activeTab === 'realestate' && S.subTabEstate === 'quests') renderActiveTab();
          }
        }
      } catch (_) {}
    }

    if (S.autoRebirth) {
      try {
        autoRebirthTimer += stepDt;
        if (autoRebirthTimer >= 0.85) {
          autoRebirthTimer = 0;
          const earnedLots = Math.floor(S.maxStage / 10);
          const claimedLots = S.claimedDistrictLots || 0;
          const availLots = Math.max(0, earnedLots - claimedLots);
          if (availLots > 0) {
            let totalClaimPts = 0;
            for (let i = 1; i <= availLots; i++) {
              totalClaimPts += Math.floor(15 + Math.pow(claimedLots + i, 1.25) * 12);
            }
            S.claimedDistrictLots = claimedLots + availLots;
            S.relicPts = (S.relicPts || 0) + totalClaimPts;
            S.tickets = Math.min(12, (S.tickets || 0) + Math.min(12, availLots * 2));
            saveStateNow();
            sound.playSfx('fever_start');
            showToast(`🤖 자동 신도시 청약 ${availLots}개 단지 당첨! 🏅+${fmtNum(totalClaimPts)}점`);
            updateHUD();
            if (S.activeTab === 'realestate' && S.subTabEstate === 'rebirth') renderActiveTab();
          }
        }
      } catch (_) {}
    }

    if (S.autoAwaken) {
      try {
        autoAwakenTimer += stepDt;
        if (autoAwakenTimer >= 1.1) {
          autoAwakenTimer = 0;
          const res = awakenAllEligible('both', true);
          if (res.compDone > 0 || res.petDone > 0) {
            showToast(`🤖 자동 각성 완료! (용병 +${res.compDone} · 펫 +${res.petDone} · 🏅-${fmtNum(res.spent)})`);
            updateHUD();
            if (S.activeTab === 'companions') renderActiveTab();
          }
        }
      } catch (_) {}
    }

    if (S.autoCook) {
      try {
        autoCookTimer += stepDt;
        if (autoCookTimer >= 2.2) {
          autoCookTimer = 0;
          if (!S.cookingBuffs) S.cookingBuffs = {};
          const prefOrder = S.maxStage >= 3601
            ? ['cook_ambrosia', 'cook_michelin', 'cook_omakase']
            : (S.maxStage >= 1601 ? ['cook_michelin', 'cook_chicken', 'cook_ramen'] : ['cook_gimbap', 'cook_ramen', 'cook_chicken']);
          let cookedAny = false;
          prefOrder.forEach(rid => {
            if ((S.cookingBuffs[rid] || 0) < 300) {
              if (cookDish(rid, true)) cookedAny = true;
            }
          });
          if (cookedAny) {
            updateHUD();
            if (S.activeTab === 'cooking') renderActiveTab();
          }
        }
      } catch (_) {}
    }
  }

  function primeAndRunAutoSystems() {
    autoAnvilProg = 1.0;
    autoBoxTimer = 2.0;
    autoArmorTimer = 2.0;
    autoDungeonTimer = 2.0;
    autoPromoteTimer = 2.0;
    autoQuestTimer = 2.0;
    autoRebirthTimer = 2.0;
    autoAwakenTimer = 2.0;
    autoCookTimer = 3.0;
    runAutoSystems(0.05);
  }

  // V11.2.0: Live Animated My Room Diorama State (Minjun living & moving naturally in his current home!)
  const myRoomImgCache = {};
  const myRoomAnim = {
    x: 0.46, targetX: 0.62, facing: 1,
    state: 'walk', timer: 3.2, walkPhase: 0,
    hopY: 0, hopVy: 0, emote: '☕', emoteLife: 0,
    motes: Array.from({ length: 10 }, (_, i) => ({
      x: (i * 0.11 + 0.05) % 1, y: (i * 0.17 + 0.1) % 0.85,
      vx: 0.008 + (i % 3) * 0.004, vy: -0.012 - (i % 4) * 0.004, r: 1.2 + (i % 3) * 0.6
    })),
    petStates: [
      { x: 0.28, tx: 0.34, facing: 1, phase: 0.4, timer: 2.5 },
      { x: 0.66, tx: 0.58, facing: -1, phase: 1.7, timer: 3.1 },
      { x: 0.78, tx: 0.72, facing: -1, phase: 2.9, timer: 2.2 }
    ]
  };

  function getMyRoomImage(src) {
    if (!src) return null;
    if (!myRoomImgCache[src]) {
      const img = new Image();
      img.src = src;
      myRoomImgCache[src] = img;
    }
    return myRoomImgCache[src];
  }

  function renderMyRoomLiving(dt, stats) {
    const cvs = document.getElementById('myroom-living-canvas');
    if (!cvs || S.activeTab !== 'myroom') return;
    const rect = cvs.getBoundingClientRect();
    const cssW = Math.max(240, Math.round(rect.width || 380));
    const cssH = Math.max(140, Math.round(rect.height || 200));
    const dpr = Math.min(2, Math.max(1.25, window.devicePixelRatio || 1.5));
    const tW = Math.round(cssW * dpr), tH = Math.round(cssH * dpr);
    if (cvs.width !== tW || cvs.height !== tH) { cvs.width = tW; cvs.height = tH; }
    const ctx = cvs.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const W = cssW, H = cssH;

    const curRoom = D.getMyRoomStage(S.rankIdx, S.maxStage);
    const bgImg = getMyRoomImage(curRoom && curRoom.img);
    if (bgImg && bgImg.complete && bgImg.naturalWidth > 0) {
      const iRatio = bgImg.naturalWidth / bgImg.naturalHeight;
      const cRatio = W / H;
      let sx = 0, sy = 0, sw = bgImg.naturalWidth, sh = bgImg.naturalHeight;
      if (iRatio > cRatio) { sw = sh * cRatio; sx = (bgImg.naturalWidth - sw) * 0.5; }
      else { sh = sw / cRatio; sy = (bgImg.naturalHeight - sh) * 0.5; }
      ctx.drawImage(bgImg, sx, sy, sw, sh, 0, 0, W, H);
    } else {
      const g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, '#2a1d15'); g.addColorStop(1, '#120d0a');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    }

    // Subtle warm indoor vignette & floating sunlit dust motes
    const vig = ctx.createRadialGradient(W * 0.5, H * 0.48, H * 0.25, W * 0.5, H * 0.5, W * 0.72);
    vig.addColorStop(0, 'rgba(0,0,0,0)');
    vig.addColorStop(1, 'rgba(8, 6, 12, 0.34)');
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, W, H);

    ctx.save();
    ctx.fillStyle = 'rgba(254, 243, 199, 0.36)';
    myRoomAnim.motes.forEach(m => {
      m.x = (m.x + m.vx * dt + 1) % 1;
      m.y = (m.y + m.vy * dt + 0.85) % 0.85;
      ctx.beginPath();
      ctx.arc(m.x * W, m.y * H, m.r, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.restore();

    const floorY = H * 0.88;

    // Corner Weapon Display Stand (Minjun's current Excalibur resting peacefully at home!)
    const wpnSpr = P.getWeaponSprite ? P.getWeaponSprite(stats.activeWeaponSkin) : null;
    if (wpnSpr) {
      const sx = W * 0.12, sy = floorY - 2;
      ctx.save();
      ctx.fillStyle = 'rgba(0, 0, 0, 0.42)';
      ctx.beginPath(); ctx.ellipse(sx, sy + 2, 18, 5, 0, 0, Math.PI * 2); ctx.fill();
      ctx.translate(sx, sy - 22);
      ctx.rotate(-0.18 + Math.sin(calmFloatTime * 1.4) * 0.03);
      ctx.shadowColor = 'rgba(250, 204, 21, 0.45)';
      ctx.shadowBlur = 8;
      ctx.drawImage(wpnSpr, -22, -26, 44, 44);
      ctx.restore();
    }

    // Update Minjun's natural indoor life cycle (walk -> relax/eat/stretch -> walk!)
    myRoomAnim.timer -= dt;
    if (myRoomAnim.emoteLife > 0) myRoomAnim.emoteLife = Math.max(0, myRoomAnim.emoteLife - dt);
    if (myRoomAnim.hopY > 0 || myRoomAnim.hopVy !== 0) {
      myRoomAnim.hopY += myRoomAnim.hopVy * dt;
      myRoomAnim.hopVy -= 260 * dt;
      if (myRoomAnim.hopY <= 0) { myRoomAnim.hopY = 0; myRoomAnim.hopVy = 0; }
    }

    if (myRoomAnim.state === 'walk') {
      const dx = myRoomAnim.targetX - myRoomAnim.x;
      const spd = 0.14;
      if (Math.abs(dx) < 0.015) {
        myRoomAnim.x = myRoomAnim.targetX;
        const activities = [
          { st: 'rest', em: '☕' },
          { st: 'eat',  em: '🍜' },
          { st: 'stretch', em: '✨' },
          { st: 'rest', em: '🎵' },
          { st: 'rest', em: '💤' }
        ];
        const pick = activities[Math.floor(Math.random() * activities.length)];
        myRoomAnim.state = pick.st;
        myRoomAnim.emote = pick.em;
        myRoomAnim.emoteLife = 2.4;
        myRoomAnim.timer = 2.6 + Math.random() * 2.2;
        if (pick.st === 'stretch') myRoomAnim.hopVy = 95;
      } else {
        myRoomAnim.facing = dx >= 0 ? 1 : -1;
        myRoomAnim.x += Math.sign(dx) * Math.min(Math.abs(dx), spd * dt);
        myRoomAnim.walkPhase += dt * 9.5;
      }
    } else {
      myRoomAnim.walkPhase += dt * 2.4;
      if (myRoomAnim.timer <= 0) {
        myRoomAnim.state = 'walk';
        myRoomAnim.targetX = 0.22 + Math.random() * 0.58;
        myRoomAnim.timer = 5.0;
      }
    }

    // Draw up to 3 unlocked pets living happily on the floor with Minjun!
    const ownedPets = (D.PETS || []).filter(p => ((S.pets && S.pets[p.id]) || 0) > 0).slice(0, 3);
    ownedPets.forEach((pet, idx) => {
      const ps = myRoomAnim.petStates[idx];
      if (!ps) return;
      ps.timer -= dt;
      ps.phase += dt * 4.5;
      const pdx = ps.tx - ps.x;
      if (Math.abs(pdx) > 0.012) {
        ps.facing = pdx >= 0 ? 1 : -1;
        ps.x += Math.sign(pdx) * Math.min(Math.abs(pdx), 0.08 * dt);
      } else if (ps.timer <= 0) {
        ps.tx = Math.max(0.18, Math.min(0.84, myRoomAnim.x + (Math.random() - 0.5) * 0.36));
        ps.timer = 2.4 + Math.random() * 2.6;
      }
      const pSpr = P.getPetSprite ? P.getPetSprite(pet.spriteId) : null;
      if (!pSpr) return;
      const px = ps.x * W;
      const py = floorY + 2 + (idx % 2) * 3;
      const pSz = Math.min(36, Math.round(H * 0.19));
      const pBob = Math.abs(Math.sin(ps.phase)) * (Math.abs(pdx) > 0.012 ? 4.5 : 1.5);
      ctx.save();
      ctx.fillStyle = 'rgba(0,0,0,0.36)';
      ctx.beginPath(); ctx.ellipse(px, py + 1, pSz * 0.36, 4, 0, 0, Math.PI * 2); ctx.fill();
      ctx.translate(px, py - pBob);
      if (ps.facing < 0) ctx.scale(-1, 1);
      ctx.drawImage(pSpr, -pSz * 0.5, -pSz, pSz, pSz);
      ctx.restore();
    });

    // Draw Living Kim Minjun in his real current SD costume!
    const heroSpr = P.getSdHeroSprite ? P.getSdHeroSprite(stats.activeHeroSkin) : P.getHeroSprite(stats.activeHeroSkin, 0);
    const hSz = Math.min(78, Math.round(H * 0.42));
    const hx = myRoomAnim.x * W;
    const isWalking = myRoomAnim.state === 'walk';
    const walkBob = isWalking ? Math.abs(Math.sin(myRoomAnim.walkPhase)) * 5.5 : Math.sin(myRoomAnim.walkPhase) * 1.4;
    const tilt = isWalking ? Math.sin(myRoomAnim.walkPhase) * 0.055 : 0;
    const squash = (myRoomAnim.state === 'rest' || myRoomAnim.state === 'eat') ? 0.96 : 1.0;

    ctx.save();
    ctx.fillStyle = 'rgba(0, 0, 0, 0.48)';
    ctx.beginPath(); ctx.ellipse(hx, floorY + 2, hSz * 0.34, 6.5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.translate(hx, floorY - walkBob - myRoomAnim.hopY);
    ctx.rotate(tilt);
    ctx.scale(myRoomAnim.facing, squash);
    ctx.drawImage(heroSpr, -hSz * 0.5, -hSz, hSz, hSz);
    ctx.restore();

    // Subtle minimal living icon floating above Minjun when relaxing/eating/happy (no bulky text dashboard!)
    if (myRoomAnim.emoteLife > 0 && myRoomAnim.emote) {
      const emAlpha = Math.min(1, myRoomAnim.emoteLife * 1.2);
      const emFloat = (2.4 - myRoomAnim.emoteLife) * 6;
      ctx.save();
      ctx.globalAlpha = emAlpha;
      ctx.font = '15px "Segoe UI Emoji", "Apple Color Emoji", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(myRoomAnim.emote, hx, floorY - hSz - 8 - emFloat);
      ctx.restore();
    }
  }

  function renderParallelRaid(dt, stats) {
    const cvs = document.getElementById('parallel-raid-canvas');
    if (!cvs || S.activeTab !== 'dungeon') return;
    // Match logical canvas resolution to actual CSS box (1:1 aspect ratio, ZERO horizontal stretching!)
    const rect = cvs.getBoundingClientRect();
    const cssW = Math.max(240, Math.round(rect.width || 380));
    const cssH = Math.max(72, Math.round(rect.height || 92));
    const dpr = Math.min(2, Math.max(1.25, window.devicePixelRatio || 1.5));
    const tW = Math.round(cssW * dpr), tH = Math.round(cssH * dpr);
    if (cvs.width !== tW || cvs.height !== tH) { cvs.width = tW; cvs.height = tH; }
    const ctx = cvs.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const W = cssW, H = cssH;

    pRaid.swingP = (pRaid.swingP + dt * 2.4) % 1;
    pRaid.timer -= dt;
    if (pRaid.lootLife > 0) pRaid.lootLife = Math.max(0, pRaid.lootLife - dt);
    if (pRaid.hitFlash > 0) pRaid.hitFlash = Math.max(0, pRaid.hitFlash - dt);
    const dmgStep = dt * (pRaid.maxHp / 5.5);
    pRaid.hp -= dmgStep;
    if (pRaid.hp <= 0 || pRaid.timer <= 0) {
      pRaid.hp = pRaid.maxHp;
      pRaid.timer = 18;
      pRaid.hitFlash = 0.35;
      if (S.raidMode === 'mine') {
        const gSt = Math.max(4, Math.floor(stats.stonePerSec * 12 + S.mineLv * 3));
        S.stones += gSt;
        pRaid.lootMsg = `⛏️ 병렬 채굴 +💎${fmtNum(gSt)}`;
      } else if (S.raidMode === 'vault') {
        const gCash = Math.max(120, Math.floor(stats.cashPerSec * 15 + 200));
        S.cash += gCash;
        S.ingredients = (S.ingredients || 0) + 4;
        pRaid.lootMsg = `💼 금고 압류 +${fmtKR(gCash)} · 🥬+4`;
      } else {
        S.relicPts = (S.relicPts || 0) + 1;
        pRaid.lootMsg = `🗼 탑 수련 +🏅1 가점석!`;
      }
      pRaid.lootLife = 1.8;
    }

    // Thematic backdrop per raid mode (cover-cropped cleanly without distortion)
    const bgKey = S.raidMode === 'mine' ? 'underground' : (S.raidMode === 'vault' ? 'gangnam' : 'cosmic_void');
    const bgImg = P.getBiomeImage ? (P.getBiomeImage(bgKey) || P.getBiomeImage('underground')) : null;
    if (bgImg && bgImg.complete && bgImg.naturalWidth > 0) {
      const iRatio = bgImg.naturalWidth / bgImg.naturalHeight;
      const cRatio = W / H;
      let sx = 0, sy = 0, sw = bgImg.naturalWidth, sh = bgImg.naturalHeight;
      if (iRatio > cRatio) { sw = sh * cRatio; sx = (bgImg.naturalWidth - sw) * 0.5; }
      else { sh = sw / cRatio; sy = (bgImg.naturalHeight - sh) * 0.5; }
      ctx.drawImage(bgImg, sx, sy, sw, sh, 0, 0, W, H);
      ctx.fillStyle = 'rgba(10, 6, 20, 0.38)';
      ctx.fillRect(0, 0, W, H);
    } else {
      const g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, '#1e1035'); g.addColorStop(1, '#0b0816');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    }

    // Floor line
    const floorY = H - 12;
    ctx.fillStyle = 'rgba(16, 11, 28, 0.72)';
    ctx.fillRect(0, floorY, W, 12);
    ctx.strokeStyle = S.raidMode === 'mine' ? '#a855f7' : (S.raidMode === 'vault' ? '#f59e0b' : '#38bdf8');
    ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(0, floorY); ctx.lineTo(W, floorY); ctx.stroke();

    // Compact centered 1:1 duel spacing (Hero at 34% W, Boss at 67% W — right in focal center!)
    const heroSpr = P.getSdHeroSprite ? P.getSdHeroSprite(stats.activeHeroSkin) : P.getHeroSprite(stats.activeHeroSkin, 0);
    const wpnSpr = P.getWeaponSprite(stats.activeWeaponSkin);
    const heroSz = Math.min(58, Math.round(H * 0.64));
    const hx = W * 0.33 + Math.sin(pRaid.swingP * Math.PI) * 10;
    const hy = floorY + 2;
    ctx.drawImage(heroSpr, hx - heroSz * 0.5, hy - heroSz, heroSz, heroSz);
    ctx.save();
    ctx.translate(hx + heroSz * 0.25, hy - heroSz * 0.42);
    ctx.rotate(-0.85 + Math.sin(pRaid.swingP * Math.PI) * 1.85);
    const wSz = Math.round(heroSz * 0.74);
    ctx.drawImage(wpnSpr, -wSz * 0.25, -wSz * 0.8, wSz, wSz);
    ctx.restore();

    // Crisp translucent slash arc between Hero & Boss
    if (pRaid.swingP > 0.35 && pRaid.swingP < 0.78) {
      ctx.save();
      ctx.globalAlpha = 0.50;
      ctx.strokeStyle = S.raidMode === 'mine' ? '#c084fc' : (S.raidMode === 'vault' ? '#fbbf24' : '#38bdf8');
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(hx + heroSz * 0.78, hy - heroSz * 0.48, 22, -0.8, 0.8);
      ctx.stroke();
      ctx.restore();
    }

    // Raid Boss on right — ALWAYS faces LEFT toward Hero using exact MONSTER_FLIP_X table!
    const bType = S.raidMode === 'mine' ? 5 : (S.raidMode === 'vault' ? 4 : 0);
    const bossSpriteId = (D.BOSS_MONSTER_SPRITE_IDS && D.BOSS_MONSTER_SPRITE_IDS[bType]) || 0;
    const bossFlipX = !!(D.MONSTER_FLIP_X && D.MONSTER_FLIP_X[bossSpriteId]);
    const bossSpr = P.getMonsterSprite(bType, true);
    const bossSz = Math.min(68, Math.round(H * 0.74));
    const bx = W * 0.68 + (pRaid.swingP > 0.45 && pRaid.swingP < 0.65 ? 4 : 0);
    ctx.save();
    ctx.translate(bx, hy);
    if (bossFlipX) ctx.scale(-1, 1);
    ctx.drawImage(bossSpr, -bossSz * 0.5, -bossSz, bossSz, bossSz);
    ctx.restore();

    // Boss HP Bar & Timer
    const pct = Math.max(0, Math.min(1, pRaid.hp / pRaid.maxHp));
    ctx.fillStyle = 'rgba(0,0,0,0.75)';
    ctx.fillRect(10, 5, W - 20, 11);
    ctx.fillStyle = S.raidMode === 'mine' ? '#a855f7' : (S.raidMode === 'vault' ? '#f59e0b' : '#38bdf8');
    ctx.fillRect(11, 6, (W - 22) * pct, 9);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 8.8px "Malgun Gothic", sans-serif';
    ctx.textAlign = 'center';
    const rTitle = S.raidMode === 'mine' ? `⛏️ 광산 골렘 Lv.${S.mineLv}` : (S.raidMode === 'vault' ? `💼 비밀금고 Lv.${S.vaultLv}` : `🗼 무한의 탑 ${S.towerFloor}F`);
    ctx.fillText(`${rTitle} · HP ${Math.round(pct * 100)}% (${Math.ceil(pRaid.timer)}s)`, W * 0.5, 13.5);

    if (pRaid.lootLife > 0 && pRaid.lootMsg) {
      ctx.save();
      ctx.globalAlpha = Math.min(1, pRaid.lootLife);
      ctx.fillStyle = '#fde047';
      ctx.font = 'bold 10.5px "Malgun Gothic", sans-serif';
      ctx.fillText(pRaid.lootMsg, W * 0.5, H - 28 - (1.8 - pRaid.lootLife) * 10);
      ctx.restore();
    }
  }

  function updateSimulation(rawDt) {
    const stats = getStats();
    if (!gameStarted) {
      renderWeaponPreview(rawDt, stats);
      renderBattlefield(rawDt, stats);
      return;
    }
    if (stats.cashPerSec > 0) S.cash += stats.cashPerSec * rawDt;
    if (stats.stonePerSec > 0) S.stones += stats.stonePerSec * rawDt;
    S.estateVaultSec = Math.min(600, (S.estateVaultSec || 0) + rawDt);
    if ((S.rentFeverTimer || 0) > 0) S.rentFeverTimer = Math.max(0, S.rentFeverTimer - rawDt);
    if (S.cookingBuffs) {
      Object.keys(S.cookingBuffs).forEach(k => {
        if (S.cookingBuffs[k] > 0) S.cookingBuffs[k] = Math.max(0, S.cookingBuffs[k] - rawDt);
      });
    }
    if (rivalCutinTimer > 0) {
      rivalCutinTimer -= rawDt;
      if (rivalCutinTimer <= 0) {
        const rc = document.getElementById('rival-cutin');
        if (rc) rc.classList.remove('show');
      }
    }
    // Era-Aware Satirical Speech Bubble rotation (Korea -> Global World Tour -> Cosmic Space!)
    speechTimer -= rawDt;
    if (speechLife > 0) speechLife = Math.max(0, speechLife - rawDt);
    if (speechTimer <= 0) {
      speechTimer = 4.6 + Math.random() * 1.4;
      speechSide = (speechSide === 'hero' && enemies.length > 0) ? 'monster' : 'hero';
      let pool;
      if (S.stage >= 3601) {
        pool = speechSide === 'hero' ? (D.COSMOS_HERO_SPEECH_LINES || D.HERO_SPEECH_LINES) : (D.COSMOS_MONSTER_SPEECH_LINES || D.MONSTER_SPEECH_LINES);
      } else if (S.stage >= 1601) {
        pool = speechSide === 'hero' ? (D.WORLD_HERO_SPEECH_LINES || D.HERO_SPEECH_LINES) : (D.WORLD_MONSTER_SPEECH_LINES || D.MONSTER_SPEECH_LINES);
      } else {
        pool = speechSide === 'hero' ? (D.HERO_SPEECH_LINES || []) : (D.MONSTER_SPEECH_LINES || []);
      }
      speechText = pool[Math.floor(Math.random() * pool.length)] || '';
      speechLife = 3.1;
    }
    if (glassFlash > 0) glassFlash = Math.max(0, glassFlash - rawDt);
    if (S.feverTimer > 0) {
      S.feverTimer = Math.max(0, S.feverTimer - rawDt);
      if (S.feverTimer === 0) sound.updateContextTheme(S.stage, inBossFight, false, S.activeTab);
    }

    if ((S.tickets || 0) < 12) {
      S.ticketProg = (S.ticketProg || 0) + rawDt / 720;
      if (S.ticketProg >= 1) {
        S.ticketProg -= 1;
        S.tickets = Math.min(12, (S.tickets || 0) + 1);
        showToast('🎫 지하감옥 출입증이 1장 충전되었습니다!');
      }
    }

    S.marketTimer = (S.marketTimer || 40) - rawDt;
    if (S.marketTimer <= 0) {
      S.marketIdx = ((S.marketIdx || 0) + 1) % D.MARKET_CYCLES.length;
      const nextM = D.MARKET_CYCLES[S.marketIdx];
      S.marketTimer = nextM.dur;
      if (nextM.id !== 'normal') showToast('📢 시장 시황 변동: ' + nextM.label);
      if (S.activeTab === 'realestate') renderActiveTab();
    }

    if (!goldenGoblin) {
      goblinSpawnTimer -= rawDt;
      if (goblinSpawnTimer <= 0) {
        goblinSpawnTimer = 65 + Math.random() * 45;
        goldenGoblin = { x: 420, y: GROUND_Y - 12, vx: -22, life: 10.0 };
        sound.playSfx('goblin_alert');
        showToast('💰 전장에 [떴다방 황금 고블린] 기습 출현! 터치하여 포획하세요!');
      }
    } else {
      goldenGoblin.x += goldenGoblin.vx * rawDt;
      goldenGoblin.life -= rawDt;
      if (goldenGoblin.life <= 0 || goldenGoblin.x < 120) goldenGoblin = null;
    }

    runAutoSystems(rawDt);

    const dt = rawDt * slowMoFactor;
    if (hitStopTimer > 0) {
      hitStopTimer -= dt;
      renderWeaponPreview(dt, stats);
      renderBattlefield(0, stats);
      return;
    }

    const speedMult = (S.feverTimer > 0 ? 1.55 : 1.0) * (1 + Math.min(1.5, (stats.lmSkipLv || 0) * 0.05)) * (stats.petAtkSpeedMult || 1.0);
    const walkAnimMult = Math.min(1.55, 1 + (speedMult - 1) * 0.30);
    heroAnimTimer += dt * walkAnimMult;
    calmFloatTime += dt;

    if (visSwingElapsed < visSwingDur) {
      visSwingElapsed += dt;
    }

    if (attackAnimElapsed < attackAnimDur) {
      const prevP = attackAnimElapsed / attackAnimDur;
      attackAnimElapsed += dt * speedMult;
      const curP = attackAnimElapsed / attackAnimDur;

      if (prevP < 0.48 && curP >= 0.48) {
        sound.playSfx(stats.wData.sfx || 'swing_light');
      }
      if (prevP < 0.62 && curP >= 0.62 && !waveReleasedInSwing) {
        waveReleasedInSwing = true;
        // Launch crisp translucent waves cleanly AHEAD of Hero's blade (preserving 100% total waveCount DPS without clutter!)
        const totalWaves = Math.max(1, stats.wData.waveCount || 1);
        const visWaves = Math.min(2, totalWaves);
        const totalMult = 1 + (totalWaves - 1) * 0.38;
        const perWaveDmg = (stats.atk * totalMult) / visWaves;
        for (let w = 0; w < visWaves; w++) {
          projectiles.push({ kind: 'wave', x: 242 + w * 14, y: GROUND_Y - 48 + (w - (visWaves - 1) * 0.5) * 14, vx: 420, dmg: perWaveDmg, color: stats.wData.waveColor, hitSet: new Set() });
        }
      }
    }
    heroAfterimages.length = 0;

    quipTimer -= rawDt;
    if (quipTimer <= -2.5) {
      quipText = D.QUIPS[Math.floor(Math.random() * D.QUIPS.length)];
      quipTimer = 4.2;
    }

    if (inBossFight) {
      bossTimer -= rawDt;
      if (bossTimer <= 0) {
        S.wave = WAVES_PER_STAGE - 1;
        showToast('⏳ 보스 타임오버! 자동 강화 후 다음 웨이브에서 재도전합니다.');
        spawnWave();
      }
    }

    // Generous duel spacing: monsters stand mid-way between Hero & right edge, right beneath centered following CRIT text!
    const MIN_NORMAL_X = 364;
    const MIN_BOSS_X = 376;
    let frontEnemy = null;
    for (let i = 0; i < enemies.length; i++) {
      const en = enemies[i];
      const floorX = en.isBoss ? MIN_BOSS_X : MIN_NORMAL_X;
      if (en.x < floorX) en.x = floorX;
      if (!frontEnemy || en.x < frontEnemy.x) frontEnemy = en;
    }
    const engageStopX = frontEnemy && frontEnemy.isBoss ? 380 : 368;
    if (!frontEnemy || frontEnemy.x > engageStopX) {
      // Decoupled from attack speedMult so enemies always march in at a calm, readable RPG pace (+20% with GTX-A Landmark)!
      const gtxMoveBoost = (stats.lmSkipLv || 0) >= 1 ? 1.20 : 1.0;
      const moveSpd = 108 * dt * (S.feverTimer > 0 ? 1.15 : 1.0) * gtxMoveBoost;
      scrollX += moveSpd;
      enemies.forEach(e => {
        const floorX = e.isBoss ? MIN_BOSS_X : MIN_NORMAL_X;
        e.x = Math.max(floorX, e.x - moveSpd);
      });
      dustTimer -= dt * walkAnimMult;
      if (dustTimer <= 0) {
        dustTimer = 0.16;
        particles.push({ x: 146, y: GROUND_Y - 2, vx: -55 - Math.random() * 25, vy: -22 - Math.random() * 16, color: '#94a3b8', size: 3.5, life: 0.26 });
      }
    }

    // Swing continuously whenever any enemy is visible on the battlefield (never interrupted by knockback!)
    if (frontEnemy && frontEnemy.x <= 448) {
      // Visual swing animation runs at a calm, comfortable capped pace (~2.1 swings/sec max),
      // completely decoupled from rapid high-speed combat DPS ticks!
      if (visSwingElapsed >= visSwingDur) {
        visSwingElapsed = 0;
      }
      attackCooldown -= dt * speedMult;
      if (attackCooldown <= 0) {
        const cd = Math.max(0.30, 0.70 - S.weaponTier * 0.015);
        attackCooldown = cd;
        attackAnimDur = Math.min(0.42, cd * 0.88);
        attackAnimElapsed = 0;
        waveReleasedInSwing = false;
      }
    }

    enemies.forEach((en, idx) => {
      const floorX = en.isBoss ? MIN_BOSS_X : MIN_NORMAL_X;
      // Refill time-windowed damage budget (Normal: 28% HP/sec -> >=3.0s; Boss: 5.5% HP/sec -> >=17s!)
      if (en.maxHp > 0) {
        const rate = en.isBoss ? 0.055 : 0.28;
        const maxB = en.isBoss ? 0.075 : 0.30;
        en.dmgBudget = Math.min(en.maxHp * maxB, (typeof en.dmgBudget === 'number' ? en.dmgBudget : 0) + en.maxHp * rate * dt);
      }
      if (en.flash > 0) en.flash = Math.max(0, en.flash - dt);
      if (en.knockVx > 0.5) {
        const maxRight = en.isBoss ? 418 : Math.min(416, 392 + idx * 14);
        en.x = Math.min(maxRight, en.x + en.knockVx * dt);
        en.knockVx *= Math.pow(0.04, dt);
      } else en.knockVx = 0;
      if (en.x < floorX) en.x = floorX;
      en.flash = 0;
      en.hitSkew = 0;
      en.squashY = 1.0;
      if (en.x <= 420) {
        en.lungeTimer -= dt;
        if (en.lungeTimer <= 0) {
          en.lungeTimer = en.isBoss ? 1.85 : (1.5 + idx * 0.4);
          en.lungeOffset = -8;
        }
      }
      en.lungeOffset += (0 - en.lungeOffset) * Math.min(1, dt * 10);
      // Hard clamp visual lunge so enemy NEVER crowds Hero or Hero's sword!
      if (en.x + en.lungeOffset < floorX - 8) en.lungeOffset = (floorX - 8) - en.x;
    });

    for (let i = deadCorpses.length - 1; i >= 0; i--) {
      const dc = deadCorpses[i];
      dc.x += dc.vx * dt; dc.y += dc.vy * dt; dc.vy += 580 * dt;
      if (dc.y > GROUND_Y - 12) { dc.y = GROUND_Y - 12; dc.vy = -Math.abs(dc.vy) * 0.42; }
      dc.rot += dc.vRot * dt; dc.life -= dt;
      if (dc.life <= 0) deadCorpses.splice(i, 1);
    }

    Object.keys(compMotion).forEach(k => {
      if (compMotion[k].recoil > 0) compMotion[k].recoil = Math.max(0, compMotion[k].recoil - dt);
    });

    swordOrbitTimer -= dt * speedMult;
    if (swordOrbitTimer <= 0 && frontEnemy) {
      swordOrbitTimer = 1.08;
      const gradSwords = S.unlockedSwords.filter(id => id !== S.weaponTier).slice(-5);
      gradSwords.forEach((wid, idx) => {
        projectiles.push({ kind: 'sword', wid, x: 132 - idx * 9, y: GROUND_Y - 96 - idx * 7, vx: 400, dmg: stats.atk * 0.30, color: D.getWeaponData(wid).waveColor });
      });
      D.COMPANIONS.forEach(c => {
        const lv = S.companions[c.id] || 0;
        if (lv > 0) {
          const cAw = (S.companionAwaken && S.companionAwaken[c.id]) || 0;
          const awMult = 1 + cAw * 0.65;
          compMotion[c.id] = { recoil: 0.22 };
          projectiles.push({ kind: 'comp', x: 84, y: GROUND_Y - 46, vx: 345, dmg: stats.atk * c.dpsRatio * (1 + lv * 0.08) * awMult * 0.24, color: c.projColor });
        }
      });
    }

    for (let i = projectiles.length - 1; i >= 0; i--) {
      const pr = projectiles[i];
      pr.x += pr.vx * dt;
      if (pr.kind === 'wave') {
        // Hero sword waves hit enemies once they visibly enter the battlefield (e.x <= 408 — never instant-deleted offscreen!)
        for (let ei = enemies.length - 1; ei >= 0; ei--) {
          const e = enemies[ei];
          if (!e || e.x > 408 || (pr.hitSet && pr.hitSet.has(e))) continue;
          if (Math.abs((e.x + e.lungeOffset) - pr.x) < (e.isBoss ? 58 : 38)) {
            if (pr.hitSet) pr.hitSet.add(e);
            damageEnemy(e, pr.dmg, Math.random() * 100 < stats.critChance, stats, pr.color);
          }
        }
        if (pr.x > LOGICAL_W + 40) projectiles.splice(i, 1);
      } else {
        // Companions & orbiting swords provide reliable non-crit steady support fire (Hero's Excalibur delivers the massive Crits!)
        const hit = enemies.find(e => e.x <= 408 && Math.abs((e.x + e.lungeOffset) - pr.x) < (e.isBoss ? 58 : 36));
        if (hit) { damageEnemy(hit, pr.dmg, false, stats, pr.color); projectiles.splice(i, 1); }
        else if (pr.x > LOGICAL_W + 40) projectiles.splice(i, 1);
      }
    }

    for (let i = particles.length - 1; i >= 0; i--) {
      const pt = particles[i]; pt.x += pt.vx * dt; pt.y += pt.vy * dt; pt.vy += 230 * dt; pt.life -= dt;
      if (pt.life <= 0) particles.splice(i, 1);
    }
    for (let i = floatTexts.length - 1; i >= 0; i--) {
      const ft = floatTexts[i];
      if (ft.target && enemies.includes(ft.target)) {
        ft.x = (ft.target.x + (ft.target.lungeOffset || 0)) + (ft.offX || 0);
      }
      ft.y -= 26 * dt; ft.life -= dt;
      if (ft.life <= 0) floatTexts.splice(i, 1);
    }
    for (let i = lightningBolts.length - 1; i >= 0; i--) {
      lightningBolts[i].life -= dt;
      if (lightningBolts[i].life <= 0) lightningBolts.splice(i, 1);
    }

    renderWeaponPreview(dt, stats);
    renderBattlefield(dt, stats);
    renderParallelRaid(rawDt, stats);
    renderMyRoomLiving(rawDt, stats);
  }

  function calcBulkCost(baseCost, mult, curLv, discount, mode, budget) {
    const unitCost = lv => Math.max(1, Math.floor(baseCost * Math.pow(mult, lv) * discount));
    if (mode === 'MAX') {
      let cnt = 0, sum = 0;
      while (cnt < 100) {
        const next = unitCost(curLv + cnt);
        if (sum + next > budget) break;
        sum += next; cnt++;
      }
      if (cnt === 0) return { count: 1, cost: unitCost(curLv), canBuy: budget >= unitCost(curLv) };
      return { count: cnt, cost: sum, canBuy: true };
    }
    const n = Number(mode) || 1;
    let sum = 0;
    for (let i = 0; i < n; i++) sum += unitCost(curLv + i);
    return { count: n, cost: sum, canBuy: budget >= sum };
  }

  let lastQuickTraySig = '';
  function renderQuickSwordTray(force) {
    const tray = document.getElementById('quick-sword-tray');
    if (!tray) return;
    const maxUnlocked = Math.max(S.weaponTier, ...(S.unlockedSwords || [0]));
    const startId = Math.max(0, maxUnlocked - 2);
    const sig = `${startId}|${S.weaponTier}|${S.weaponQuality || 0}|${S.weaponPlus}|${(S.unlockedSwords || []).length}|${gfx.mode}`;
    if (!force && sig === lastQuickTraySig) return;
    lastQuickTraySig = sig;

    const st = getStats();
    tray.innerHTML = '';
    for (let i = 0; i < 4; i++) {
      const wid = startId + i;
      const w = D.getWeaponData(wid);
      if (!w) continue;
      const owned = S.unlockedSwords.includes(wid);
      const isEq = wid === S.weaponTier;
      const stars = isEq ? Math.min(5, (S.weaponQuality || 0) + 1) : (owned ? 5 : 1);
      const pct = isEq ? Math.min(100, (S.weaponPlus / 12) * 100) : (owned ? 100 : 12);
      const card = document.createElement('div');
      card.className = 'q-sword-card' + (isEq ? ' eq-now' : '') + (!owned ? ' unowned' : '');
      card.title = `T${wid + 1} ${w.name} (클릭: 장착 모션 보기)`;
      card.innerHTML = `
        <span class="q-sword-tier pixel-font">T${wid + 1}</span>
        <canvas class="gfx-adaptive" width="44" height="44"></canvas>
        <div class="q-sword-stars">${'★'.repeat(stars)}</div>
        <div class="q-sword-bar"><div class="q-sword-fill" style="width:${pct}%;"></div></div>
      `;
      P.paintToCanvas(card.querySelector('canvas'), P.getWeaponSprite(wid));
      card.addEventListener('click', () => {
        actionPlayer.open({
          kind: 'hero',
          id: st.rankObj.skin,
          weaponTier: wid,
          title: `T${wid + 1} · ${w.name}`,
          subtitle: '주인공 오른손 무기 소켓 12페이즈 스윙 시뮬레이션'
        });
      });
      tray.appendChild(card);
    }
  }

  function updateHUD() {
    const st = getStats();
    const tierPill = document.getElementById('rank-tier-pill');
    const rk = st.rankObj;
    const isAwak = (rk.awakening || 0) > 0;
    if (tierPill) {
      tierPill.textContent = isAwak ? `✨ ${rk.awakening}차 각성 · ${rk.rankInCycle}급` : `계급 ${rk.rankInCycle || (S.rankIdx + 1)}`;
      tierPill.classList.toggle('awakened', isAwak);
    }
    const resBadge = document.getElementById('residence-badge');
    if (resBadge) resBadge.textContent = rk.shortTitle || rk.title;
    const stepPct = Math.min(100, (S.rankStep / 10) * 100);
    const stepTxt = document.getElementById('rank-step-txt');
    if (stepTxt) stepTxt.textContent = `${S.rankStep}/10호봉 (${stepPct.toFixed(0)}%)`;
    const expFill = document.getElementById('rank-exp-fill');
    if (expFill) expFill.style.width = `${stepPct}%`;

    const gfxBtn = document.getElementById('btn-gfx-toggle');
    if (gfxBtn) {
      gfxBtn.textContent = gfx.mode === 'ARTWORK_HD' ? '🎨' : '👾';
      gfxBtn.classList.toggle('active-toggle', gfx.mode === 'ARTWORK_HD');
    }

    const cBar = document.getElementById('ceiling-bar');
    const pBtn = document.getElementById('btn-promote');
    if (cBar) cBar.classList.toggle('glass-locked', st.isCeilingGate);
    if (pBtn) pBtn.classList.toggle('wall-btn', st.isCeilingGate);

    if (st.isCeilingGate) {
      pBtn.textContent = `🔨돌파 ${st.ceilingPassRate}% (${fmtKR(st.promoteCost)})`;
    } else if (st.atStep10) {
      pBtn.textContent = `승격 ${fmtKR(st.promoteCost)}`;
    } else {
      pBtn.textContent = `승급 ${fmtKR(st.promoteCost)}`;
    }
    pBtn.disabled = S.cash < st.promoteCost;

    document.getElementById('cash-val').textContent = fmtKR(S.cash);
    document.getElementById('cash-rate').textContent = '+' + fmtKR(st.cashPerSec) + ' / 초';
    document.getElementById('stone-val').textContent = fmtNum(S.stones);
    document.getElementById('stone-rate').textContent = '+' + fmtNum(st.stonePerSec) + '/초';
    const creditEl = document.getElementById('credit-val');
    if (creditEl) creditEl.textContent = String(st.creditScore);
    document.getElementById('box-val').textContent = fmtNum(S.boxes);
    document.getElementById('relic-val').textContent = fmtNum(S.relicPts);
    document.getElementById('ticket-val').textContent = Math.floor(S.tickets || 0) + '/12';

    const drawerRes = document.getElementById('drawer-res-mini');
    if (drawerRes) drawerRes.textContent = `🪙${fmtKR(S.cash)} · 💎${fmtNum(S.stones)} · 📦${fmtNum(S.boxes)}`;

    const mPill = document.getElementById('market-pill');
    const mShort = st.mkt.id === 'normal' ? '📊보합' : st.mkt.id === 'gtx_boom' ? '🔥급등×2.4' : st.mkt.id === 'rate_cut' ? '🧊세일-35%' : st.mkt.id === 'rally' ? '⚡랠리' : '📦택배×2';
    mPill.className = 'market-chip pixel-font ' + st.mkt.cls;
    mPill.textContent = `${mShort} ${Math.ceil(S.marketTimer)}s`;

    const q = getCurrentQuest();
    const qBtn = document.getElementById('btn-quest');
    const readyRepeatCnt = (D.REPEAT_QUESTS || []).filter(rq => {
      const lv = (S.repeatQuestLv && S.repeatQuestLv[rq.id]) || 0;
      const goal = Math.max(1, Math.floor(rq.baseGoal * Math.pow(rq.goalMult, lv)));
      return (S[rq.statKey] || 0) >= goal;
    }).length;
    const qDone = q.cur >= q.max || readyRepeatCnt > 0;
    if (qBtn) { qBtn.classList.toggle('claimable', qDone); qBtn.classList.toggle('ready', qDone); }
    const qTotReady = readyRepeatCnt + (q.cur >= q.max ? 1 : 0);
    document.getElementById('quest-txt').textContent = qTotReady > 0
      ? `🎁 퀘스트 ${qTotReady}건`
      : `🎯 ${Math.min(q.cur, q.max)}/${q.max}`;
    document.getElementById('quest-rew').textContent = qTotReady > 0 ? '수령 ▶' : '';

    const zoneInfo = D.getZoneInfo(S.stage);
    const biomeShort = zoneInfo.name;
    const stageNumEl = document.getElementById('stage-num-pill');
    if (stageNumEl) stageNumEl.textContent = `제${S.stage}지구`;
    document.getElementById('stage-title').textContent = biomeShort;
    const regionMini = document.getElementById('zone-region-mini');
    if (regionMini) regionMini.textContent = zoneInfo.region || '🇰🇷 대한민국';
    const bossTag = document.getElementById('boss-tag');
    const waveTag = document.getElementById('wave-tag');
    const hpFrame = document.getElementById('boss-hp-frame');
    const hpFill = document.getElementById('boss-hp-fill');
    if (bossTag) bossTag.style.display = inBossFight ? 'inline' : 'none';
    if (waveTag) { waveTag.style.display = inBossFight ? 'none' : 'inline'; waveTag.textContent = `${S.wave}/${WAVES_PER_STAGE}`; }
    if (hpFrame) hpFrame.classList.toggle('wave-mode', !inBossFight);

    if (inBossFight) {
      const bossEn = enemies[0];
      const hpPct = bossEn ? Math.max(0, (bossEn.hp / bossEn.maxHp) * 100) : 0;
      if (hpFill) hpFill.style.width = `${hpPct}%`;
      document.getElementById('boss-name-mini').textContent = bossEn ? bossEn.name : '수문장 보스';
      document.getElementById('boss-hp-pct').textContent = `HP ${hpPct.toFixed(1)}% · ${bossTimer.toFixed(0)}s`;
    } else {
      const frontEn = enemies[0];
      const pct = frontEn ? Math.max(0, (frontEn.hp / frontEn.maxHp) * 100) : 100;
      if (hpFill) hpFill.style.width = `${pct}%`;
      document.getElementById('boss-name-mini').textContent = frontEn ? frontEn.name : biomeShort;
      document.getElementById('boss-hp-pct').textContent = `전투력 ${fmtNum(st.atk)}`;
    }
    document.getElementById('btn-boss-challenge').style.display = (!inBossFight && !S.autoBoss) ? 'block' : 'none';

    const badgeArmor = document.getElementById('badge-armor');
    if (badgeArmor) badgeArmor.style.display = Math.floor(S.boxes) >= 1 ? 'block' : 'none';
    const badgeDungeon = document.getElementById('badge-dungeon');
    if (badgeDungeon) badgeDungeon.style.display = Math.floor(S.tickets || 0) >= 1 ? 'block' : 'none';
    const badgeRebirth = document.getElementById('badge-rebirth');
    if (badgeRebirth) {
      const availLots = Math.max(0, Math.floor(S.maxStage / 10) - (S.claimedDistrictLots || 0));
      const canBuildLm = (D.LANDMARKS || []).some(lm => {
        const lv = (S.landmarks && S.landmarks[lm.id]) || 0;
        return (S.relicPts || 0) >= (lm.baseCost + lv * lm.costStep);
      });
      badgeRebirth.style.display = (availLots > 0 || canBuildLm) ? 'block' : 'none';
    }
    const autoHubBtn = document.getElementById('btn-auto-hub');
    if (autoHubBtn) {
      const anyAuto = !!(S.autoAnvil || S.autoArmorAI || S.autoDungeonAI || S.autoBox || S.autoPromote || S.autoQuest || S.autoRebirth || S.autoAwaken || S.autoCook);
      autoHubBtn.classList.toggle('active-toggle', anyAuto);
    }

    // V9.0.0: Rival Overtake Track, My Room Badge, Cooking Counter & Battlefield Quick Buffs
    const nextRv = D.getNextRival(S.maxStage);
    const rvNameEl = document.getElementById('rival-name-txt');
    const rvGapEl = document.getElementById('rival-gap-pill');
    const rvFillEl = document.getElementById('rival-bar-fill');
    const rvMeEl = document.getElementById('rival-runner-me');
    const rvFoeEl = document.getElementById('rival-runner-foe');
    if (nextRv && rvNameEl) {
      const span = Math.max(1, nextRv.stage - (nextRv.prevStage || 1));
      const pct = Math.max(6, Math.min(96, ((S.maxStage - (nextRv.prevStage || 1)) / span) * 100));
      const gap = Math.max(1, nextRv.stage - S.maxStage);
      rvNameEl.textContent = `🏆 ${nextRv.name}`;
      if (rvGapEl) rvGapEl.textContent = `추월 ${gap}지구 전!`;
      if (rvFillEl) rvFillEl.style.width = `${pct.toFixed(1)}%`;
      if (rvMeEl) rvMeEl.style.left = `${pct.toFixed(1)}%`;
      if (rvFoeEl) rvFoeEl.textContent = nextRv.ico || '🏁';
    }
    const cookCntEl = document.getElementById('badge-cook-cnt');
    if (cookCntEl) cookCntEl.textContent = `${(st.activeCookList || []).length}/3`;
    const myRoomDot = document.getElementById('badge-myroom');
    if (myRoomDot) {
      const hasUnclaimedStory = (D.STORY_EPISODES || []).some(ep =>
        ((S.rankIdx || 0) >= ep.unlockRank || (S.maxStage || 1) >= ep.unlockStage) && !(S.claimedStories || []).includes(ep.id)
      );
      myRoomDot.style.display = (hasUnclaimedStory || (S.estateVaultSec || 0) >= 60) ? 'inline-flex' : 'none';
      myRoomDot.textContent = hasUnclaimedStory ? '!' : '💰';
    }
    const qbWrap = document.getElementById('battle-quick-buffs');
    if (qbWrap) {
      const pills = [];
      if (S.feverTimer > 0) pills.push(`<span class="qb-pill qb-fever">⚒️모루피버 ${Math.ceil(S.feverTimer)}s</span>`);
      if ((S.rentFeverTimer || 0) > 0) pills.push(`<span class="qb-pill qb-rent">🔥열일×2.5 ${Math.ceil(S.rentFeverTimer)}s</span>`);
      if ((st.activeCookList || []).length > 0) pills.push(`<span class="qb-pill qb-cook">🍜만찬 ${(st.activeCookList || []).length}/3</span>`);
      qbWrap.innerHTML = pills.join('');
    }

    const anvilDock = document.getElementById('anvil-dock');
    anvilDock.classList.toggle('fever-on', S.feverTimer > 0);
    const ribbonEl = document.getElementById('anvil-ribbon-txt');
    if (ribbonEl) {
      ribbonEl.textContent = S.feverTimer > 0
        ? `🔥 모루 피버 폭주 중! (${S.feverTimer.toFixed(1)}s) 🔥`
        : (S.pity >= 100 ? '🔥 장인의 분노 MAX · 확정강화 🔥' : '⚒️ 집행검 모루 대장간');
    }

    const starTxt = S.transcendStars > 0 ? (` · 초월★${S.transcendStars}`) : '';
    const qHud = getWeaponQualityMeta(S.weaponQuality);
    const plusTagEl = document.getElementById('wpn-plus-tag');
    plusTagEl.textContent = (qHud.gleam >= 2 ? '✨+' : '+') + S.weaponPlus;
    plusTagEl.style.color = qHud.color;
    const starsEl = document.getElementById('wpn-stars-tag');
    if (starsEl) {
      const starCnt = Math.min(5, (S.weaponQuality || 0) + 1);
      starsEl.textContent = (qHud.gleam >= 2 ? '✦'.repeat(starCnt) : '★'.repeat(starCnt));
      starsEl.style.color = qHud.gleam >= 3 ? '#fef08a' : (qHud.gleam === 2 ? '#7dd3fc' : '#fde047');
    }
    const wpnNameEl = document.getElementById('wpn-name-txt');
    const awakTag = st.wData.awakeningTag || '';
    const baseWName = st.wData.baseName || st.wData.name;
    if (qHud.prefix) {
      wpnNameEl.innerHTML = `+${S.weaponPlus} ${awakTag}<span style="color:${qHud.color};">${qHud.prefix}</span>${baseWName} (T${S.weaponTier + 1}${starTxt})`;
    } else {
      wpnNameEl.textContent = `+${S.weaponPlus} ${awakTag}${baseWName} (T${S.weaponTier + 1}${starTxt})`;
    }
    document.getElementById('wpn-atk-txt').textContent = `공격: ${fmtNum(st.atkMin)}~${fmtNum(st.atkMax)}`;
    const feverChip = document.getElementById('fever-chip-txt');
    if (feverChip) feverChip.textContent = `치명타: ${st.critChance}% (×${(st.critDmg / 100).toFixed(1)}배)`;
    const bonusChance = document.getElementById('bonus-chance-txt');
    if (bonusChance) bonusChance.textContent = `치명딜: ${fmtNum(st.critMin)}~${fmtNum(st.critMax)}`;

    const energyFill = document.getElementById('forge-energy-fill');
    if (energyFill) energyFill.style.width = `${Math.max(8, Math.min(100, (S.weaponPlus / 12) * 100))}%`;

    // Dual Vertical Flame & Lightning Glass Tube Gauges
    const pityEl = document.getElementById('pity-fill');
    if (pityEl) pityEl.style.height = Math.max(0, Math.min(100, S.pity)) + '%';
    document.getElementById('pity-lbl').textContent = S.pity >= 100 ? '🔥확정!' : (`분노 ${S.pity}%`);
    const furyWrap = document.getElementById('fury-tube-wrap');
    if (furyWrap) furyWrap.classList.toggle('tube-hot', S.pity >= 75);

    const feverPct = S.feverTimer > 0 ? (S.feverTimer / (st.feverDur || 15)) * 100 : (S.feverCharge || 0);
    const feverEl = document.getElementById('fever-fill');
    if (feverEl) feverEl.style.height = Math.max(0, Math.min(100, feverPct)) + '%';
    document.getElementById('fever-lbl').textContent = S.feverTimer > 0 ? (`⚡${S.feverTimer.toFixed(0)}s`) : (`피버 ${Math.floor(S.feverCharge || 0)}%`);
    const feverWrap = document.getElementById('fever-tube-wrap');
    if (feverWrap) feverWrap.classList.toggle('tube-fever-hot', S.feverTimer > 0 || (S.feverCharge || 0) >= 80);

    const enhBtn = document.getElementById('btn-enhance-main');
    const upgMain = document.getElementById('upg-main-txt');
    const upgSub = document.getElementById('upg-sub-txt');
    if (S.weaponPlus >= 12) {
      enhBtn.classList.add('evolve-ready');
      const curQ = S.weaponQuality || 0;
      if (curQ < WEAPON_QUALITIES.length - 1) {
        const nextQ = getWeaponQualityMeta(curQ + 1);
        if (upgMain) upgMain.textContent = `✨ 초월 승급 (→ ${nextQ.label})`;
      } else {
        if (upgMain) upgMain.textContent = `⚡ 초월 진화 (T${S.weaponTier + 2})`;
      }
      if (upgSub) upgSub.textContent = `비용: 강화석 -${fmtNum(st.enhanceStoneCost)} (100%)`;
    } else {
      enhBtn.classList.remove('evolve-ready');
      if (upgMain) upgMain.textContent = '강화하기 (UPGRADE)';
      if (upgSub) upgSub.textContent = `비용: 강화석 -${fmtNum(st.enhanceStoneCost)} (성공률 ${S.pity >= 100 ? '100%↑' : st.successRate + '%'})`;
    }
    enhBtn.disabled = S.stones < st.enhanceStoneCost;
    const autoAnvilBtn = document.getElementById('btn-auto-anvil');
    if (autoAnvilBtn) autoAnvilBtn.classList.toggle('active', S.autoAnvil);
    const autoAnvilFill = document.getElementById('auto-anvil-fill');
    if (autoAnvilFill) autoAnvilFill.style.width = (autoAnvilProg * 100) + '%';

    renderQuickSwordTray(false);
  }

  function makeInlineMultBar(titleText) {
    const bar = document.createElement('div');
    bar.className = 'inline-mult-bar';
    bar.innerHTML = `
      <span class="pixel-font">${titleText}</span>
      <div class="mult-group">
        <button class="mult-btn ${S.buyMult === 1 ? 'active' : ''}" data-mult="1" tabindex="-1">x1</button>
        <button class="mult-btn ${S.buyMult === 10 ? 'active' : ''}" data-mult="10" tabindex="-1">x10</button>
        <button class="mult-btn ${S.buyMult === 'MAX' ? 'active' : ''}" data-mult="MAX" tabindex="-1">MAX</button>
      </div>
    `;
    bar.querySelectorAll('.mult-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        S.buyMult = btn.dataset.mult === 'MAX' ? 'MAX' : Number(btn.dataset.mult);
        renderActiveTab();
      });
    });
    return bar;
  }

  let lastRenderedTabKey = '';
  function renderActiveTab() {
    const panel = document.getElementById('tab-panel');
    const stickyTop = document.getElementById('drawer-sticky-top');
    const forgeView = document.getElementById('ws-forge-view');
    const st = getStats();
    const curTabKey = `${S.activeTab}|${S.subTabForge || ''}|${S.subTabEstate || ''}|${S.subTabComp || ''}|${S.subTabSkin || ''}|${S.subTabEnchant || ''}`;
    const keepScroll = (curTabKey === lastRenderedTabKey);
    const savedScrollTop = keepScroll ? (panel.scrollTop || 0) : 0;
    lastRenderedTabKey = curTabKey;
    panel.innerHTML = '';
    if (stickyTop) stickyTop.innerHTML = '';
    const topTarget = stickyTop || panel;

    // Normalize legacy activeTab values cleanly into the 6 Clean Bottom Tabs!
    if (S.activeTab === 'armor') { S.activeTab = 'forge'; S.subTabForge = 'armor'; }
    else if (S.activeTab === 'enchant') { S.activeTab = 'forge'; S.subTabForge = S.subTabEnchant === 'skins' ? 'skins' : 'enchant'; }
    else if (S.activeTab === 'rebirth') { S.activeTab = 'realestate'; S.subTabEstate = 'rebirth'; }
    else if (S.activeTab === 'quests') { S.activeTab = 'realestate'; S.subTabEstate = 'quests'; }

    let renderMode = S.activeTab;
    if (S.activeTab === 'forge') {
      if (!S.subTabForge) S.subTabForge = 'anvil';
      const fSub = document.createElement('div');
      fSub.className = 'drawer-subtabs';
      fSub.innerHTML = `
        <button class="drawer-subtab-btn pixel-font ${S.subTabForge === 'anvil' ? 'active' : ''}" data-fsub="anvil">⚒️ 모루 강화</button>
        <button class="drawer-subtab-btn pixel-font ${S.subTabForge === 'armor' ? 'active' : ''}" data-fsub="armor">🛡️ 갑주 6세트</button>
        <button class="drawer-subtab-btn pixel-font ${S.subTabForge === 'enchant' ? 'active' : ''}" data-fsub="enchant">✨ 각인·만검</button>
        <button class="drawer-subtab-btn pixel-font ${S.subTabForge === 'skins' ? 'active' : ''}" data-fsub="skins">👗 스킨</button>
      `;
      fSub.querySelectorAll('[data-fsub]').forEach(b => b.addEventListener('click', () => {
        S.subTabForge = b.dataset.fsub;
        if (S.subTabForge === 'skins' || S.subTabForge === 'enchant') S.subTabEnchant = S.subTabForge;
        renderActiveTab();
      }));
      topTarget.appendChild(fSub);
      if (S.subTabForge === 'anvil') {
        if (forgeView) forgeView.style.display = 'flex';
        panel.style.display = 'none';
        renderQuickSwordTray(false);
        return;
      }
      renderMode = (S.subTabForge === 'armor') ? 'armor' : 'enchant';
    } else if (S.activeTab === 'realestate') {
      if (!S.subTabEstate) S.subTabEstate = 'map';
      const eSub = document.createElement('div');
      eSub.className = 'drawer-subtabs';
      eSub.innerHTML = `
        <button class="drawer-subtab-btn pixel-font ${S.subTabEstate === 'map' ? 'active' : ''}" data-esub="map">🗺️ 부동산·지도</button>
        <button class="drawer-subtab-btn pixel-font ${S.subTabEstate === 'rebirth' ? 'active' : ''}" data-esub="rebirth">👑 청약·유물</button>
        <button class="drawer-subtab-btn pixel-font ${S.subTabEstate === 'quests' ? 'active' : ''}" data-esub="quests">🎯 퀘스트</button>
      `;
      eSub.querySelectorAll('[data-esub]').forEach(b => b.addEventListener('click', () => {
        S.subTabEstate = b.dataset.esub;
        renderActiveTab();
      }));
      topTarget.appendChild(eSub);
      renderMode = (S.subTabEstate === 'map') ? 'realestate' : S.subTabEstate;
    }

    if (forgeView) forgeView.style.display = 'none';
    panel.style.display = 'flex';
    const isZeroScroll = (renderMode === 'armor' || renderMode === 'cooking' || renderMode === 'dungeon' || renderMode === 'quests'
      || (renderMode === 'enchant' && (S.subTabEnchant || 'enchant') !== 'skins'));
    panel.classList.toggle('no-scroll-tab', isZeroScroll);

    if (renderMode === 'myroom') {
      const curRoom = D.getMyRoomStage(S.rankIdx, S.maxStage);
      const nextRoom = D.MY_ROOMS[curRoom.id + 1] || null;

      // 1. Pinned 1-Line Current Home Header (No numbered 1~34 selectors!)
      const topBar = document.createElement('div');
      topBar.className = 'myroom-slim-bar';
      topBar.innerHTML = `
        <span class="pixel-font myroom-cur-name">🏠 ${curRoom.name}</span>
        <span class="pixel-font" style="font-size:8.6px;color:#fde68a;flex-shrink:0;">${nextRoom ? ('다음: 제' + nextRoom.minStage + '지구') : '👑 최종 완성'}</span>
      `;
      topTarget.appendChild(topBar);

      // 2. Pinned Fixed Live Animated My Room Diorama (Minjun living & moving naturally — ZERO dashboard buttons!)
      const liveWrap = document.createElement('div');
      liveWrap.className = 'myroom-living-wrap pinned-diorama';
      liveWrap.innerHTML = `<canvas id="myroom-living-canvas"></canvas>`;
      const liveCvs = liveWrap.querySelector('#myroom-living-canvas');
      liveCvs.addEventListener('click', (e) => {
        const rect = liveCvs.getBoundingClientRect();
        const nx = Math.max(0.16, Math.min(0.86, (e.clientX - rect.left) / Math.max(1, rect.width)));
        myRoomAnim.targetX = nx;
        myRoomAnim.state = 'walk';
        myRoomAnim.hopVy = 110;
        myRoomAnim.emote = '❤️';
        myRoomAnim.emoteLife = 1.6;
        sound.playUiClick('tap');
      });
      topTarget.appendChild(liveWrap);

      // 3. Pinned Fixed 4-Cut Story Title Bar (Scenarios scroll cleanly below!)
      const albumHead = document.createElement('div');
      albumHead.className = 'myroom-story-head pixel-font';
      albumHead.innerHTML = `<span>📖 월세기사 인간극장 (5부작)</span><span style="color:#fde047;">${(S.claimedStories || []).length}/${D.STORY_EPISODES.length}</span>`;
      topTarget.appendChild(albumHead);

      // 4. Scrollable Scenario List ONLY inside #tab-panel
      (D.STORY_EPISODES || []).forEach(ep => {
        const unlocked = (S.rankIdx || 0) >= ep.unlockRank || (S.maxStage || 1) >= ep.unlockStage;
        const claimed = (S.claimedStories || []).includes(ep.id);
        const row = document.createElement('div');
        row.className = 'quest-row-card' + (unlocked && !claimed ? ' ready' : '');
        row.style.cssText = 'padding:4px 7px;';
        row.innerHTML = `
          <div style="flex:1;min-width:0;">
            <div class="pixel-font" style="font-size:9.6px;color:${unlocked ? '#fef3c7' : '#64748b'};white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${unlocked ? '📖' : '🔒'} ${ep.title}</div>
          </div>
          <button class="buy-btn" style="min-width:56px;padding:3px 6px;" ${!unlocked ? 'disabled' : ''}><div class="buy-btn-top pixel-font">${claimed ? '보기' : (unlocked ? '수령' : (ep.unlockStage + '지구'))}</div></button>
        `;
        row.querySelector('.buy-btn').addEventListener('click', () => { if (unlocked) openStoryModal(ep); });
        panel.appendChild(row);
      });
      renderMyRoomLiving(0.016, st);

    } else if (renderMode === 'cooking') {
      const cb = S.cookingBuffs || {};
      if (!S.recipeLv) S.recipeLv = {};
      const activeList = st.activeCookList || [];
      const totalDevLv = Object.values(S.recipeLv).reduce((a, b) => a + (b || 0), 0);
      const getDevCost = (rec, lv) => Math.max(40, Math.floor(rec.cost * 4 * Math.pow(1.42, lv)));
      const getLiveBuffTxt = (rec, lv) => {
        const m = 1 + lv * 0.25;
        if (rec.id === 'cook_gimbap')   return `공격력 +${Math.round(35 * m)}%`;
        if (rec.id === 'cook_ramen')    return `월세·현금 +${Math.round(45 * m)}%`;
        if (rec.id === 'cook_chicken')  return `보스 치명타 +${Math.round(60 * m)}%`;
        if (rec.id === 'cook_omakase')  return `심사+${Math.min(25, Math.round(10 * m))}% · 💎+${Math.round(40 * m)}%`;
        if (rec.id === 'cook_michelin') return `공+${Math.round(55 * m)}% · 월세+${Math.round(55 * m)}%`;
        if (rec.id === 'cook_ambrosia') return `공+${Math.round(80 * m)}% · 보스+${Math.round(90 * m)}% · 💎+${Math.round(60 * m)}%`;
        return rec.buffLabel;
      };
      const fmtMinSec = sec => {
        const s = Math.max(0, Math.ceil(sec));
        return s >= 60 ? `${Math.floor(s / 60)}분${s % 60 > 0 ? (s % 60 + '초') : ''}` : `${s}초`;
      };

      // V11.3.0 Zero-Scroll 2-Column Cooking + Menu R&D Layout
      const splitWrap = document.createElement('div');
      splitWrap.className = 'cook-split-wrap';

      const leftCol = document.createElement('div');
      leftCol.className = 'cook-left-slots';
      leftCol.innerHTML = `
        <div class="cook-ingr-pill pixel-font">
          <div>🥬 ${fmtNum(S.ingredients || 0)}</div>
          <div style="font-size:7.6px;color:#fde68a;margin-top:1px;">👨‍🍳개발 Lv.${totalDevLv} (공·월+${totalDevLv * 5}%)</div>
        </div>
        ${[0, 1, 2].map(i => {
          const item = activeList[i];
          if (!item) {
            return `<div class="cook-vslot"><span style="font-size:13px;opacity:0.65;">➕</span><span style="font-size:8.4px;">빈 슬롯 ${i + 1}</span></div>`;
          }
          const dlv = S.recipeLv[item.id] || 0;
          return `<div class="cook-vslot filled" data-clear-dish="${item.id}" title="터치하여 슬롯 비우기">
            <button type="button" class="cook-clear-x" data-clear-dish="${item.id}" tabindex="-1">✕</button>
            <div style="display:flex;align-items:center;gap:2px;width:100%;justify-content:center;padding-right:10px;">
              <span style="font-size:12px;">${item.icon}</span>
              <span class="pixel-font" style="font-size:8.2px;color:#fef3c7;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${item.name}</span>
            </div>
            <div style="font-size:7.3px;color:#6ee7b7;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;">${getLiveBuffTxt(item, dlv)}</div>
            <div style="font-size:7.5px;color:#fde047;font-weight:700;">⏱ ${fmtMinSec(cb[item.id] || 0)}</div>
          </div>`;
        }).join('')}
      `;
      leftCol.querySelectorAll('.cook-clear-x').forEach(xBtn => {
        xBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          const did = xBtn.dataset.clearDish;
          if (S.cookingBuffs && S.cookingBuffs[did]) {
            const rec = (D.COOKING_RECIPES || []).find(r => r.id === did);
            delete S.cookingBuffs[did];
            sound.playSfx('box_open');
            showToast(`🍽️ [${rec ? rec.name : '메뉴'}] 슬롯 해제!`);
            saveStateNow(); updateHUD(); renderActiveTab();
          }
        });
      });

      const rightCol = document.createElement('div');
      rightCol.className = 'cook-right-menu';
      (D.COOKING_RECIPES || []).forEach(rec => {
        const unlocked = (S.maxStage || 1) >= (rec.unlockStage || 1);
        const rem = cb[rec.id] || 0;
        const dlv = S.recipeLv[rec.id] || 0;
        const devCost = getDevCost(rec, dlv);
        const canAfford = (S.ingredients || 0) >= rec.cost;
        const canDev = unlocked && (S.ingredients || 0) >= devCost;
        const willSwap = rem <= 0 && activeList.length >= 3;
        const row = document.createElement('div');
        row.className = 'cook-menu-row' + (rem > 0 ? ' active-dish' : '');
        row.style.opacity = unlocked ? '1' : '0.52';
        row.innerHTML = `
          <span class="cook-row-ico">${rec.icon}</span>
          <div class="cook-row-body">
            <div class="cook-row-name pixel-font">${rec.name} <span class="item-lv" style="font-size:7.4px;">Lv.${dlv + 1}</span></div>
            <div class="cook-row-buff">${unlocked ? getLiveBuffTxt(rec, dlv) : ('🔒 ' + rec.unlockStage + '지구 해금')}</div>
          </div>
          <div class="cook-btn-pair">
            <button class="cook-row-btn btn-cook-now${willSwap ? ' swap-btn' : ''}" ${(!unlocked || !canAfford) ? 'disabled' : ''} tabindex="-1">
              <span class="pixel-font">${rem > 0 ? '⏱연장' : (willSwap ? '🔄교체' : '🍳조리')}</span>
              <span style="font-size:7.4px;color:${canAfford ? (willSwap ? '#e0f2fe' : '#fef08a') : '#94a3b8'};">🥬${fmtNum(rec.cost)}</span>
            </button>
            <button class="cook-row-btn dev-btn btn-cook-dev" ${!canDev ? 'disabled' : ''} tabindex="-1" title="식재료로 레시피 개발 (버프 +25% & 영구 공·월세 +5%)">
              <span class="pixel-font">🔬개발</span>
              <span style="font-size:7.4px;color:${canDev ? '#f5d0fe' : '#94a3b8'};">🥬${fmtNum(devCost)}</span>
            </button>
          </div>
        `;
        row.querySelector('.btn-cook-now').addEventListener('click', () => {
          if (cookDish(rec.id, false)) { updateHUD(); renderActiveTab(); }
        });
        row.querySelector('.btn-cook-dev').addEventListener('click', () => {
          const curLv = (S.recipeLv && S.recipeLv[rec.id]) || 0;
          const cost = getDevCost(rec, curLv);
          if (!unlocked || (S.ingredients || 0) < cost) return;
          S.ingredients -= cost;
          S.recipeLv[rec.id] = curLv + 1;
          sound.playSfx('anvil_god3');
          showToast(`🔬 [${rec.name}] Lv.${curLv + 2} 메뉴 개발 성공! (${getLiveBuffTxt(rec, curLv + 1)} · 영구 공/월세 +5%)`);
          saveStateNow(); updateHUD(); renderActiveTab();
        });
        rightCol.appendChild(row);
      });

      splitWrap.appendChild(leftCol);
      splitWrap.appendChild(rightCol);
      panel.appendChild(splitWrap);

    } else if (renderMode === 'armor') {
      if (!S.unequippedArmor) S.unequippedArmor = {};
      if (!S.selectedArmorSlot || !D.ARMOR_SLOTS.some(x => x.slot === S.selectedArmorSlot)) S.selectedArmorSlot = 'helm';
      const goldenProg = (S.boxesOpened || 0) % 50;
      const evenPrev = previewEvenArmorUpgrade(S.stones);
      const alchPrev = previewStoneAlchemy(S.stones);
      const hasT16Dupes = D.ARMOR_SLOTS.some(sm => {
        const it = S.equippedArmor[sm.slot];
        return it && it.tier >= 15 && (it.dupeCount || 0) >= 25;
      });
      const equippedCnt = D.ARMOR_SLOTS.filter(sm => S.equippedArmor[sm.slot] && !S.unequippedArmor[sm.slot]).length;
      const slotIconMap = { helm: '🪖', shoulder: '🛡️', chest: '🦺', glove: '🥊', boots: '🥾', sub: '📜' };

      // Ultra-slim Diablo action header (replaces bulky 3-line explanation!)
      const topBox = document.createElement('div');
      topBox.className = 'diablo-top-bar';
      topBox.innerHTML = `
        <div class="diablo-stat-line">
          <span class="pixel-font" style="color:#fde68a;">🛡️ 공 <strong style="color:#fbbf24;">×${fmtNum(st.armorAtkMult)}</strong> · 월세 <strong style="color:#34d399;">×${fmtNum(st.armorCapitalMult)}</strong> · 공명 <strong style="color:#7dd3fc;">×${st.setResonanceMult.toFixed(1)}</strong></span>
          <div style="display:flex;gap:3px;flex-shrink:0;">
            <button id="btn-armor-ai-quick" class="mini-btn ${S.autoArmorAI ? 'active-toggle' : ''}" style="padding:2px 5px;font-size:8.3px;" tabindex="-1">🤖AI ${S.autoArmorAI ? 'ON' : 'OFF'}</button>
            <button id="btn-open-1" class="mini-btn" style="padding:2px 5px;font-size:8.3px;" ${S.boxes < 1 ? 'disabled' : ''} tabindex="-1">📦1(${fmtNum(S.boxes)})</button>
            <button id="btn-open-25" class="mini-btn" style="padding:2px 5px;font-size:8.3px;border-color:#a855f7;color:#e9d5ff;" ${S.boxes < 1 ? 'disabled' : ''} tabindex="-1">📦25(${goldenProg}/50)</button>
          </div>
        </div>
        <div class="diablo-action-row">
          <button id="btn-armor-even-all" class="btn-enhance" style="flex:1.2;padding:3.5px 6px;font-size:9px;" ${evenPrev.totalLevels <= 0 ? 'disabled' : ''} tabindex="-1">
            <span class="pixel-font">⚡ 일괄강화${evenPrev.totalLevels > 0 ? (' +' + fmtNum(evenPrev.totalLevels)) : ''}</span>
            <span>💎${fmtNum(evenPrev.totalCost)}</span>
          </button>
          <button id="btn-stone-alchemy" class="btn-enhance evolve-ready" style="flex:0.95;padding:3.5px 6px;font-size:9px;" ${alchPrev.steps <= 0 ? 'disabled' : ''} tabindex="-1">
            <span class="pixel-font">💎→🏅연성</span>
            <span>${alchPrev.steps > 0 ? ('+' + fmtNum(alchPrev.ptsGain)) : ('💎' + fmtNum(alchPrev.nextCost))}</span>
          </button>
          <button id="btn-synth-all" class="mini-btn" style="padding:3.5px 6px;border-color:#34d399;color:#34d399;font-size:8.8px;white-space:nowrap;" tabindex="-1">${hasT16Dupes ? '♻️분해' : '✨합성'}</button>
        </div>
      `;
      topTarget.appendChild(topBox);
      topBox.querySelector('#btn-armor-ai-quick').addEventListener('click', () => {
        S.autoArmorAI = !S.autoArmorAI;
        saveStateNow();
        syncAutoModalUI();
        if (S.autoArmorAI) primeAndRunAutoSystems();
        showToast(`🤖 AI 갑주 자동 관리: ${S.autoArmorAI ? 'ON (상자·강화·연성 자동)' : 'OFF'}`);
        updateHUD(); renderActiveTab();
      });
      topBox.querySelector('#btn-armor-even-all').addEventListener('click', () => {
        const ev = previewEvenArmorUpgrade(S.stones);
        if (ev.totalLevels <= 0 || S.stones < ev.totalCost) return;
        S.stones -= ev.totalCost;
        D.ARMOR_SLOTS.forEach(sm => {
          const it = S.equippedArmor[sm.slot];
          if (it && it.plus < ev.targetPlus) it.plus = ev.targetPlus;
        });
        sound.playSfx('anvil_god3');
        showToast(`⚡ 갑주 6부위 일괄 +${ev.targetPlus}강 달성! (총 +${fmtNum(ev.totalLevels)}강, 💎-${fmtNum(ev.totalCost)})`);
        updateHUD(); renderActiveTab();
      });
      topBox.querySelector('#btn-stone-alchemy').addEventListener('click', () => {
        const ap = previewStoneAlchemy(S.stones);
        if (ap.steps <= 0 || S.stones < ap.cost) return;
        S.stones -= ap.cost;
        S.stoneAlchemyCount = (S.stoneAlchemyCount || 0) + ap.steps;
        S.relicPts = (S.relicPts || 0) + ap.ptsGain;
        sound.playSfx('goblin_catch');
        showToast(`💎 잉여 강화석 연성 성공! 🏅가점석 +${fmtNum(ap.ptsGain)}점 획득!`);
        updateHUD(); renderActiveTab();
      });
      topBox.querySelector('#btn-open-1').addEventListener('click', () => openArmorBoxes(1));
      topBox.querySelector('#btn-open-25').addEventListener('click', () => openArmorBoxes(Math.min(25, Math.max(1, Math.floor(S.boxes)))));
      topBox.querySelector('#btn-synth-all').addEventListener('click', synthesizeAllArmor);

      // Diablo-style 3-Column Character Equipment Paper-Doll (Left 3 Slots | Hero Doll | Right 3 Slots)
      const makeSlotNode = (slotKey) => {
        const slotMeta = D.ARMOR_SLOTS.find(x => x.slot === slotKey);
        const eq = S.equippedArmor[slotKey];
        const rar = getRarityObj(eq.rarity);
        const isUnequipped = !!S.unequippedArmor[slotKey];
        const isSel = S.selectedArmorSlot === slotKey;
        const prefM = eq.prefMult || 1.0;
        const prefTag = prefM >= 1.75 ? '★신화' : (prefM >= 1.45 ? '희귀' : (prefM >= 1.20 ? '고급' : '일반'));
        const prefCls = prefM >= 1.75 ? 'pref-tier-4' : (prefM >= 1.45 ? 'pref-tier-3' : (prefM >= 1.20 ? 'pref-tier-2' : 'pref-tier-1'));
        const badge = isUnequipped ? '<span style="color:#94a3b8;">해제됨</span>'
          : (eq.tier >= 15 && eq.rarity === 'EX' && prefM >= 2.0 ? '<span style="color:#fde047;">👑종결</span>' : `T${eq.tier + 1}`);
        const el = document.createElement('button');
        el.type = 'button';
        el.className = `diablo-slot-tile r-border-${isUnequipped ? 'EMPTY' : eq.rarity}${isSel ? ' selected' : ''}${isUnequipped ? ' unequipped' : ''}`;
        el.innerHTML = `
          <div class="d-slot-top">
            <span>${slotIconMap[slotKey] || '🛡️'} ${slotMeta.label}</span>
            <span>${badge}</span>
          </div>
          <div class="d-slot-name pixel-font ${isUnequipped ? '' : ('rarity-' + rar.id)}">
            ${isUnequipped ? '빈 슬롯 (탭해 장착)' : `${slotMeta.tiers[eq.tier]}`}
          </div>
          <div class="d-slot-bot">
            <span class="${isUnequipped ? '' : prefCls}">${isUnequipped ? '장착 대기' : `${prefTag} · ${rar.id}`}</span>
            <span style="color:#7dd3fc;font-weight:700;">+${fmtNum(eq.plus)}</span>
          </div>
        `;
        el.addEventListener('click', () => {
          S.selectedArmorSlot = slotKey;
          renderActiveTab();
        });
        return el;
      };

      const dollWrap = document.createElement('div');
      dollWrap.className = 'diablo-paperdoll-wrap';

      const leftCol = document.createElement('div');
      leftCol.className = 'diablo-slot-col';
      ['helm', 'shoulder', 'chest'].forEach(k => leftCol.appendChild(makeSlotNode(k)));

      const centerCol = document.createElement('div');
      centerCol.className = 'diablo-hero-stage';
      centerCol.innerHTML = `
        <div class="diablo-doll-badge pixel-font">장착 ${equippedCnt}/6</div>
        <canvas id="armor-doll-canvas" width="104" height="114"></canvas>
        <div class="diablo-doll-foot pixel-font">${equippedCnt === 6 ? `✨ 공명 ×${st.setResonanceMult.toFixed(1)}` : `⚠️ ${6 - equippedCnt}부위 미장착`}</div>
      `;
      centerCol.addEventListener('click', () => {
        const sk = (D.HERO_SKINS && D.HERO_SKINS[st.activeHeroSkin]) || D.HERO_STAGES_META[st.activeHeroSkin % 8];
        actionPlayer.open({ kind: 'hero', id: st.activeHeroSkin, weaponTier: st.activeWeaponSkin, title: sk.name, subtitle: sk.desc });
      });

      const rightCol = document.createElement('div');
      rightCol.className = 'diablo-slot-col';
      ['glove', 'boots', 'sub'].forEach(k => rightCol.appendChild(makeSlotNode(k)));

      dollWrap.appendChild(leftCol);
      dollWrap.appendChild(centerCol);
      dollWrap.appendChild(rightCol);
      panel.appendChild(dollWrap);

      // Paint live Hero Costume + Equipped Excalibur + Diablo Rune Pedestal on #armor-doll-canvas!
      const dollCanvas = centerCol.querySelector('#armor-doll-canvas');
      if (dollCanvas) {
        const dctx = dollCanvas.getContext('2d');
        dctx.clearRect(0, 0, dollCanvas.width, dollCanvas.height);
        const cx = dollCanvas.width / 2, cy = 96;
        // Glowing Diablo magic circle pedestal
        const grd = dctx.createRadialGradient(cx, cy, 4, cx, cy, 42);
        grd.addColorStop(0, equippedCnt === 6 ? 'rgba(250, 204, 21, 0.55)' : 'rgba(56, 189, 248, 0.32)');
        grd.addColorStop(1, 'rgba(15, 23, 42, 0)');
        dctx.fillStyle = grd;
        dctx.beginPath();
        dctx.ellipse(cx, cy, 42, 13, 0, 0, Math.PI * 2);
        dctx.fill();
        dctx.strokeStyle = equippedCnt === 6 ? 'rgba(253, 224, 71, 0.72)' : 'rgba(148, 163, 184, 0.45)';
        dctx.lineWidth = 1.4;
        dctx.beginPath();
        dctx.ellipse(cx, cy, 34, 9, 0, 0, Math.PI * 2);
        dctx.stroke();

        // Draw Weapon behind/beside Hero
        const wSpr = P.getWeaponSprite ? P.getWeaponSprite(st.activeWeaponSkin) : null;
        if (wSpr) {
          dctx.save();
          dctx.translate(cx + 26, 56);
          dctx.rotate(0.45);
          dctx.drawImage(wSpr, -24, -30, 48, 60);
          dctx.restore();
        }
        // Draw Live Hero SD Sprite
        const hSpr = P.getSdHeroSprite ? P.getSdHeroSprite(st.activeHeroSkin) : null;
        if (hSpr) {
          dctx.drawImage(hSpr, cx - 40, 12, 80, 86);
        }
      }

      // Selected Equipment Detail + Diablo Equip / Unequip + MAX Upgrade Inspector Bar
      const selMeta = D.ARMOR_SLOTS.find(x => x.slot === S.selectedArmorSlot) || D.ARMOR_SLOTS[0];
      const selEq = S.equippedArmor[selMeta.slot];
      const selRar = getRarityObj(selEq.rarity);
      const selUnequipped = !!S.unequippedArmor[selMeta.slot];
      const selMaxUpg = calcMaxArmorPlus(selEq.tier, selEq.plus, S.stones);
      const selPrefM = selEq.prefMult || 1.0;
      const selPrefCls = selPrefM >= 1.75 ? 'pref-tier-4' : (selPrefM >= 1.45 ? 'pref-tier-3' : (selPrefM >= 1.20 ? 'pref-tier-2' : 'pref-tier-1'));
      const selPrefName = selPrefM >= 1.75 ? '★신화' : (selPrefM >= 1.45 ? '희귀' : (selPrefM >= 1.20 ? '고급' : '일반'));

      const inspBox = document.createElement('div');
      inspBox.className = 'diablo-inspector-bar';
      inspBox.innerHTML = `
        <div class="d-insp-info">
          <div class="d-insp-title pixel-font rarity-${selRar.id}">
            ${slotIconMap[selMeta.slot] || ''} <span class="${selPrefCls}">${selEq.prefix}</span> ${selMeta.tiers[selEq.tier]} +${fmtNum(selEq.plus)}
          </div>
          <div class="d-insp-sub">
            T${selEq.tier + 1}/16 · ${selRar.name}×${selRar.mult} · <span class="${selPrefCls}">${selPrefName}</span> · ${selEq.tier >= 15 ? ('잉여 ' + (selEq.dupeCount || 0)) : ('조각 ' + (selEq.dupeCount || 0) + '/5')} · 도감 ${S.discoveredArmorKeys.length}/96
          </div>
        </div>
        <div class="d-insp-btns">
          <button id="btn-sel-plus" class="buy-btn" style="min-width:66px;padding:4px 6px;" ${selMaxUpg.count <= 0 ? 'disabled' : ''}>
            <div class="buy-btn-top pixel-font">${selMaxUpg.count > 0 ? ('+' + fmtNum(selMaxUpg.count) + ' 강화') : '+1 강화'}</div>
            <div class="buy-btn-cost">💎${fmtNum(selMaxUpg.cost)}</div>
          </button>
          <button id="btn-sel-equip" class="mini-btn ${selUnequipped ? 'active-toggle' : 'btn-danger-reset'}" style="padding:5px 7px;font-size:9.2px;font-weight:800;">
            ${selUnequipped ? '⚔️ 장착' : '🔓 해제'}
          </button>
        </div>
      `;
      inspBox.querySelector('#btn-sel-plus').addEventListener('click', () => {
        const curM = calcMaxArmorPlus(selEq.tier, selEq.plus, S.stones);
        if (curM.count <= 0 || S.stones < curM.cost) return;
        S.stones -= curM.cost; selEq.plus += curM.count;
        sound.playSfx('anvil_hit'); updateHUD(); renderActiveTab();
      });
      inspBox.querySelector('#btn-sel-equip').addEventListener('click', () => {
        if (!S.unequippedArmor) S.unequippedArmor = {};
        if (S.unequippedArmor[selMeta.slot]) {
          delete S.unequippedArmor[selMeta.slot];
          sound.playSfx('anvil_hit');
          showToast(`⚔️ [${selMeta.label}] ${selMeta.tiers[selEq.tier]} 장착 완료!`);
        } else {
          S.unequippedArmor[selMeta.slot] = true;
          sound.playSfx('box_open');
          showToast(`🔓 [${selMeta.label}] 장착 해제! (탭하여 언제든 재장착 가능)`);
        }
        saveStateNow(); updateHUD(); renderActiveTab();
      });
      panel.appendChild(inspBox);

    } else if (renderMode === 'realestate') {
      const vaultCash = Math.max(30, Math.floor(st.cashPerSec * Math.max(8, S.estateVaultSec || 0)));

      if ((S.rentFeverTimer || 0) > 0) {
        const fb = document.createElement('div');
        fb.className = 'rent-fever-banner pixel-font';
        fb.style.cssText = 'padding:3px 7px;font-size:9px;margin-bottom:0;';
        fb.innerHTML = `<span>🔥 열일 피버 월세 ×2.5배 폭주!</span><strong>${Math.ceil(S.rentFeverTimer)}s</strong>`;
        topTarget.appendChild(fb);
      }

      // Slim Top Bar: Quick Rent Collect Button + x1/x10/MAX (Map removed for maximum density!)
      const estateTopBar = makeInlineMultBar('🏢 부동산 포트폴리오');
      const collectBtn = document.createElement('button');
      collectBtn.className = 'mini-btn active-toggle';
      collectBtn.style.cssText = 'padding:2px 6px;font-size:8.4px;margin-right:4px;border-color:#c084fc;background:#4c1d95;color:#f5d0fe;white-space:nowrap;';
      collectBtn.textContent = `💰수금 +${fmtKR(vaultCash)}`;
      collectBtn.addEventListener('click', () => {
        S.cash += vaultCash;
        S.estateVaultSec = 0;
        sound.playSfx('coin_drop');
        showToast(`💰 월세 일괄 수금! 🪙+${fmtKR(vaultCash)}`);
        updateHUD(); renderActiveTab();
      });
      estateTopBar.insertBefore(collectBtn, estateTopBar.querySelector('.mult-group'));
      topTarget.appendChild(estateTopBar);

      // 2-Column Compact Real Estate Grid (14 properties = 7 tight rows, instant rapid-tap buying!)
      const reGrid = document.createElement('div');
      reGrid.className = 'dual-unit-grid';
      D.REAL_ESTATES.forEach(re => {
        const lv = S.realEstates[re.id] || 0;
        const unlocked = S.maxStage >= re.unlockStage;
        const bulk = calcBulkCost(re.baseCost, re.costMult, lv, st.costDiscount, S.buyMult, S.cash);
        const curCashSec = lv > 0 ? re.cashPerSec * lv * (1 + Math.floor(lv / 10) * 0.20) * st.capitalMult : re.cashPerSec * st.capitalMult;
        const curStoneSec = lv > 0 ? re.stonePerSec * lv * (1 + Math.floor(lv / 10) * 0.18) * st.stoneMult : re.stonePerSec * st.stoneMult;
        const statText = !unlocked
          ? `🔒 제${re.unlockStage}지구 해금`
          : (lv > 0
              ? `🪙+${fmtKR(curCashSec)}/s · 💎+${fmtNum(curStoneSec)}/s`
              : `Lv1 🪙+${fmtKR(curCashSec)}/s · 💎+${fmtNum(curStoneSec)}/s`);
        const btnInner = unlocked
          ? `<span class="pixel-font">매입 +${bulk.count}</span><span style="color:#fde68a;">${fmtKR(bulk.cost)}</span>`
          : `<span class="pixel-font" style="color:#64748b;">🔒 제${re.unlockStage}지구 해금</span>`;
        const card = document.createElement('div');
        card.className = 'dual-unit-card' + (unlocked ? '' : ' locked');
        card.innerHTML = `
          <div class="du-top">
            <div class="du-ico"><canvas class="main-ico gfx-adaptive" width="32" height="32"></canvas></div>
            <div class="du-info">
              <div class="du-head">
                <span class="du-name pixel-font">${re.name}</span>
                <span class="item-lv">Lv.${lv}</span>
              </div>
              <div class="du-stat">${statText}</div>
            </div>
          </div>
          <button class="du-btn-full" ${(!unlocked || !bulk.canBuy) ? 'disabled' : ''} tabindex="-1">
            ${btnInner}
          </button>
        `;
        P.paintToCanvas(card.querySelector('canvas'), P.getIconSprite(re.icon));
        card.querySelector('.du-btn-full').addEventListener('click', () => {
          const b = calcBulkCost(re.baseCost, re.costMult, S.realEstates[re.id] || 0, getStats().costDiscount, S.buyMult, S.cash);
          if (!b.canBuy) return;
          S.cash -= b.cost;
          S.realEstates[re.id] = (S.realEstates[re.id] || 0) + b.count;
          sound.playSfx('deed_stamp');
          triggerRentFever(re.name);
          updateHUD(); renderActiveTab();
        });
        reGrid.appendChild(card);
      });
      panel.appendChild(reGrid);

    } else if (renderMode === 'companions') {
      const subBar = document.createElement('div');
      subBar.className = 'drawer-subtabs';
      const curSub = S.subTabComp || 'companions';
      subBar.innerHTML = `
        <button class="drawer-subtab-btn pixel-font ${curSub === 'companions' ? 'active' : ''}" data-csub="companions">💃 용병단 (10인)</button>
        <button class="drawer-subtab-btn pixel-font ${curSub === 'pets' ? 'active' : ''}" data-csub="pets">🐾 펫 (10종)</button>
      `;
      subBar.querySelectorAll('[data-csub]').forEach(b => b.addEventListener('click', () => {
        S.subTabComp = b.dataset.csub;
        renderActiveTab();
      }));
      topTarget.appendChild(subBar);

      const PET_BUFF_TAGS = {
        cashPct: '🪙월세', atkPct: '⚔️공격', stonePct: '💎강화석', critChance: '🎯치명확률',
        critDmg: '💥치명피해', atkSpeed: '⚡공속', bossDmg: '👑보스딜', boxDrop: '📦상자드랍',
        allCashStone: '🪙💎수익', allAtkMult: '⚔️💥화력'
      };
      const COMP_SHORT_BUFF = {
        al_1: '📦상자+1.5%/Lv', al_2: '👆터치수당↑', al_3: '🪙월세+8%/Lv', al_4: '👑보스+12%/Lv', al_5: '💎강화석+7%/Lv',
        al_6: '🛡️갑주공+10%/Lv', al_7: '🎯치명+1.5%/Lv', al_8: '💥치명딜+24%/Lv', al_9: '📊신용+14/Lv', al_10: '⚔️최종공+16%/Lv'
      };

      if (curSub === 'pets') {
        const petCtrlBar = makeInlineMultBar(`🌟각성 ${st.totalPetAw || 0}차 (공×${fmtNum(st.petAwakAtkMult || 1)})`);
        const petAwBtn = document.createElement('button');
        petAwBtn.className = 'mini-btn active-toggle';
        petAwBtn.id = 'btn-awaken-all-pets';
        petAwBtn.style.cssText = 'padding:2px 6px;font-size:8.4px;margin-right:4px;';
        petAwBtn.textContent = '🌟일괄각성';
        petAwBtn.addEventListener('click', () => {
          const r = awakenAllEligible('pets', false);
          if (r.petDone <= 0) showToast('각성 가능 펫 없음 (Lv.25마다 오픈 · 🏅필요)');
          updateHUD(); renderActiveTab();
        });
        petCtrlBar.insertBefore(petAwBtn, petCtrlBar.querySelector('.mult-group'));
        topTarget.appendChild(petCtrlBar);

        const pGrid = document.createElement('div');
        pGrid.className = 'dual-unit-grid';
        (D.PETS || []).forEach((pet) => {
          const lv = (S.pets && S.pets[pet.id]) || 0;
          const curAw = (S.petAwaken && S.petAwaken[pet.id]) || 0;
          const maxAw = getPetMaxAwaken(lv);
          const awCost = getPetAwakenCost(curAw);
          const canAw = curAw < maxAw && (S.relicPts || 0) >= awCost;
          const bulk = calcBulkCost(pet.baseCost, pet.costMult, lv, 1, S.buyMult, S.cash);
          const buffTag = PET_BUFF_TAGS[pet.buffType] || '✨버프';
          const curVal = Number((lv * pet.perLv * (1 + curAw)).toFixed(1));
          const card = document.createElement('div');
          card.className = 'dual-unit-card';
          card.style.borderColor = curAw > 0 ? '#38bdf8' : (lv > 0 ? pet.color : '#3a4761');
          card.innerHTML = `
            <div class="du-top">
              <div class="du-ico"><canvas class="main-ico gfx-adaptive" width="34" height="34"></canvas></div>
              <div class="du-info">
                <div class="du-head">
                  <span class="du-name pixel-font" style="color:${lv > 0 ? '#fde68a' : '#f8fafc'};">${pet.name}</span>
                  <span class="item-lv">${lv > 0 ? 'Lv.' + lv : '미보유'}</span>
                  ${curAw > 0 ? `<span class="item-lv" style="color:#7dd3fc;background:rgba(56,189,248,0.22);">🌟${curAw}</span>` : ''}
                </div>
                <div class="du-stat">${buffTag} <strong style="color:#34d399;">+${lv > 0 ? fmtNum(curVal) : pet.perLv}%</strong>${lv === 0 ? '/Lv' : ''}</div>
              </div>
            </div>
            <div class="du-btn-row">
              <button class="du-btn du-btn-main buy-btn-one" ${!bulk.canBuy ? 'disabled' : ''} tabindex="-1">
                <span class="pixel-font">${lv === 0 ? '입양' : '훈련'}+${bulk.count}</span>
                <span style="color:#fde68a;">${fmtKR(bulk.cost)}</span>
              </button>
              <button class="du-btn du-btn-aw btn-pet-awak" ${!canAw ? 'disabled' : ''} tabindex="-1">
                <span class="pixel-font">🌟각성</span>
                <span>${curAw < maxAw ? ('🏅' + fmtNum(awCost)) : ('Lv.' + ((curAw + 1) * 25))}</span>
              </button>
            </div>
          `;
          if (P.getPetSprite) P.paintToCanvas(card.querySelector('canvas'), P.getPetSprite(pet.spriteId));
          card.querySelector('.buy-btn-one').addEventListener('click', () => {
            const b = calcBulkCost(pet.baseCost, pet.costMult, (S.pets && S.pets[pet.id]) || 0, 1, S.buyMult, S.cash);
            if (!b.canBuy) return;
            S.cash -= b.cost;
            if (!S.pets) S.pets = {};
            S.pets[pet.id] = (S.pets[pet.id] || 0) + b.count;
            sound.playSfx('goblin_catch');
            showToast(`🐾 ${pet.name} Lv.${S.pets[pet.id]}! ${buffTag} 패시브 강화!`);
            updateHUD(); renderActiveTab();
          });
          card.querySelector('.btn-pet-awak').addEventListener('click', () => {
            if (!canAw) return;
            S.relicPts -= awCost;
            if (!S.petAwaken) S.petAwaken = {};
            S.petAwaken[pet.id] = curAw + 1;
            saveStateNow();
            sound.playSfx('anvil_god3');
            showToast(`🌟 ${pet.name} [${curAw + 1}차 각성] 달성! 패시브 증폭 & 최종 공격력 ×1.25!`);
            updateHUD(); renderActiveTab();
          });
          pGrid.appendChild(card);
        });
        panel.appendChild(pGrid);
      } else {
        const compCtrlBar = makeInlineMultBar(`🌟각성 ${st.totalCompAw || 0}차 (공×${fmtNum(st.compAwakAtkMult || 1)})`);
        const compAwBtn = document.createElement('button');
        compAwBtn.className = 'mini-btn active-toggle';
        compAwBtn.id = 'btn-awaken-all-comps';
        compAwBtn.style.cssText = 'padding:2px 6px;font-size:8.4px;margin-right:4px;';
        compAwBtn.textContent = '🌟일괄각성';
        compAwBtn.addEventListener('click', () => {
          const r = awakenAllEligible('companions', false);
          if (r.compDone <= 0) showToast('각성 가능 용병 없음 (Lv.50마다 오픈 · 🏅필요)');
          updateHUD(); renderActiveTab();
        });
        compCtrlBar.insertBefore(compAwBtn, compCtrlBar.querySelector('.mult-group'));
        topTarget.appendChild(compCtrlBar);

        const cGrid = document.createElement('div');
        cGrid.className = 'dual-unit-grid';
        D.COMPANIONS.forEach((comp, idx) => {
          const lv = S.companions[comp.id] || 0;
          const curAw = (S.companionAwaken && S.companionAwaken[comp.id]) || 0;
          const maxAw = getCompMaxAwaken(lv);
          const awCost = getCompAwakenCost(curAw);
          const canAw = curAw < maxAw && (S.relicPts || 0) >= awCost;
          const bulk = calcBulkCost(comp.baseCost, comp.costMult, lv, 1, S.buyMult, S.cash);
          const maxEvo = lv >= 35 ? 2 : (lv >= 15 ? 1 : 0);
          const userPick = S.companionSkins && typeof S.companionSkins[comp.id] === 'number' ? S.companionSkins[comp.id] : null;
          const curEvo = (userPick !== null && userPick <= maxEvo) ? userPick : maxEvo;
          const tierName = (comp.tiers && comp.tiers[curEvo]) || '기본 코스튬';
          const shortBuff = COMP_SHORT_BUFF[comp.id] || ('화력 ' + Math.round(comp.dpsRatio * 100) + '%');
          const card = document.createElement('div');
          card.className = 'dual-unit-card';
          if (curAw > 0) card.style.borderColor = '#38bdf8';
          const skinBtnsHtml = lv > 0 ? `
            <div class="du-skin-row">
              <button class="mini-btn comp-skin-pill ${curEvo === 0 ? 'active-toggle' : ''}" data-cstage="0" tabindex="-1">🏖️1</button>
              <button class="mini-btn comp-skin-pill ${curEvo === 1 ? 'active-toggle' : ''}" data-cstage="1" style="${maxEvo < 1 ? 'opacity:0.42;' : ''}" tabindex="-1">${maxEvo >= 1 ? '🎀2' : '🔒15'}</button>
              <button class="mini-btn comp-skin-pill ${curEvo === 2 ? 'active-toggle' : ''}" data-cstage="2" style="${maxEvo < 2 ? 'opacity:0.42;' : ''}" tabindex="-1">${maxEvo >= 2 ? '👑3' : '🔒35'}</button>
            </div>` : '';
          card.innerHTML = `
            <div class="du-top">
              <div class="du-ico item-icon-box" title="클릭하여 용병 액션 보기">
                <canvas class="main-ico gfx-adaptive" width="32" height="32"></canvas>
                <div class="mini-dot-pip" style="display:none;"><canvas class="pip-dot" width="14" height="14"></canvas></div>
              </div>
              <div class="du-info">
                <div class="du-head">
                  <span class="du-name pixel-font">${comp.name}</span>
                  <span class="item-lv">${lv > 0 ? 'Lv.' + lv : '미고용'}</span>
                  ${curAw > 0 ? `<span class="item-lv" style="color:#7dd3fc;background:rgba(56,189,248,0.22);">🌟${curAw}</span>` : ''}
                </div>
                <div class="du-stat">${shortBuff} · 딜${Math.round(comp.dpsRatio * 100)}%</div>
                ${skinBtnsHtml}
              </div>
            </div>
            <div class="du-btn-row">
              <button class="du-btn du-btn-main buy-btn-one" ${!bulk.canBuy ? 'disabled' : ''} tabindex="-1">
                <span class="pixel-font">${lv === 0 ? '영입' : '승급'}+${bulk.count}</span>
                <span style="color:#fde68a;">${fmtKR(bulk.cost)}</span>
              </button>
              <button class="du-btn du-btn-aw btn-comp-awak" ${!canAw ? 'disabled' : ''} tabindex="-1">
                <span class="pixel-font">🌟각성</span>
                <span>${curAw < maxAw ? ('🏅' + fmtNum(awCost)) : ('Lv.' + ((curAw + 1) * 50))}</span>
              </button>
            </div>
          `;
          const icoBox = card.querySelector('.item-icon-box');
          const mainC = card.querySelector('.main-ico');
          const pipC = card.querySelector('.pip-dot');
          const unitSpec = { kind: 'companion', id: idx, evoStage: curEvo, title: `${comp.name} (${tierName})`, subtitle: comp.desc };
          V6.attachCardHoverMotion(card, mainC, pipC, unitSpec);
          icoBox.addEventListener('click', () => actionPlayer.open(unitSpec));

          card.querySelectorAll('.comp-skin-pill').forEach(btn => {
            btn.addEventListener('click', (e) => {
              e.stopPropagation();
              const targetStage = Number(btn.dataset.cstage) || 0;
              if (targetStage > maxEvo) {
                const reqLv = targetStage === 1 ? 15 : 35;
                showToast(`🔒 ${comp.name} Lv.${reqLv} 달성 시 ${targetStage + 1}단계 코스튬 해금!`);
                return;
              }
              if (!S.companionSkins) S.companionSkins = {};
              S.companionSkins[comp.id] = targetStage;
              saveStateNow();
              sound.playSfx('box_open');
              showToast(`👗 ${comp.name} 스킨 적용: [${comp.tiers[targetStage]}]`);
              renderActiveTab();
            });
          });

          card.querySelector('.buy-btn-one').addEventListener('click', () => {
            const b = calcBulkCost(comp.baseCost, comp.costMult, S.companions[comp.id] || 0, 1, S.buyMult, S.cash);
            if (!b.canBuy) return;
            S.cash -= b.cost;
            const prevLv = S.companions[comp.id] || 0;
            S.companions[comp.id] = prevLv + b.count;
            sound.playSfx('coin_drop');
            if (prevLv === 0) triggerRentFever(comp.name + ' 신규 영입!');
            if (prevLv < 15 && S.companions[comp.id] >= 15) {
              if (S.companionSkins) delete S.companionSkins[comp.id];
              showToast(`🎀 ${comp.name} 2단계 일러스트 [${comp.tiers[1]}] 진화!!`);
            } else if (prevLv < 35 && S.companions[comp.id] >= 35) {
              if (S.companionSkins) delete S.companionSkins[comp.id];
              showToast(`👑 ${comp.name} 3단계 신화 일러스트 [${comp.tiers[2]}] 각성!!`);
            }
            saveStateNow();
            updateHUD(); renderActiveTab();
          });
          card.querySelector('.btn-comp-awak').addEventListener('click', () => {
            if (!canAw) return;
            S.relicPts -= awCost;
            if (!S.companionAwaken) S.companionAwaken = {};
            S.companionAwaken[comp.id] = curAw + 1;
            saveStateNow();
            sound.playSfx('anvil_god3');
            showToast(`🌟 ${comp.name} [${curAw + 1}차 초월 각성] 달성! 용병 화력 +65% & 공격력 +22%!`);
            updateHUD(); renderActiveTab();
          });
          cGrid.appendChild(card);
        });
        panel.appendChild(cGrid);
      }

    } else if (renderMode === 'dungeon') {
      const mineReward = Math.max(25, Math.floor(st.stonePerSec * 210 + S.mineLv * 18));
      const vaultBoxes = 8 + Math.min(28, S.vaultLv * 2);
      const nextTowerReq = Math.floor(180 * Math.pow(1.38, S.towerFloor || 0));
      const canBeatTower = st.atk >= nextTowerReq;

      // Single Zero-Scroll Live Parallel Raid Window (AI toggle + Tickets integrated into header — NO redundant top tab bar!)
      const raidBox = document.createElement('div');
      raidBox.className = 'parallel-raid-wrap compact-raid';
      raidBox.innerHTML = `
        <div class="parallel-raid-bar pixel-font">
          <span class="parallel-live-pill">🟢 제${S.stage}지구 동시 사냥</span>
          <div style="display:flex;align-items:center;gap:5px;">
            <button id="btn-dungeon-ai-quick" class="mini-btn ${S.autoDungeonAI ? 'active-toggle' : ''}" style="padding:1.5px 6px;font-size:8.2px;" tabindex="-1">🤖AI ${S.autoDungeonAI ? 'ON' : 'OFF'}</button>
            <span style="color:#fb923c;font-size:9px;">🎫${Math.floor(S.tickets)}/12</span>
          </div>
        </div>
        <canvas id="parallel-raid-canvas" width="380" height="92"></canvas>
      `;
      raidBox.querySelector('#btn-dungeon-ai-quick').addEventListener('click', () => {
        S.autoDungeonAI = !S.autoDungeonAI;
        saveStateNow();
        syncAutoModalUI();
        if (S.autoDungeonAI) primeAndRunAutoSystems();
        showToast(`🤖 AI 자동 토벌: ${S.autoDungeonAI ? 'ON' : 'OFF'}`);
        updateHUD(); renderActiveTab();
      });
      panel.appendChild(raidBox);

      const switchRaidView = (mode) => {
        if (S.raidMode !== mode) {
          S.raidMode = mode;
          pRaid.hp = pRaid.maxHp;
          pRaid.timer = 18;
          renderActiveTab();
        }
      };

      // Tap any of the 3 Raid Cards below to immediately switch the mini battle scene above!
      const d1 = document.createElement('div');
      d1.className = 'raid-compact-row' + (S.raidMode === 'mine' ? ' raid-selected' : '');
      d1.innerHTML = `
        <div class="raid-c-info">
          <div class="raid-c-title pixel-font">⛏️ 폭주 광산 골렘 <span class="item-lv">${S.mineLv}층</span>${S.raidMode === 'mine' ? '<span style="font-size:7.6px;color:#fde047;">▶전투중</span>' : ''}</div>
          <div class="raid-c-sub">즉시 강탈: <strong style="color:#7dd3fc;">💎 +${fmtNum(mineReward)}개</strong></div>
        </div>
        <button class="buy-btn raid-c-btn" id="btn-raid-mine" ${S.tickets < 1 ? 'disabled' : ''}>
          <div class="buy-btn-top pixel-font">즉시 토벌</div><div class="buy-btn-cost">🎫 1장</div>
        </button>
      `;
      d1.addEventListener('click', () => switchRaidView('mine'));
      d1.querySelector('#btn-raid-mine').addEventListener('click', (e) => {
        e.stopPropagation();
        if (S.tickets < 1) return;
        S.raidMode = 'mine';
        S.tickets -= 1; S.stones += mineReward; S.mineLv++;
        sound.playSfx('anvil_god3'); shakeAmount = 7;
        showToast(`⛏️ 광산 골렘 분쇄! 💎 강화석 +${fmtNum(mineReward)}개 획득!`);
        updateHUD(); renderActiveTab();
      });
      panel.appendChild(d1);

      const d2 = document.createElement('div');
      d2.className = 'raid-compact-row' + (S.raidMode === 'vault' ? ' raid-selected' : '');
      d2.innerHTML = `
        <div class="raid-c-info">
          <div class="raid-c-title pixel-font">💼 전세사기 비밀금고 <span class="item-lv">Lv.${S.vaultLv}</span>${S.raidMode === 'vault' ? '<span style="font-size:7.6px;color:#fde047;">▶전투중</span>' : ''}</div>
          <div class="raid-c-sub">압류 보상: <strong style="color:#fde68a;">📦 +${vaultBoxes}상자 & 💰비상금</strong></div>
        </div>
        <button class="buy-btn raid-c-btn" id="btn-raid-vault" ${S.tickets < 1 ? 'disabled' : ''}>
          <div class="buy-btn-top pixel-font">금고 압류</div><div class="buy-btn-cost">🎫 1장</div>
        </button>
      `;
      d2.addEventListener('click', () => switchRaidView('vault'));
      d2.querySelector('#btn-raid-vault').addEventListener('click', (e) => {
        e.stopPropagation();
        if (S.tickets < 1) return;
        S.raidMode = 'vault';
        S.tickets -= 1; S.boxes += vaultBoxes; S.cash += Math.floor(st.cashPerSec * 120 + 500); S.vaultLv++;
        sound.playSfx('goblin_catch'); shakeAmount = 7;
        showToast(`💼 비밀금고 압류 완료! 📦 택배상자 +${vaultBoxes}개 획득!`);
        updateHUD(); renderActiveTab();
      });
      panel.appendChild(d2);

      let maxClimbable = 0, simFloor = S.towerFloor || 0, simPts = 0;
      while (maxClimbable < 25) {
        const reqF = Math.floor(180 * Math.pow(1.38, simFloor));
        if (!isFinite(reqF) || st.atk < reqF) break;
        simFloor++; simPts += 2 + Math.floor(simFloor / 5); maxClimbable++;
      }
      const towerPts = 2 + Math.floor((S.towerFloor + 1) / 5);
      const d3 = document.createElement('div');
      d3.className = 'raid-compact-row' + (S.raidMode === 'tower' ? ' raid-selected' : '');
      d3.innerHTML = `
        <div class="raid-c-info">
          <div class="raid-c-title pixel-font">🗼 청약 가점 무한의 탑 <span class="item-lv">${S.towerFloor}F</span>${S.raidMode === 'tower' ? '<span style="font-size:7.6px;color:#fde047;">▶전투중</span>' : ''}</div>
          <div class="raid-c-sub">요구 <strong style="color:${canBeatTower ? '#34d399' : '#f43f5e'};">${fmtNum(nextTowerReq)}</strong> · <strong style="color:#f9a8d4;">🏅+${maxClimbable > 1 ? fmtNum(simPts) : towerPts}점</strong></div>
        </div>
        <button class="buy-btn raid-c-btn" id="btn-climb-tower" ${!canBeatTower ? 'disabled' : ''}>
          <div class="buy-btn-top pixel-font">${maxClimbable > 1 ? ('+' + maxClimbable + '층 등반') : ((S.towerFloor + 1) + 'F 도전')}</div><div class="buy-btn-cost">무료</div>
        </button>
      `;
      d3.addEventListener('click', () => switchRaidView('tower'));
      d3.querySelector('#btn-climb-tower').addEventListener('click', (e) => {
        e.stopPropagation();
        S.raidMode = 'tower';
        let climbed = 0, gained = 0;
        while (climbed < 25) {
          const reqF = Math.floor(180 * Math.pow(1.38, S.towerFloor || 0));
          if (!isFinite(reqF) || getStats().atk < reqF) break;
          S.towerFloor = (S.towerFloor || 0) + 1;
          const p = 2 + Math.floor(S.towerFloor / 5);
          S.relicPts = (S.relicPts || 0) + p;
          gained += p; climbed++;
        }
        if (climbed <= 0) return;
        sound.playSfx('anvil_god3'); shakeAmount = 8;
        showToast(`🗼 무한의 탑 ${S.towerFloor}층 정복 (+${climbed}층)! 🏅+${fmtNum(gained)}점 & 신용+${climbed * 15}!`);
        updateHUD(); renderActiveTab();
      });
      panel.appendChild(d3);

    } else if (renderMode === 'enchant') {
      const curSub = S.subTabEnchant || 'enchant';
      if (curSub === 'skins') {
        if (!S.subTabSkin) S.subTabSkin = 'hero';
        const unlockedList = [...new Set(S.unlockedSwords || [0])].sort((a, b) => a - b);

        // 3-Way Sub-Category Selector Bar (주인공 | 용병단 | 무기 외형) + Auto Sync right in sticky header!
        const skinCatBar = document.createElement('div');
        skinCatBar.className = 'dungeon-top-strip';
        skinCatBar.innerHTML = `
          <div class="drawer-subtabs" style="flex:1;min-width:0;">
            <button class="drawer-subtab-btn pixel-font ${S.subTabSkin === 'hero' ? 'active' : ''}" data-skcat="hero">👕 주인공(48)</button>
            <button class="drawer-subtab-btn pixel-font ${S.subTabSkin === 'comp' ? 'active' : ''}" data-skcat="comp">💃 용병단(10)</button>
            <button class="drawer-subtab-btn pixel-font ${S.subTabSkin === 'weapon' ? 'active' : ''}" data-skcat="weapon">⚔️ 무기(${unlockedList.length})</button>
          </div>
          <button class="mini-btn ${(S.subTabSkin === 'hero' && S.selectedHeroSkin === null) || (S.subTabSkin === 'weapon' && S.selectedWeaponSkin === null) ? 'active-toggle' : ''}" id="btn-skin-cat-auto" style="padding:3px 6px;font-size:8.4px;white-space:nowrap;">자동</button>
        `;
        skinCatBar.querySelectorAll('[data-skcat]').forEach(b => b.addEventListener('click', () => {
          S.subTabSkin = b.dataset.skcat;
          renderActiveTab();
        }));
        skinCatBar.querySelector('#btn-skin-cat-auto').addEventListener('click', () => {
          if (S.subTabSkin === 'hero') { S.selectedHeroSkin = null; showToast('👕 주인공 코스튬 계급 자동 연동'); }
          else if (S.subTabSkin === 'comp') { S.companionSkins = {}; showToast('💃 용병단 의상 최고 단계 자동 연동'); }
          else { S.selectedWeaponSkin = null; showToast('⚔️ 무기 외형 현재 티어 자동 연동'); }
          saveStateNow(); renderActiveTab();
        });
        topTarget.appendChild(skinCatBar);

        const openSkinDetailDialog = (cfg) => {
          const modal = document.getElementById('skin-detail-modal');
          if (!modal) return;
          const catEl = document.getElementById('sd-cat-badge');
          const titleEl = document.getElementById('sd-title');
          const tagEl = document.getElementById('sd-tag');
          const descEl = document.getElementById('sd-desc');
          const eqBtn = document.getElementById('btn-sd-equip');
          const eqTxt = document.getElementById('btn-sd-equip-txt');
          const cvs = document.getElementById('sd-preview-canvas');
          if (catEl) catEl.textContent = cfg.catLabel;
          if (titleEl) titleEl.textContent = cfg.title;
          if (tagEl) {
            tagEl.textContent = cfg.statusText;
            tagEl.style.color = cfg.unlocked ? '#34d399' : '#f87171';
          }
          if (descEl) descEl.textContent = cfg.desc;
          if (cvs && cfg.sprite) P.paintToCanvas(cvs, cfg.sprite);
          if (eqBtn) {
            eqBtn.disabled = !cfg.unlocked || cfg.isEquipped;
            if (eqTxt) eqTxt.textContent = !cfg.unlocked ? '🔒 미해금' : (cfg.isEquipped ? '✅ 현재 장착 중' : '✨ 외형 장착하기');
            eqBtn.onclick = () => {
              if (!cfg.unlocked) return;
              cfg.onEquip();
              modal.classList.remove('open');
            };
          }
          modal.classList.add('open');
        };

        if (S.subTabSkin === 'hero') {
          const hGrid = document.createElement('div');
          hGrid.className = 'skin-grid-6';
          const sortedSkins = [...(D.HERO_SKINS || [])].sort((a, b) => (a.unlockRank - b.unlockRank) || (a.id - b.id));
          sortedSkins.forEach(sk => {
            const unlocked = (S.rankIdx >= sk.unlockRank) || (S.rankTranscend > 0) || (st.activeHeroSkin === sk.id);
            const isSel = S.selectedHeroSkin === sk.id || (S.selectedHeroSkin === null && st.activeHeroSkin === sk.id);
            const spr = P.getSdHeroSprite ? P.getSdHeroSprite(sk.id) : null;
            const tile = document.createElement('div');
            tile.className = 'skin-icon-tile' + (isSel ? ' selected' : '') + (!unlocked ? ' locked' : '');
            tile.innerHTML = `
              <canvas width="44" height="44"></canvas>
              ${!unlocked ? '<span class="skin-tile-check">🔒</span>' : (S.selectedHeroSkin === sk.id ? '<span class="skin-tile-check">✅</span>' : '')}
            `;
            if (spr) P.paintToCanvas(tile.querySelector('canvas'), spr);
            tile.addEventListener('click', () => {
              openSkinDetailDialog({
                catLabel: '👕 주인공 SD 코스튬 (성능 100% 유지)',
                title: sk.name,
                statusText: unlocked ? (isSel ? '✅ 현재 착용 중 · ' + sk.tag : '🔓 해금 완료 · ' + sk.tag) : `🔒 계급 ${sk.unlockRank + 1} 달성 시 해금`,
                desc: sk.desc || '성능은 그대로 유지하고 주인공의 외형만 자유롭게 변경합니다.',
                sprite: spr,
                unlocked,
                isEquipped: S.selectedHeroSkin === sk.id,
                onEquip: () => {
                  S.selectedHeroSkin = sk.id;
                  saveStateNow(); sound.playSfx('box_open');
                  showToast(`👕 코스튬 변경: [${sk.name}]`);
                  renderActiveTab();
                }
              });
            });
            hGrid.appendChild(tile);
          });
          panel.appendChild(hGrid);
        } else if (S.subTabSkin === 'comp') {
          const bulkRow = document.createElement('div');
          bulkRow.className = 'inline-mult-bar';
          bulkRow.innerHTML = `
            <span class="pixel-font" style="color:#f9a8d4;font-size:9px;">💃 용병 일괄 변경</span>
            <div style="display:flex;gap:3px;">
              <button class="mini-btn" data-all-cstage="0" style="padding:1.5px 5px;font-size:8.2px;">🏖️1단계</button>
              <button class="mini-btn" data-all-cstage="1" style="padding:1.5px 5px;font-size:8.2px;">🎀2단계</button>
              <button class="mini-btn" data-all-cstage="2" style="padding:1.5px 5px;font-size:8.2px;">👑3단계</button>
            </div>
          `;
          bulkRow.querySelectorAll('[data-all-cstage]').forEach(btn => {
            btn.addEventListener('click', () => {
              const tgt = Number(btn.dataset.allCstage) || 0;
              if (!S.companionSkins) S.companionSkins = {};
              let applied = 0;
              D.COMPANIONS.forEach(c => {
                const lv = S.companions[c.id] || 0;
                const maxE = lv >= 35 ? 2 : (lv >= 15 ? 1 : 0);
                if (lv > 0 && tgt <= maxE) { S.companionSkins[c.id] = tgt; applied++; }
              });
              showToast(applied > 0 ? `👗 용병 ${applied}명 ${tgt + 1}단계 일괄 적용!` : `🔒 해금된 용병 없음 (Lv.15/35)`);
              saveStateNow(); renderActiveTab();
            });
          });
          topTarget.appendChild(bulkRow);

          const csGrid = document.createElement('div');
          csGrid.className = 'dual-unit-grid';
          D.COMPANIONS.forEach((comp, idx) => {
            const lv = S.companions[comp.id] || 0;
            const maxEvo = lv >= 35 ? 2 : (lv >= 15 ? 1 : 0);
            const userPick = S.companionSkins && typeof S.companionSkins[comp.id] === 'number' ? S.companionSkins[comp.id] : null;
            const curEvo = (userPick !== null && userPick <= maxEvo) ? userPick : maxEvo;
            const row = document.createElement('div');
            row.className = 'dual-unit-card';
            row.innerHTML = `
              <div class="du-head" style="margin-bottom:2px;">
                <span class="du-name pixel-font" style="color:#fde68a;">${comp.name}</span>
                <span class="item-lv">${lv > 0 ? 'Lv.' + lv : '미고용'}</span>
              </div>
              <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:3px;">
                ${[0, 1, 2].map(stg => {
                  const unl = lv > 0 && stg <= maxEvo;
                  const sel = lv > 0 && curEvo === stg;
                  const lbl = stg === 0 ? '🏖️1' : (stg === 1 ? (unl ? '🎀2' : '🔒15') : (unl ? '👑3' : '🔒35'));
                  return `<div class="skin-card compact-skin ${sel ? 'selected' : ''} ${!unl ? 'locked' : ''}" data-cs-stg="${stg}" style="padding:2px 1px;">
                    <canvas width="34" height="34" style="width:30px;height:30px;"></canvas>
                    <div class="skin-tag pixel-font">${sel ? '✅' : ''}${lbl}</div>
                  </div>`;
                }).join('')}
              </div>
            `;
            row.querySelectorAll('[data-cs-stg]').forEach(sc => {
              const stg = Number(sc.dataset.csStg) || 0;
              P.paintToCanvas(sc.querySelector('canvas'), P.getCompanionSprite(idx, null, stg));
              sc.addEventListener('click', () => {
                if (lv <= 0) { showToast(`🔒 먼저 [동료·펫]에서 ${comp.name} 영입 필요!`); return; }
                if (stg > maxEvo) { showToast(`🔒 ${comp.name} Lv.${stg === 1 ? 15 : 35} 달성 시 해금!`); return; }
                if (!S.companionSkins) S.companionSkins = {};
                S.companionSkins[comp.id] = stg;
                saveStateNow(); sound.playSfx('box_open');
                showToast(`👗 ${comp.name} 스킨: [${comp.tiers[stg]}]`);
                renderActiveTab();
              });
            });
            csGrid.appendChild(row);
          });
          panel.appendChild(csGrid);
        } else {
          const wGrid = document.createElement('div');
          wGrid.className = 'skin-grid-6';
          unlockedList.forEach(wid => {
            const wd = D.getWeaponData(wid);
            const isSel = S.selectedWeaponSkin === wid || (S.selectedWeaponSkin === null && S.weaponTier === wid);
            const spr = P.getWeaponSprite(wid);
            const tile = document.createElement('div');
            tile.className = 'skin-icon-tile' + (isSel ? ' selected' : '');
            tile.innerHTML = `
              <span class="skin-tile-corner pixel-font">T${wid + 1}</span>
              <canvas width="44" height="44"></canvas>
              ${S.selectedWeaponSkin === wid ? '<span class="skin-tile-check">✅</span>' : ''}
            `;
            P.paintToCanvas(tile.querySelector('canvas'), spr);
            tile.addEventListener('click', () => {
              openSkinDetailDialog({
                catLabel: `⚔️ 무기 외형 스킨 · T${wid + 1} (공격력 100% 유지)`,
                title: `T${wid + 1} ${wd.baseName || wd.name}`,
                statusText: isSel ? '✅ 현재 외형 적용 중' : '🔓 보유 완료 · 외형 변경 가능',
                desc: `해금한 T${wid + 1} 집행검 외형입니다. 장착해도 현재 최고 무기 공격력과 각성 효과는 100% 그대로 유지됩니다.`,
                sprite: spr,
                unlocked: true,
                isEquipped: S.selectedWeaponSkin === wid,
                onEquip: () => {
                  S.selectedWeaponSkin = wid;
                  saveStateNow(); sound.playSfx('anvil_hit');
                  showToast(`⚔️ 무기 외형 변경: [T${wid + 1} ${wd.baseName || wd.name}]`);
                  renderActiveTab();
                }
              });
            });
            wGrid.appendChild(tile);
          });
          panel.appendChild(wGrid);
        }
      } else {
        const lockedCount = S.enchants.filter(e => e.locked).length;
        const rerollCost = 5 + lockedCount * 10;
        const colUnlocked = [...new Set(S.unlockedSwords || [0])];

        // 1-Line Compact Weapon Collection Passive Bar (No bulky thumbnails, zero scroll!)
        const collLine = document.createElement('div');
        collLine.className = 'inline-mult-bar';
        collLine.style.cssText = 'border-color:#7c5b22;background:linear-gradient(90deg,#1f1810,#141a26);padding:4px 7px;';
        collLine.innerHTML = `
          <span class="pixel-font" style="color:#fde68a;font-size:9.6px;white-space:nowrap;">⚔️ 만검 보유 (${colUnlocked.length}자루)</span>
          <span class="pixel-font" style="color:#34d399;font-size:9.2px;white-space:nowrap;">공+${st.weaponCollAtkPct}% · 월세+${st.weaponCollCashPct}% · 치명+${st.weaponCollCritPct}%</span>
        `;
        panel.appendChild(collLine);

        const enchBox = document.createElement('div');
        enchBox.className = 'section-box';
        enchBox.style.cssText = 'padding:6px 7px;';
        enchBox.innerHTML = `
          <div class="section-title pixel-font" style="margin-bottom:4px;">
            <span>✨ 집행검 마법 각인</span>
            <span style="font-size:9.6px;color:#38bdf8;">잠금 ${lockedCount}/2</span>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;gap:4px;font-size:8.8px;color:#cbd5e1;margin-bottom:4px;background:#0b101b;border:1px solid #2b3750;border-radius:5px;padding:3.5px 6px;white-space:nowrap;overflow:hidden;">
            <span>⚔️ <strong style="color:#fde047;">${fmtNum(st.atkMin)}~${fmtNum(st.atkMax)}</strong></span>
            <span>🎯 <strong style="color:#38bdf8;">${st.critChance}%</strong>(×${(st.critDmg / 100).toFixed(1)})</span>
            <span>💥 <strong style="color:#fbbf24;">${fmtNum(st.critMin)}~${fmtNum(st.critMax)}</strong></span>
          </div>
          <div id="enchant-list"></div>
          <button id="btn-reroll-ench" class="btn-enhance" style="width:100%;margin-top:4px;padding:5px 8px;" ${(S.stones < rerollCost || lockedCount >= 3) ? 'disabled' : ''}>
            <span class="pixel-font">🎲 미잠금 옵션 재감정</span><span>💎 ${rerollCost}개</span>
          </button>
        `;
        panel.appendChild(enchBox);
        const listEl = enchBox.querySelector('#enchant-list');
        S.enchants.forEach(en => {
          const meta = D.ENCHANT_POOL.find(p => p.type === en.type) || D.ENCHANT_POOL[0];
          const row = document.createElement('div');
          row.className = 'enchant-slot';
          row.style.cssText = 'padding:3.5px 7px;margin-bottom:3px;';
          row.innerHTML = `
            <div><span class="grade-badge grade-${en.grade}">${en.grade}</span><span style="font-size:10.4px;">${meta.label} <strong style="color:#fde047;">+${en.val}${meta.unit}</strong></span></div>
            <button class="lock-btn ${en.locked ? 'locked' : ''}">${en.locked ? '🔒 잠금중' : '🔓 잠금'}</button>
          `;
          row.querySelector('.lock-btn').addEventListener('click', () => {
            if (!en.locked && S.enchants.filter(x => x.locked).length >= 2) { showToast('최대 2줄까지만 잠글 수 있습니다.'); return; }
            en.locked = !en.locked; renderActiveTab();
          });
          listEl.appendChild(row);
        });
        enchBox.querySelector('#btn-reroll-ench').addEventListener('click', () => {
          if (S.stones < rerollCost) return;
          S.stones -= rerollCost;
          S.enchants.forEach(en => {
            if (en.locked) return;
            const pick = D.ENCHANT_POOL[Math.floor(Math.random() * D.ENCHANT_POOL.length)];
            const r = Math.random() * 100;
            const grade = r < 4 ? 'SSS' : r < 14 ? 'SS' : r < 34 ? 'S' : r < 65 ? 'A' : 'B';
            en.type = pick.type; en.grade = grade; en.val = pick.grades[grade];
          });
          sound.playSfx('anvil_hit'); updateHUD(); renderActiveTab();
        });
      }

    } else if (renderMode === 'quests') {
      // Zero-Scroll Quest View: Slim 1-Line Main Milestone + 2x3 Compact Repeat Quest Grid!
      const mq = getCurrentQuest();
      const mqReady = mq.cur >= mq.max;
      const mCard = document.createElement('div');
      mCard.className = 'quest-row-card' + (mqReady ? ' ready' : '');
      mCard.style.cssText = 'padding:4px 7px;';
      mCard.innerHTML = `
        <div style="flex:1;min-width:0;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:4px;">
            <span class="pixel-font" style="font-size:9.8px;color:#fde047;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">📌 ${mq.title}</span>
            <span style="font-size:8.2px;color:#34d399;white-space:nowrap;">${mq.rewardTxt} (${Math.min(mq.cur, mq.max)}/${mq.max})</span>
          </div>
          <div class="quest-prog-bar" style="height:4px;margin-top:3px;"><div class="quest-prog-fill" style="width:${Math.min(100, (mq.cur / Math.max(1, mq.max)) * 100)}%;"></div></div>
        </div>
        <button class="buy-btn" id="btn-claim-main-q" style="min-width:56px;padding:3px 6px;" ${!mqReady ? 'disabled' : ''}><div class="buy-btn-top pixel-font">${mqReady ? '수령' : '진행'}</div></button>
      `;
      mCard.querySelector('#btn-claim-main-q').addEventListener('click', () => {
        if (!mqReady) return;
        mq.claim(); S.questStep = (S.questStep || 0) + 1;
        sound.playSfx('goblin_catch');
        showToast('🏆 메인 마일스톤 보상 수령!');
        updateHUD(); renderActiveTab();
      });
      panel.appendChild(mCard);

      // 2-Column x 3-Row Grid for all 6 Repeatable Quests (Fits 100% on one screen!)
      const qGrid = document.createElement('div');
      qGrid.className = 'quest-grid-2col';
      (D.REPEAT_QUESTS || []).forEach(rq => {
        const curLv = (S.repeatQuestLv && S.repeatQuestLv[rq.id]) || 0;
        const goal = Math.max(1, Math.floor(rq.baseGoal * Math.pow(rq.goalMult, curLv)));
        const curVal = S[rq.statKey] || 0;
        const ready = curVal >= goal;
        const rCash = Math.max(250, Math.floor(st.cashPerSec * rq.cashSec * (1 + curLv * 0.25)));
        const rStone = Math.max(15, Math.floor(st.stonePerSec * rq.stoneSec * (1 + curLv * 0.25)));
        const card = document.createElement('div');
        card.className = 'quest-mini-card' + (ready ? ' ready' : '');
        card.innerHTML = `
          <div class="qm-head">
            <span class="pixel-font qm-title">${rq.icon} ${rq.title}</span>
            <span class="item-lv">Lv.${curLv + 1}</span>
          </div>
          <div class="qm-rew">🪙${fmtKR(rCash)} · 💎${fmtNum(rStone)} · 📦${rq.boxes}</div>
          <div class="qm-foot">
            <div style="flex:1;min-width:0;">
              <div style="font-size:7.6px;color:#94a3b8;">${fmtNum(Math.min(curVal, goal))}/${fmtNum(goal)}</div>
              <div class="quest-prog-bar" style="height:4px;margin-top:1.5px;"><div class="quest-prog-fill" style="width:${Math.min(100, (curVal / Math.max(1, goal)) * 100)}%;"></div></div>
            </div>
            <button class="buy-btn qm-btn" ${!ready ? 'disabled' : ''}><div class="buy-btn-top pixel-font">${ready ? '수령' : '진행'}</div></button>
          </div>
        `;
        card.querySelector('.buy-btn').addEventListener('click', () => {
          if (!ready) return;
          S.cash += rCash; S.stones += rStone; S.boxes += rq.boxes; S.relicPts = (S.relicPts || 0) + rq.relicPts;
          if (!S.repeatQuestLv) S.repeatQuestLv = {};
          S.repeatQuestLv[rq.id] = curLv + 1;
          sound.playSfx('goblin_catch');
          showToast(`🎁 [${rq.title}] 보상 수령! 🪙+${fmtKR(rCash)} · 💎+${fmtNum(rStone)}`);
          updateHUD(); renderActiveTab();
        });
        qGrid.appendChild(card);
      });
      panel.appendChild(qGrid);

    } else if (renderMode === 'rebirth') {
      const earnedLots = Math.floor(S.maxStage / 10);
      const claimedLots = S.claimedDistrictLots || 0;
      const availLots = Math.max(0, earnedLots - claimedLots);
      const nextLotStage = (claimedLots + 1) * 10;
      let totalClaimPts = 0;
      for (let i = 1; i <= availLots; i++) {
        totalClaimPts += Math.floor(15 + Math.pow(claimedLots + i, 1.25) * 12);
      }

      const calcLinearMedalBulk = (baseCost, step, curLv, maxLv, budget) => {
        const first = baseCost + curLv * step;
        const cap = maxLv ? Math.max(0, maxLv - curLv) : 100000;
        if (cap <= 0 || budget < first) return { count: 0, totalCost: first };
        if (step <= 0) {
          const n = Math.min(cap, Math.floor(budget / Math.max(1, first)));
          return { count: n, totalCost: n * first };
        }
        const sumCost = (k) => k * first + (step * k * (k - 1)) / 2;
        const b = 2 * first - step;
        let n = Math.floor((-b + Math.sqrt(b * b + 8 * step * budget)) / (2 * step));
        n = Math.min(cap, Math.max(0, n));
        while (n > 0 && sumCost(n) > budget) n--;
        while (n < cap && sumCost(n + 1) <= budget) n++;
        return { count: n, totalCost: n > 0 ? sumCost(n) : first };
      };

      // Integrated Header Row: Landmark Title + Inline 청약 수령 Button + Medal Count (Saves ~60px!)
      const lmHeader = document.createElement('div');
      lmHeader.className = 'rebirth-inline-bar';
      lmHeader.innerHTML = `
        <span class="pixel-font" style="color:#ffd166;font-size:9.6px;white-space:nowrap;">🏙️ 랜드마크 <span style="color:#34d399;">(공×${fmtNum(st.subAtkMult)})</span></span>
        <button id="btn-do-rebirth" class="btn-enhance evolve-ready" style="padding:3px 8px;font-size:8.8px;width:auto;" ${availLots <= 0 ? 'disabled' : ''}>
          <span class="pixel-font">${availLots > 0 ? `👑 청약+${availLots} (🏅+${fmtNum(totalClaimPts)})` : `🔒 ${nextLotStage}지구 청약`}</span>
        </button>
        <span class="pixel-font" style="color:#f472b6;font-size:9.2px;white-space:nowrap;">🏅${fmtNum(S.relicPts)}</span>
      `;
      lmHeader.querySelector('#btn-do-rebirth').addEventListener('click', () => {
        if (availLots <= 0) return;
        S.claimedDistrictLots = claimedLots + availLots;
        S.relicPts = (S.relicPts || 0) + totalClaimPts;
        S.tickets = Math.min(12, (S.tickets || 0) + Math.min(12, availLots * 2));
        sound.playSfx('fever_start');
        showToast(`👑 신도시 ${availLots}개 단지 청약 당첨! 🏅+${fmtNum(totalClaimPts)}점 & 영구 곱연산 상승!`);
        updateHUD(); renderActiveTab();
      });
      topTarget.appendChild(lmHeader);

      const LM_SHORT = {
        lm_skip: '행군+20% · 공+15%/Lv · 공속+5%/Lv',
        lm_skyline: '최종공+22%/Lv · 보스딜+25%/Lv',
        lm_finance: '월세+18%/Lv · 강화석+16%/Lv',
        lm_forge: '비용-8%/Lv · 강화석+18%/Lv · 피버+1.5s'
      };
      (D.LANDMARKS || []).forEach(lm => {
        const lv = (S.landmarks && S.landmarks[lm.id]) || 0;
        const cost = lm.baseCost + lv * lm.costStep;
        const maxBulk = calcLinearMedalBulk(lm.baseCost, lm.costStep, lv, 0, S.relicPts || 0);
        const card = document.createElement('div');
        card.className = 'item-card';
        card.style.borderColor = lv > 0 ? '#b78936' : '#35435c';
        card.innerHTML = `
          <div class="item-icon-box"><canvas class="main-ico" width="32" height="32"></canvas></div>
          <div class="item-body">
            <div class="item-head"><span class="item-title pixel-font" style="color:#fde68a;">${lm.name}</span><span class="item-lv">Lv.${lv}</span></div>
            <div class="item-yield">${LM_SHORT[lm.id] || lm.desc}</div>
          </div>
          <div class="buy-btn-pair">
            <button class="buy-btn buy-btn-one" ${S.relicPts < cost ? 'disabled' : ''}>
              <div class="buy-btn-top pixel-font">+1</div>
              <div class="buy-btn-cost">🏅${fmtNum(cost)}</div>
            </button>
            <button class="buy-btn buy-btn-max" ${maxBulk.count <= 0 ? 'disabled' : ''}>
              <div class="buy-btn-top pixel-font">${maxBulk.count > 0 ? ('+' + fmtNum(maxBulk.count)) : 'MAX'}</div>
              <div class="buy-btn-cost">🏅${fmtNum(maxBulk.totalCost)}</div>
            </button>
          </div>
        `;
        P.paintToCanvas(card.querySelector('canvas'), P.getIconSprite(lm.icon));
        card.querySelector('.buy-btn-one').addEventListener('click', () => {
          if (S.relicPts < cost) return;
          S.relicPts -= cost;
          if (!S.landmarks) S.landmarks = {};
          S.landmarks[lm.id] = (S.landmarks[lm.id] || 0) + 1;
          saveStateNow();
          sound.playSfx('anvil_god3');
          showToast(`🏙️ ${lm.name} Lv.${S.landmarks[lm.id]} 완공!`);
          updateHUD(); renderActiveTab();
        });
        card.querySelector('.buy-btn-max').addEventListener('click', () => {
          if (maxBulk.count <= 0 || S.relicPts < maxBulk.totalCost) return;
          S.relicPts -= maxBulk.totalCost;
          if (!S.landmarks) S.landmarks = {};
          S.landmarks[lm.id] = (S.landmarks[lm.id] || 0) + maxBulk.count;
          saveStateNow();
          sound.playSfx('anvil_god3');
          showToast(`🏙️ ${lm.name} +${fmtNum(maxBulk.count)} 증축! (Lv.${S.landmarks[lm.id]})`);
          updateHUD(); renderActiveTab();
        });
        panel.appendChild(card);
      });

      const relHeader = document.createElement('div');
      relHeader.className = 'section-title pixel-font';
      relHeader.style.cssText = 'margin:3px 2px 1px;color:#7dd3fc;font-size:9.8px;';
      relHeader.innerHTML = `<span>📜 영구 유물 (8종)</span><span style="color:#f472b6;">🏅${fmtNum(S.relicPts)}점</span>`;
      panel.appendChild(relHeader);

      D.RELICS.forEach(rel => {
        const lv = S.relics[rel.id] || 0;
        const isMax = !!(rel.maxLv && lv >= rel.maxLv);
        const cost = rel.baseCost + lv * 2;
        const maxBulk = isMax ? { count: 0, totalCost: 0 } : calcLinearMedalBulk(rel.baseCost, 2, lv, rel.maxLv || 0, S.relicPts || 0);
        const card = document.createElement('div');
        card.className = 'item-card';
        card.innerHTML = `
          <div class="item-icon-box"><canvas class="main-ico" width="38" height="38"></canvas></div>
          <div class="item-body">
            <div class="item-head"><span class="item-title pixel-font">${rel.name}</span><span class="item-lv">${isMax ? 'MAX' : ('Lv.' + lv + (rel.maxLv ? '/' + rel.maxLv : ''))}</span></div>
            <div class="item-desc">${rel.desc}</div>
          </div>
          ${isMax
            ? `<button class="buy-btn" disabled><div class="buy-btn-top pixel-font">만렙 달성</div><div class="buy-btn-cost">MAX</div></button>`
            : `<div class="buy-btn-pair">
                <button class="buy-btn buy-btn-one" ${S.relicPts < cost ? 'disabled' : ''}>
                  <div class="buy-btn-top pixel-font">강화 +1</div>
                  <div class="buy-btn-cost">🏅 ${fmtNum(cost)}</div>
                </button>
                <button class="buy-btn buy-btn-max" ${maxBulk.count <= 0 ? 'disabled' : ''}>
                  <div class="buy-btn-top pixel-font">${maxBulk.count > 0 ? ('MAX +' + fmtNum(maxBulk.count)) : 'MAX'}</div>
                  <div class="buy-btn-cost">🏅 ${fmtNum(maxBulk.totalCost)}</div>
                </button>
              </div>`
          }
        `;
        P.paintToCanvas(card.querySelector('canvas'), P.getIconSprite(rel.icon));
        if (!isMax) {
          card.querySelector('.buy-btn-one').addEventListener('click', () => {
            if (S.relicPts < cost) return;
            S.relicPts -= cost;
            S.relics[rel.id] = (S.relics[rel.id] || 0) + 1;
            saveStateNow();
            sound.playSfx('deed_stamp'); updateHUD(); renderActiveTab();
          });
          card.querySelector('.buy-btn-max').addEventListener('click', () => {
            if (maxBulk.count <= 0 || S.relicPts < maxBulk.totalCost) return;
            S.relicPts -= maxBulk.totalCost;
            S.relics[rel.id] = (S.relics[rel.id] || 0) + maxBulk.count;
            saveStateNow();
            sound.playSfx('anvil_god3');
            showToast(`📜 ${rel.name} +${fmtNum(maxBulk.count)}강 일괄 강화! (Lv.${S.relics[rel.id]} · 🏅-${fmtNum(maxBulk.totalCost)})`);
            updateHUD(); renderActiveTab();
          });
        }
        panel.appendChild(card);
      });
    }
    panel.scrollTop = keepScroll ? savedScrollTop : 0;
  }

  // ============================================================================
  // V6 SETTINGS MODAL & QUICK CONTROLS WIRING
  // ============================================================================
  function syncSettingsModalUI() {
    document.getElementById('set-gfx-art').classList.toggle('active-toggle', gfx.mode === 'ARTWORK_HD');
    document.getElementById('set-gfx-dot').classList.toggle('active-toggle', gfx.mode === 'RETRO_DOT');
    document.querySelectorAll('[data-set-pip]').forEach(btn =>
      btn.classList.toggle('active-toggle', btn.dataset.setPip === gfx.pipPosition)
    );
    const bgmBtn = document.getElementById('set-bgm-toggle');
    bgmBtn.textContent = sound.bgmEnabled ? '🔊 ON' : '🔇 OFF';
    bgmBtn.classList.toggle('active-toggle', sound.bgmEnabled);
    document.getElementById('set-bgm-vol').value = Math.round(sound.bgmVolume * 100);
    document.getElementById('set-bgm-pct').textContent = Math.round(sound.bgmVolume * 100) + '%';
    document.getElementById('set-bgm-track').textContent = '현재 테마: ' + sound.getCurrentProfile().name;

    const sfxBtn = document.getElementById('set-sfx-toggle');
    sfxBtn.textContent = sound.sfxEnabled ? '🔊 ON' : '🔇 OFF';
    sfxBtn.classList.toggle('active-toggle', sound.sfxEnabled);
    document.getElementById('set-sfx-vol').value = Math.round(sound.sfxVolume * 100);
    document.getElementById('set-sfx-pct').textContent = Math.round(sound.sfxVolume * 100) + '%';

    const uiBtn = document.getElementById('set-ui-toggle');
    if (uiBtn) {
      uiBtn.textContent = sound.uiEnabled ? '🔊 ON' : '🔇 OFF';
      uiBtn.classList.toggle('active-toggle', sound.uiEnabled);
    }
    const uiVolEl = document.getElementById('set-ui-vol');
    if (uiVolEl) uiVolEl.value = Math.round((sound.uiVolume || 0.65) * 100);
    const uiPctEl = document.getElementById('set-ui-pct');
    if (uiPctEl) uiPctEl.textContent = Math.round((sound.uiVolume || 0.65) * 100) + '%';
  }

  document.getElementById('btn-gfx-toggle').addEventListener('click', () => {
    const next = gfx.toggleMode();
    showToast(next === 'ARTWORK_HD' ? '🎨 공식 원화 HD 모드로 전환되었습니다.' : '👾 레트로 16비트 도트 모드로 전환되었습니다.');
    updateHUD(); renderActiveTab();
  });

  function syncAutoModalUI() {
    const map = [
      ['auto-sw-anvil',   !!S.autoAnvil],
      ['auto-sw-armor',   !!S.autoArmorAI],
      ['auto-sw-dungeon', !!S.autoDungeonAI],
      ['auto-sw-box',     !!S.autoBox],
      ['auto-sw-promote', !!S.autoPromote],
      ['auto-sw-quest',   !!S.autoQuest],
      ['auto-sw-rebirth', !!S.autoRebirth],
      ['auto-sw-awaken',  !!S.autoAwaken],
      ['auto-sw-cook',    !!S.autoCook],
      ['auto-sw-boss',    !!S.autoBoss]
    ];
    map.forEach(([id, on]) => {
      const btn = document.getElementById(id);
      if (!btn) return;
      btn.textContent = on ? 'ON' : 'OFF';
      btn.classList.toggle('on', on);
    });
  }

  const autoModalEl = document.getElementById('auto-modal');
  const autoHubTrigger = document.getElementById('btn-auto-hub');
  if (autoHubTrigger && autoModalEl) {
    autoHubTrigger.addEventListener('click', () => {
      syncAutoModalUI();
      autoModalEl.classList.add('open');
    });
  }
  const closeAutoBtn = document.getElementById('btn-close-auto');
  if (closeAutoBtn && autoModalEl) {
    closeAutoBtn.addEventListener('click', () => autoModalEl.classList.remove('open'));
    autoModalEl.addEventListener('click', (e) => { if (e.target === autoModalEl) autoModalEl.classList.remove('open'); });
  }
  const bindAutoSw = (id, key, label) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener('click', () => {
      S[key] = !S[key];
      saveStateNow();
      syncAutoModalUI();
      if (S[key]) primeAndRunAutoSystems();
      updateHUD();
      showToast(`🤖 ${label}: ${S[key] ? 'ON' : 'OFF'}`);
    });
  };
  bindAutoSw('auto-sw-anvil',   'autoAnvil',     '자동 모루 강화');
  bindAutoSw('auto-sw-armor',   'autoArmorAI',   'AI 갑주 자동 관리');
  bindAutoSw('auto-sw-dungeon', 'autoDungeonAI', 'AI 자동 토벌');
  bindAutoSw('auto-sw-box',     'autoBox',       '자동 택배 개봉·합성');
  bindAutoSw('auto-sw-promote', 'autoPromote',   '자동 호봉 승급');
  bindAutoSw('auto-sw-quest',   'autoQuest',     '자동 퀘스트 수령');
  bindAutoSw('auto-sw-rebirth', 'autoRebirth',   '자동 신도시 청약 수령');
  bindAutoSw('auto-sw-awaken',  'autoAwaken',    '자동 용병·펫 각성');
  bindAutoSw('auto-sw-cook',    'autoCook',      '자동 자취 밥상');
  bindAutoSw('auto-sw-boss',    'autoBoss',      '보스 자동 도전');

  const btnAutoAllOn = document.getElementById('btn-auto-all-on');
  if (btnAutoAllOn) {
    btnAutoAllOn.addEventListener('click', () => {
      S.autoAnvil = true; S.autoArmorAI = true; S.autoDungeonAI = true; S.autoBox = true; S.autoPromote = true; S.autoQuest = true; S.autoRebirth = true; S.autoAwaken = true; S.autoCook = true; S.autoBoss = true;
      saveStateNow();
      syncAutoModalUI(); primeAndRunAutoSystems(); updateHUD();
      showToast('✨ 추천 자동 편의 모드 전체 ON! (갑주·토벌·청약·각성·밥상 포함)');
    });
  }
  const btnAutoAllOff = document.getElementById('btn-auto-all-off');
  if (btnAutoAllOff) {
    btnAutoAllOff.addEventListener('click', () => {
      S.autoAnvil = false; S.autoArmorAI = false; S.autoDungeonAI = false; S.autoBox = false; S.autoPromote = false; S.autoQuest = false; S.autoRebirth = false; S.autoAwaken = false; S.autoCook = false;
      saveStateNow();
      syncAutoModalUI(); updateHUD();
      showToast('⏸️ 모든 자동 편의 모드 OFF');
    });
  }

  document.getElementById('btn-settings').addEventListener('click', () => {
    sound.ensureContext();
    syncSettingsModalUI();
    document.getElementById('settings-modal').classList.add('open');
  });
  document.getElementById('btn-close-settings').addEventListener('click', () => {
    document.getElementById('settings-modal').classList.remove('open');
  });
  document.getElementById('settings-modal').addEventListener('click', (e) => {
    if (e.target === e.currentTarget) e.currentTarget.classList.remove('open');
  });
  document.getElementById('set-gfx-art').addEventListener('click', () => {
    gfx.setMode('ARTWORK_HD'); syncSettingsModalUI(); updateHUD(); renderActiveTab();
  });
  document.getElementById('set-gfx-dot').addEventListener('click', () => {
    gfx.setMode('RETRO_DOT'); syncSettingsModalUI(); updateHUD(); renderActiveTab();
  });
  document.querySelectorAll('[data-set-pip]').forEach(btn => {
    btn.addEventListener('click', () => {
      gfx.setPipPosition(btn.dataset.setPip); syncSettingsModalUI(); renderActiveTab();
    });
  });
  document.getElementById('set-bgm-toggle').addEventListener('click', () => {
    sound.setBgmEnabled(!sound.bgmEnabled); syncSettingsModalUI();
  });
  document.getElementById('set-bgm-vol').addEventListener('input', (e) => {
    sound.setBgmVolume(Number(e.target.value) / 100); syncSettingsModalUI();
  });
  document.getElementById('set-sfx-toggle').addEventListener('click', () => {
    sound.setSfxEnabled(!sound.sfxEnabled); syncSettingsModalUI();
  });
  document.getElementById('set-sfx-vol').addEventListener('input', (e) => {
    sound.setSfxVolume(Number(e.target.value) / 100); syncSettingsModalUI();
  });
  const setUiToggleEl = document.getElementById('set-ui-toggle');
  if (setUiToggleEl) {
    setUiToggleEl.addEventListener('click', () => {
      sound.setUiEnabled(!sound.uiEnabled);
      if (sound.uiEnabled) sound.playUiClick('toggle');
      syncSettingsModalUI();
    });
  }
  const setUiVolEl = document.getElementById('set-ui-vol');
  if (setUiVolEl) {
    setUiVolEl.addEventListener('input', (e) => {
      sound.setUiVolume(Number(e.target.value) / 100);
      syncSettingsModalUI();
    });
  }
  // Global tactile UI click sound on interactive buttons (controlled by 3rd audio channel!)
  document.addEventListener('click', (ev) => {
    const btn = ev.target && ev.target.closest && ev.target.closest('button');
    if (!btn || btn.disabled || btn.id === 'btn-enhance-main') return;
    if (btn.classList.contains('deck-btn') || btn.classList.contains('drawer-subtab-btn')) sound.playUiClick('tab');
    else if (btn.classList.contains('auto-switch-btn')) sound.playUiClick('toggle');
    else sound.playUiClick('tap');
  }, { passive: true });
  document.getElementById('btn-test-sfx').addEventListener('click', () => {
    sound.playSfx('anvil_god3');
  });

  // Hero Badge, Weapon Showcase, and Stage Banner click -> Open Character Action Mini-Player!
  document.getElementById('hero-badge-btn').addEventListener('click', () => {
    const st = getStats();
    const sk = (D.HERO_SKINS && D.HERO_SKINS[st.activeHeroSkin]) || D.HERO_STAGES_META[st.activeHeroSkin % 8];
    actionPlayer.open({ kind: 'hero', id: st.activeHeroSkin, weaponTier: st.activeWeaponSkin, title: sk.name, subtitle: sk.desc });
  });
  document.querySelector('.weapon-showcase').addEventListener('click', () => {
    const st = getStats();
    actionPlayer.open({ kind: 'hero', id: st.activeHeroSkin, weaponTier: st.activeWeaponSkin, title: `T${S.weaponTier + 1} · ${st.wData.name}`, subtitle: '장착 무기 오른손 소켓 스윙 액션' });
  });
  document.querySelector('.stage-banner').addEventListener('click', () => {
    const zInfo = D.getZoneInfo(S.stage);
    const districtFull = `제${S.stage}지구 · ${zInfo.name}`;
    showToast(`📖 [${districtFull}] ${zInfo.fact}`);
    const en = enemies[0];
    if (!en) return;
    actionPlayer.open({
      kind: 'monster',
      id: en.type,
      isBoss: en.isBoss,
      title: districtFull,
      subtitle: `[${zInfo.region}] ${zInfo.fact} ｜ 출현 몬스터: ${en.name}`
    });
  });

  document.getElementById('btn-promote').addEventListener('click', (e) => {
    e.stopPropagation();
    tryPromote();
  });
  document.getElementById('btn-quest').addEventListener('click', () => {
    openDrawer('quests');
  });
  const slowMoBtn = document.getElementById('btn-slowmo');
  function syncSlowMoBtn() {
    if (!slowMoBtn) return;
    slowMoBtn.classList.toggle('active-toggle', slowMoFactor < 1.0);
    slowMoBtn.textContent = slowMoFactor < 1.0 ? '🎬0.5x' : '🎬1.0x';
  }
  syncSlowMoBtn();
  slowMoBtn.addEventListener('click', () => {
    slowMoFactor = gfx.toggleSlowMo();
    syncSlowMoBtn();
    showToast(slowMoFactor < 1.0 ? '🎬 0.5배속 12페이즈 모션 감상 모드 (저장됨)' : '⚡ 1.0배속 정상 전투 속도 (저장됨)');
  });
  document.getElementById('btn-reset').addEventListener('click', () => {
    if (confirm('⚠️ 정말 모든 데이터(지구·계급·무기·용병·펫·청약·자동설정)를 완전 제로 베이스로 초기화하고 제1지구부터 새로 시작할까요?')) {
      isHardResetting = true;
      try {
        localStorage.removeItem(SAVE_KEY);
        localStorage.removeItem(BACKUP_SAVE_KEY);
        localStorage.removeItem(LEGACY_SAVE_KEY);
        localStorage.removeItem(AUTO_PREFS_KEY);
        sessionStorage.clear();
      } catch (_) {}
      // Completely clear runtime state & URL hash, then reload clean from 제1지구!
      S = defaultState();
      loadedExistingSave = false;
      enemies = []; deadCorpses = []; projectiles = []; particles = []; floatTexts = []; lightningBolts = [];
      goldenGoblin = null; inBossFight = false; scrollX = 0;
      try {
        if (history && history.replaceState) {
          history.replaceState(null, document.title, location.pathname + location.search);
        }
      } catch (_) {}
      const stModal = document.getElementById('settings-modal');
      if (stModal) stModal.classList.remove('open');
      closeDrawer();
      setTimeout(() => { location.reload(); }, 60);
    }
  });

  const allowLandBtn = document.getElementById('btn-allow-landscape');
  if (allowLandBtn) {
    allowLandBtn.addEventListener('click', () => {
      document.body.classList.add('allow-short-landscape');
      syncBattleCanvasViewport();
    });
  }
  window.addEventListener('orientationchange', () => {
    try {
      if (window.innerHeight > window.innerWidth) document.body.classList.remove('allow-short-landscape');
    } catch (_) {}
  });
  try {
    if (screen && screen.orientation && typeof screen.orientation.lock === 'function') {
      screen.orientation.lock('portrait').catch(() => {});
    }
  } catch (_) {}

  // Title Keyart Splash Screen Wiring (Starts game & unlocks WebAudio cleanly, resilient against iOS Safari quirks!)
  const titleSplashEl = document.getElementById('title-splash');
  const titleSaveEl = document.getElementById('title-save-status');
  const startBtnEl = document.getElementById('btn-start-game');
  const splashImportBtn = document.getElementById('btn-splash-import');
  const splashHintEl = document.getElementById('title-splash-hint');
  function refreshSplashStatus() {
    if (!titleSaveEl) return;
    const rankTitle = D.getSocialRank(S.rankIdx).title;
    titleSaveEl.textContent = (loadedExistingSave || S.maxStage > 1 || S.cash > 0)
      ? `신도시 제 ${S.stage}지구 이어하기 · ${rankTitle}`
      : `제 1지구 · ${rankTitle} 신규 출정 준비 완료`;
  }
  refreshSplashStatus();
  if (splashHintEl && /KAKAOTALK/i.test(navigator.userAgent || '')) {
    splashHintEl.textContent = '💡 카톡 브라우저 ↔ 사파리는 저장공간이 분리됩니다! ⚙️설정에서 [이동 링크]로 1초 이전 가능';
    splashHintEl.style.color = '#fde68a';
  }
  const dismissSplash = () => {
    if (!titleSplashEl || titleSplashEl.classList.contains('hidden')) return;
    titleSplashEl.classList.add('hidden');
    gameStarted = true;
    lastTs = performance.now();
    try { sound.ensureContext(); } catch (_) {}
    try { sound.updateContextTheme(S.stage, inBossFight, S.feverTimer > 0, S.activeTab); } catch (_) {}
    try { sound.playSfx('deed_stamp'); } catch (_) {}
    try { syncAutoModalUI(); } catch (_) {}
    try {
      const activeAutoCnt = AUTO_FLAG_KEYS.filter(k => k !== 'autoBoss' && S[k]).length;
      if (activeAutoCnt > 0) {
        primeAndRunAutoSystems();
        showToast(restoredFromLinkMsg || `🤖 저장된 AI 자동 모드 ${activeAutoCnt}종 즉시 가동!`);
      } else if (restoredFromLinkMsg) {
        showToast(restoredFromLinkMsg);
      }
      restoredFromLinkMsg = '';
    } catch (_) {}
    try { updateHUD(); } catch (_) {}
  };
  if (startBtnEl) {
    startBtnEl.addEventListener('click', (e) => { e.stopPropagation(); dismissSplash(); });
  }
  if (titleSplashEl) titleSplashEl.addEventListener('click', dismissSplash);
  else { gameStarted = true; primeAndRunAutoSystems(); }

  // 1-Tap Save Transfer (KakaoTalk <-> Safari <-> Android APK)
  function copyTextRobust(text, label) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => {
        showToast(`📋 ${label} 복사 완료! 사파리나 다른 기기에 붙여넣기 하세요!`);
      }).catch(() => {
        window.prompt(`${label} (전체 선택 후 복사해 주세요):`, text);
      });
    } else {
      window.prompt(`${label} (전체 선택 후 복사해 주세요):`, text);
    }
  }
  function triggerSaveImport() {
    const pasted = window.prompt('백업한 세이브 코드(WK7:...) 또는 [이어하기 이동 링크]를 붙여넣어 주세요:');
    if (!pasted || !pasted.trim()) return;
    try {
      const imported = decodeSavePayload(pasted);
      S = imported;
      loadedExistingSave = true;
      saveStateNow();
      refreshSplashStatus();
      syncAutoModalUI();
      spawnWave();
      renderQuickSwordTray(true);
      updateHUD();
      renderActiveTab();
      showToast(`✅ 세이브 복원 완료! 신도시 제 ${S.stage}지구로 이어합니다!`);
    } catch (_) {
      alert('세이브 코드 형식이 올바르지 않습니다. 전체 코드를 빠짐없이 복사했는지 확인해 주세요.');
    }
  }
  if (splashImportBtn) {
    splashImportBtn.addEventListener('click', (e) => { e.stopPropagation(); triggerSaveImport(); });
  }
  const btnExportLink = document.getElementById('btn-export-link');
  if (btnExportLink) {
    btnExportLink.addEventListener('click', () => {
      try {
        saveStateNow();
        const payload = encodeSavePayload(S);
        const link = `${PLAY_URL.split('#')[0]}#save=${payload}`;
        copyTextRobust(link, '사파리/기기 이어하기 이동 링크');
      } catch (_) {
        showToast('링크 생성 중 오류가 발생했습니다.');
      }
    });
  }
  const btnExportCode = document.getElementById('btn-export-code');
  if (btnExportCode) {
    btnExportCode.addEventListener('click', () => {
      try {
        saveStateNow();
        const code = 'WK7:' + encodeSavePayload(S);
        copyTextRobust(code, '세이브 백업 코드');
      } catch (_) {
        showToast('코드 생성 중 오류가 발생했습니다.');
      }
    });
  }
  const btnImportCode = document.getElementById('btn-import-code');
  if (btnImportCode) {
    btnImportCode.addEventListener('click', () => triggerSaveImport());
  }

  // Hardware Back / Escape key modal & drawer dismissal (Android WebView friendly)
  const drawerBackdrop = document.getElementById('deck-drawer-backdrop');
  const DRAWER_TITLES = {
    myroom: '🏠 민준의 보금자리',
    forge: '⚔️ 집행검 대장간 · 갑주 · 각인 · 스킨',
    cooking: '🍜 세계관 미식 밥상 (3슬롯 만찬)',
    realestate: '🏢 부동산 · 청약 · 퀘스트',
    companions: '💃 여성 용병단 10인 & 🐾 펫 10종',
    dungeon: '🗝️ 지하감옥: 상·하단 병렬 특수 토벌'
  };
  const rivalCenter = document.getElementById('rival-track-center');
  if (rivalCenter) {
    rivalCenter.addEventListener('click', () => {
      const rv = D.getNextRival(S.maxStage);
      if (rv) showToast(`🏆 다음 추월 라이벌 [${rv.ico} ${rv.name}] (제${rv.stage}지구) — "${rv.taunt}" | 추월 보상: 💎+${fmtNum(rv.stones)} · 🏅+${fmtNum(rv.relics)}`);
    });
  }
  const storyModalEl = document.getElementById('story-comic-modal');
  const closeStory = () => { if (storyModalEl) storyModalEl.classList.remove('open'); };
  const btnCloseStory = document.getElementById('btn-close-story');
  if (btnCloseStory) btnCloseStory.addEventListener('click', closeStory);
  if (storyModalEl) storyModalEl.addEventListener('click', (e) => { if (e.target === storyModalEl) closeStory(); });
  const skinDetailModalEl = document.getElementById('skin-detail-modal');
  const closeSkinDetail = () => { if (skinDetailModalEl) skinDetailModalEl.classList.remove('open'); };
  const btnCloseSkinDetail = document.getElementById('btn-close-skin-detail');
  if (btnCloseSkinDetail) btnCloseSkinDetail.addEventListener('click', closeSkinDetail);
  if (skinDetailModalEl) skinDetailModalEl.addEventListener('click', (e) => { if (e.target === skinDetailModalEl) closeSkinDetail(); });
  const btnClaimStory = document.getElementById('btn-claim-story');
  if (btnClaimStory) {
    btnClaimStory.addEventListener('click', () => {
      if (currentStoryEp) {
        if (!Array.isArray(S.claimedStories)) S.claimedStories = [];
        if (!S.claimedStories.includes(currentStoryEp.id)) {
          S.claimedStories.push(currentStoryEp.id);
          S.stones += currentStoryEp.stones || 0;
          S.relicPts = (S.relicPts || 0) + (currentStoryEp.relics || 0);
          S.ingredients = (S.ingredients || 0) + (currentStoryEp.ingr || 0);
          sound.playSfx('anvil_god3');
          showToast(`📖 [${currentStoryEp.title}] 보상 수령! ${currentStoryEp.rewardTxt}`);
          saveStateNow();
          updateHUD();
          if (S.activeTab === 'myroom') renderActiveTab();
        }
      }
      closeStory();
    });
  }
  function openDrawer(tabId) {
    if (tabId === 'armor') { S.activeTab = 'forge'; S.subTabForge = 'armor'; }
    else if (tabId === 'enchant') { S.activeTab = 'forge'; S.subTabForge = 'enchant'; S.subTabEnchant = 'enchant'; }
    else if (tabId === 'skins') { S.activeTab = 'forge'; S.subTabForge = 'skins'; S.subTabEnchant = 'skins'; }
    else if (tabId === 'rebirth') { S.activeTab = 'realestate'; S.subTabEstate = 'rebirth'; }
    else if (tabId === 'quests') { S.activeTab = 'realestate'; S.subTabEstate = 'quests'; }
    else { S.activeTab = tabId; }
    document.querySelectorAll('.cnav-btn, .deck-btn').forEach(b => b.classList.toggle('active', b.dataset.tab === S.activeTab));
    const titleEl = document.getElementById('drawer-title');
    if (titleEl) titleEl.textContent = DRAWER_TITLES[S.activeTab] || '시스템';
    sound.updateContextTheme(S.stage, inBossFight, S.feverTimer > 0, S.activeTab);
    renderActiveTab();
    updateHUD();
  }
  function closeDrawer() {
    if (S.activeTab !== 'forge') openDrawer('forge');
  }

  // ============================================================================
  // SNAPSHOT COMPOSITE PHOTOCARD & KAKAOTALK VIRAL SHARING
  // ============================================================================
  let kakaoWebSdkPromise = null;
  function ensureKakaoWebSdk(jsKey) {
    if (!jsKey) return Promise.reject(new Error('NO_KAKAO_JS_KEY'));
    if (window.Kakao) {
      if (!window.Kakao.isInitialized()) window.Kakao.init(jsKey);
      return Promise.resolve(window.Kakao);
    }
    if (kakaoWebSdkPromise) return kakaoWebSdkPromise;
    kakaoWebSdkPromise = new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = 'https://t1.kakaocdn.net/kakao_js_sdk/2.7.4/kakao.min.js';
      s.crossOrigin = 'anonymous';
      s.onload = () => {
        if (window.Kakao && !window.Kakao.isInitialized()) window.Kakao.init(jsKey);
        resolve(window.Kakao);
      };
      s.onerror = (e) => { kakaoWebSdkPromise = null; reject(e); };
      document.head.appendChild(s);
    });
    return kakaoWebSdkPromise;
  }

  function composeSnapshotCard(canvas, isSquare) {
    const W = isSquare ? 800 : 720;
    const H = isSquare ? 800 : 960;
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');
    const st = getStats();
    const rk = st.rankObj;
    const qHud = getWeaponQualityMeta(S.weaponQuality);
    const awakTag = st.wData.awakeningTag || '';
    const baseWName = st.wData.baseName || st.wData.name;
    const wpnFull = `+${S.weaponPlus} ${awakTag}${qHud.prefix}${baseWName} (T${S.weaponTier + 1})`;
    const rankLabel = (rk.awakening > 0 ? `[${rk.awakening}차 각성 · ${rk.rankInCycle}급] ` : `[계급 ${rk.rankInCycle}] `) + (rk.shortTitle || rk.title);
    const biomeLabel = getDistrictBiomeLabel(S.stage);

    // Rich dark RPG card background
    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, '#0e1526');
    bg.addColorStop(0.55, '#131b2e');
    bg.addColorStop(1, '#090d18');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // Double bronze-gold ornate border
    ctx.strokeStyle = '#d9a74a';
    ctx.lineWidth = 6;
    ctx.strokeRect(12, 12, W - 24, H - 24);
    ctx.strokeStyle = 'rgba(254, 240, 138, 0.35)';
    ctx.lineWidth = 2;
    ctx.strokeRect(22, 22, W - 44, H - 44);

    // Top Header Banner
    ctx.textAlign = 'center';
    ctx.fillStyle = '#fde047';
    ctx.font = '900 30px DungGeunMo, Malgun Gothic, sans-serif';
    ctx.fillText('⚔️ 월세기사 김민준 V6.0', W / 2, 66);
    ctx.fillStyle = '#7dd3fc';
    ctx.font = '700 18px DungGeunMo, Malgun Gothic, sans-serif';
    ctx.fillText(`제 ${S.stage}지구 돌파 · ${biomeLabel}`, W / 2, 96);

    // Live Battlefield Snapshot Window
    const shotX = 36, shotY = 114, shotW = W - 72;
    const shotH = isSquare ? 372 : 472;
    ctx.save();
    ctx.beginPath();
    ctx.rect(shotX, shotY, shotW, shotH);
    ctx.clip();
    const srcRatio = bCanvas.width / Math.max(1, bCanvas.height);
    const dstRatio = shotW / shotH;
    let dw = shotW, dh = shotH, dx = shotX, dy = shotY;
    if (srcRatio > dstRatio) { dw = shotH * srcRatio; dx = shotX - (dw - shotW) * 0.5; }
    else { dh = shotW / srcRatio; dy = shotY - (dh - shotH) * 0.90; }
    ctx.drawImage(bCanvas, dx, dy, dw, dh);
    ctx.restore();
    ctx.strokeStyle = '#f5b942';
    ctx.lineWidth = 3;
    ctx.strokeRect(shotX, shotY, shotW, shotH);

    // Stats Card Block below Battlefield
    const cardY = shotY + shotH + 20;
    const cardH = H - cardY - 62;
    ctx.fillStyle = 'rgba(11, 16, 28, 0.92)';
    ctx.fillRect(36, cardY, W - 72, cardH);
    ctx.strokeStyle = '#4c5c7a';
    ctx.lineWidth = 2;
    ctx.strokeRect(36, cardY, W - 72, cardH);

    // Rank & Combat Power
    ctx.textAlign = 'center';
    ctx.fillStyle = rk.awakening > 0 ? '#f0abfc' : '#fde68a';
    ctx.font = '800 22px DungGeunMo, Malgun Gothic, sans-serif';
    ctx.fillText(rankLabel, W / 2, cardY + 38);

    ctx.fillStyle = '#ffffff';
    ctx.font = '900 34px DungGeunMo, Malgun Gothic, sans-serif';
    ctx.fillText(`⚡ 전투력 ${fmtNum(st.atk)}`, W / 2, cardY + 84);

    // Weapon Line + Icon
    const wSpr = P.getWeaponSprite(S.weaponTier);
    const icoSz = isSquare ? 56 : 66;
    ctx.drawImage(wSpr, 54, cardY + (isSquare ? 102 : 112), icoSz, icoSz);
    ctx.textAlign = 'left';
    ctx.fillStyle = qHud.color || '#fde047';
    ctx.font = '800 19px DungGeunMo, Malgun Gothic, sans-serif';
    const maxWText = W - 140;
    let wTxt = wpnFull;
    while (ctx.measureText(wTxt).width > maxWText && wTxt.length > 10) wTxt = wTxt.slice(0, -2) + '…';
    ctx.fillText(wTxt, 54 + icoSz + 14, cardY + (isSquare ? 126 : 138));

    ctx.fillStyle = '#93c5fd';
    ctx.font = '700 17px DungGeunMo, Malgun Gothic, sans-serif';
    ctx.fillText(`월세 +${fmtKR(st.cashPerSec)}/초 · 신용 ${st.creditScore}점 · 무한의 탑 ${S.towerFloor}F`, 54 + icoSz + 14, cardY + (isSquare ? 154 : 168));

    if (!isSquare) {
      ctx.textAlign = 'center';
      ctx.fillStyle = '#34d399';
      ctx.font = '700 18px DungGeunMo, Malgun Gothic, sans-serif';
      ctx.fillText(`갑주 6세트 평균 +${fmtNum(st.avgArmorPlus)}강 · 도감 ${S.discoveredArmorKeys.length}/96 · 청약 ${st.totalSubCount}차`, W / 2, cardY + 218);
    }

    // Bottom Promo Footer
    ctx.textAlign = 'center';
    ctx.fillStyle = '#ffd166';
    ctx.font = '700 16px DungGeunMo, Malgun Gothic, sans-serif';
    ctx.fillText('집행검으로 신도시 매입! 👉 무료 다운로드 & 바로 플레이', W / 2, H - 30);
    return canvas;
  }

  function dataUrlToBlob(dataUrl) {
    const arr = dataUrl.split(',');
    const mime = arr[0].match(/:(.*?);/)[1];
    const bstr = atob(arr[1]);
    let n = bstr.length;
    const u8 = new Uint8Array(n);
    while (n--) u8[n] = bstr.charCodeAt(n);
    return new Blob([u8], { type: mime });
  }

  // ALWAYS-ON SCREEN (KEEP AWAKE) TOGGLE — Android native FLAG_KEEP_SCREEN_ON / Web Screen Wake Lock API
  const KEEP_AWAKE_KEY = 'WOLSE_KNIGHT_MINJUN_V6_KEEP_AWAKE';
  const btnKeepAwake = document.getElementById('btn-keep-awake');
  let keepAwakeOn = false;
  try { keepAwakeOn = localStorage.getItem(KEEP_AWAKE_KEY) === '1'; } catch (_) {}
  let wakeLockSentinel = null;
  const hasNativeKeepAwake = () => !!(window.GameNative && typeof window.GameNative.setKeepScreenOn === 'function');
  async function applyKeepAwake() {
    if (hasNativeKeepAwake()) {
      try { window.GameNative.setKeepScreenOn(keepAwakeOn); } catch (_) {}
      return true;
    }
    if (!('wakeLock' in navigator)) return false;
    try {
      if (keepAwakeOn && !document.hidden && !wakeLockSentinel) {
        wakeLockSentinel = await navigator.wakeLock.request('screen');
        wakeLockSentinel.addEventListener('release', () => { wakeLockSentinel = null; });
      } else if (!keepAwakeOn && wakeLockSentinel) {
        const s = wakeLockSentinel; wakeLockSentinel = null;
        await s.release();
      }
      return true;
    } catch (_) { return false; }
  }
  function syncKeepAwakeBtn() {
    if (!btnKeepAwake) return;
    btnKeepAwake.textContent = keepAwakeOn ? '🔆' : '💤';
    btnKeepAwake.classList.toggle('active-toggle', keepAwakeOn);
    btnKeepAwake.title = keepAwakeOn ? '화면 항상 켜짐: ON (터치하여 끄기)' : '화면 항상 켜짐: OFF (터치하여 켜기)';
  }
  if (btnKeepAwake) {
    btnKeepAwake.addEventListener('click', async () => {
      keepAwakeOn = !keepAwakeOn;
      try { localStorage.setItem(KEEP_AWAKE_KEY, keepAwakeOn ? '1' : '0'); } catch (_) {}
      syncKeepAwakeBtn();
      sound.playSfx('deed_stamp');
      const ok = await applyKeepAwake();
      if (keepAwakeOn) showToast(ok ? '🔆 화면 항상 켜짐 ON — 방치 중에도 화면이 꺼지지 않습니다!' : '⚠️ 이 브라우저는 화면 켜짐 유지를 지원하지 않습니다 (앱 버전 권장)');
      else showToast('💤 화면 항상 켜짐 OFF — 기기 기본 화면 꺼짐 시간 적용');
    });
  }
  // Wake Lock is auto-released when the tab is hidden → re-acquire on return
  document.addEventListener('visibilitychange', () => { if (!document.hidden && keepAwakeOn) applyKeepAwake(); });
  syncKeepAwakeBtn();
  if (keepAwakeOn) {
    applyKeepAwake();
    window.addEventListener('pointerdown', () => { if (keepAwakeOn) applyKeepAwake(); }, { once: true, passive: true });
  }

  const snapshotModalEl = document.getElementById('snapshot-modal');
  const snapshotPreviewCanvas = document.getElementById('snapshot-preview-canvas');
  const btnSnapshot = document.getElementById('btn-snapshot');
  if (btnSnapshot && snapshotModalEl && snapshotPreviewCanvas) {
    btnSnapshot.addEventListener('click', () => {
      sound.playSfx('box_open');
      composeSnapshotCard(snapshotPreviewCanvas, false);
      snapshotModalEl.classList.add('open');
    });
  }
  const btnCloseSnapshot = document.getElementById('btn-close-snapshot');
  if (btnCloseSnapshot && snapshotModalEl) {
    btnCloseSnapshot.addEventListener('click', () => snapshotModalEl.classList.remove('open'));
    snapshotModalEl.addEventListener('click', (e) => { if (e.target === snapshotModalEl) snapshotModalEl.classList.remove('open'); });
  }

  const btnSnapSave = document.getElementById('btn-snap-save');
  if (btnSnapSave && snapshotPreviewCanvas) {
    btnSnapSave.addEventListener('click', () => {
      const dataUrl = snapshotPreviewCanvas.toDataURL('image/png');
      const fileName = `월세기사김민준_제${S.stage}지구_${Date.now()}.png`;
      if (window.GameNative && typeof window.GameNative.saveGalleryImage === 'function') {
        try {
          const ok = window.GameNative.saveGalleryImage(dataUrl, fileName);
          showToast(ok ? '📸 사진첩(Pictures/월세기사김민준)에 저장 완료!' : '사진첩 저장에 실패했습니다.');
          return;
        } catch (_) {}
      }
      const a = document.createElement('a');
      a.href = dataUrl;
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      showToast('💾 스냅샷 이미지가 다운로드되었습니다!');
    });
  }

  const btnSnapShare = document.getElementById('btn-snap-share');
  if (btnSnapShare && snapshotPreviewCanvas) {
    btnSnapShare.addEventListener('click', async () => {
      const st = getStats();
      const rk = st.rankObj;
      const biomeLabel = getDistrictBiomeLabel(S.stage);
      const feedTitle = `⚔️ 제 ${S.stage}지구(${biomeLabel}) 돌파! 전투력 ${fmtNum(st.atk)}`;
      const feedDesc = `${rk.title} · T${S.weaponTier + 1} 집행검으로 신도시 정복 중! 내 기록 깰 수 있냐?`;
      const fallbackText = `[월세기사 김민준 V6.0]\n${feedTitle}\n${feedDesc}\n\n📲 앱 설치 & 웹 바로 플레이:\n${PROMO_URL}`;

      // Build 800x800 1:1 square JPEG specifically for KakaoTalk Feed bubble (zero crop!)
      const sqCanvas = document.createElement('canvas');
      composeSnapshotCard(sqCanvas, true);
      const sqDataUrl = sqCanvas.toDataURL('image/jpeg', 0.90);
      const galDataUrl = snapshotPreviewCanvas.toDataURL('image/png');

      // 1) Android Native Bridge (Kakao SDK v2-share + automatic offline system share fallback)
      if (window.GameNative && typeof window.GameNative.shareKakaoFeed === 'function') {
        try {
          window.GameNative.shareKakaoFeed(sqDataUrl, galDataUrl, feedTitle, feedDesc, PROMO_URL, PLAY_URL, fallbackText);
          showToast('💬 카카오톡 공유창을 여는 중...');
          return;
        } catch (_) {}
      }

      // 2) Web Kakao JS SDK (Lazy-loaded when KAKAO_JS_KEY is set & online)
      if (navigator.onLine && KAKAO_JS_KEY) {
        try {
          showToast('💬 카카오 공유 이미지 업로드 중...');
          const Kakao = await ensureKakaoWebSdk(KAKAO_JS_KEY);
          const blob = dataUrlToBlob(sqDataUrl);
          const file = new File([blob], 'wolse_snapshot.jpg', { type: 'image/jpeg' });
          const res = await Kakao.Share.uploadImage({ file: [file] });
          const imgUrl = res && res.infos && res.infos.original && res.infos.original.url;
          if (imgUrl) {
            Kakao.Share.sendDefault({
              objectType: 'feed',
              content: {
                title: feedTitle,
                description: feedDesc,
                imageUrl: imgUrl,
                imageWidth: 800,
                imageHeight: 800,
                link: { mobileWebUrl: PROMO_URL, webUrl: PROMO_URL }
              },
              buttons: [
                { title: '📲 앱 설치하기', link: { mobileWebUrl: PROMO_URL, webUrl: PROMO_URL } },
                { title: '🎮 바로 플레이', link: { mobileWebUrl: PLAY_URL, webUrl: PLAY_URL } }
              ]
            });
            return;
          }
        } catch (_) {}
      }

      // 3) Mobile Web Share API / Desktop Clipboard + Image Save Fallback
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(fallbackText);
        }
      } catch (_) {}
      try {
        const blob = dataUrlToBlob(sqDataUrl);
        const file = new File([blob], `월세기사김민준_제${S.stage}지구.jpg`, { type: 'image/jpeg' });
        if (navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) {
          await navigator.share({ title: feedTitle, text: fallbackText, files: [file] });
          return;
        }
      } catch (_) {}
      const a = document.createElement('a');
      a.href = sqDataUrl;
      a.download = `월세기사김민준_카톡자랑_제${S.stage}지구.jpg`;
      document.body.appendChild(a); a.click(); document.body.removeChild(a);
      showToast('📋 자랑 문구·링크 복사 완료 & 카톡용 1:1 스냅샷 저장!');
    });
  }

  const handleBackKey = () => {
    const snapModal = document.getElementById('snapshot-modal');
    if (snapModal && snapModal.classList.contains('open')) { snapModal.classList.remove('open'); return true; }
    const apModal = document.getElementById('action-player-modal');
    if (apModal && apModal.classList.contains('open')) { actionPlayer.close(); return true; }
    const auModal = document.getElementById('auto-modal');
    if (auModal && auModal.classList.contains('open')) { auModal.classList.remove('open'); return true; }
    const stModal = document.getElementById('settings-modal');
    if (stModal && stModal.classList.contains('open')) { stModal.classList.remove('open'); return true; }
    const ofModal = document.getElementById('offline-modal');
    if (ofModal && ofModal.classList.contains('open')) { ofModal.classList.remove('open'); return true; }
    if (drawerBackdrop && drawerBackdrop.classList.contains('open')) { closeDrawer(); return true; }
    return false;
  };
  window.addEventListener('keydown', (e) => { if (e.key === 'Escape') handleBackKey(); });
  window.wolseHandleBack = handleBackKey;

  // Refresh card canvases automatically as soon as sliced PNG assets finish loading
  if (P.onAssetsUpdated) P.onAssetsUpdated(() => { renderQuickSwordTray(true); renderActiveTab(); });
  document.getElementById('btn-close-offline').addEventListener('click', () => {
    document.getElementById('offline-modal').classList.remove('open');
  });
  document.getElementById('btn-boss-challenge').addEventListener('click', (e) => {
    e.stopPropagation();
    S.autoBoss = true; S.wave = WAVES_PER_STAGE; spawnWave(); updateHUD();
  });
  document.getElementById('btn-enhance-main').addEventListener('click', tryEnhanceWeapon);
  const autoAnvilEl = document.getElementById('btn-auto-anvil');
  if (autoAnvilEl) {
    autoAnvilEl.addEventListener('click', () => {
      S.autoAnvil = !S.autoAnvil;
      showToast(S.autoAnvil ? '⚙️ 자동 모루 가동!' : '자동 모루 정지');
      updateHUD();
    });
  }

  document.querySelectorAll('.cnav-btn, .deck-btn').forEach(btn => {
    btn.addEventListener('click', () => openDrawer(btn.dataset.tab));
  });
  const wsIncome = document.querySelector('.ws-income');
  if (wsIncome) {
    wsIncome.style.cursor = 'pointer';
    wsIncome.addEventListener('click', () => openDrawer('realestate'));
  }

  // Default open clean workspace tab: ⚔️ 장비 (모루 대장간)
  try { renderQuickSwordTray(true); } catch (_) {}
  try { spawnWave(); } catch (_) {}
  try { checkOfflineRewards(); } catch (_) {}
  try { syncAutoModalUI(); } catch (_) {}
  try { openDrawer(S.activeTab || 'forge'); } catch (_) {}
  if (restoredFromLinkMsg) {
    try { showToast(restoredFromLinkMsg); } catch (_) {}
  }

  // Save reliably on page close / backgrounding + every 1s
  window.addEventListener('beforeunload', saveStateNow);
  window.addEventListener('pagehide', saveStateNow);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) saveStateNow();
    else { syncAutoModalUI(); updateHUD(); }
  });

  setInterval(() => {
    saveStateNow();
    if (gameStarted && document.hidden) runAutoSystems(1.0);
    updateHUD();
  }, 1000);

  lastTs = performance.now();
  function mainLoop(ts) {
    const dt = Math.min(0.05, Math.max(0.001, (ts - lastTs) / 1000));
    lastTs = ts;
    updateSimulation(dt);
    requestAnimationFrame(mainLoop);
  }
  requestAnimationFrame(mainLoop);
})();
