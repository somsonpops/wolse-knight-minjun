/**
 * 월세기사 김민준 V6.0 — 마스터 밸런스 & 콘텐츠 데이터 (로컬 file:/// 및 Capacitor 완벽 호환)
 */
(function (root) {
  const GAME_DATA = {
    HERO_NAMES: [
      '김민준 (28·월세전사)',
      '이서준 (29·청약난민)',
      '박도현 (27·동탄임장러)',
      '최지훈 (30·판교야근러)',
      '정우진 (31·마통성기사)'
    ],
    HERO_STAGES_META: [
      { stage: 1, skin: 0, name: '1단계: 노량진·쪽방 골판지 생존갑', desc: '빨간 고무대야 투구 + 청테이프 신라면박스 흉갑 + 뽁뽁이 망토 + 삼선슬리퍼' },
      { stage: 2, skin: 1, name: '2단계: 미아동 반지하 배달·냄비갑', desc: '민트 배달헬멧 & 보온배달통 + 찌그러진 양은 냄비뚜껑 견갑 + 방한조끼' },
      { stage: 3, skin: 2, name: '3단계: 빌라전세 확정일자 등기갑', desc: '빨간 인감 확정일자 등기부 부적갑옷 + 알루미늄 방범창 방패 + 분말소화기' },
      { stage: 4, skin: 3, name: '4단계: 동탄 역세권 국평 임장패딩갑', desc: '차콜 블록퀼팅 경량패딩 + 청사진 도면통 + 줄자·레이저 거리측정 건틀릿' },
      { stage: 5, skin: 4, name: '5단계: 판교 밸리 스톡옵션 마도갑', desc: 'RGB 기계식 키보드 흉갑 + 듀얼팬 GPU 견갑 + 홀로그램 코드 망토' },
      { stage: 6, skin: 5, name: '6단계: 분당 선도지구 재건축 조합장갑', desc: '황금 안전모 + 미니 타워크레인 지브 견갑 + 재건축조합장 금장완장' },
      { stage: 7, skin: 6, name: '7단계: 강남 테헤란로 금고집행관갑', desc: '황금 은행 금고다이얼 코어 흉갑 + 테헤란로 마천루 견갑 + 골드바 탄띠' },
      { stage: 8, skin: 7, name: '8단계: 반포 스카이브릿지 대성주갑', desc: '한강 사장교 주탑·스카이브릿지 견갑 + 다이아 스마트키 흉갑 + 진홍 망토' }
    ],
    HERO_HAND_SOCKETS: [
      { rx: 0.751, ry: 0.362, angle:  0.28 },
      { rx: 0.745, ry: 0.376, angle:  0.36 },
      { rx: 0.341, ry: 0.189, angle: -1.26 },
      { rx: 0.816, ry: 0.558, angle:  0.82 }
    ],
    NORMAL_MONSTER_SPRITE_IDS: [12, 13, 2, 14, 6, 7, 8, 9, 17, 16, 0, 3],
    BOSS_MONSTER_SPRITE_IDS: [15, 5, 10, 11],
    // true = raw sprite faces RIGHT, so flip horizontally to face LEFT toward Hero!
    MONSTER_FLIP_X: [false, true, false, true, false, false, true, false, false, true, false, false, false, false, false, false, false, false],
    // Relative visual scale multipliers per monster sprite id (0..17) for balanced proportions vs Hero
    MONSTER_SCALE_BY_ID: [1.0, 0.96, 1.04, 1.22, 1.08, 1.05, 1.02, 1.20, 1.08, 1.06, 1.05, 1.08, 0.98, 0.96, 1.22, 1.10, 1.14, 1.00],
    // Map companion roster index (0..9) -> matching artwork sprite id (0..9)
    COMPANION_SPRITE_IDS: [5, 0, 1, 6, 2, 7, 3, 8, 9, 4],
    // true = raw companion sprite (0..9) faces LEFT, so flip horizontally to face RIGHT toward enemies!
    COMPANION_FLIP_X: [false, false, false, false, true, false, false, true, false, true],
    SOCIAL_RANKS: [
      { id: 0,  title: '📦 노량진 고시원 총무',       skin: 0, laborEff: 1.00,  basePromoteCost: 400 },
      { id: 1,  title: '🏚️ 창신동 쪽방 월세러',       skin: 0, laborEff: 0.92,  basePromoteCost: 2600 },
      { id: 2,  title: '🛵 미아동 반지하 배달원',     skin: 1, laborEff: 0.80,  basePromoteCost: 20000 },
      { id: 3,  title: '🧱 다가구 옥탑방 자취러',     skin: 1, laborEff: 0.68,  basePromoteCost: 180000, ceiling: { name: '제1유리천장: 제1금융 전세대출 심사', baseRate: 35, jump: 1.04 } },
      { id: 4,  title: '📜 화곡동 빌라전세 수호자',   skin: 2, laborEff: 0.55,  basePromoteCost: 1900000 },
      { id: 5,  title: '🏢 구축 나홀로아파트 세입자', skin: 2, laborEff: 0.42,  basePromoteCost: 24000000 },
      { id: 6,  title: '🚇 수도권 외곽 오피스텔러',   skin: 3, laborEff: 0.30,  basePromoteCost: 350000000, ceiling: { name: '제2유리천장: 스트레스 DSR 40% 규제', baseRate: 20, jump: 1.05 } },
      { id: 7,  title: '📐 동탄 역세권 국평 임장러',  skin: 3, laborEff: 0.22,  basePromoteCost: 6000000000 },
      { id: 8,  title: '🌊 광교 호수뷰 주상복합주',   skin: 4, laborEff: 0.15,  basePromoteCost: 120000000000 },
      { id: 9,  title: '⌨️ 판교 밸리 스톡옵션 마도사',skin: 4, laborEff: 0.10,  basePromoteCost: 2800000000000, ceiling: { name: '제3유리천장: 청약 가점 84점 만점 벽', baseRate: 11, jump: 1.06 } },
      { id: 10, title: '🏗️ 분당 선도지구 재건축대의원',skin: 5, laborEff: 0.06,  basePromoteCost: 80000000000000 },
      { id: 11, title: '🦺 분당 재건축 조합장',       skin: 5, laborEff: 0.04,  basePromoteCost: 2600000000000000 },
      { id: 12, title: '🏛️ 과천 준강남 대단지 지주',  skin: 6, laborEff: 0.025, basePromoteCost: 1.0e17, ceiling: { name: '제4유리천장: 강남 토지거래허가 & 자금소명', baseRate: 4.5, jump: 1.07 } },
      { id: 13, title: '🏦 강남 테헤란로 금고집행관', skin: 6, laborEff: 0.015, basePromoteCost: 4.5e18 },
      { id: 14, title: '💎 압구정 현대 재건축 원주민',skin: 7, laborEff: 0.010, basePromoteCost: 2.4e20 },
      { id: 15, title: '👑 반포 한강뷰 펜트하우스 성주',skin: 7, laborEff: 0.008, basePromoteCost: 1.6e22, ceiling: { name: '제5유리천장: 반포 종부세 & 가문 심사', baseRate: 2.5, jump: 1.07 } },
      { id: 16, title: '🌉 한남더힐 프라이빗 영주',    skin: 7, laborEff: 0.007, basePromoteCost: 1.2e24 },
      { id: 17, title: '🏙️ 잠실 시그니엘 스카이 제왕',  skin: 7, laborEff: 0.006, basePromoteCost: 1.0e26 },
      { id: 18, title: '💎 청담동 올현금 빌딩 황제',    skin: 7, laborEff: 0.005, basePromoteCost: 1.0e28, ceiling: { name: '제6유리천장: 초고액 자산가 글로벌 세무심사', baseRate: 2.0, jump: 1.07 } },
      { id: 19, title: '🏦 여의도 금융제국 총재',       skin: 7, laborEff: 0.005, basePromoteCost: 1.2e30 },
      { id: 20, title: '🌆 강남 3구 통합 대공작',       skin: 7, laborEff: 0.004, basePromoteCost: 1.8e32 },
      { id: 21, title: '🚀 대한민국 신도시 창조주',     skin: 7, laborEff: 0.004, basePromoteCost: 3.0e34, ceiling: { name: '제7유리천장: 국토부 신도시 지정권 심사', baseRate: 1.6, jump: 1.08 } },
      { id: 22, title: '🌏 아시아 스카이라인 대제',     skin: 7, laborEff: 0.003, basePromoteCost: 6.0e36 },
      { id: 23, title: '☀️ 한강 영구등기 절대황제',     skin: 7, laborEff: 0.003, basePromoteCost: 1.5e39, ceiling: { name: '제8유리천장: 글로벌 금융 패권 심사', baseRate: 2.2, jump: 1.07 } },
      { id: 24, title: '🗽 월스트리트 금융 황제',       skin: 7, laborEff: 0.003, basePromoteCost: 4.0e41 },
      { id: 25, title: '🌴 두바이 오일머니 술탄',       skin: 7, laborEff: 0.003, basePromoteCost: 1.2e44 },
      { id: 26, title: '🌍 지구 연방 통합 대지주',      skin: 7, laborEff: 0.003, basePromoteCost: 4.0e46, ceiling: { name: '제9유리천장: 지구 궤도 우주청 인허가', baseRate: 2.0, jump: 1.07 } },
      { id: 27, title: '🛰️ 지구 저궤도 정거장 성주',    skin: 7, laborEff: 0.002, basePromoteCost: 1.5e49 },
      { id: 28, title: '🌕 달 궤도 한강뷰 돔 총독',     skin: 7, laborEff: 0.002, basePromoteCost: 6.0e51 },
      { id: 29, title: '🔴 화성 테라포밍 개척왕',       skin: 7, laborEff: 0.002, basePromoteCost: 2.5e54, ceiling: { name: '제10유리천장: 태양계 행성 등기권 심사', baseRate: 1.8, jump: 1.07 } },
      { id: 30, title: '🪐 토성 링 프라이빗 대공',      skin: 7, laborEff: 0.002, basePromoteCost: 1.2e57 },
      { id: 31, title: '☀️ 태양계 다이슨스피어 군주',   skin: 7, laborEff: 0.002, basePromoteCost: 6.0e59 },
      { id: 32, title: '🌌 은하수 성간 제국 황제',      skin: 7, laborEff: 0.002, basePromoteCost: 3.5e62, ceiling: { name: '제11유리천장: 은하단 초신성 용적률 심사', baseRate: 1.6, jump: 1.08 } },
      { id: 33, title: '🌀 안드로메다 은하단 소유주',   skin: 7, laborEff: 0.002, basePromoteCost: 2.2e65 },
      { id: 34, title: '⏳ 시공간 초월 부동산 신',      skin: 7, laborEff: 0.002, basePromoteCost: 1.5e68 },
      { id: 35, title: '✨ 멀티버스 절대창세 대황제',   skin: 7, laborEff: 0.002, basePromoteCost: 1.2e71, ceiling: { name: '초월관문: 제1차원 멀티버스 창세 심사', baseRate: 1.5, jump: 1.08 } }
    ],
    ARMOR_SLOTS: [
      { slot: 'helm', label: '투구', tiers: ['빨간 플라스틱 고무대야','신문지 접은 삼각모','당근 무료나눔 자전거헬멧','민트 배달라이더 풀페이스','청테이프 보강 공사장 안전모','확정일자 부적 두건','동탄 임장용 자외선 썬캡','법원 경매장 야구모자','판교 블루라이트 차단안경','RGB 게이밍 헤드셋 투구','분당 재건축 황금안전모','조합장 금장 지휘관모','강남 프라이빗 금고투구','테헤란로 스카이라인 티아라','압구정 로열 다이아크라운','반포 한강대교 주탑 성주관'] },
      { slot: 'shoulder', label: '견갑', tiers: ['찌그러진 양은 냄비뚜껑','계란판 방음 어깨패드','쿠팡 골판지 박스견갑','배달 조끼 야광 반사패드','방범창 알루미늄 격자견갑','공인중개사 직인 철갑패드','신도시 모델하우스 모형견갑','측량 삼각대 강철견갑','듀얼팬 RTX 그래픽카드 견갑','수랭쿨러 라디에이터 견갑','미니 타워크레인 지브 견갑','H빔 철골 트러스 견갑','강남 유리 마천루 빌딩숲 견갑','골드바 적층 금괴견갑','한강 현수교 케이블 주탑견갑','반포 스카이브릿지 랜드마크 견갑'] },
      { slot: 'chest', label: '흉갑', tiers: ['신라면 박스 청테이프 흉갑','세탁소 비닐 뽁뽁이 조끼','편의점 야간알바 조끼','민트 보온 배달조끼','빨간 인감 확정일자 등기갑옷','전세보증보험 증권 판금갑','차콜 블록퀼팅 임장 경량패딩','대장주 구스다운 롱패딩','RGB 기계식 키보드 흉갑','판교 서버랙 티타늄 아머','재건축 용적률 500% 철근흉갑','시공사 하이엔드 브랜드갑주','황금 은행 금고다이얼 흉갑','토지거래허가 인감 성기사갑','프라이빗 뱅킹 블랙카본 예복','반포 다이아 스마트키 대성주갑'] },
      { slot: 'glove', label: '완장·장갑', tiers: ['빨간 코팅 목장갑','설거지 고무장갑','배달 방한 핸들토시','청테이프 감은 가죽장갑','붉은 인주 법무사 토시','방범창 용접 철장갑','노란 5m 철제 줄자 건틀릿','빨간 레이저 거리측정 건틀릿','판교 손목터널 보호대','핫식스 카페인 주입 건틀릿','붉은 재건축 조합장 금장완장','타워크레인 조종 유압건틀릿','자금조달계획서 결재장갑','제1금융 VIP 백금커프스','한남 프라이빗 옥새 반지장갑','한강뷰 절대등기 마스터건틀릿'] },
      { slot: 'boots', label: '신발·기동', tiers: ['청테이프 감은 삼선슬리퍼','밑창 닳은 캔버스화','배달 오토바이 방수부츠','계단배달 에어쿠션 런닝화','빌라 언덕길 등산화','공인중개사 발품 컴포트화','신도시 3만보 임장 트레킹화','GTX 역세권 초고속 부츠','판교 자율출근 크록스','네온 호버 전동킥보드 부츠','재건축 현장 안전 철심워커','분당 탄천 조깅 카본슈즈','강남 발렛파킹 로퍼','청담 명품 스틸레토 그리브','회장님 리무진 의전부츠','한강 수상요트 플로팅 각반'] },
      { slot: 'sub', label: '보조·등기', tiers: ['동전 가득 돼지저금통','당근 온도 99도 배지','만땅 충전 보조배터리','배달 단말기 카드리더','가정용 빨간 분말소화기','확정일자 찍힌 임대차계약서','임장용 전문가 쌍안경','아파트 로열층 배치도','벤티 사이즈 아이스아메리카노','판교 스톡옵션 전자계약서','조합원 입주권 황금딱지','추가분담금 면제 확약서','스위스 비밀금고 골드바','무융자 깨끗한 등기권리증','반포 펜트하우스 마스터키','대한민국 부동산 절대옥새'] }
    ],
    ARMOR_RARITIES: [
      { id: 'D',   name: '중고',     mult: 1.00, weight: 38.0 },
      { id: 'C',   name: '보급',     mult: 1.35, weight: 28.0 },
      { id: 'B',   name: '급매',     mult: 1.85, weight: 17.5 },
      { id: 'A',   name: '역세권',   mult: 2.60, weight: 9.5 },
      { id: 'S',   name: '로열층',   mult: 3.80, weight: 4.5 },
      { id: 'SSS', name: '대장주',   mult: 5.80, weight: 2.0 },
      { id: 'EX',  name: '초월등기', mult: 9.50, weight: 0.5 }
    ],
    ARMOR_PREFIXES: [
      { tag: '[남향집]',       mult: 1.00, weight: 15 },
      { tag: '[풀옵션]',       mult: 1.00, weight: 15 },
      { tag: '[올수리]',       mult: 1.00, weight: 14 },
      { tag: '[숲세권]',       mult: 1.05, weight: 14 },
      { tag: '[초품아]',       mult: 1.20, weight: 9 },
      { tag: '[역세권]',       mult: 1.20, weight: 9 },
      { tag: '[급매물]',       mult: 1.25, weight: 8 },
      { tag: '[더블역세]',     mult: 1.45, weight: 5 },
      { tag: '[선도지구]',     mult: 1.48, weight: 4 },
      { tag: '[비과세]',       mult: 1.52, weight: 4 },
      { tag: '[★한강영구뷰]',   mult: 1.75, weight: 1.3 },
      { tag: '[★무융자올현금]', mult: 1.85, weight: 1.0 },
      { tag: '[★용적률1000%]',  mult: 2.00, weight: 0.7 }
    ],
    WEAPONS: [
      { id: 0,  name: '당근 무료나눔 과도',          baseAtk: 20,            waveCount: 1, waveColor: '#cbd5e1', aura: '#64748b', bladeP: '#e2e8f0', hiltP: '#fb923c', sfx: 'swing_light' },
      { id: 1,  name: '을지로 철근 대검',            baseAtk: 61,            waveCount: 1, waveColor: '#94a3b8', aura: '#94a3b8', bladeP: '#94a3b8', hiltP: '#78350f', sfx: 'swing_heavy' },
      { id: 2,  name: '공인중개사 인감 보검',        baseAtk: 186,           waveCount: 1, waveColor: '#fb7185', aura: '#f43f5e', bladeP: '#fecdd3', hiltP: '#e11d48', sfx: 'swing_light' },
      { id: 3,  name: 'HUG 전세수호 성검',           baseAtk: 567,           waveCount: 2, waveColor: '#38bdf8', aura: '#0ea5e9', bladeP: '#bae6fd', hiltP: '#0284c7', sfx: 'swing_light' },
      { id: 4,  name: '마통 풀대출 혈염검',          baseAtk: 1730,          waveCount: 2, waveColor: '#ef4444', aura: '#dc2626', bladeP: '#fca5a5', hiltP: '#991b1b', sfx: 'swing_heavy' },
      { id: 5,  name: '1순위 청약당첨 황금검',       baseAtk: 5280,          waveCount: 2, waveColor: '#facc15', aura: '#eab308', bladeP: '#fef08a', hiltP: '#ca8a04', sfx: 'swing_heavy' },
      { id: 6,  name: 'GTX 급행 뇌전참마도',         baseAtk: 16100,         waveCount: 3, waveColor: '#22d3ee', aura: '#06b6d4', bladeP: '#a5f3fc', hiltP: '#1d4ed8', sfx: 'swing_laser' },
      { id: 7,  name: '분당 재건축 파쇄마검',        baseAtk: 49100,         waveCount: 3, waveColor: '#c084fc', aura: '#9333ea', bladeP: '#d8b4fe', hiltP: '#581c87', sfx: 'swing_heavy' },
      { id: 8,  name: '판교 스톡옵션 광선검',        baseAtk: 150000,        waveCount: 3, waveColor: '#34d399', aura: '#10b981', bladeP: '#6ee7b7', hiltP: '#0f172a', sfx: 'swing_laser' },
      { id: 9,  name: '강남 불패의 제왕검',          baseAtk: 457000,        waveCount: 4, waveColor: '#fbbf24', aura: '#f59e0b', bladeP: '#fde68a', hiltP: '#7c2d12', sfx: 'swing_heavy' },
      { id: 10, name: '진·명품 집행검 [단죄]',       baseAtk: 1390000,       waveCount: 4, waveColor: '#e879f9', aura: '#d946ef', bladeP: '#f5d0fe', hiltP: '#f59e0b', sfx: 'swing_laser' },
      { id: 11, name: '반포 한강뷰 천상절단기',      baseAtk: 4250000,       waveCount: 4, waveColor: '#67e8f9', aura: '#f43f5e', bladeP: '#ffffff', hiltP: '#ffd166', sfx: 'swing_laser' },
      { id: 12, name: '세무조사 방어 주판단두검',    baseAtk: 13000000,      waveCount: 4, waveColor: '#f87171', aura: '#b91c1c', bladeP: '#fecaca', hiltP: '#b45309', sfx: 'swing_heavy' },
      { id: 13, name: '한강대교 강철케이블 채찍검',  baseAtk: 39600000,      waveCount: 5, waveColor: '#93c5fd', aura: '#2563eb', bladeP: '#dbeafe', hiltP: '#475569', sfx: 'swing_light' },
      { id: 14, name: '용적률 500% 타워크레인 대검', baseAtk: 121000000,     waveCount: 5, waveColor: '#fde047', aura: '#d97706', bladeP: '#fef08a', hiltP: '#334155', sfx: 'swing_heavy' },
      { id: 15, name: '한국은행 기준금리 빙결검',    baseAtk: 368000000,     waveCount: 5, waveColor: '#7dd3fc', aura: '#0284c7', bladeP: '#e0f2fe', hiltP: '#1e3a8a', sfx: 'swing_laser' },
      { id: 16, name: '판교 유니콘 RGB 체인소드',    baseAtk: 1120000000,    waveCount: 5, waveColor: '#4ade80', aura: '#a855f7', bladeP: '#bbf7d0', hiltP: '#312e81', sfx: 'swing_laser' },
      { id: 17, name: '한남 프라이빗 흑요석 대검',   baseAtk: 3420000000,    waveCount: 6, waveColor: '#fbbf24', aura: '#1e293b', bladeP: '#475569', hiltP: '#f59e0b', sfx: 'swing_heavy' },
      { id: 18, name: '알고리즘 급등차트 뇌전세검',  baseAtk: 10400000000,   waveCount: 6, waveColor: '#34d399', aura: '#059669', bladeP: '#a7f3d0', hiltP: '#064e3b', sfx: 'swing_laser' },
      { id: 19, name: '그린벨트 해제 황금측량검',    baseAtk: 31800000000,   waveCount: 6, waveColor: '#fcd34d', aura: '#ea580c', bladeP: '#fef3c7', hiltP: '#9a3412', sfx: 'swing_heavy' },
      { id: 20, name: '제1금융 VIP 마스터키 성검',   baseAtk: 97000000000,   waveCount: 6, waveColor: '#fde68a', aura: '#eab308', bladeP: '#fef08a', hiltP: '#854d0e', sfx: 'swing_laser' },
      { id: 21, name: '초고층 마천루 스파이어 창검', baseAtk: 296000000000,  waveCount: 7, waveColor: '#60a5fa', aura: '#3b82f6', bladeP: '#dbeafe', hiltP: '#1d4ed8', sfx: 'swing_heavy' },
      { id: 22, name: '유리천장 분쇄 파편뇌전검',    baseAtk: 903000000000,  waveCount: 7, waveColor: '#67e8f9', aura: '#c084fc', bladeP: '#cffafe', hiltP: '#6b21a8', sfx: 'swing_laser' },
      { id: 23, name: '한강 스카이라인 절대집행검',  baseAtk: 2750000000000,   waveCount: 8,  waveColor: '#ffd166', aura: '#f43f5e', bladeP: '#ffffff', hiltP: '#e11d48', sfx: 'swing_laser' },
      { id: 24, name: '월스트리트 자유의 여신 대검', baseAtk: 8.5e12,          waveCount: 8,  waveColor: '#34d399', aura: '#10b981', bladeP: '#a7f3d0', hiltP: '#d97706', sfx: 'swing_heavy' },
      { id: 25, name: '두바이 부르즈 사파이어 태양검',baseAtk: 2.6e13,         waveCount: 8,  waveColor: '#22d3ee', aura: '#f59e0b', bladeP: '#fef08a', hiltP: '#b45309', sfx: 'swing_laser' },
      { id: 26, name: '지구 궤도 펄사 플라즈마검',   baseAtk: 8.0e13,          waveCount: 9,  waveColor: '#38bdf8', aura: '#0284c7', bladeP: '#e0f2fe', hiltP: '#475569', sfx: 'swing_laser' },
      { id: 27, name: '달 궤도 한강뷰 월광대검',     baseAtk: 2.5e14,          waveCount: 9,  waveColor: '#93c5fd', aura: '#6366f1', bladeP: '#dbeafe', hiltP: '#cbd5e1', sfx: 'swing_heavy' },
      { id: 28, name: '토성 링 중력파 참마도',       baseAtk: 7.8e14,          waveCount: 9,  waveColor: '#c084fc', aura: '#eab308', bladeP: '#f3e8ff', hiltP: '#a855f7', sfx: 'swing_heavy' },
      { id: 29, name: '은하수 다이슨스피어 성검',    baseAtk: 2.4e15,          waveCount: 10, waveColor: '#fde047', aura: '#8b5cf6', bladeP: '#fef9c3', hiltP: '#6d28d9', sfx: 'swing_laser' },
      { id: 30, name: '블랙홀 사건의 지평선 단죄검', baseAtk: 7.5e15,          waveCount: 10, waveColor: '#f43f5e', aura: '#9333ea', bladeP: '#fda4af', hiltP: '#1e1b4b', sfx: 'swing_laser' },
      { id: 31, name: '멀티버스 절대등기 창세집행검',baseAtk: 2.4e16,          waveCount: 10, waveColor: '#fef08a', aura: '#ec4899', bladeP: '#ffffff', hiltP: '#ffd166', sfx: 'swing_laser' }
    ],
    MONSTERS: [
      '월세독촉 고블린', '관리비 영수증 슬라임', '금리인상 망령 임프', '전세사기 이중계약 오우거',
      '허위매물 카멜레온', '층간소음 발망치 골렘', '보이스피싱 도플갱어', '떴다방 분양전단지 하피',
      '깡통전세 미믹', '체납고지서 가고일', '기획부동산 나가', '추가분담금 키메라'
    ],
    BOSSES: [
      '투기과열 레드드래곤', '종부세 아크데몬', 'DSR 유리장벽 철인가디언', '심연의 세무 리바이어던'
    ],
    ELITE_PREFIXES: ['', '', '[역전세] ', '[변동금리] ', '[투기과열] ', '[경매넘어간] ', '[압류딱지] ', '[초과이익환수] '],
    MARKET_CYCLES: [
      { id: 'normal',   label: '📊 관망 보합장',                 cls: '',      cashM: 1.0, stoneM: 1.0, costM: 1.00, anvilAdd: 0,  boxM: 1.0, dur: 45 },
      { id: 'gtx_boom', label: '🔥 GTX 조기개통 급등장(×2.4)',   cls: 'boom',  cashM: 2.4, stoneM: 2.2, costM: 1.00, anvilAdd: 0,  boxM: 1.2, dur: 38 },
      { id: 'rate_cut', label: '🧊 급매 폭락 바겐세일(-35%)',    cls: 'crash', cashM: 0.9, stoneM: 1.0, costM: 0.65, anvilAdd: 0,  boxM: 1.0, dur: 35 },
      { id: 'rally',    label: '⚡ 규제완화 모루·심사 랠리',     cls: 'rally', cashM: 1.4, stoneM: 1.5, costM: 0.90, anvilAdd: 12, boxM: 1.3, dur: 35 },
      { id: 'rocket',   label: '📦 새벽배송 물류대폭발(택배2배)',cls: 'boom',  cashM: 1.2, stoneM: 1.2, costM: 1.00, anvilAdd: 0,  boxM: 2.2, dur: 36 }
    ],
    REAL_ESTATES: [
      { id: 're_1',  name: '미아동 원룸 보증금 증액',       unlockStage: 1,   baseCost: 150,    costMult: 1.18, cashPerSec: 24,     stonePerSec: 0.14, desc: '월세를 아껴 종잣돈과 기초 강화석을 모읍니다.', icon: 'house1' },
      { id: 're_2',  name: '구로 역세권 꼬마오피스텔',      unlockStage: 9,   baseCost: 3500,   costMult: 1.19, cashPerSec: 300,    stonePerSec: 0.40, desc: '직장인 월세 수요 탄탄! 안정적 초기 현금원.', icon: 'office' },
      { id: 're_3',  name: '동탄 GTX 역세권 갭투자',        unlockStage: 20,  baseCost: 95000,  costMult: 1.20, cashPerSec: 4800,   stonePerSec: 1.15, desc: '급행열차 호재! 중급 강화석 라인 가동.', icon: 'apt' },
      { id: 're_4',  name: '성수동 연무장길 팝업상가',      unlockStage: 35,  baseCost: 3.2e6,  costMult: 1.21, cashPerSec: 9.5e4,  stonePerSec: 3.40, desc: '주말마다 줄 서는 핫플 임대수익 폭발.', icon: 'shop' },
      { id: 're_5',  name: '광교 호수공원 주상복합',        unlockStage: 54,  baseCost: 1.5e8,  costMult: 1.22, cashPerSec: 2.3e6,  stonePerSec: 10.2, desc: '신도시 대장주 등극! 복리 자산이 가속됩니다.', icon: 'apt' },
      { id: 're_6',  name: '판교 테크노밸리 IT타워',        unlockStage: 78,  baseCost: 9.0e9,  costMult: 1.23, cashPerSec: 7.2e7,  stonePerSec: 31.0, desc: '레벨당 자동 모루 망치질 속도 +6% 영구 가속!', icon: 'tower' },
      { id: 're_7',  name: '분당 선도지구 재건축 지분',     unlockStage: 106, baseCost: 7.5e11, costMult: 1.24, cashPerSec: 3.0e9,  stonePerSec: 96.0, desc: '용적률 상향! 자본소득이 근로소득을 압도합니다.', icon: 'apt' },
      { id: 're_8',  name: '강남 테헤란로 코너 메디컬빌딩', unlockStage: 140, baseCost: 8.5e13, costMult: 1.25, cashPerSec: 1.6e11, stonePerSec: 300,  desc: '공실률 0%! 레벨당 외형 신용점수 +15 영구 상승.', icon: 'tower' },
      { id: 're_9',  name: '한남동 프라이빗 단독주택단지',  unlockStage: 180, baseCost: 1.4e16, costMult: 1.26, cashPerSec: 1.2e13, stonePerSec: 950,  desc: '대한민국 상위 0.01% 부촌. 모든 용병 화력 증폭!', icon: 'penthouse' },
      { id: 're_10', name: '반포 한강뷰 스카이브릿지 펜트', unlockStage: 225, baseCost: 3.5e18, costMult: 1.28, cashPerSec: 1.3e15, stonePerSec: 3100,   desc: '대한민국 최종 종착지! 레벨당 최종 공격력 +15%!', icon: 'penthouse' },
      { id: 're_11', name: '🗽 뉴욕 맨해튼 센트럴파크 펜트', unlockStage: 260, baseCost: 8.0e21, costMult: 1.29, cashPerSec: 2.0e17, stonePerSec: 14000,  desc: '세계 금융의 심장 입성! 글로벌 달러 월세 수익 폭증!', icon: 'tower' },
      { id: 're_12', name: '🌴 두바이 팜 주메이라 골드섬',  unlockStage: 360, baseCost: 4.5e25, costMult: 1.30, cashPerSec: 6.5e19, stonePerSec: 65000,  desc: '오일머니 황금 랜드마크! 레벨당 강화석 채굴 +12%!', icon: 'penthouse' },
      { id: 're_13', name: '🌕 달 궤도 한강뷰 돔 신도시',    unlockStage: 480, baseCost: 3.0e29, costMult: 1.31, cashPerSec: 3.0e22, stonePerSec: 320000, desc: '지구가 내려다보이는 달 앞마당! 우주 월세 개척!', icon: 'apt' },
      { id: 're_14', name: '🌌 은하수 다이슨스피어 시타델',  unlockStage: 650, baseCost: 2.5e34, costMult: 1.32, cashPerSec: 2.0e25, stonePerSec: 1.8e6,  desc: '전 우주 부동산 정복! 레벨당 최종 공격력 +25%!', icon: 'penthouse' }
    ],
    COMPANIONS: [
      { id: 'al_1',  name: '당근 동네 택배 심부름꾼',     baseCost: 220,    costMult: 1.21, dpsRatio: 0.18, color: '#fb923c', projColor: '#fed7aa', desc: '보급상자 드랍 확률 +1.5%/Lv · 택배 투척' },
      { id: 'al_2',  name: '배달 오토바이 라이더',        baseCost: 1800,   costMult: 1.22, dpsRatio: 0.28, color: '#2dd4bf', projColor: '#5eead4', desc: '터치 시 배달 특별수당 증폭 + 민트 광선 사격' },
      { id: 'al_3',  name: '신도시 떴다방 여사님',        baseCost: 16000,  costMult: 1.23, dpsRatio: 0.42, color: '#f472b6', projColor: '#fbcfe8', desc: '급매물 스나이핑! 전체 월세 현금수익 +7%/Lv' },
      { id: 'al_4',  name: '고층 이삿짐 사다리차 기사',   baseCost: 160000, costMult: 1.24, dpsRatio: 0.60, color: '#eab308', projColor: '#fef08a', desc: '유압 사다리포 발사 + 보스 추가 피해 +10%/Lv' },
      { id: 'al_5',  name: '법무사 등기 마법사',          baseCost: 1.8e6,  costMult: 1.25, dpsRatio: 0.82, color: '#60a5fa', projColor: '#93c5fd', desc: '인감도장 마법탄 + 초당 강화석 생산 +6%/Lv' },
      { id: 'al_6',  name: '성수 인테리어 목수 성기사',   baseCost: 2.4e7,  costMult: 1.26, dpsRatio: 1.10, color: '#d97706', projColor: '#fde68a', desc: '타카 석궁 연사 + 갑주 장착 공격력 +9%/Lv' },
      { id: 'al_7',  name: '판교 풀스택 연금술사',        baseCost: 3.8e8,  costMult: 1.27, dpsRatio: 1.45, color: '#a78bfa', projColor: '#ddd6fe', desc: '자동화 코드 폭격 + 치명타 확률 +1.2%/Lv' },
      { id: 'al_8',  name: '대치동 일타강사 전술가',      baseCost: 7.5e9,  costMult: 1.28, dpsRatio: 1.90, color: '#38bdf8', projColor: '#bae6fd', desc: '학군 프리미엄! 치명타 피해량 +20%/Lv' },
      { id: 'al_9',  name: '국세청 출신 절세 네크로맨서', baseCost: 1.8e11, costMult: 1.29, dpsRatio: 2.50, color: '#94a3b8', projColor: '#fde047', desc: '유리천장 호가 도망 억제 & 신용점수 +12/Lv' },
      { id: 'al_10', name: '한강뷰 프라이빗 뱅커(PB)',    baseCost: 5.5e12, costMult: 1.30, dpsRatio: 3.40, color: '#fbbf24', projColor: '#ffffff', desc: '골드바 탄막 폭격 + 김민준 최종 공격력 +14%/Lv' }
    ],
    LANDMARKS: [
      { id: 'lm_skip',    name: '🚅 GTX-A 초고속 스킵 노선',      baseCost: 15, costStep: 14, icon: 'tower',     desc: '1방 컷(3배 오버킬) 시 보스 직행 스킵! · 최종 공격력 ×1.25/Lv · 공속 +5%/Lv' },
      { id: 'lm_skyline', name: '🏙️ 반포 한강뷰 스카이 랜드마크', baseCost: 20, costStep: 18, icon: 'penthouse', desc: '무제한 곱연산! 최종 공격력 ×1.45/Lv · 수문장 보스 추가피해 +25%/Lv' },
      { id: 'lm_finance', name: '🏦 여의도 금융허브 타워',         baseCost: 18, costStep: 16, icon: 'apt',       desc: '무제한 곱연산! 월세·현금 ×1.50/Lv · 강화석 채굴 ×1.35/Lv' },
      { id: 'lm_forge',   name: '🔨 용산 신화 대장간 아카데미',   baseCost: 22, costStep: 16, icon: 'anvil',     desc: '강화석 비용 -8%/Lv(최대 -75%) · 드랍 강화석 ×1.40/Lv · 피버 +1.5초/Lv' }
    ],
    RELICS: [
      { id: 'rel_passbook', name: '만점 청약통장',           baseCost: 2, desc: '모든 월세·현금 수익 +45%/Lv', icon: 'book' },
      { id: 'rel_padding',  name: '대장주 임장 패딩',        baseCost: 2, desc: '모든 무기·어검술 최종 공격력 +50%/Lv', icon: 'coat' },
      { id: 'rel_anvil',    name: '드워프 명장의 황금모루',  baseCost: 3, maxLv: 30, desc: '무기 강화 기본 성공률 +2.2%/Lv 영구 증가 (최대 Lv.30)', icon: 'anvil' },
      { id: 'rel_rate',     name: '기준금리 인하 선언문',    baseCost: 3, maxLv: 13, desc: '부동산 매입 비용 -5%/Lv 할인 (최대 Lv.13 · 65%)', icon: 'scroll' },
      { id: 'rel_stone',    name: '비과세 강화석 채굴권',    baseCost: 3, desc: '초당 강화석 채굴 및 드랍량 +35%/Lv', icon: 'gem' },
      { id: 'rel_credit',   name: 'KCB 올크레딧 1000점 패스',baseCost: 4, desc: '외형 신용점수 +40/Lv (유리천장 합격률 상승)', icon: 'book' },
      { id: 'rel_box',      name: '새벽배송 로켓 보급계약',  baseCost: 4, maxLv: 25, desc: '택배 갑주 보급상자 드랍률 +2.5%p/Lv (최대 Lv.25)', icon: 'shop' },
      { id: 'rel_hammer',   name: '유리천장 파쇄 공성추',    baseCost: 5, maxLv: 30, desc: '유리천장 심사 기본 통과율 +1.8%p/Lv 가산 (최대 Lv.30)', icon: 'anvil' }
    ],
    ENCHANT_POOL: [
      { type: 'atkPct',     label: '최종 공격력 증폭',   grades: { B: 20, A: 45, S: 90,  SS: 170, SSS: 320 }, unit: '%' },
      { type: 'critChance', label: '치명타 확률',        grades: { B: 4,  A: 8,  S: 14,  SS: 21,  SSS: 32  }, unit: '%' },
      { type: 'critDmg',    label: '치명타 피해량',      grades: { B: 35, A: 75, S: 140, SS: 250, SSS: 450 }, unit: '%' },
      { type: 'cashPct',    label: '자본·월세 수익 증폭',grades: { B: 25, A: 55, S: 110, SS: 200, SSS: 380 }, unit: '%' },
      { type: 'stonePct',   label: '강화석 채굴 증폭',   grades: { B: 20, A: 45, S: 90,  SS: 165, SSS: 300 }, unit: '%' },
      { type: 'bossDmg',    label: '보스·수문장 추가피해',grades: { B: 30, A: 65, S: 130, SS: 230, SSS: 420 }, unit: '%' }
    ],
    QUIPS: [
      '12페이즈 스윙 보간! 백스윙부터 돌진 내려베기까지 매끄럽다!!',
      '원화 모드랑 도트 모드 둘 다 손맛이 살아있네!!',
      '신들린 모루질 +3강 터지면 오늘 밤 잠 다 잤다!!',
      '신발 한 부위만 더 맞추면 6세트 공명 켜진다... 딱 5분만 더!',
      '떴다방 황금 고블린 떴다!! 놓치지 말고 터치!!',
      '지하감옥 무한의 탑 뚫고 신용점수 올려서 DSR 유리천장 부순다!'
    ],
    getSocialRank(rankIdx) {
      const idx = Math.max(0, Math.floor(rankIdx || 0));
      const total = this.SOCIAL_RANKS.length;
      const awakening = Math.floor(idx / total);
      const subIdx = idx % total;
      const base = this.SOCIAL_RANKS[subIdx];
      const parts = base.title.split(' ');
      const ico = parts[0] || '👑';
      const cleanName = parts.slice(1).join(' ') || base.title;
      if (awakening === 0) {
        return Object.assign({}, base, {
          awakening: 0,
          rankInCycle: subIdx + 1,
          shortTitle: base.title
        });
      }
      const extra = idx - total;
      const baseCost = Math.min(1e295, 1.2e71 * Math.pow(240, extra + 1));
      const ceil = base.ceiling
        ? { name: `[${awakening}차 각성] ${base.ceiling.name}`, baseRate: Math.max(1.5, base.ceiling.baseRate * 0.7), jump: base.ceiling.jump }
        : null;
      return {
        id: idx,
        awakening,
        rankInCycle: subIdx + 1,
        title: `${ico} [${awakening}차 각성] ${cleanName}`,
        shortTitle: `${ico} ${cleanName}`,
        skin: 7,
        laborEff: 0.002,
        basePromoteCost: baseCost,
        ceiling: ceil
      };
    },
    getWeaponData(tier) {
      const t = Math.max(0, Math.floor(tier || 0));
      if (t < this.WEAPONS.length) return this.WEAPONS[t];
      const extra = t - this.WEAPONS.length; // 0 => T33
      const gen = Math.floor(extra / 8) + 2;
      const baseRef = this.WEAPONS[24 + (extra % 8)];
      const prefixes = ['초신성', '성운제왕', '시공간', '은하창세', '차원군주', '영원불멸', '우주종결', '절대창세'];
      const nouns = ['자유대검', '태양성검', '펄사검', '월광집행검', '중력참마도', '다이슨성검', '지평선단죄검', '멀티버스집행검'];
      return {
        id: t,
        spriteId: 24 + (extra % 8),
        awakeningTag: `[${gen}차 각성] `,
        baseName: `${prefixes[extra % 8]} ${nouns[extra % 8]}`,
        name: `[${gen}차 각성] ${prefixes[extra % 8]} ${nouns[extra % 8]}`,
        baseAtk: Math.min(1e280, 2.4e16 * Math.pow(3.15, extra + 1)),
        waveCount: 10,
        waveColor: baseRef.waveColor,
        aura: baseRef.aura,
        bladeP: baseRef.bladeP,
        hiltP: baseRef.hiltP,
        sfx: 'swing_laser'
      };
    }
  };

  root.GAME_DATA = GAME_DATA;
})(typeof window !== 'undefined' ? window : globalThis);
