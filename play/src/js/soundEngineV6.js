/**
 * 월세기사 김민준 V6.0 — 듀얼 오디오 버스 & 1.2초 듀얼 데크 크로스페이드 사운드 엔진
 * - 8종 상황/바이옴별 BGM (5대 지구 + 지하감옥 + 수문장 보스 + 모루 피버)
 * - 16종 밴드패스 화이트 노이즈 합성 타격/효과음
 * - BGM / SFX 개별 ON·OFF 및 0~100% 볼륨 슬라이더 완벽 지원
 */
(function (root) {
  const WolseV6 = (root.WolseV6 = root.WolseV6 || {});

  const BIOME_BGM_PROFILES = {
    alleys: {
      id: 'alleys',
      name: '1~19지구 · 노량진·미아동 밤골목 로파이',
      bpm: 96, wave: 'triangle', bassWave: 'sine',
      scale: [220.0, 261.63, 293.66, 329.63, 392.0, 440.0],
      chordRoots: [110.0, 87.31, 98.0, 82.41],
      pattern: [0, 2, 3, 2, 4, 3, 2, 1]
    },
    newtown: {
      id: 'newtown',
      name: '20~53지구 · 동탄·신도시 GTX 신스웨이브',
      bpm: 124, wave: 'sawtooth', bassWave: 'triangle',
      scale: [261.63, 293.66, 329.63, 392.0, 440.0, 523.25],
      chordRoots: [130.81, 110.0, 87.31, 98.0],
      pattern: [0, 2, 4, 5, 4, 2, 3, 1]
    },
    pangyo: {
      id: 'pangyo',
      name: '54~105지구 · 광교·판교 사이버 아르페지오',
      bpm: 136, wave: 'square', bassWave: 'sawtooth',
      scale: [293.66, 349.23, 392.0, 440.0, 523.25, 587.33],
      chordRoots: [146.83, 116.54, 130.81, 110.0],
      pattern: [0, 3, 4, 5, 3, 4, 2, 1]
    },
    gangnam: {
      id: 'gangnam',
      name: '106~179지구 · 분당·강남 테헤란로 오케스트라',
      bpm: 142, wave: 'sawtooth', bassWave: 'sawtooth',
      scale: [196.0, 233.08, 261.63, 293.66, 349.23, 392.0],
      chordRoots: [98.0, 77.78, 87.31, 73.42],
      pattern: [0, 2, 4, 3, 5, 4, 2, 0]
    },
    banpo: {
      id: 'banpo',
      name: '180~225지구+ · 한남·반포 한강뷰 대성주 심포닉',
      bpm: 150, wave: 'triangle', bassWave: 'sawtooth',
      scale: [329.63, 392.0, 440.0, 493.88, 587.33, 659.25],
      chordRoots: [164.81, 130.81, 146.83, 123.47],
      pattern: [0, 2, 4, 5, 4, 3, 2, 4]
    },
    underground: {
      id: 'underground',
      name: '특수구역 · 지하감옥 다크 앰비언트 토벌',
      bpm: 108, wave: 'triangle', bassWave: 'square',
      scale: [146.83, 174.61, 196.0, 207.65, 261.63, 293.66],
      chordRoots: [73.42, 65.41, 69.30, 58.27],
      pattern: [0, 1, 3, 1, 4, 3, 1, 0]
    },
    boss: {
      id: 'boss',
      name: '수문장 강림 · 168 BPM 긴박 레이드 테마',
      bpm: 168, wave: 'sawtooth', bassWave: 'square',
      scale: [220.0, 233.08, 293.66, 329.63, 349.23, 440.0],
      chordRoots: [110.0, 116.54, 98.0, 82.41],
      pattern: [0, 1, 3, 4, 5, 4, 3, 1]
    },
    fever: {
      id: 'fever',
      name: '모루 피버 · 176 BPM 초고속 도파민 리프',
      bpm: 176, wave: 'square', bassWave: 'sawtooth',
      scale: [329.63, 392.0, 440.0, 523.25, 587.33, 659.25],
      chordRoots: [164.81, 196.0, 220.0, 146.83],
      pattern: [0, 2, 3, 5, 4, 5, 3, 2]
    }
  };

  class SoundEngineV6 {
    constructor() {
      this.ctx = null;
      this.bgmMaster = null;
      this.sfxMaster = null;
      this.uiMaster = null;
      this.bgmEnabled = true;
      this.sfxEnabled = true;
      this.uiEnabled = true;
      this.bgmVolume = 0.55;
      this.sfxVolume = 0.78;
      this.uiVolume = 0.65;
      this.currentThemeId = 'alleys';
      this.activeDeck = null;
      this.loadSettings();
    }

    loadSettings() {
      try {
        const s = JSON.parse(localStorage.getItem('wolse_v6_audio') || '{}');
        if (typeof s.bgmEnabled === 'boolean') this.bgmEnabled = s.bgmEnabled;
        if (typeof s.sfxEnabled === 'boolean') this.sfxEnabled = s.sfxEnabled;
        if (typeof s.uiEnabled === 'boolean') this.uiEnabled = s.uiEnabled;
        if (typeof s.bgmVolume === 'number') this.bgmVolume = Math.max(0, Math.min(1, s.bgmVolume));
        if (typeof s.sfxVolume === 'number') this.sfxVolume = Math.max(0, Math.min(1, s.sfxVolume));
        if (typeof s.uiVolume === 'number') this.uiVolume = Math.max(0, Math.min(1, s.uiVolume));
      } catch (_) {}
    }

    saveSettings() {
      try {
        localStorage.setItem('wolse_v6_audio', JSON.stringify({
          bgmEnabled: this.bgmEnabled,
          sfxEnabled: this.sfxEnabled,
          uiEnabled: this.uiEnabled,
          bgmVolume: this.bgmVolume,
          sfxVolume: this.sfxVolume,
          uiVolume: this.uiVolume
        }));
      } catch (_) {}
    }

    ensureContext() {
      if (!this.ctx) {
        const AC = root.AudioContext || root.webkitAudioContext;
        if (!AC) return false;
        this.ctx = new AC();
        this.bgmMaster = this.ctx.createGain();
        this.sfxMaster = this.ctx.createGain();
        this.uiMaster = this.ctx.createGain();
        this.bgmMaster.connect(this.ctx.destination);
        this.sfxMaster.connect(this.ctx.destination);
        this.uiMaster.connect(this.ctx.destination);
        this.applyBusVolumes();
        this.crossfadeToTheme(this.currentThemeId, true);
      }
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      return true;
    }

    applyBusVolumes() {
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      const bTarget = (this.bgmEnabled && this.bgmVolume > 0.001) ? this.bgmVolume * 0.24 : 0;
      const sTarget = (this.sfxEnabled && this.sfxVolume > 0.001) ? this.sfxVolume * 0.48 : 0;
      const uTarget = (this.uiEnabled && this.uiVolume > 0.001) ? this.uiVolume * 0.42 : 0;
      this.bgmMaster.gain.setTargetAtTime(bTarget, now, 0.05);
      this.sfxMaster.gain.setTargetAtTime(sTarget, now, 0.02);
      if (this.uiMaster) this.uiMaster.gain.setTargetAtTime(uTarget, now, 0.02);
    }

    suspend() {
      if (this.ctx && this.ctx.state === 'running') {
        this.ctx.suspend().catch(() => {});
      }
    }

    resumeIfActive() {
      if (this.ctx && this.ctx.state === 'suspended' && (this.bgmEnabled || this.sfxEnabled || this.uiEnabled)) {
        this.ctx.resume().catch(() => {});
      }
    }

    setBgmEnabled(flag) {
      this.bgmEnabled = !!flag;
      if (this.bgmEnabled) this.ensureContext();
      this.applyBusVolumes();
      this.saveSettings();
    }

    setSfxEnabled(flag) {
      this.sfxEnabled = !!flag;
      if (this.sfxEnabled) this.ensureContext();
      this.applyBusVolumes();
      this.saveSettings();
    }

    setUiEnabled(flag) {
      this.uiEnabled = !!flag;
      if (this.uiEnabled) this.ensureContext();
      this.applyBusVolumes();
      this.saveSettings();
    }

    setBgmVolume(val01) {
      this.bgmVolume = Math.max(0, Math.min(1, val01));
      this.applyBusVolumes();
      this.saveSettings();
    }

    setSfxVolume(val01) {
      this.sfxVolume = Math.max(0, Math.min(1, val01));
      this.applyBusVolumes();
      this.saveSettings();
    }

    setUiVolume(val01) {
      this.uiVolume = Math.max(0, Math.min(1, val01));
      this.applyBusVolumes();
      this.saveSettings();
    }

    resolveThemeForContext(zone, isBoss, isFever, activeTab) {
      if (isFever) return 'fever';
      if (isBoss) return 'boss';
      if (activeTab === 'dungeon') return 'underground';
      if (zone >= 180) return 'banpo';
      if (zone >= 106) return 'gangnam';
      if (zone >= 54) return 'pangyo';
      if (zone >= 20) return 'newtown';
      return 'alleys';
    }

    updateContextTheme(zone, isBoss, isFever, activeTab) {
      const nextId = this.resolveThemeForContext(zone, isBoss, isFever, activeTab);
      if (nextId !== this.currentThemeId) {
        this.currentThemeId = nextId;
        if (this.ctx) this.crossfadeToTheme(nextId, false);
      }
      return BIOME_BGM_PROFILES[this.currentThemeId];
    }

    getCurrentProfile() {
      return BIOME_BGM_PROFILES[this.currentThemeId] || BIOME_BGM_PROFILES.alleys;
    }

    crossfadeToTheme(themeId, immediate) {
      if (!this.ctx) return;
      const prof = BIOME_BGM_PROFILES[themeId] || BIOME_BGM_PROFILES.alleys;
      const now = this.ctx.currentTime;
      const fadeSec = immediate ? 0.05 : 1.2;

      // Fade out previous deck smoothly over 1.2s
      if (this.activeDeck) {
        const oldDeck = this.activeDeck;
        try {
          oldDeck.gain.gain.cancelScheduledValues(now);
          oldDeck.gain.gain.setValueAtTime(Math.max(0.0001, oldDeck.gain.gain.value), now);
          oldDeck.gain.gain.linearRampToValueAtTime(0.0001, now + fadeSec);
        } catch (_) {}
        setTimeout(() => {
          clearInterval(oldDeck.timer);
          try { oldDeck.gain.disconnect(); } catch (_) {}
        }, Math.ceil((fadeSec + 0.1) * 1000));
      }

      // Create new deck GainNode and fade in over 1.2s
      const deckGain = this.ctx.createGain();
      deckGain.gain.setValueAtTime(immediate ? 1.0 : 0.0001, now);
      if (!immediate) {
        deckGain.gain.linearRampToValueAtTime(1.0, now + fadeSec);
      }
      deckGain.connect(this.bgmMaster);

      let step = 0;
      const stepMs = Math.round((60 / prof.bpm / 2) * 1000);
      const timer = setInterval(() => {
        if (!this.ctx || !this.bgmEnabled || this.ctx.state !== 'running') return;
        this.triggerBgmStep(prof, deckGain, step++);
      }, stepMs);

      this.activeDeck = { themeId, gain: deckGain, timer };
    }

    triggerBgmStep(prof, deckGain, step) {
      const now = this.ctx.currentTime;
      const bar = Math.floor(step / 8) % prof.chordRoots.length;
      const rootFreq = prof.chordRoots[bar];
      const pat = prof.pattern || [0, 2, 4, 2, 5, 4, 2, 1];
      const noteFreq = prof.scale[pat[step % pat.length] % prof.scale.length];

      if (step % 2 === 0) {
        const bOsc = this.ctx.createOscillator();
        const bEnv = this.ctx.createGain();
        bOsc.type = prof.bassWave;
        bOsc.frequency.setValueAtTime(rootFreq, now);
        bEnv.gain.setValueAtTime(0.28, now);
        bEnv.gain.exponentialRampToValueAtTime(0.001, now + 0.23);
        bOsc.connect(bEnv).connect(deckGain);
        bOsc.start(now);
        bOsc.stop(now + 0.24);
      }

      const lOsc = this.ctx.createOscillator();
      const lEnv = this.ctx.createGain();
      lOsc.type = prof.wave;
      lOsc.frequency.setValueAtTime(noteFreq, now);
      lEnv.gain.setValueAtTime(0.16, now);
      lEnv.gain.exponentialRampToValueAtTime(0.001, now + 0.17);
      lOsc.connect(lEnv).connect(deckGain);
      lOsc.start(now);
      lOsc.stop(now + 0.18);
    }

    playNoiseBurst(dur, centerFreq, q, vol, delay = 0) {
      if (!this.ctx) return;
      const startAt = this.ctx.currentTime + delay;
      const bufLen = Math.max(64, Math.floor(this.ctx.sampleRate * dur));
      const buffer = this.ctx.createBuffer(1, bufLen, this.ctx.sampleRate);
      const ch = buffer.getChannelData(0);
      for (let i = 0; i < bufLen; i++) {
        ch[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufLen * 0.34));
      }
      const src = this.ctx.createBufferSource();
      src.buffer = buffer;
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(centerFreq, startAt);
      filter.Q.setValueAtTime(q || 1.4, startAt);
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(vol, startAt);
      g.gain.exponentialRampToValueAtTime(0.001, startAt + dur);
      src.connect(filter).connect(g).connect(this.sfxMaster);
      src.start(startAt);
    }

    playTone(f1, f2, dur, wave = 'triangle', vol = 0.4, delay = 0) {
      if (!this.ctx) return;
      const startAt = this.ctx.currentTime + delay;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = wave;
      osc.frequency.setValueAtTime(f1, startAt);
      if (f2) osc.frequency.exponentialRampToValueAtTime(Math.max(20, f2), startAt + dur);
      g.gain.setValueAtTime(vol, startAt);
      g.gain.exponentialRampToValueAtTime(0.001, startAt + dur);
      osc.connect(g).connect(this.sfxMaster);
      osc.start(startAt);
      osc.stop(startAt + dur + 0.01);
    }

    playUiClick(kind = 'tap') {
      if (!this.uiEnabled || this.uiVolume <= 0.001 || !this.ensureContext()) return;
      const now = this.ctx.currentTime;
      const dest = this.uiMaster || this.sfxMaster;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      if (kind === 'tab') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(660, now);
        osc.frequency.exponentialRampToValueAtTime(920, now + 0.045);
        g.gain.setValueAtTime(0.32, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
      } else if (kind === 'toggle') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(520, now);
        osc.frequency.exponentialRampToValueAtTime(1040, now + 0.055);
        g.gain.setValueAtTime(0.34, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
      } else {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(840, now);
        osc.frequency.exponentialRampToValueAtTime(520, now + 0.035);
        g.gain.setValueAtTime(0.28, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.04);
      }
      osc.connect(g).connect(dest);
      osc.start(now);
      osc.stop(now + 0.07);
    }

    /**
     * 16종 상황별 노이즈 레이어 합성 전투·타격 효과음(Combat SFX)
     */
    playSfx(type) {
      if (!this.sfxEnabled || !this.ensureContext()) return;
      switch (type) {
        case 'swing_light':
          this.playNoiseBurst(0.07, 1450, 1.8, 0.25);
          this.playTone(540, 190, 0.08, 'triangle', 0.28);
          break;
        case 'swing_heavy':
          this.playNoiseBurst(0.13, 520, 1.2, 0.38);
          this.playTone(250, 70, 0.15, 'sawtooth', 0.42);
          break;
        case 'swing_laser':
          this.playNoiseBurst(0.09, 2600, 2.5, 0.24);
          this.playTone(1240, 280, 0.13, 'sawtooth', 0.36);
          break;
        case 'hit_normal':
          this.playNoiseBurst(0.06, 980, 1.4, 0.32);
          this.playTone(210, 68, 0.08, 'square', 0.30);
          break;
        case 'hit_crit':
          this.playNoiseBurst(0.13, 1850, 1.1, 0.55);
          this.playTone(760, 130, 0.15, 'sawtooth', 0.52);
          this.playTone(1160, 440, 0.11, 'square', 0.30, 0.02);
          break;
        case 'coin_drop':
          this.playTone(987, 1318, 0.11, 'sine', 0.34);
          break;
        case 'box_open':
          this.playNoiseBurst(0.07, 1900, 2.0, 0.22);
          this.playTone(440, 660, 0.09, 'triangle', 0.40);
          this.playTone(660, 990, 0.15, 'triangle', 0.42, 0.08);
          break;
        case 'anvil_hit':
          this.playNoiseBurst(0.08, 2800, 2.4, 0.48);
          this.playTone(880, 340, 0.13, 'square', 0.48);
          this.playTone(1480, 740, 0.10, 'triangle', 0.34);
          break;
        case 'anvil_great2':
          this.playNoiseBurst(0.09, 3100, 2.2, 0.42);
          this.playTone(523, 659, 0.12, 'triangle', 0.50);
          this.playTone(784, 1046, 0.22, 'triangle', 0.56, 0.09);
          break;
        case 'anvil_god3':
          this.playNoiseBurst(0.14, 3400, 1.8, 0.52);
          [523, 659, 784, 1046, 1318].forEach((f, i) =>
            this.playTone(f, f * 1.04, 0.17, 'sawtooth', 0.42, i * 0.055)
          );
          break;
        case 'anvil_bounce':
          this.playNoiseBurst(0.06, 680, 2.0, 0.28);
          this.playTone(230, 135, 0.14, 'sine', 0.42);
          break;
        case 'fever_start':
          this.playNoiseBurst(0.16, 2200, 1.2, 0.45);
          [440, 554, 659, 880, 1108].forEach((f, i) =>
            this.playTone(f, f * 1.15, 0.18, 'sawtooth', 0.46, i * 0.048)
          );
          break;
        case 'goblin_alert':
          this.playTone(1046, 1396, 0.11, 'sine', 0.45);
          this.playTone(1046, 1396, 0.12, 'sine', 0.45, 0.13);
          break;
        case 'goblin_catch':
          this.playNoiseBurst(0.10, 2500, 1.6, 0.36);
          [659, 880, 1174, 1567].forEach((f, i) =>
            this.playTone(f, f * 1.02, 0.15, 'triangle', 0.50, i * 0.058)
          );
          break;
        case 'glass_crack':
          this.playNoiseBurst(0.14, 2900, 1.5, 0.55);
          this.playTone(1650, 420, 0.15, 'sawtooth', 0.48);
          break;
        case 'glass_shatter':
          this.playNoiseBurst(0.28, 3600, 0.9, 0.68);
          [1850, 1360, 980, 640, 360].forEach((f, i) =>
            this.playTone(f, f * 0.62, 0.17, 'sawtooth', 0.48, i * 0.032)
          );
          break;
        case 'deed_stamp':
          this.playNoiseBurst(0.09, 420, 1.1, 0.52);
          this.playTone(155, 52, 0.17, 'square', 0.58);
          this.playTone(587, 880, 0.15, 'triangle', 0.40, 0.08);
          break;
        default:
          this.playTone(440, 220, 0.08, 'triangle', 0.30);
      }
    }
  }

  WolseV6.BIOME_BGM_PROFILES = BIOME_BGM_PROFILES;
  WolseV6.SoundEngineV6 = SoundEngineV6;
})(typeof window !== 'undefined' ? window : globalThis);
