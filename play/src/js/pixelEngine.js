/**
 * 월세기사 김민준 V6.0 — 듀얼 그래픽 엔진 (공식 원화 HD 기본 ↔ 레트로 16비트 도트)
 * - public/assets/sliced/art/ 및 window.EMBEDDED_ARTWORK_V6 원화 우선 바인딩
 * - 슬라이싱 전 단독 실행 시에도 고해상도 벡터 셰이딩 원화 폴백과 16비트 도트 매트릭스를 명확히 구분 렌더링
 */
(function (root) {
  const dotCache = {};
  const hdFallbackCache = {};
  const artImages = {};
  const dotImages = {};
  const bgImages = {};
  const loadListeners = [];
  let notifyTimer = null;

  function scheduleAssetNotify() {
    if (notifyTimer) return;
    notifyTimer = setTimeout(() => {
      notifyTimer = null;
      loadListeners.forEach(fn => { try { fn(); } catch (_) {} });
    }, 80);
  }

  function onAssetsUpdated(cb) {
    if (typeof cb === 'function') loadListeners.push(cb);
  }

  function loadImg(store, key, src) {
    if (!src) return;
    const img = new Image();
    img.onload = () => {
      if (img.naturalWidth > 2) {
        store[key] = img;
        scheduleAssetNotify();
      }
    };
    img.onerror = () => {};
    img.src = src;
  }

  function preloadAssets() {
    const emb = root.EMBEDDED_ARTWORK_V6 || {};
    if (emb.art) Object.keys(emb.art).forEach(k => loadImg(artImages, k, emb.art[k]));
    if (emb.dot) Object.keys(emb.dot).forEach(k => loadImg(dotImages, k, emb.dot[k]));
    if (emb.bg)  Object.keys(emb.bg).forEach(k => loadImg(bgImages, k, emb.bg[k]));

    try {
      for (let s = 0; s < 8; s++) {
        for (let f = 0; f < 4; f++) {
          loadImg(artImages, `hero_${s}_f${f}`, `public/assets/sliced/art/hero_${s}_f${f}.png`);
          loadImg(artImages, `hero_${s}_f${f}_hand`, `public/assets/sliced/art/hero_${s}_f${f}_hand.png`);
          loadImg(dotImages, `hero_${s}_f${f}`, `public/assets/sliced/dot/hero_${s}_f${f}.png`);
        }
      }
      for (let st = 0; st < 2; st++) {
        for (let f = 0; f < 4; f++) {
          loadImg(artImages, `stance_${st}_f${f}`, `public/assets/sliced/art/stance_${st}_f${f}.png`);
          loadImg(artImages, `stance_${st}_f${f}_hand`, `public/assets/sliced/art/stance_${st}_f${f}_hand.png`);
          loadImg(dotImages, `stance_${st}_f${f}`, `public/assets/sliced/dot/stance_${st}_f${f}.png`);
        }
      }
      for (let h = 0; h < 48; h++) {
        loadImg(artImages, `sd_hero_${h}`, `public/assets/sliced/art/sd_hero_${h}.png`);
        loadImg(dotImages, `sd_hero_${h}`, `public/assets/sliced/dot/sd_hero_${h}.png`);
      }
      for (let i = 0; i < 96; i++) {
        loadImg(artImages, `weapon_${i}`, `public/assets/sliced/art/weapon_${i}.png`);
        loadImg(dotImages, `weapon_${i}`, `public/assets/sliced/dot/weapon_${i}.png`);
      }
      for (let i = 0; i < 26; i++) {
        loadImg(artImages, `monster_${i}`, `public/assets/sliced/art/monster_${i}.png`);
        loadImg(dotImages, `monster_${i}`, `public/assets/sliced/dot/monster_${i}.png`);
      }
      for (let i = 0; i < 10; i++) {
        loadImg(artImages, `companion_${i}`, `public/assets/sliced/art/companion_${i}.png`);
        loadImg(dotImages, `companion_${i}`, `public/assets/sliced/dot/companion_${i}.png`);
        for (let s = 0; s < 3; s++) {
          loadImg(artImages, `companion_${i}_s${s}`, `public/assets/sliced/art/companion_${i}_s${s}.png`);
          loadImg(dotImages, `companion_${i}_s${s}`, `public/assets/sliced/dot/companion_${i}_s${s}.png`);
        }
        loadImg(artImages, `pet_${i}`, `public/assets/sliced/art/pet_${i}.png`);
        loadImg(dotImages, `pet_${i}`, `public/assets/sliced/dot/pet_${i}.png`);
      }
      loadImg(artImages, 'golden_goblin', 'public/assets/sliced/art/golden_goblin.png');
      loadImg(dotImages, 'golden_goblin', 'public/assets/sliced/dot/golden_goblin.png');
      const bgFiles = [
        ['alleys', 'bg_biome_1_alleys.jpg'],
        ['newtown', 'bg_biome_2_newtown_gtx.jpg'],
        ['pangyo', 'bg_biome_3_pangyo_tech.jpg'],
        ['gangnam', 'bg_biome_4_gangnam_teheran.jpg'],
        ['banpo', 'bg_biome_5_banpo_hanriver.jpg'],
        ['underground', 'bg_biome_6_underground_raid.jpg'],
        ['manhattan', 'bg_biome_7_manhattan.jpg'],
        ['dubai', 'bg_biome_8_dubai.jpg'],
        ['lunar', 'bg_biome_9_lunar_city.jpg'],
        ['galaxy', 'bg_biome_10_galaxy_citadel.jpg'],
        ['tokyo', 'bg_biome_11_tokyo.jpg'],
        ['paris', 'bg_biome_12_paris.jpg'],
        ['london', 'bg_biome_13_london.jpg'],
        ['mars', 'bg_biome_14_mars.jpg'],
        ['saturn', 'bg_biome_15_saturn.jpg'],
        ['blackhole', 'bg_biome_16_blackhole.jpg'],
        ['venice', 'bg_biome_17_venice.jpg'],
        ['venus', 'bg_biome_18_venus_clouds.jpg'],
        ['jupiter', 'bg_biome_19_jupiter_storm.jpg'],
        ['europa', 'bg_biome_20_europa_ice.jpg'],
        ['neptune', 'bg_biome_21_neptune_diamond.jpg'],
        ['exoplanet', 'bg_biome_22_exoplanet_lava.jpg'],
        ['nebula', 'bg_biome_23_pillars_creation.jpg'],
        ['quasar', 'bg_biome_24_quasar_multiverse.jpg'],
        ['kr_rural', 'bg_biome_25_kr_rural_eupmyeon.jpg'],
        ['kr_busan', 'bg_biome_26_kr_busan_haeundae.jpg'],
        ['kr_songdo', 'bg_biome_27_kr_songdo_incheon.jpg'],
        ['kr_jamsil', 'bg_biome_28_kr_seoul_lotte_jamsil.jpg'],
        ['world_china', 'bg_biome_29_world_china_shanghai.jpg'],
        ['world_germany', 'bg_biome_30_world_germany_frankfurt.jpg'],
        ['world_india', 'bg_biome_31_world_india_mumbai.jpg'],
        ['world_brazil', 'bg_biome_32_world_brazil_rio.jpg'],
        ['kr_jeju', 'bg_biome_33_kr_jeju.jpg'],
        ['kr_gyeongju', 'bg_biome_34_kr_gyeongju.jpg'],
        ['kr_yeosu', 'bg_biome_35_kr_yeosu.jpg'],
        ['kr_jeonju', 'bg_biome_36_kr_jeonju.jpg'],
        ['kr_gangneung', 'bg_biome_37_kr_gangneung.jpg'],
        ['kr_seongsu', 'bg_biome_38_kr_seongsu.jpg'],
        ['kr_yeouido', 'bg_biome_39_kr_yeouido.jpg'],
        ['world_hongkong', 'bg_biome_40_world_hongkong.jpg'],
        ['world_bangkok', 'bg_biome_41_world_bangkok.jpg'],
        ['world_istanbul', 'bg_biome_42_world_istanbul.jpg'],
        ['world_rome', 'bg_biome_43_world_rome.jpg'],
        ['world_barcelona', 'bg_biome_44_world_barcelona.jpg'],
        ['world_sf', 'bg_biome_45_world_sf.jpg'],
        ['world_cairo', 'bg_biome_46_world_cairo.jpg'],
        ['world_reykjavik', 'bg_biome_47_world_reykjavik.jpg'],
        ['world_sydney', 'bg_biome_48_world_sydney.jpg']
      ];
      bgFiles.forEach(([k, fn]) => loadImg(bgImages, k, `public/assets/${fn}`));
    } catch (_) {}
  }

  preloadAssets();

  function createCanvas(w, h) {
    const c = document.createElement('canvas');
    c.width = w; c.height = h;
    return c;
  }

  function renderMatrix(rows, palette, addOutline = true) {
    const h = rows.length, w = rows[0].length;
    const c = createCanvas(w + 2, h + 2);
    const ctx = c.getContext('2d');
    const filled = [];
    for (let y = 0; y < h; y++) {
      filled[y] = [];
      for (let x = 0; x < w; x++) {
        const ch = rows[y][x];
        filled[y][x] = (ch !== '.' && palette[ch]) ? palette[ch] : null;
      }
    }
    if (addOutline) {
      ctx.fillStyle = '#06080f';
      const dirs = [[-1,0],[1,0],[0,-1],[0,1]];
      for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
          if (!filled[y][x]) continue;
          for (const [dx, dy] of dirs) {
            const nx = x + dx, ny = y + dy;
            if (nx < 0 || nx >= w || ny < 0 || ny >= h || !filled[ny][nx]) {
              ctx.fillRect(x + 1 + dx, y + 1 + dy, 1, 1);
            }
          }
        }
      }
    }
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        if (filled[y][x]) {
          ctx.fillStyle = filled[y][x];
          ctx.fillRect(x + 1, y + 1, 1, 1);
        }
      }
    }
    return c;
  }

  // Smooth HD Vector-Shaded Fallback Synthesizer (when external PNGs are not loaded yet)
  function buildHdVectorFromDot(dotCanvas, cacheKey) {
    if (hdFallbackCache[cacheKey]) return hdFallbackCache[cacheKey];
    const scale = 8;
    const sw = dotCanvas.width, sh = dotCanvas.height;
    const c = createCanvas(sw * scale, sh * scale);
    const ctx = c.getContext('2d');
    const srcCtx = dotCanvas.getContext('2d');
    const imgData = srcCtx.getImageData(0, 0, sw, sh).data;

    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    for (let y = 0; y < sh; y++) {
      for (let x = 0; x < sw; x++) {
        const idx = (y * sw + x) * 4;
        if (imgData[idx + 3] < 20) continue;
        const r = imgData[idx], g = imgData[idx + 1], b = imgData[idx + 2];
        const px = x * scale, py = y * scale;
        const grad = ctx.createLinearGradient(px, py, px, py + scale);
        grad.addColorStop(0, `rgb(${Math.min(255, r + 24)},${Math.min(255, g + 24)},${Math.min(255, b + 24)})`);
        grad.addColorStop(1, `rgb(${Math.max(0, r - 18)},${Math.max(0, g - 18)},${Math.max(0, b - 18)})`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.roundRect ? ctx.roundRect(px - 0.6, py - 0.6, scale + 1.2, scale + 1.2, 3.2) : ctx.rect(px, py, scale, scale);
        ctx.fill();
      }
    }
    hdFallbackCache[cacheKey] = c;
    return c;
  }

  function currentMode(overrideMode) {
    if (overrideMode) return overrideMode;
    return (root.WolseV6 && root.WolseV6.gfx && root.WolseV6.gfx.mode) || 'ARTWORK_HD';
  }

  const STAGE_PALS = [
    { H: '#ef4444', V: '#b91c1c', S: '#fed7aa', E: '#0f172a', A: '#d97706', C: '#b45309', X: '#3b82f6', K: '#bae6fd', P: '#334155', B: '#22c55e' },
    { H: '#2dd4bf', V: '#e2e8f0', S: '#fed7aa', E: '#0f172a', A: '#cbd5e1', C: '#14b8a6', X: '#99f6e4', K: '#0d9488', P: '#1e293b', B: '#475569' },
    { H: '#1e293b', V: '#e11d48', S: '#fed7aa', E: '#0f172a', A: '#94a3b8', C: '#f8fafc', X: '#e11d48', K: '#dc2626', P: '#334155', B: '#94a3b8' },
    { H: '#1e293b', V: '#334155', S: '#fed7aa', E: '#0f172a', A: '#94a3b8', C: '#475569', X: '#facc15', K: '#2563eb', P: '#1e293b', B: '#78350f' },
    { H: '#312e81', V: '#22d3ee', S: '#fed7aa', E: '#22d3ee', A: '#475569', C: '#1e1b4b', X: '#ec4899', K: '#38bdf8', P: '#0f172a', B: '#94a3b8' },
    { H: '#facc15', V: '#ca8a04', S: '#fed7aa', E: '#0f172a', A: '#eab308', C: '#64748b', X: '#e11d48', K: '#475569', P: '#334155', B: '#94a3b8' },
    { H: '#1e293b', V: '#fbbf24', S: '#fde68a', E: '#38bdf8', A: '#38bdf8', C: '#0f172a', X: '#fbbf24', K: '#450a0a', P: '#1e293b', B: '#d97706' },
    { H: '#fbbf24', V: '#ffffff', S: '#fed7aa', E: '#0284c7', A: '#ffffff', C: '#f8fafc', X: '#22d3ee', K: '#be123c', P: '#e2e8f0', B: '#f59e0b' }
  ];

  function getHeroDotCanvas(st, af) {
    const key = `hero_dot_${st}_f${af}`;
    if (dotCache[key]) return dotCache[key];
    const pal = STAGE_PALS[st];
    let rows;
    if (af === 0) {
      rows = ['......HHHHHH......','.....HHHHHHHH.....','.....VVVVVVVVV....','.....HHSSSSESH....','......SSSSSSS.....','.KKK..AAACCCAA....','KKKK..ACCCCCCA.SS.','KKK...ACCXXCCASS..','.KK....CCCCCC.....','......PPPPPPPP....','....PPPP...PPPP...','...PPP.......PPP..','..BBB.........BBB.','..BB...........BB.'];
    } else if (af === 1) {
      rows = ['.......HHHHHH.....','......HHHHHHHH....','......VVVVVVVVV...','......HHSSSSESH...','.......SSSSSSS....','KKKK...AAACCCAA...','.KKKK..ACCCCCCASS.','..KK...ACCXXCCASS.','........CCCCCC....','.......PPPPPPP....','......PPPP.PPPP...','.....PPP....PPP...','....BBB......BBB..','..............BB..'];
    } else if (af === 2) {
      rows = ['...SS..HHHHHH.....','...SS.HHHHHHHH....','...AA.VVVVVVVVV...','..AA..HHSSSSESH...','..AA...SSSSSSS....','.KKAA.AAACCCAAA...','KKKK..ACCCCCCCA...','KKK...ACCXXCCCA.SS','.KK....CCCCCCC....','......PPPPPPPPP...','....PPPP....PPPP..','...PPP........PPP.','..BBB..........BBB','..BB............BB'];
    } else {
      rows = ['........HHHHHH....','.......HHHHHHHH...','.......VVVVVVVVV..','.......HHSSSSESH..','KKKKK...SSSSSSS...','KKKKKK.AAACCCAA...','.KKKK..ACCCCCCCA..','..KK...ACCXXCCCASS','........CCCCCC..SS','......PPPPPPPPPP..','....PPPP.....PPPP.','...PPP........PPP.','..BBB..........BBB','..BB............BB'];
    }
    dotCache[key] = renderMatrix(rows, pal, true);
    return dotCache[key];
  }

  function getHeroSprite(skinId, actionFrame, forceMode) {
    const st = Math.max(0, Math.min(7, skinId || 0));
    const af = Math.max(0, Math.min(3, actionFrame || 0));
    const mode = currentMode(forceMode);
    const k = `hero_${st}_f${af}`;
    if (mode === 'RETRO_DOT') {
      return dotImages[k] || getHeroDotCanvas(st, af);
    }
    return artImages[k] || buildHdVectorFromDot(getHeroDotCanvas(st, af), `hd_${k}`);
  }

  function getHeroHandOverlay(skinId, actionFrame, forceMode) {
    const mode = currentMode(forceMode);
    if (mode === 'RETRO_DOT') return null;
    const st = Math.max(0, Math.min(7, skinId || 0));
    const af = Math.max(0, Math.min(3, actionFrame || 0));
    return artImages[`hero_${st}_f${af}_hand`] || null;
  }

  function getCombatStanceIdx(skinId) {
    return (skinId || 0) >= 4 ? 1 : 0;
  }

  function getSdHeroSprite(skinId, forceMode) {
    const idx = Math.max(0, Math.min(47, Math.floor(skinId || 0)));
    const mode = currentMode(forceMode);
    const k = `sd_hero_${idx}`;
    if (mode === 'RETRO_DOT') return dotImages[k] || getHeroSprite(idx % 8, 0, forceMode);
    return artImages[k] || getHeroSprite(idx % 8, 0, forceMode);
  }

  function getPetSprite(petIdx, forceMode) {
    const idx = Math.max(0, Math.min(9, Math.floor(petIdx || 0)));
    const mode = currentMode(forceMode);
    const k = `pet_${idx}`;
    if (mode === 'RETRO_DOT') return dotImages[k] || getGoldenGoblinSprite(forceMode);
    return artImages[k] || getGoldenGoblinSprite(forceMode);
  }

  function getCombatHeroSprite(skinId, actionFrame, forceMode) {
    return getSdHeroSprite(skinId, forceMode);
  }

  function getCombatHeroHandOverlay(skinId, actionFrame, forceMode) {
    return null;
  }

  function getWeaponDotCanvas(id) {
    const key = `wpn_dot_${id}`;
    if (dotCache[key]) return dotCache[key];
    const w = root.GAME_DATA.WEAPONS[id];
    const pal = { B: w.bladeP, A: w.aura, W: '#ffffff', H: w.hiltP, G: '#fbbf24', C: w.waveColor };
    let rows;
    if (id === 0) rows = ['..............','..........BB..','.........BWB..','........BWB...','.......BWB....','......BWB.....','.....GGB......','....HHH.......','...HHH........','..HH..........'];
    else if (id < 6) rows = ['............AA.','...........ABWA','..........ABWBA','.........ABWBA.','........ABWBA..','.......ABWBA...','....GG..BWBA...','.....GGBBGA....','.....HHHHG.....','....HHH.GG.....','...GH..........'];
    else if (id < 12) rows = ['...........AAAA','..........AAWWW','.........AAWWBW','........AAWWBWA','.......AAWWBWAA','......AAWWBWAA.','..GGGG.AAWBWAA.','...GGGGGGWWGGG.','.....HHHHGGGG..','....HHHH..GGG..','...GHHH........'];
    else if (id < 18) rows = ['...........CCCC','..........CAWWW','.........CACWBW','........CACWBWC','.......CACWBWC.','......CACWBWC..','..GGGG.ACWBWC..','...GGGGGGWWGGG.','.....HHHHGGGG..','....HHHH..GGG..','...CHHH........'];
    else rows = ['.CC........CCCC','.CC.......CCWWW','.........CCWWBW','..CC....CCWWBWC','.......CCWWBWCC','......CCWWBWCC.','.GGGGG.CWWBWCC.','..GGGGGGGWWGGGG','....GGGGAGGGGG.','....HHHHHGGGG..','...GHHHH..GG...','..GGG..........'];
    dotCache[key] = renderMatrix(rows, pal, true);
    return dotCache[key];
  }

  function getWeaponSprite(weaponId, forceMode) {
    const D = root.GAME_DATA;
    const raw = Math.max(0, Math.floor(weaponId || 0));
    const wData = D && D.getWeaponData ? D.getWeaponData(raw) : null;
    const sprId = (wData && typeof wData.spriteId === 'number')
      ? (wData.spriteId % 96)
      : (raw < 96 ? raw : (48 + ((raw - 96) % 48)));
    const mode = currentMode(forceMode);
    const k = `weapon_${sprId}`;
    if (mode === 'RETRO_DOT') return dotImages[k] || getWeaponDotCanvas(sprId % 24);
    return artImages[k] || buildHdVectorFromDot(getWeaponDotCanvas(sprId % 24), `hd_${k}`);
  }

  function getMonsterDotCanvas(type, isBoss) {
    const key = `mob_dot_${type}_${isBoss ? 'B' : 'N'}`;
    if (dotCache[key]) return dotCache[key];
    if (isBoss) {
      const bossPals = [
        { R: '#e11d48', O: '#fb7185', Y: '#fef08a', D: '#881337', W: '#ffffff' },
        { R: '#7e22ce', O: '#c084fc', Y: '#fde047', D: '#3b0764', W: '#ffffff' },
        { R: '#38bdf8', O: '#bae6fd', Y: '#ffffff', D: '#0c4a6e', W: '#fde047' },
        { R: '#eab308', O: '#fef08a', Y: '#22d3ee', D: '#713f12', W: '#ffffff' }
      ];
      const rows = ['..Y..........Y..','.YYR........RYY.','.RRRRRRRRRRRRRR.','RRRRORRRRRRORRRR','RRRWWRRRRRRWWRRR','RRRRRRRRRRRRRRRR','.DDDDYYYYYYDDDD.','.RRRRDDDDDDRRRR.','RRRRRRRRRRRRRRRR','.RRRR.RRRR.RRRR.','..DD...DD...DD..'];
      dotCache[key] = renderMatrix(rows, bossPals[type % bossPals.length], true);
      return dotCache[key];
    }
    const palettes = [
      { M: '#22c55e', L: '#86efac', E: '#fef08a', D: '#14532d' },
      { M: '#38bdf8', L: '#bae6fd', E: '#ffffff', D: '#0c4a6e' },
      { M: '#a855f7', L: '#e9d5ff', E: '#fde047', D: '#581c87' },
      { M: '#f97316', L: '#fed7aa', E: '#ffffff', D: '#7c2d12' },
      { M: '#ec4899', L: '#fbcfe8', E: '#fef08a', D: '#831843' },
      { M: '#94a3b8', L: '#e2e8f0', E: '#ef4444', D: '#1e293b' }
    ];
    const rows = ['....MMMMMM....','..MMMMMMMMMM..','.MMLLMMMMLLMM.','.MMEEMMMMEEMM.','.MMMMMMMMMMMM.','.MMMDDDDDDMMM.','..MMMMMMMMMM..','...MM....MM...','..DDD....DDD..'];
    dotCache[key] = renderMatrix(rows, palettes[type % palettes.length], true);
    return dotCache[key];
  }

  function getMonsterSprite(type, isBoss, forceMode) {
    const D = root.GAME_DATA;
    const extIdx = isBoss
      ? D.BOSS_MONSTER_SPRITE_IDS[type % D.BOSS_MONSTER_SPRITE_IDS.length]
      : D.NORMAL_MONSTER_SPRITE_IDS[type % D.NORMAL_MONSTER_SPRITE_IDS.length];
    const mode = currentMode(forceMode);
    const k = `monster_${extIdx}`;
    if (mode === 'RETRO_DOT') return dotImages[k] || getMonsterDotCanvas(type, isBoss);
    return artImages[k] || buildHdVectorFromDot(getMonsterDotCanvas(type, isBoss), `hd_mob_${type}_${isBoss}`);
  }

  function getGoldenGoblinSprite(forceMode) {
    const mode = currentMode(forceMode);
    if (mode === 'RETRO_DOT' && dotImages.golden_goblin) return dotImages.golden_goblin;
    if (mode === 'ARTWORK_HD' && artImages.golden_goblin) return artImages.golden_goblin;
    if (!dotCache.golden_goblin) {
      const pal = { G: '#facc15', Y: '#fef08a', O: '#d97706', R: '#e11d48', W: '#ffffff' };
      const rows = ['...YYYYYY...','.YYGGGGGGYY.','GGGRWRRWRGGG','.GGGGGGGGGG.','..GGGGGGGG..','.OOGGGGGGOO.','OYYGGGGGGYYO','OYYOOOOOOYYO','..GG....GG..','.OOO....OOO.'];
      dotCache.golden_goblin = renderMatrix(rows, pal, true);
    }
    return mode === 'RETRO_DOT'
      ? dotCache.golden_goblin
      : buildHdVectorFromDot(dotCache.golden_goblin, 'hd_golden_goblin');
  }

  function getCompanionDotCanvas(idx) {
    const key = `comp_dot_${idx}`;
    if (dotCache[key]) return dotCache[key];
    const c = root.GAME_DATA.COMPANIONS[idx % root.GAME_DATA.COMPANIONS.length];
    const pal = { C: c.color, S: '#fed7aa', W: '#ffffff', D: '#1e293b' };
    const rows = ['..CCCCCC..','.CCCCCCCC.','.CCSSSSCC.','..SWSSWS..','..CCCCCC..','.CCCCCCCC.','..DDDDDD..','..DD..DD..'];
    dotCache[key] = renderMatrix(rows, pal, true);
    return dotCache[key];
  }

  function getCompanionSpriteId(idx) {
    const D = root.GAME_DATA;
    const i = idx % D.COMPANIONS.length;
    return (D.COMPANION_SPRITE_IDS && typeof D.COMPANION_SPRITE_IDS[i] === 'number')
      ? D.COMPANION_SPRITE_IDS[i]
      : i;
  }

  function getCompanionSprite(idx, forceMode, evoStage) {
    const sprId = getCompanionSpriteId(idx);
    const mode = currentMode(forceMode);
    const st = (typeof evoStage === 'number') ? Math.max(0, Math.min(2, Math.floor(evoStage))) : 1;
    const sk = `companion_${sprId}_s${st}`;
    const fb = `companion_${sprId}`;
    if (mode === 'RETRO_DOT') return dotImages[sk] || dotImages[fb] || getCompanionDotCanvas(idx % root.GAME_DATA.COMPANIONS.length);
    return artImages[sk] || artImages[fb] || buildHdVectorFromDot(getCompanionDotCanvas(idx % root.GAME_DATA.COMPANIONS.length), `hd_${fb}`);
  }

  function getIconSprite(kind, forceMode) {
    const key = `ico_${kind}`;
    if (!dotCache[key]) {
      const maps = {
        house1:   { pal: { R: '#f97316', W: '#cbd5e1', D: '#475569', Y: '#fde047' }, rows: ['....RR....','..RRRRRR..','.RRRRRRRR.','..WWWWWW..','..WWYYWW..','..WWDDWW..'] },
        office:   { pal: { B: '#38bdf8', D: '#1e293b', Y: '#fef047' }, rows: ['.BBBBBBBB.','.BYYBBYYB.','.BBBBBBBB.','.BYYBBYYB.','.BBBBBBBB.','.BBBDBBBB.'] },
        shop:     { pal: { P: '#ec4899', W: '#fbcfe8', Y: '#fde047', D: '#334155' }, rows: ['.PPPPPPPP.','PWWPWWPWWP','.DDDDDDDD.','.DYYYYYYD.','.DDDDDDDD.'] },
        apt:      { pal: { B: '#60a5fa', W: '#e2e8f0', Y: '#fde047' }, rows: ['..BBBBBB..','.BWWBBWWB.','.BYYBBYYB.','.BWWBBWWB.','.BYYBBYYB.','.BBBBBBBB.'] },
        tower:    { pal: { C: '#22d3ee', B: '#1e1b4b', Y: '#a855f7' }, rows: ['....CC....','...CCCC...','..CBBBBC..','..CYCCYC..','..CBBBBC..','..CYCCYC..','..CCCCCC..'] },
        penthouse:{ pal: { G: '#fbbf24', W: '#fef08a', C: '#38bdf8' }, rows: ['..G.GG.G..','.GGGGGGGG.','.GWWCCWWG.','.GGGGGGGG.','.GWWCCWWG.','.GGGGGGGG.'] },
        book:     { pal: { B: '#10b981', W: '#ecfdf5', G: '#fbbf24' }, rows: ['.BBBBBBB.','.BGGGGGB.','.BWWWWWB.','.BBBBBBB.','.BBBBBBB.'] },
        coat:     { pal: { B: '#64748b', L: '#cbd5e1', G: '#fbbf24' }, rows: ['..BB.BB..','.BBBBBBB.','.BLBGGBLB','.BBBBBBB.','..BBBBB..'] },
        anvil:    { pal: { G: '#fbbf24', D: '#b45309', W: '#fef08a' }, rows: ['WWWWWWWW.','.GGGGGGG.','...GGG...','..DDDDD..','.DDDDDDD.'] },
        scroll:   { pal: { Y: '#fde68a', D: '#d97706', R: '#ef4444' }, rows: ['.DDDDDDD.','DYYYYYYYD','DYRRRRRYD','DYYYYYYYD','.DDDDDDD.'] },
        gem:      { pal: { C: '#38bdf8', W: '#e0f2fe', B: '#0284c7' }, rows: ['..CCCCC..','.CWWWWWC.','CWWCCCWWC','.BBBBBBB.','..BBBBB..'] }
      };
      const spec = maps[kind] || maps.gem;
      dotCache[key] = renderMatrix(spec.rows, spec.pal, true);
    }
    return currentMode(forceMode) === 'RETRO_DOT'
      ? dotCache[key]
      : buildHdVectorFromDot(dotCache[key], `hd_${key}`);
  }

  function getBiomeBgImage(biomeKey) {
    return bgImages[biomeKey] || null;
  }

  function paintToCanvas(targetCanvas, sourceCanvas, forceMode) {
    if (!targetCanvas || !sourceCanvas) return;
    const mode = currentMode(forceMode);
    const ctx = targetCanvas.getContext('2d');
    ctx.imageSmoothingEnabled = (mode === 'ARTWORK_HD');
    if (ctx.imageSmoothingEnabled) ctx.imageSmoothingQuality = 'high';
    ctx.clearRect(0, 0, targetCanvas.width, targetCanvas.height);
    const sw = sourceCanvas.naturalWidth || sourceCanvas.width;
    const sh = sourceCanvas.naturalHeight || sourceCanvas.height;
    const scale = Math.min(targetCanvas.width / sw, targetCanvas.height / sh) * 0.90;
    const dw = sw * scale, dh = sh * scale;
    ctx.drawImage(sourceCanvas, (targetCanvas.width - dw) / 2, (targetCanvas.height - dh) / 2, dw, dh);
  }

  root.PixelEngine = {
    preloadAssets,
    onAssetsUpdated,
    getHeroSprite,
    getHeroHandOverlay,
    getSdHeroSprite,
    getPetSprite,
    getCombatHeroSprite,
    getCombatHeroHandOverlay,
    getWeaponSprite,
    getMonsterSprite,
    getGoldenGoblinSprite,
    getCompanionSpriteId,
    getCompanionSprite,
    getIconSprite,
    getBiomeBgImage,
    paintToCanvas
  };
})(typeof window !== 'undefined' ? window : globalThis);
