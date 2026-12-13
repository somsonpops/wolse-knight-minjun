/**
 * 월세기사 김민준 V6.0 — 그래픽 모드(원화 기본 ↔ 도트 전환), 미니 도트 PIP 배지 제어,
 * 카드 마우스 오버(Hover) 라이브 모션 & 듀얼 레이어 <canvas> 무기 소켓 액션 플레이어
 */
(function (root) {
  const WolseV6 = (root.WolseV6 = root.WolseV6 || {});

  class GraphicsManagerV6 {
    constructor() {
      this.mode = 'ARTWORK_HD';          // 기본값: 공식 원화 베이스
      this.pipPosition = 'bottom-right'; // 'bottom-right' | 'bottom-left' | 'hidden'
      this.slowMo = 1.0;                 // 1.0 | 0.5
      this.load();
    }

    load() {
      try {
        const s = JSON.parse(localStorage.getItem('wolse_v6_gfx') || '{}');
        if (s.mode === 'ARTWORK_HD' || s.mode === 'RETRO_DOT') this.mode = s.mode;
        if (['bottom-right', 'bottom-left', 'hidden'].includes(s.pipPosition)) this.pipPosition = s.pipPosition;
        if (s.slowMo === 0.5 || s.slowMo === 1.0) this.slowMo = s.slowMo;
      } catch (_) {}
    }

    save() {
      try {
        localStorage.setItem('wolse_v6_gfx', JSON.stringify({
          mode: this.mode,
          pipPosition: this.pipPosition,
          slowMo: this.slowMo
        }));
      } catch (_) {}
    }

    setSlowMo(val) {
      this.slowMo = val < 1.0 ? 0.5 : 1.0;
      this.save();
      return this.slowMo;
    }

    toggleSlowMo() {
      return this.setSlowMo(this.slowMo < 1.0 ? 1.0 : 0.5);
    }

    applyDOM() {
      if (typeof document === 'undefined') return;
      document.body.classList.toggle('mode-retro-dot', this.mode === 'RETRO_DOT');
      document.body.classList.toggle('mode-artwork-hd', this.mode === 'ARTWORK_HD');
      document.body.dataset.pipPos = this.pipPosition;
    }

    setMode(mode) {
      this.mode = mode === 'RETRO_DOT' ? 'RETRO_DOT' : 'ARTWORK_HD';
      this.applyDOM();
      this.save();
    }

    toggleMode() {
      this.setMode(this.mode === 'ARTWORK_HD' ? 'RETRO_DOT' : 'ARTWORK_HD');
      return this.mode;
    }

    setPipPosition(pos) {
      if (!['bottom-right', 'bottom-left', 'hidden'].includes(pos)) return;
      this.pipPosition = pos;
      this.applyDOM();
      this.save();
    }
  }

  /**
   * 듀얼 레이어 <canvas> 캐릭터 액션 미니 플레이어
   * - 서브프레임 크로스페이드(blendAlpha) + 오른손 무기 소켓(T1~T24) 실시간 회전 부착 + 140도 초승달 검기 아크
   * - 모서리 44x44px 미니 도트 PIP 배지 동시 라이브 구동
   */
  class CharacterActionPlayerModal {
    constructor(modalEl) {
      this.root = modalEl;
      this.activeUnit = null; // { kind: 'hero'|'companion'|'monster'|'weapon', id: 0, weaponTier: 0, title, subtitle }
      this.motionMode = 'attack'; // 'idle' | 'run' | 'attack'
      this.viewStyle = 'ARTWORK_HD';
      this.speed = 1.0;
      this.weaponTier = 0;
      this.animStart = 0;
      this.rafId = null;
      this.bindControls();
    }

    bindControls() {
      if (!this.root) return;
      this.root.querySelectorAll('[data-mp-mode]').forEach(btn => {
        btn.addEventListener('click', () => {
          this.motionMode = btn.dataset.mpMode;
          this.root.querySelectorAll('[data-mp-mode]').forEach(b => b.classList.toggle('active-toggle', b === btn));
        });
      });
      const styleBtn = this.root.querySelector('[data-mp-style]');
      if (styleBtn) {
        styleBtn.addEventListener('click', () => {
          this.viewStyle = this.viewStyle === 'ARTWORK_HD' ? 'RETRO_DOT' : 'ARTWORK_HD';
          styleBtn.textContent = this.viewStyle === 'ARTWORK_HD' ? '🎨 원화 보기' : '👾 도트 보기';
        });
      }
      const spdBtn = this.root.querySelector('[data-mp-speed]');
      if (spdBtn) {
        spdBtn.addEventListener('click', () => {
          this.speed = this.speed < 1.0 ? 1.0 : 0.5;
          spdBtn.textContent = this.speed < 1.0 ? '🎬 0.5x 슬로' : '⚡ 1.0x 정상';
          spdBtn.classList.toggle('active-toggle', this.speed < 1.0);
        });
      }
      const wpnSel = this.root.querySelector('[data-mp-weapon]');
      if (wpnSel && root.GAME_DATA) {
        wpnSel.innerHTML = root.GAME_DATA.WEAPONS.map(w =>
          `<option value="${w.id}">T${w.id + 1} · ${w.name}</option>`
        ).join('');
        wpnSel.addEventListener('change', () => {
          this.weaponTier = Number(wpnSel.value) || 0;
        });
      }
      const closeBtn = this.root.querySelector('[data-mp-close]');
      if (closeBtn) closeBtn.addEventListener('click', () => this.close());
      this.root.addEventListener('click', (e) => {
        if (e.target === this.root) this.close();
      });
    }

    open(unitSpec) {
      if (!this.root) return;
      this.activeUnit = unitSpec;
      this.motionMode = 'attack';
      this.viewStyle = (WolseV6.gfx && WolseV6.gfx.mode) || 'ARTWORK_HD';
      this.speed = 1.0;
      this.weaponTier = typeof unitSpec.weaponTier === 'number' ? unitSpec.weaponTier : 0;
      this.animStart = performance.now();

      const titleEl = this.root.querySelector('[data-mp-title]');
      const subEl = this.root.querySelector('[data-mp-sub]');
      const stageWrap = this.root.querySelector('[data-mp-stage-wrap]');
      const wpnWrap = this.root.querySelector('[data-mp-weapon-wrap]');
      const wpnSel = this.root.querySelector('[data-mp-weapon]');
      const styleBtn = this.root.querySelector('[data-mp-style]');
      const spdBtn = this.root.querySelector('[data-mp-speed]');

      if (titleEl) titleEl.textContent = unitSpec.title || '액션 미니 플레이어';
      if (subEl) subEl.textContent = unitSpec.subtitle || '';
      if (wpnWrap) wpnWrap.style.display = unitSpec.kind === 'hero' ? 'flex' : 'none';
      if (stageWrap) {
        if (unitSpec.kind === 'hero' && root.GAME_DATA && root.GAME_DATA.HERO_STAGES_META) {
          stageWrap.style.display = 'flex';
          stageWrap.innerHTML = root.GAME_DATA.HERO_STAGES_META.map(hm =>
            `<button class="mini-btn ${hm.skin === unitSpec.id ? 'active-toggle' : ''}" data-mp-stage="${hm.skin}" style="padding:3px 6px;flex-shrink:0;" tabindex="-1">S${hm.stage}</button>`
          ).join('');
          stageWrap.querySelectorAll('[data-mp-stage]').forEach(btn => {
            btn.addEventListener('click', () => {
              const sid = Number(btn.dataset.mpStage) || 0;
              const meta = root.GAME_DATA.HERO_STAGES_META[sid];
              this.activeUnit.id = sid;
              if (meta) {
                if (titleEl) titleEl.textContent = meta.name;
                if (subEl) subEl.textContent = meta.desc;
              }
              stageWrap.querySelectorAll('[data-mp-stage]').forEach(b => b.classList.toggle('active-toggle', b === btn));
            });
          });
        } else {
          stageWrap.style.display = 'none';
          stageWrap.innerHTML = '';
        }
      }
      if (wpnSel) wpnSel.value = String(this.weaponTier);
      if (styleBtn) styleBtn.textContent = this.viewStyle === 'ARTWORK_HD' ? '🎨 원화 보기' : '👾 도트 보기';
      if (spdBtn) { spdBtn.textContent = '⚡ 1.0x 정상'; spdBtn.classList.remove('active-toggle'); }
      this.root.querySelectorAll('[data-mp-mode]').forEach(b =>
        b.classList.toggle('active-toggle', b.dataset.mpMode === 'attack')
      );

      this.root.classList.add('open');
      this.startLoop();
    }

    close() {
      if (this.root) this.root.classList.remove('open');
      if (this.rafId) cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }

    startLoop() {
      if (this.rafId) cancelAnimationFrame(this.rafId);
      const tick = (now) => {
        if (!this.activeUnit || !this.root || !this.root.classList.contains('open')) return;
        const cycleMs = this.motionMode === 'attack' ? 1080 : (this.motionMode === 'run' ? 640 : 1500);
        const elapsed = (now - this.animStart) * this.speed;
        const pose = WolseV6.MotionEngine.evaluate12PhasePose(this.motionMode, elapsed / cycleMs);
        this.drawStageCanvas(pose);
        this.rafId = requestAnimationFrame(tick);
      };
      this.rafId = requestAnimationFrame(tick);
    }

    drawUnitOnCanvas(ctx, cw, ch, pose, styleMode, isPip) {
      const P = root.PixelEngine;
      const D = root.GAME_DATA;
      if (!P || !this.activeUnit) return;

      ctx.clearRect(0, 0, cw, ch);
      ctx.imageSmoothingEnabled = (styleMode === 'ARTWORK_HD');
      if (ctx.imageSmoothingEnabled) ctx.imageSmoothingQuality = 'high';

      if (!isPip) {
        const bgGrad = ctx.createRadialGradient(cw * 0.5, ch * 0.55, 12, cw * 0.5, ch * 0.55, cw * 0.6);
        bgGrad.addColorStop(0, '#1e2b4a');
        bgGrad.addColorStop(1, '#090d18');
        ctx.fillStyle = bgGrad;
        ctx.fillRect(0, 0, cw, ch);
        ctx.fillStyle = '#19233a';
        ctx.fillRect(0, ch - 28, cw, 28);
        ctx.fillStyle = 'rgba(0,0,0,0.45)';
        ctx.beginPath();
        ctx.ellipse(cw * 0.5 + pose.offX * 0.7, ch - 24, 30, 6, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      const u = this.activeUnit;
      const drawW = isPip ? cw * 0.86 : 136;
      const drawH = isPip ? ch * 0.86 : 136;
      const footX = cw * 0.5 + (isPip ? pose.offX * 0.18 : pose.offX * 0.9);
      const footY = isPip ? ch * 0.92 : (ch - 20 + pose.offY);

      if (u.kind === 'hero') {
        const sprA = P.getCombatHeroSprite ? P.getCombatHeroSprite(u.id, pose.keyFrame, styleMode) : P.getHeroSprite(u.id, pose.keyFrame, styleMode);
        const handSpr = P.getCombatHeroHandOverlay ? P.getCombatHeroHandOverlay(u.id, pose.keyFrame, styleMode) : null;
        const wSpr = P.getWeaponSprite(this.weaponTier, styleMode);
        const stSock = WolseV6.MotionEngine.getCombatSocket
          ? WolseV6.MotionEngine.getCombatSocket(u.id, pose, this.weaponTier)
          : { rx: pose.socket.rx, ry: pose.socket.ry, angle: pose.socket.angle, sizeMult: 1.0 };
        const wSz = (isPip ? drawW * 0.88 : drawW * 1.04) * (stSock.sizeMult || 1.0);

        ctx.save();
        ctx.translate(footX, footY);
        ctx.rotate(pose.tilt);
        ctx.scale(pose.scaleX, pose.scaleY);
        ctx.globalAlpha = 1.0;
        // Layer 1: Hero Body
        ctx.drawImage(sprA, -drawW * 0.5, -drawH, drawW, drawH);
        // Layer 2: Weapon seated inside right-hand palm
        ctx.save();
        ctx.translate(-drawW * 0.5 + drawW * stSock.rx, -drawH + drawH * stSock.ry);
        ctx.rotate(stSock.angle);
        ctx.drawImage(wSpr, -wSz * 0.2375, -wSz * 0.7625, wSz, wSz);
        ctx.restore();
        // Layer 3: Actual Clenched Fist/Gauntlet wrapped OVER weapon handle!
        if (handSpr) {
          ctx.drawImage(handSpr, -drawW * 0.5, -drawH, drawW, drawH);
        }
        ctx.restore();

        // 140° Multi-Layered Crescent Slash Arc!
        const wData = D ? (D.getWeaponData ? D.getWeaponData(this.weaponTier) : D.WEAPONS[Math.min(D.WEAPONS.length - 1, this.weaponTier)]) : { waveColor: '#38bdf8', aura: '#a855f7' };
        if (!isPip && pose.slashArcAlpha > 0.02) {
          ctx.save();
          ctx.translate(footX + 10, footY - drawH * 0.5);
          const sA = -1.62;
          const sweep = 2.45 * Math.min(1, pose.slashArcProgress * 1.12); // ~140 deg
          const eA = sA + sweep;
          ctx.lineCap = 'round';
          ctx.strokeStyle = wData.aura || wData.waveColor;
          ctx.globalAlpha = pose.slashArcAlpha * 0.42;
          ctx.lineWidth = 18;
          ctx.beginPath(); ctx.arc(0, 0, 56, sA, eA); ctx.stroke();
          ctx.strokeStyle = wData.waveColor;
          ctx.globalAlpha = pose.slashArcAlpha * 0.92;
          ctx.lineWidth = 10;
          ctx.beginPath(); ctx.arc(0, 0, 56, sA + 0.08, eA); ctx.stroke();
          ctx.strokeStyle = '#fef08a';
          ctx.globalAlpha = pose.slashArcAlpha * 0.72;
          ctx.lineWidth = 5;
          ctx.beginPath(); ctx.arc(0, 0, 48, sA + 0.25, eA - 0.05); ctx.stroke();
          ctx.strokeStyle = '#ffffff';
          ctx.globalAlpha = pose.slashArcAlpha;
          ctx.lineWidth = 3.2;
          ctx.beginPath(); ctx.arc(0, 0, 59, sA + 0.30, eA); ctx.stroke();
          ctx.restore();
        }
      } else {
        let spr;
        if (u.kind === 'companion') spr = P.getCompanionSprite(u.id, styleMode, u.evoStage);
        else if (u.kind === 'monster') spr = P.getMonsterSprite(u.id, !!u.isBoss, styleMode);
        else spr = P.getWeaponSprite(u.id, styleMode);

        ctx.save();
        ctx.translate(footX, footY);
        ctx.rotate(pose.tilt * 0.7);
        ctx.scale(pose.scaleX, pose.scaleY);
        ctx.drawImage(spr, -drawW * 0.5, -drawH, drawW, drawH);
        ctx.restore();
      }
    }

    drawStageCanvas(pose) {
      const mainCanvas = this.root.querySelector('[data-mp-canvas]');
      const pipCanvas = this.root.querySelector('[data-mp-pip-canvas]');
      const pipWrap = this.root.querySelector('[data-mp-pip-wrap]');
      const phaseEl = this.root.querySelector('[data-mp-phase]');

      if (mainCanvas) {
        this.drawUnitOnCanvas(mainCanvas.getContext('2d'), mainCanvas.width, mainCanvas.height, pose, this.viewStyle, false);
      }
      const pipPos = (WolseV6.gfx && WolseV6.gfx.pipPosition) || 'bottom-right';
      if (pipWrap && pipCanvas) {
        pipWrap.style.display = pipPos === 'hidden' ? 'none' : 'flex';
        pipWrap.classList.toggle('pip-left', pipPos === 'bottom-left');
        if (pipPos !== 'hidden') {
          this.drawUnitOnCanvas(pipCanvas.getContext('2d'), pipCanvas.width, pipCanvas.height, pose, 'RETRO_DOT', true);
        }
      }
      if (phaseEl) phaseEl.textContent = pose.label;
    }
  }

  /**
   * 카드 마우스 오버(Hover) 실시간 12페이즈 모션 컨트롤러 (메인 원화 + 미니 도트 PIP 동시 구동)
   */
  function attachCardHoverMotion(cardEl, mainCanvas, pipCanvas, unitSpec) {
    if (!cardEl || !mainCanvas) return;
    let hoverRaf = null;
    const startAt = performance.now();

    const drawStatic = () => {
      const pose = WolseV6.MotionEngine.evaluate12PhasePose('idle', 0);
      const mode = (WolseV6.gfx && WolseV6.gfx.mode) || 'ARTWORK_HD';
      const P = root.PixelEngine;
      if (!P) return;
      let mainSpr, dotSpr;
      if (unitSpec.kind === 'hero') {
        mainSpr = P.getHeroSprite(unitSpec.id, 0, mode);
        dotSpr = P.getHeroSprite(unitSpec.id, 0, 'RETRO_DOT');
      } else if (unitSpec.kind === 'companion') {
        mainSpr = P.getCompanionSprite(unitSpec.id, mode, unitSpec.evoStage);
        dotSpr = P.getCompanionSprite(unitSpec.id, 'RETRO_DOT', unitSpec.evoStage);
      } else if (unitSpec.kind === 'monster') {
        mainSpr = P.getMonsterSprite(unitSpec.id, !!unitSpec.isBoss, mode);
        dotSpr = P.getMonsterSprite(unitSpec.id, !!unitSpec.isBoss, 'RETRO_DOT');
      } else {
        mainSpr = P.getWeaponSprite(unitSpec.id, mode);
        dotSpr = P.getWeaponSprite(unitSpec.id, 'RETRO_DOT');
      }
      P.paintToCanvas(mainCanvas, mainSpr, mode);
      if (pipCanvas) P.paintToCanvas(pipCanvas, dotSpr, 'RETRO_DOT');
      mainCanvas.style.transform = 'none';
      if (pipCanvas) pipCanvas.style.transform = 'none';
    };

    drawStatic();

    cardEl.addEventListener('mouseenter', () => {
      if (hoverRaf) cancelAnimationFrame(hoverRaf);
      const loop = (now) => {
        const pose = WolseV6.MotionEngine.evaluate12PhasePose('attack', (now - startAt) / 1050);
        const mode = (WolseV6.gfx && WolseV6.gfx.mode) || 'ARTWORK_HD';
        const P = root.PixelEngine;
        if (P && unitSpec.kind === 'hero') {
          P.paintToCanvas(mainCanvas, P.getHeroSprite(unitSpec.id, pose.keyFrame, mode), mode);
          if (pipCanvas) P.paintToCanvas(pipCanvas, P.getHeroSprite(unitSpec.id, pose.keyFrame, 'RETRO_DOT'), 'RETRO_DOT');
        }
        mainCanvas.style.transform = `translate(${pose.offX * 0.22}px, ${pose.offY * 0.35}px) scale(${pose.scaleX}, ${pose.scaleY})`;
        if (pipCanvas) pipCanvas.style.transform = `scale(${pose.scaleX}, ${pose.scaleY})`;
        hoverRaf = requestAnimationFrame(loop);
      };
      hoverRaf = requestAnimationFrame(loop);
    });

    cardEl.addEventListener('mouseleave', () => {
      if (hoverRaf) cancelAnimationFrame(hoverRaf);
      hoverRaf = null;
      drawStatic();
    });
  }

  WolseV6.GraphicsManagerV6 = GraphicsManagerV6;
  WolseV6.CharacterActionPlayerModal = CharacterActionPlayerModal;
  WolseV6.attachCardHoverMotion = attachCardHoverMotion;
})(typeof window !== 'undefined' ? window : globalThis);
