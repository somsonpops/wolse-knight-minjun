/**
 * 월세기사 김민준 V6.0 — 12페이즈(60fps) 경량 서브프레임 보간 모션 엔진
 * - 8단계 갑주별 × 4프레임 실측 오른손(검 파지손) 소켓 테이블(HERO_STAGE_SOCKETS_V6)
 * - 무기 유형(단검·경검 / 대검·집행검 / 광선·에너지검)별 자연스러운 파지 각도·크기 자동 보정
 */
(function (root) {
  const WolseV6 = (root.WolseV6 = root.WolseV6 || {});

  // Exact measured RIGHT-HAND (sword fist!) coordinates per Armor Stage (0..7) x Frame (0..3) on 224x224
  const HERO_STAGE_SOCKETS_V6 = [
    [{ rx: 0.312, ry: 0.500 }, { rx: 0.312, ry: 0.491 }, { rx: 0.353, ry: 0.143 }, { rx: 0.848, ry: 0.576 }], // S1
    [{ rx: 0.304, ry: 0.491 }, { rx: 0.304, ry: 0.491 }, { rx: 0.371, ry: 0.129 }, { rx: 0.862, ry: 0.545 }], // S2
    [{ rx: 0.290, ry: 0.460 }, { rx: 0.295, ry: 0.460 }, { rx: 0.375, ry: 0.152 }, { rx: 0.830, ry: 0.491 }], // S3
    [{ rx: 0.297, ry: 0.467 }, { rx: 0.281, ry: 0.455 }, { rx: 0.330, ry: 0.129 }, { rx: 0.826, ry: 0.527 }], // S4
    [{ rx: 0.278, ry: 0.518 }, { rx: 0.280, ry: 0.509 }, { rx: 0.362, ry: 0.112 }, { rx: 0.781, ry: 0.491 }], // S5
    [{ rx: 0.299, ry: 0.589 }, { rx: 0.290, ry: 0.589 }, { rx: 0.321, ry: 0.152 }, { rx: 0.839, ry: 0.554 }], // S6
    [{ rx: 0.326, ry: 0.554 }, { rx: 0.339, ry: 0.549 }, { rx: 0.330, ry: 0.183 }, { rx: 0.777, ry: 0.513 }], // S7
    [{ rx: 0.310, ry: 0.567 }, { rx: 0.308, ry: 0.562 }, { rx: 0.353, ry: 0.138 }, { rx: 0.906, ry: 0.531 }]  // S8
  ];

  // Exact measured TWO-HANDED SWORD-WIELDING COMBAT STANCE sockets (stance_0 Urban Knight & stance_1 Banpo Sovereign)
  const HERO_STANCE_SOCKETS_V6 = [
    // Stance 0 (Urban Silver-Charcoal Knight — Ranks 1..8)
    [
      { rx: 0.75, ry: 0.48, angle:  0.08 }, // f0: combat ready forward-up
      { rx: 0.44, ry: 0.56, angle:  0.76 }, // f1: forward sprint carry
      { rx: 0.37, ry: 0.21, angle: -1.60 }, // f2: high overhead two-handed backswing
      { rx: 0.80, ry: 0.65, angle:  1.35 }  // f3: forward downward two-handed cleave
    ],
    // Stance 1 (Banpo Royal Gold-White Sovereign — Ranks 9..16)
    [
      { rx: 0.76, ry: 0.53, angle:  0.08 }, // f0: combat ready forward-up
      { rx: 0.75, ry: 0.54, angle:  0.08 }, // f1: forward stride ready
      { rx: 0.44, ry: 0.09, angle: -1.75 }, // f2: royal overhead backswing
      { rx: 0.85, ry: 0.68, angle:  0.98 }  // f3: explosive forward royal cleave
    ]
  ];

  // Backward-compatible default 4-frame socket summary (Stage 1)
  const HERO_HAND_SOCKETS_V6 = [
    { rx: 0.312, ry: 0.500, angle:  2.48 },
    { rx: 0.312, ry: 0.491, angle:  2.56 },
    { rx: 0.353, ry: 0.143, angle: -1.32 },
    { rx: 0.848, ry: 0.576, angle:  0.74 }
  ];

  // Natural right-hand sword grip angles (Canvas CW radians; raw sword points -45 deg top-right):
  // f0/f1 (running): +2.48 rad -> blade trails cleanly back-down behind right hip (zero shield/face overlap!)
  // f2 (backswing): -1.32 rad -> blade raised high back over shoulder
  // f3 (cleave):    +0.74 rad -> blade drives forward straight into enemy!
  const MOTION_PHASES_12 = [
    { id: 0,  state: 'idle',   keyFrame: 0, label: 'Phase 1/12 · 대기 호흡(흡기)',     scaleX: 0.994, scaleY: 1.012, offX:  0,   offY: -1.2, tilt:  0.01, angle:  2.42 },
    { id: 1,  state: 'idle',   keyFrame: 0, label: 'Phase 2/12 · 대기 호흡(호기)',     scaleX: 1.006, scaleY: 0.990, offX:  0,   offY:  0.8, tilt:  0.02, angle:  2.50 },
    { id: 2,  state: 'run',    keyFrame: 0, label: 'Phase 3/12 · 질주(왼발 착지압축)', scaleX: 1.024, scaleY: 0.976, offX:  1.2, offY:  1.8, tilt:  0.03, angle:  2.46 },
    { id: 3,  state: 'run',    keyFrame: 0, label: 'Phase 4/12 · 질주(전방 추진신전)', scaleX: 0.986, scaleY: 1.018, offX:  3.0, offY: -1.8, tilt:  0.04, angle:  2.38 },
    { id: 4,  state: 'run',    keyFrame: 1, label: 'Phase 5/12 · 질주(오른발 착지)',   scaleX: 1.022, scaleY: 0.978, offX:  1.2, offY:  1.6, tilt:  0.03, angle:  2.56 },
    { id: 5,  state: 'run',    keyFrame: 1, label: 'Phase 6/12 · 질주(공중 교차체공)', scaleX: 0.988, scaleY: 1.016, offX:  2.6, offY: -2.0, tilt:  0.04, angle:  2.48 },
    { id: 6,  state: 'attack', keyFrame: 2, label: 'Phase 7/12 · 백스윙(후방 중심이동)',scaleX: 1.024, scaleY: 0.974, offX: -4.5, offY:  1.6, tilt: -0.04, angle: -1.05 },
    { id: 7,  state: 'attack', keyFrame: 2, label: 'Phase 8/12 · 백스윙(상체 역회전)', scaleX: 0.984, scaleY: 1.020, offX: -7.5, offY: -1.0, tilt: -0.06, angle: -1.28 },
    { id: 8,  state: 'attack', keyFrame: 2, label: 'Phase 9/12 · 백스윙(정점 검장전)', scaleX: 0.976, scaleY: 1.026, offX: -9.0, offY: -1.6, tilt: -0.08, angle: -1.45 },
    { id: 9,  state: 'attack', keyFrame: 3, label: 'Phase 10/12 · 베지어 돌진 가속',   scaleX: 1.042, scaleY: 0.962, offX: 11.0, offY:  0.8, tilt:  0.07, angle:  0.38 },
    { id: 10, state: 'attack', keyFrame: 3, label: 'Phase 11/12 · 폭발 내려베기 타격', scaleX: 1.060, scaleY: 0.950, offX: 18.0, offY:  2.0, tilt:  0.09, angle:  0.84 },
    { id: 11, state: 'attack', keyFrame: 0, label: 'Phase 12/12 · 팔로스루 잔심복귀',  scaleX: 1.010, scaleY: 0.992, offX:  5.5, offY:  0.5, tilt:  0.03, angle:  2.26 }
  ];

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function getWeaponGripProfile(weaponTier) {
    const D = root.GAME_DATA;
    const w = D && D.WEAPONS[weaponTier];
    const sfx = w ? w.sfx : 'swing_light';
    if (weaponTier === 0) {
      // Compact paring knife
      return { sizeMult: 0.80, runAngleOff: -0.08, strikeAngleOff: 0.04 };
    }
    if (sfx === 'swing_heavy') {
      // Broad greatsword / executioner blade: slightly heavier lower trail + wide cleave
      return { sizeMult: 1.10, runAngleOff: 0.12, strikeAngleOff: 0.08 };
    }
    if (sfx === 'swing_laser') {
      // Energy / lightning blade: sleek aggressive stance
      return { sizeMult: 1.04, runAngleOff: -0.04, strikeAngleOff: -0.04 };
    }
    return { sizeMult: 0.96, runAngleOff: 0, strikeAngleOff: 0 };
  }

  function getSocketForStage(skinId, pose, weaponTier) {
    const st = Math.max(0, Math.min(7, skinId || 0));
    const kf = Math.max(0, Math.min(3, (pose && pose.keyFrame) || 0));
    const base = HERO_STAGE_SOCKETS_V6[st][kf];
    const prof = getWeaponGripProfile(weaponTier || 0);
    const angleOff = (kf === 3) ? prof.strikeAngleOff : (kf === 0 || kf === 1 ? prof.runAngleOff : 0);
    return {
      rx: base.rx,
      ry: base.ry,
      angle: ((pose && pose.socket && pose.socket.angle) || 0) + angleOff,
      sizeMult: prof.sizeMult
    };
  }

  function getCombatSocket(skinId, pose, weaponTier) {
    const stanceIdx = (skinId || 0) >= 4 ? 1 : 0;
    const kf = Math.max(0, Math.min(3, (pose && pose.keyFrame) || 0));
    const base = HERO_STANCE_SOCKETS_V6[stanceIdx][kf];
    const prof = getWeaponGripProfile(weaponTier || 0);
    const pid = (pose && typeof pose.phaseIndex === 'number') ? pose.phaseIndex : 0;
    // Subtle organic wrist swing delta within each pose so blade stays 100% locked inside both gauntlets
    let microDelta = 0;
    if (pid === 0) microDelta = -0.04;
    else if (pid === 1) microDelta = 0.04;
    else if (pid === 2 || pid === 4) microDelta = 0.04;
    else if (pid === 3 || pid === 5) microDelta = -0.04;
    else if (pid === 6) microDelta = 0.14;
    else if (pid === 8) microDelta = -0.10;
    else if (pid === 9) microDelta = -0.22;
    else if (pid === 10) microDelta = 0.08;
    return {
      rx: base.rx,
      ry: base.ry,
      angle: base.angle + microDelta,
      sizeMult: prof.sizeMult
    };
  }

  function evaluate12PhasePose(mode, progress01) {
    const t = ((progress01 % 1) + 1) % 1;
    let rangeStart = 0, rangeCount = 2;
    if (mode === 'run') {
      rangeStart = 2; rangeCount = 4;
    } else if (mode === 'attack') {
      rangeStart = 6; rangeCount = 6;
    }
    const scaled = t * rangeCount;
    const idxInRange = Math.floor(scaled) % rangeCount;
    const localFrac = scaled - Math.floor(scaled);
    const smooth = localFrac * localFrac * (3 - 2 * localFrac);

    const pA = MOTION_PHASES_12[rangeStart + idxInRange];
    const pB = MOTION_PHASES_12[rangeStart + ((idxInRange + 1) % rangeCount)];
    const sameFrame = (pA.keyFrame === pB.keyFrame);

    let slashArcAlpha = 0;
    let slashArcProgress = 0;
    if (pA.id === 9) {
      slashArcAlpha = lerp(0.30, 0.96, smooth);
      slashArcProgress = lerp(0.18, 0.68, smooth);
    } else if (pA.id === 10) {
      slashArcAlpha = lerp(0.96, 0.45, smooth);
      slashArcProgress = lerp(0.68, 1.0, smooth);
    } else if (pA.id === 11) {
      slashArcAlpha = lerp(0.35, 0.0, smooth);
      slashArcProgress = 1.0;
    }

    const defSock = HERO_STAGE_SOCKETS_V6[0][pA.keyFrame];
    return {
      phaseIndex: pA.id,
      label: pA.label,
      keyFrame: pA.keyFrame,
      nextKeyFrame: pB.keyFrame,
      blendAlpha: 0,
      scaleX: lerp(pA.scaleX, pB.scaleX, smooth),
      scaleY: lerp(pA.scaleY, pB.scaleY, smooth),
      offX: lerp(pA.offX, pB.offX, smooth),
      offY: lerp(pA.offY, pB.offY, smooth),
      tilt: lerp(pA.tilt, pB.tilt, smooth),
      socket: {
        rx: defSock.rx,
        ry: defSock.ry,
        angle: sameFrame ? lerp(pA.angle, pB.angle, smooth) : pA.angle
      },
      slashArcAlpha,
      slashArcProgress
    };
  }

  WolseV6.MotionEngine = {
    HERO_HAND_SOCKETS_V6,
    HERO_STAGE_SOCKETS_V6,
    HERO_STANCE_SOCKETS_V6,
    MOTION_PHASES_12,
    getWeaponGripProfile,
    getSocketForStage,
    getCombatSocket,
    evaluate12PhasePose
  };
})(typeof window !== 'undefined' ? window : globalThis);
