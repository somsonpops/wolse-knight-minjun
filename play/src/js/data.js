/**
 * 월세기사 김민준 V7.0 — 마스터 밸런스 & 확장 콘텐츠 데이터
 * - 건담 SD / 중년기사 김봉식 비율 16종 주인공 스킨 (외형 자유 선택)
 * - 64종 전용 일러스트 무기 + 5단계 품질(320마일스톤) + 무한 각성
 * - 전원 여성 10인 SD 용병단 (레벨별 3단계 코스튬 진화)
 * - 10종 SD 펫 시스템 (전장 동행 + 패시브 스킬)
 * - 대한민국 → 세계 주요 7대 도시 → 지구 거리순 천문학 우주 행성 15단계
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
      { stage: 1, skin: 0,  name: '1단계: 고시원 츄리닝 초보기사',   desc: '편안한 녹색 트레이닝복과 삼선슬리퍼로 시작하는 월세전사!' },
      { stage: 2, skin: 1,  name: '2단계: 편의점 야간알바 수습기사', desc: '알바 조끼와 머리띠, 은빛 수습 건틀릿으로 무장!' },
      { stage: 3, skin: 2,  name: '3단계: 반지하 철갑 투구기사',     desc: '든든한 중세 강철 SD 갑주와 붉은 머플러 착용!' },
      { stage: 4, skin: 3,  name: '4단계: 동탄 GTX 라이더 기사',     desc: '임장용 가죽 바이커 자켓과 고글, 부스터 부츠 장착!' },
      { stage: 5, skin: 4,  name: '5단계: 판교 건담SD 사이버나이트', desc: '스톡옵션으로 뽑은 화이트-시안 메카닉 SD 풀아머!' },
      { stage: 6, skin: 5,  name: '6단계: 강남 테헤란로 CEO 기사',   desc: '맞춤 블랙슈트와 금빛 오라 스카프의 자산가 기사!' },
      { stage: 7, skin: 6,  name: '7단계: 반포 황금왕관 대성주',     desc: '백금-황금 성기사 갑주와 왕관, 진홍 망토의 절대 영주!' },
      { stage: 8, skin: 7,  name: '8단계: 은하 성좌 우주대황제',     desc: '별빛이 흐르는 우주 망토와 후광을 두른 성간 지배자!' }
    ],
    HERO_SKINS: [
      // Base 8 Progression SD Costumes (0..7)
      { id: 0,  unlockRank: 0,  name: '고시원 츄리닝 기사',       tag: '기본 SD',    desc: '노량진 고시원 전설의 시작' },
      { id: 1,  unlockRank: 1,  name: '편의점 알바 수습기사',     tag: '계급 2',     desc: '야간 수당으로 맞춘 초보 건틀릿' },
      { id: 2,  unlockRank: 2,  name: '반지하 강철 투구기사',     tag: '계급 3',     desc: '전세사기를 막는 든든한 SD 강철갑주' },
      { id: 3,  unlockRank: 3,  name: '동탄 GTX 바이커 기사',     tag: '계급 4',     desc: '신도시 임장 전용 고속 라이더' },
      { id: 4,  unlockRank: 5,  name: '판교 사이버 SD 메카나이트',tag: '계급 6',     desc: '건담 SD 감성의 네온 시안 풀아머' },
      { id: 5,  unlockRank: 7,  name: '강남 블랙슈트 CEO 기사',   tag: '계급 8',     desc: '황금 넥타이와 오라 스카프의 대표님' },
      { id: 6,  unlockRank: 10, name: '반포 황금왕관 대성주',     tag: '계급 11',    desc: '한강뷰 펜트하우스 절대 성주 갑주' },
      { id: 7,  unlockRank: 13, name: '은하 성좌 우주대황제',     tag: '계급 14',    desc: '은하수를 품은 보라·황금 성좌 갑주' },
      // Pack B — 8 Iconic Profession & RPG SD Costumes (16..23)
      { id: 16, unlockRank: 0,  name: '특전사 전역 병장 기사',    tag: '무료 해금',  desc: '군필 K-기사! 베레모와 전술조끼 완비' },
      { id: 17, unlockRank: 1,  name: '배달 에이스 민트 라이더',  tag: '계급 2',     desc: '초고속 배달 완료! 민트 풀장비 라이더' },
      { id: 18, unlockRank: 3,  name: '천재 전문의 닥터 기사',    tag: '계급 4',     desc: '청진기와 흰 가운의 갓생 의사 기사' },
      { id: 19, unlockRank: 4,  name: '성좌 대마도사 아크메이지', tag: '계급 5',     desc: '별빛 고깔모자와 룬 스카프의 마법사' },
      { id: 20, unlockRank: 6,  name: '도쿄 홍련 사무라이 닌자',  tag: '계급 7',     desc: '진홍 카부토와 닌자 머플러의 검객' },
      { id: 21, unlockRank: 8,  name: '파리 로열 젠틀맨 신사',    tag: '계급 9',     desc: '모노클과 실크햇의 센강 귀족 신사' },
      { id: 22, unlockRank: 9,  name: '대항해 해적왕 캡틴',       tag: '계급 10',    desc: '해골 삼각모와 붉은 코트의 바다 지배자' },
      { id: 23, unlockRank: 11, name: '적염 드래곤 슬레이어',     tag: '계급 12',    desc: '투기과열 레드드래곤 비늘로 만든 갑주' },
      // Pack C — 8 World, Sci-Fi & Mythic Endgame SD Costumes (24..31)
      { id: 24, unlockRank: 12, name: '두바이 골든 셰이크 왕자',  tag: '계급 13',    desc: '에메랄드 보석과 순금 예복의 오일머니 왕자' },
      { id: 25, unlockRank: 14, name: '아이언 레드골드 건담SD',   tag: '계급 15',    desc: '시안 리액터가 빛나는 적금 하이테크 아머' },
      { id: 26, unlockRank: 15, name: '아서왕 성검 크루세이더',   tag: '계급 16',    desc: '사자 문장과 황금 망토의 전설 팔라딘' },
      { id: 27, unlockRank: 17, name: '세라핌 순백 대천사 기사',  tag: '계급 18',    desc: '순백의 천사 날개와 황금 후광의 빛기사' },
      { id: 28, unlockRank: 19, name: '심연 흑요석 다크로드',     tag: '계급 20',    desc: '박쥐 날개와 붉은 안광의 어둠의 제왕' },
      { id: 29, unlockRank: 21, name: 'NASA 우주비행사 선장',     tag: '계급 22',    desc: '황금 바이저 우주복! 태양계 개척 선장' },
      { id: 30, unlockRank: 24, name: '화성 마그마 건담SD',       tag: '계급 25',    desc: '올림푸스 용암 추진기 탑재 결전 메카' },
      { id: 31, unlockRank: 27, name: '블랙홀 M87* 차원신 황제',  tag: '계급 28',    desc: '사건지평선 고리를 두른 절대 차원신' },
      // Special Chromatic Prestige Costumes (8..15)
      { id: 8,  unlockRank: 16, name: '황금 츄리닝 복권당첨자',   tag: '스페셜',     desc: '1등 당첨 후에도 편한 옷이 최고!' },
      { id: 9,  unlockRank: 18, name: '네온 시안 편의점 점주',    tag: '스페셜',     desc: '전 지점 건물주가 된 전설의 점주' },
      { id: 10, unlockRank: 20, name: '블루 사파이어 크루세이더', tag: '월드클래스', desc: '세계 7대 도시 정복 기사단장 갑주' },
      { id: 11, unlockRank: 22, name: '퍼플 팬텀 슈퍼바이크 기사',tag: '월드클래스', desc: '두바이 밤거리를 가르는 네온 라이더' },
      { id: 12, unlockRank: 25, name: '골든 유니스페이스 건담SD', tag: '우주개척',   desc: '달·화성 테라포밍 황금 메카 슈트' },
      { id: 13, unlockRank: 28, name: '에메랄드 월스트리트 황제', tag: '우주개척',   desc: '태양계 거래소를 장악한 초록 오라 슈트' },
      { id: 14, unlockRank: 30, name: '로열 아메시스트 성좌성주', tag: '신화 스킨',  desc: '자수정 보석 왕관의 은하 대공' },
      { id: 15, unlockRank: 33, name: '초신성 절대창세 황금신',   tag: '종결 스킨',  desc: '블랙홀 M87* 너머 절대창세의 화신' }
    ],
    HERO_HAND_SOCKETS: [
      { rx: 0.78, ry: 0.56, angle:  0.15 },
      { rx: 0.78, ry: 0.58, angle:  0.22 },
      { rx: 0.54, ry: 0.28, angle: -1.10 },
      { rx: 0.84, ry: 0.62, angle:  0.76 }
    ],
    // Prioritize the 8 brand-new relatable & alluring SD monsters (18..25) mixed with classic monsters!
    NORMAL_MONSTER_SPRITE_IDS: [18, 19, 20, 21, 22, 23, 24, 25, 12, 13, 2, 14, 6, 7, 8, 9, 17, 16, 0, 3],
    BOSS_MONSTER_SPRITE_IDS: [15, 22, 21, 5, 24, 10, 25, 11],
    // true = raw sprite faces RIGHT so flip horizontally to face LEFT toward Hero! (18..25 already face LEFT)
    MONSTER_FLIP_X: [
      false, true, false, true, false, false, true, false, false, true,
      false, false, false, false, false, false, false, false,
      false, false, false, false, false, false, false, false
    ],
    // 4-tier creature size hierarchy (base normal=88px): Small (Goblin/Slime/Imp/Raccoon 0.76-0.82) < Humanoid (0.94-1.00) < Giant (Golem/Ogre/Chimera/Gargoyle 1.34-1.52)!
    MONSTER_SCALE_BY_ID: [
      1.04, 0.95, 0.76, 1.34, 1.00, 1.36, 0.82, 1.38, 0.94, 0.98,
      1.36, 1.42, 0.76, 0.82, 1.52, 1.55, 1.38, 0.78,
      0.96, 0.95, 0.80, 0.98, 0.98, 1.42, 0.98, 1.24
    ],
    // Dedicated towering Boss scales (base boss=172px -> 175px~213px so every Boss visibly dominates the arena!)
    BOSS_SCALE_BY_ID: {
      15: 1.24, // 투기과열 레드드래곤 (213px)
      11: 1.14, // 심연의 세무 리바이어던 (196px)
      5:  1.12, // 종부세 아크데몬 (193px)
      10: 1.08, // DSR 유리장벽 철인가디언 (186px)
      25: 1.08, // 은하 지주 외계 대황제 (186px)
      21: 1.02, // 매혹의 분양여왕 서큐버스 (175px)
      22: 1.02, // 고위 세무징수 사모님 (175px)
      24: 1.02  // 블러드 경매 뱀파이어 백작부인 (175px)
    },
    // 5 colorful enemy chroma themes so 20 monsters look like 100 distinct enemies!
    MONSTER_VARIANTS: [
      { tag: '',        hue: 0,   sat: 1.00 },
      { tag: '🔥격노 ', hue: 345, sat: 1.25 },
      { tag: '⚡변종 ', hue: 190, sat: 1.20 },
      { tag: '💜심연 ', hue: 265, sat: 1.22 },
      { tag: '👑황금 ', hue: 42,  sat: 1.32 }
    ],
    // All 10 new ALL-FEMALE SD Heroines face RIGHT directly (0..9 -> 0..9, zero flip needed!)
    COMPANION_SPRITE_IDS: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
    COMPANION_FLIP_X: [false, false, false, false, false, false, false, false, false, false],

    // 10 Adorable SD Companion Pets with stackable passive buffs!
    PETS: [
      { id: 'pet_0', spriteId: 0, name: '치즈 월세냥이',     baseCost: 500,    costMult: 1.28, buffType: 'cashPct',    perLv: 18,  color: '#fb923c', desc: '주인공 월세·현금 수익 영구 증폭 (+18%/Lv)' },
      { id: 'pet_1', spriteId: 1, name: '복덕방 시바견',     baseCost: 3500,   costMult: 1.30, buffType: 'atkPct',     perLv: 20,  color: '#facc15', desc: '집행검 최종 공격력 영구 증폭 (+20%/Lv)' },
      { id: 'pet_2', spriteId: 2, name: '황금금고 슬라임',   baseCost: 28000,  costMult: 1.32, buffType: 'stonePct',   perLv: 16,  color: '#fde047', desc: '강화석 채굴·드랍량 영구 증폭 (+16%/Lv)' },
      { id: 'pet_3', spriteId: 3, name: '등기부 올빼미',     baseCost: 220000, costMult: 1.34, buffType: 'critChance', perLv: 1.5, color: '#93c5fd', desc: '치명타 확률 영구 상승 (+1.5%/Lv)' },
      { id: 'pet_4', spriteId: 4, name: '코인 아기드래곤',   baseCost: 2.2e6,  costMult: 1.35, buffType: 'critDmg',    perLv: 28,  color: '#f43f5e', desc: '치명타 피해량 영구 증폭 (+28%/Lv)' },
      { id: 'pet_5', spriteId: 5, name: '반포 미니 페가수스',baseCost: 3.0e7,  costMult: 1.36, buffType: 'atkSpeed',   perLv: 3.5, color: '#e2e8f0', desc: '전장 공격속도 영구 가속 (+3.5%/Lv)' },
      { id: 'pet_6', spriteId: 6, name: '우주복 웰시코기',   baseCost: 5.5e8,  costMult: 1.38, buffType: 'bossDmg',    perLv: 35,  color: '#38bdf8', desc: '수문장 보스 추가 피해 (+35%/Lv)' },
      { id: 'pet_7', spriteId: 7, name: '성운 아기불사조',   baseCost: 1.2e10, costMult: 1.40, buffType: 'boxDrop',    perLv: 2.2, color: '#c084fc', desc: '갑주 택배상자 드랍률 (+2.2%p/Lv)' },
      { id: 'pet_8', spriteId: 8, name: '토성 링 별요정',    baseCost: 3.5e11, costMult: 1.42, buffType: 'allCashStone',perLv: 25, color: '#fde68a', desc: '현금+강화석 동시 영구 증폭 (+25%/Lv)' },
      { id: 'pet_9', spriteId: 9, name: '은하 미니 유니콘',  baseCost: 1.2e13, costMult: 1.45, buffType: 'allAtkMult', perLv: 32,  color: '#f472b6', desc: '모든 최종 화력 + 치명타 피해 증폭 (+32%/Lv)' }
    ],

    // 27 Real-World Cities -> Exact Distance-Ordered Astronomical Planets & Deep Space!
    WORLD_ZONES: [
      // Phase 1: 대한민국 정복 (1~220지구)
      { minStage: 1,   bg: 'alleys',    name: '노량진 밤골목',          region: '🇰🇷 대한민국', fact: '월세 35만원 고시원에서 집행검 전설이 시작됩니다.' },
      { minStage: 20,  bg: 'newtown',   name: '동탄 GTX 신도시',        region: '🇰🇷 대한민국', fact: 'GTX 급행열차 개통으로 출퇴근 혁명이 시작된 신도시!' },
      { minStage: 54,  bg: 'pangyo',    name: '판교 테크노밸리',        region: '🇰🇷 대한민국', fact: '대한민국 IT와 스톡옵션의 심장, 야근의 불빛이 꺼지지 않는 곳.' },
      { minStage: 106, bg: 'gangnam',   name: '강남 테헤란로',          region: '🇰🇷 대한민국', fact: '초고층 빌딩 숲과 프라이빗 뱅킹이 밀집한 금융의 중심지.' },
      { minStage: 165, bg: 'banpo',     name: '반포 한강 펜트하우스',    region: '🇰🇷 대한민국', fact: '대한민국 부동산의 정점! 이제 세계 주요 도시로 진출합니다.' },
      // Phase 2: 세계 주요 7대 도시 완전 정복 (221~520지구)
      { minStage: 221, bg: 'tokyo',     name: '🇯🇵 도쿄 신주쿠 네온',   region: '🌏 세계 투어', fact: '세계 최대 유동인구 신주쿠역! 아시아 부동산 패권의 첫 관문.' },
      { minStage: 265, bg: 'paris',     name: '🇫🇷 파리 에펠탑 센강',   region: '🌍 세계 투어', fact: '센강과 황금빛 에펠탑이 내려다보이는 유럽 낭만의 1급지.' },
      { minStage: 310, bg: 'london',    name: '🇬🇧 런던 빅벤 템즈강',   region: '🌍 세계 투어', fact: '빅벤과 타워브릿지가 빛나는 글로벌 금융의 고향 런던!' },
      { minStage: 355, bg: 'manhattan', name: '🇺🇸 뉴욕 맨해튼',        region: '🌎 세계 투어', fact: '월스트리트와 센트럴파크 뷰! 세계 자본주의의 심장부.' },
      { minStage: 400, bg: 'dubai',     name: '🇦🇪 두바이 부르즈 골드', region: '🌏 세계 투어', fact: '사막 위 초고층 828m 마천루와 황금 인공섬 팜 주메이라.' },
      { minStage: 445, bg: 'london',    name: '🇦🇺 시드니 오페라 하버', region: '🌏 세계 투어', fact: '남반구 최고의 항구 도시! 하버브릿지 영구 조망권 확보.' },
      { minStage: 485, bg: 'paris',     name: '🇨🇭 스위스 알프스 융프라우',region: '🌍 세계 투어', fact: '지구 정복 완료! 더 이상 지구에 살 땅이 없어 우주로 출발합니다!' },
      // Phase 3: 천문학 거리순 태양계 → 외계행성 → 은하·블랙홀 (525지구~무한!)
      { minStage: 525, bg: 'lunar',     name: '🌕 달 (Moon)',           region: '🚀 태양계', fact: '지구에서 38만 km · 빛으로 1.28초 거리! 지구의 유일한 자연 위성.' },
      { minStage: 565, bg: 'dubai',     name: '💛 금성 (Venus)',        region: '🚀 태양계', fact: '지구에서 약 4,100만 km · 지구와 가장 가까운 행성! 표면온도 465℃.' },
      { minStage: 605, bg: 'mars',      name: '🔴 화성 (Mars)',         region: '🚀 태양계', fact: '지구에서 약 7,800만 km · 태양계 최고봉 올림푸스 화산(22km) 보유!' },
      { minStage: 645, bg: 'mars',      name: '☄️ 수성 (Mercury)',      region: '🚀 태양계', fact: '지구에서 약 9,200만 km · 태양에 가장 가깝고 일교차가 600℃인 행성.' },
      { minStage: 690, bg: 'saturn',    name: '🟠 목성 (Jupiter)',      region: '🚀 태양계', fact: '지구에서 약 6.3억 km · 지구 1,300개가 들어가는 태양계 최대 가스행성.' },
      { minStage: 735, bg: 'saturn',    name: '🪐 토성 (Saturn)',       region: '🚀 태양계', fact: '지구에서 약 12.8억 km · 물보다 밀도가 낮고 거대한 얼음 고리를 지닌 행성.' },
      { minStage: 785, bg: 'galaxy',    name: '🔵 천왕성 (Uranus)',     region: '🚀 태양계', fact: '지구에서 약 27.2억 km · 자전축이 98도 누워서 굴러가는 메탄 얼음 거인.' },
      { minStage: 835, bg: 'galaxy',    name: '🌊 해왕성 (Neptune)',    region: '🚀 태양계', fact: '지구에서 약 43.5억 km · 초속 500m 폭풍이 불고 다이아몬드 비가 내리는 행성.' },
      { minStage: 885, bg: 'lunar',     name: '❄️ 명왕성·카이퍼 벨트',  region: '🚀 태양계 외곽', fact: '지구에서 약 59억 km · 표면에 거대한 하트(톰보 지역) 빙하가 있는 왜소행성.' },
      { minStage: 940, bg: 'mars',      name: '⭐ 프록시마 센타우리 b', region: '✨ 외계행성', fact: '지구에서 4.24광년 · 태양계 밖에서 지구와 가장 가까운 암석형 외계행성!' },
      { minStage: 1000,bg: 'galaxy',    name: '🌍 트라피스트-1e',       region: '✨ 외계행성', fact: '지구에서 40광년 · 7개의 지구형 행성이 모인 계의 생명체 거주가능 후보.' },
      { minStage: 1070,bg: 'saturn',    name: '💎 55 Cancri e',        region: '✨ 외계행성', fact: '지구에서 41광년 · 탄소가 초고압으로 뭉쳐 행성 내부가 순수 다이아몬드!' },
      { minStage: 1140,bg: 'galaxy',    name: '🌟 케플러-22b',          region: '✨ 외계행성', fact: '지구에서 638광년 · 지구 반지름의 2.4배, 바다가 존재할 수 있는 슈퍼지구.' },
      { minStage: 1220,bg: 'galaxy',    name: '🌌 안드로메다 은하 M31', region: '🌌 심우주', fact: '지구에서 250만 광년 · 약 1조 개의 별이 빛나는 우리은하의 이웃 초대형 은하.' },
      { minStage: 1320,bg: 'blackhole', name: '🕳️ 블랙홀 M87* 사건지평선',region: '🌌 심우주', fact: '지구에서 5,500만 광년 · 태양 질량 65억 배! 인류가 최초로 직접 촬영한 블랙홀.' }
    ],

    SOCIAL_RANKS: [
      { id: 0,  title: '📦 노량진 고시원 총무',       skin: 0, laborEff: 1.00,  basePromoteCost: 350 },
      { id: 1,  title: '🏚️ 창신동 쪽방 월세러',       skin: 0, laborEff: 0.92,  basePromoteCost: 2200 },
      { id: 2,  title: '🛵 미아동 반지하 배달원',     skin: 1, laborEff: 0.80,  basePromoteCost: 16000 },
      { id: 3,  title: '🧱 다가구 옥탑방 자취러',     skin: 1, laborEff: 0.68,  basePromoteCost: 140000, ceiling: { name: '제1유리천장: 제1금융 전세대출 심사', baseRate: 42, jump: 1.03 } },
      { id: 4,  title: '📜 화곡동 빌라전세 수호자',   skin: 2, laborEff: 0.55,  basePromoteCost: 1500000 },
      { id: 5,  title: '🏢 구축 나홀로아파트 세입자', skin: 2, laborEff: 0.42,  basePromoteCost: 19000000 },
      { id: 6,  title: '🚇 수도권 외곽 오피스텔러',   skin: 3, laborEff: 0.30,  basePromoteCost: 260000000, ceiling: { name: '제2유리천장: 스트레스 DSR 40% 규제', baseRate: 28, jump: 1.04 } },
      { id: 7,  title: '📐 동탄 역세권 국평 임장러',  skin: 3, laborEff: 0.22,  basePromoteCost: 4500000000 },
      { id: 8,  title: '🌊 광교 호수뷰 주상복합주',   skin: 4, laborEff: 0.15,  basePromoteCost: 90000000000 },
      { id: 9,  title: '⌨️ 판교 밸리 스톡옵션 마도사',skin: 4, laborEff: 0.10,  basePromoteCost: 2100000000000, ceiling: { name: '제3유리천장: 청약 가점 84점 만점 벽', baseRate: 18, jump: 1.05 } },
      { id: 10, title: '🏗️ 분당 선도지구 재건축대의원',skin: 4, laborEff: 0.06,  basePromoteCost: 60000000000000 },
      { id: 11, title: '🦺 분당 재건축 조합장',       skin: 5, laborEff: 0.04,  basePromoteCost: 2000000000000000 },
      { id: 12, title: '🏛️ 과천 준강남 대단지 지주',  skin: 5, laborEff: 0.025, basePromoteCost: 7.5e16, ceiling: { name: '제4유리천장: 강남 토지거래허가 & 자금소명', baseRate: 10, jump: 1.05 } },
      { id: 13, title: '🏦 강남 테헤란로 금고집행관', skin: 5, laborEff: 0.015, basePromoteCost: 3.5e18 },
      { id: 14, title: '💎 압구정 현대 재건축 원주민',skin: 6, laborEff: 0.010, basePromoteCost: 1.8e20 },
      { id: 15, title: '👑 반포 한강뷰 펜트하우스 성주',skin: 6, laborEff: 0.008, basePromoteCost: 1.2e22, ceiling: { name: '제5유리천장: 반포 종부세 & 가문 심사', baseRate: 7, jump: 1.06 } },
      { id: 16, title: '🌉 한남더힐 프라이빗 영주',    skin: 6, laborEff: 0.007, basePromoteCost: 9.0e23 },
      { id: 17, title: '🏙️ 잠실 시그니엘 스카이 제왕',  skin: 6, laborEff: 0.006, basePromoteCost: 7.5e25 },
      { id: 18, title: '💎 청담동 올현금 빌딩 황제',    skin: 7, laborEff: 0.005, basePromoteCost: 7.0e27, ceiling: { name: '제6유리천장: 초고액 자산가 글로벌 세무심사', baseRate: 6, jump: 1.06 } },
      { id: 19, title: '🏦 여의도 금융제국 총재',       skin: 7, laborEff: 0.005, basePromoteCost: 8.5e29 },
      { id: 20, title: '🇯🇵 도쿄 신주쿠 네온 지주',     skin: 20, laborEff: 0.004, basePromoteCost: 1.2e32 },
      { id: 21, title: '🇫🇷 파리 센강 에펠탑 백작',     skin: 21, laborEff: 0.004, basePromoteCost: 2.0e34, ceiling: { name: '제7유리천장: 유럽 문화유산 부동산 심사', baseRate: 5, jump: 1.06 } },
      { id: 22, title: '🇬🇧 런던 템즈강 금융 공작',     skin: 22, laborEff: 0.003, basePromoteCost: 4.0e36 },
      { id: 23, title: '🇺🇸 월스트리트 센트럴파크 황제',skin: 23, laborEff: 0.003, basePromoteCost: 1.0e39, ceiling: { name: '제8유리천장: 글로벌 금융 패권 심사', baseRate: 5, jump: 1.06 } },
      { id: 24, title: '🇦🇪 두바이 부르즈 골드 술탄',   skin: 24, laborEff: 0.003, basePromoteCost: 2.8e41 },
      { id: 25, title: '🇨🇭 스위스 알프스 지구 통합주', skin: 25, laborEff: 0.003, basePromoteCost: 8.5e43 },
      { id: 26, title: '🌍 지구 연방 절대 대지주',      skin: 26, laborEff: 0.003, basePromoteCost: 2.8e46, ceiling: { name: '제9유리천장: 지구 궤도 우주청 발사 인허가', baseRate: 4.5, jump: 1.06 } },
      { id: 27, title: '🌕 달 궤도 한강뷰 돔 총독',     skin: 29, laborEff: 0.002, basePromoteCost: 1.0e49 },
      { id: 28, title: '🔴 화성 올림푸스 테라포밍 왕',  skin: 30, laborEff: 0.002, basePromoteCost: 4.0e51 },
      { id: 29, title: '🟠 목성 대적점 가스제국 군주',  skin: 27, laborEff: 0.002, basePromoteCost: 1.8e54, ceiling: { name: '제10유리천장: 태양계 행성 등기권 심사', baseRate: 4.0, jump: 1.06 } },
      { id: 30, title: '🪐 토성 얼음링 프라이빗 대공',  skin: 28, laborEff: 0.002, basePromoteCost: 8.5e56 },
      { id: 31, title: '🌊 해왕성 다이아몬드비 황제',   skin: 27, laborEff: 0.002, basePromoteCost: 4.5e59 },
      { id: 32, title: '⭐ 프록시마 외계행성 개척황제', skin: 30, laborEff: 0.002, basePromoteCost: 2.5e62, ceiling: { name: '제11유리천장: 성간 다이아몬드 행성 등기', baseRate: 3.5, jump: 1.07 } },
      { id: 33, title: '🌌 안드로메다 은하단 소유주',   skin: 7,  laborEff: 0.002, basePromoteCost: 1.6e65 },
      { id: 34, title: '🕳️ 블랙홀 M87* 사건지평선 신',  skin: 31, laborEff: 0.002, basePromoteCost: 1.0e68 },
      { id: 35, title: '✨ 멀티버스 절대창세 대황제',   skin: 31, laborEff: 0.002, basePromoteCost: 8.0e70, ceiling: { name: '초월관문: 제1차원 멀티버스 창세 심사', baseRate: 3.0, jump: 1.07 } }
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

    // 64 BESPOKE ILLUSTRATED WEAPONS (Kim Bong-sik humor -> Korean Landmarks -> World Cities -> Astronomy Space!)
    WEAPONS: [
      { id: 0,  spriteId: 0,  name: '당근 무료나눔 과도',            baseAtk: 24,       waveCount: 1, waveColor: '#cbd5e1', aura: '#64748b', bladeP: '#e2e8f0', hiltP: '#fb923c', sfx: 'swing_light' },
      { id: 1,  spriteId: 32, name: '가락시장 싱싱 대파대검',        baseAtk: 56,       waveCount: 1, waveColor: '#4ade80', aura: '#22c55e', bladeP: '#86efac', hiltP: '#f8fafc', sfx: 'swing_light' },
      { id: 2,  spriteId: 33, name: '동원 참치캔 특대 해머',         baseAtk: 130,      waveCount: 1, waveColor: '#facc15', aura: '#2563eb', bladeP: '#fde047', hiltP: '#94a3b8', sfx: 'swing_heavy' },
      { id: 3,  spriteId: 34, name: '삼선슬리퍼 부메랑 블레이드',    baseAtk: 310,      waveCount: 1, waveColor: '#60a5fa', aura: '#3b82f6', bladeP: '#93c5fd', hiltP: '#1d4ed8', sfx: 'swing_light' },
      { id: 4,  spriteId: 35, name: '찌그러진 양은냄비 전투도끼',    baseAtk: 740,      waveCount: 2, waveColor: '#fbbf24', aura: '#d97706', bladeP: '#fde68a', hiltP: '#78350f', sfx: 'swing_heavy' },
      { id: 5,  spriteId: 1,  name: '을지로 철근 대검',              baseAtk: 1750,     waveCount: 2, waveColor: '#94a3b8', aura: '#64748b', bladeP: '#cbd5e1', hiltP: '#78350f', sfx: 'swing_heavy' },
      { id: 6,  spriteId: 39, name: '잉어빵 주물 철판대검',          baseAtk: 4200,     waveCount: 2, waveColor: '#fb923c', aura: '#ea580c', bladeP: '#fed7aa', hiltP: '#334155', sfx: 'swing_heavy' },
      { id: 7,  spriteId: 36, name: '공인중개사 대형 직인 철퇴',     baseAtk: 1.0e4,    waveCount: 2, waveColor: '#f87171', aura: '#dc2626', bladeP: '#fca5a5', hiltP: '#78350f', sfx: 'swing_heavy' },
      { id: 8,  spriteId: 37, name: '확정일자 전세계약서 대검',      baseAtk: 2.4e4,    waveCount: 2, waveColor: '#fde68a', aura: '#eab308', bladeP: '#fef9c3', hiltP: '#dc2626', sfx: 'swing_light' },
      { id: 9,  spriteId: 38, name: '원룸 마스터 황금 열쇠검',       baseAtk: 5.8e4,    waveCount: 2, waveColor: '#facc15', aura: '#ca8a04', bladeP: '#fef08a', hiltP: '#a16207', sfx: 'swing_light' },
      { id: 10, spriteId: 2,  name: '공인중개사 인감 보검',          baseAtk: 1.4e5,    waveCount: 2, waveColor: '#fb7185', aura: '#f43f5e', bladeP: '#fecdd3', hiltP: '#e11d48', sfx: 'swing_light' },
      { id: 11, spriteId: 3,  name: 'HUG 전세수호 성검',             baseAtk: 3.4e5,    waveCount: 3, waveColor: '#38bdf8', aura: '#0ea5e9', bladeP: '#bae6fd', hiltP: '#0284c7', sfx: 'swing_light' },
      { id: 12, spriteId: 40, name: '벤티 아이스아메리카노 장창',    baseAtk: 8.2e5,    waveCount: 3, waveColor: '#d97706', aura: '#92400e', bladeP: '#fde68a', hiltP: '#475569', sfx: 'swing_light' },
      { id: 13, spriteId: 4,  name: '마통 풀대출 혈염검',            baseAtk: 2.0e6,    waveCount: 3, waveColor: '#ef4444', aura: '#dc2626', bladeP: '#fca5a5', hiltP: '#991b1b', sfx: 'swing_heavy' },
      { id: 14, spriteId: 5,  name: '1순위 청약당첨 황금검',         baseAtk: 4.8e6,    waveCount: 3, waveColor: '#facc15', aura: '#eab308', bladeP: '#fef08a', hiltP: '#ca8a04', sfx: 'swing_heavy' },
      { id: 15, spriteId: 41, name: 'GTX-A 초고속 열차 광선검',      baseAtk: 1.2e7,    waveCount: 3, waveColor: '#22d3ee', aura: '#06b6d4', bladeP: '#a5f3fc', hiltP: '#1d4ed8', sfx: 'swing_laser' },
      { id: 16, spriteId: 6,  name: 'GTX 급행 뇌전참마도',           baseAtk: 2.8e7,    waveCount: 3, waveColor: '#22d3ee', aura: '#06b6d4', bladeP: '#a5f3fc', hiltP: '#1d4ed8', sfx: 'swing_laser' },
      { id: 17, spriteId: 42, name: '판교 RGB 기계식 키보드 대검',   baseAtk: 6.8e7,    waveCount: 4, waveColor: '#34d399', aura: '#a855f7', bladeP: '#6ee7b7', hiltP: '#1e293b', sfx: 'swing_laser' },
      { id: 18, spriteId: 7,  name: '분당 재건축 파쇄마검',          baseAtk: 1.6e8,    waveCount: 4, waveColor: '#c084fc', aura: '#9333ea', bladeP: '#d8b4fe', hiltP: '#581c87', sfx: 'swing_heavy' },
      { id: 19, spriteId: 8,  name: '판교 스톡옵션 광선검',          baseAtk: 4.0e8,    waveCount: 4, waveColor: '#34d399', aura: '#10b981', bladeP: '#6ee7b7', hiltP: '#0f172a', sfx: 'swing_laser' },
      { id: 20, spriteId: 43, name: '순금 999.9 골드바 클레이모어',  baseAtk: 9.6e8,    waveCount: 4, waveColor: '#fde047', aura: '#eab308', bladeP: '#fef08a', hiltP: '#b45309', sfx: 'swing_heavy' },
      { id: 21, spriteId: 9,  name: '강남 불패의 제왕검',            baseAtk: 2.3e9,    waveCount: 4, waveColor: '#fbbf24', aura: '#f59e0b', bladeP: '#fde68a', hiltP: '#7c2d12', sfx: 'swing_heavy' },
      { id: 22, spriteId: 10, name: '진·명품 집행검 [단죄]',         baseAtk: 5.6e9,    waveCount: 4, waveColor: '#e879f9', aura: '#d946ef', bladeP: '#f5d0fe', hiltP: '#f59e0b', sfx: 'swing_laser' },
      { id: 23, spriteId: 44, name: '반포 무지개분수 수류검',        baseAtk: 1.4e10,   waveCount: 4, waveColor: '#38bdf8', aura: '#f472b6', bladeP: '#bae6fd', hiltP: '#0284c7', sfx: 'swing_light' },
      { id: 24, spriteId: 11, name: '반포 한강뷰 천상절단기',        baseAtk: 3.3e10,   waveCount: 5, waveColor: '#67e8f9', aura: '#f43f5e', bladeP: '#ffffff', hiltP: '#ffd166', sfx: 'swing_laser' },
      { id: 25, spriteId: 12, name: '세무조사 방어 주판단두검',      baseAtk: 8.0e10,   waveCount: 5, waveColor: '#f87171', aura: '#b91c1c', bladeP: '#fecaca', hiltP: '#b45309', sfx: 'swing_heavy' },
      { id: 26, spriteId: 13, name: '한강대교 강철케이블 채찍검',    baseAtk: 1.9e11,   waveCount: 5, waveColor: '#93c5fd', aura: '#2563eb', bladeP: '#dbeafe', hiltP: '#475569', sfx: 'swing_light' },
      { id: 27, spriteId: 14, name: '용적률 500% 타워크레인 대검',   baseAtk: 4.6e11,   waveCount: 5, waveColor: '#fde047', aura: '#d97706', bladeP: '#fef08a', hiltP: '#334155', sfx: 'swing_heavy' },
      { id: 28, spriteId: 15, name: '한국은행 기준금리 빙결검',      baseAtk: 1.1e12,   waveCount: 5, waveColor: '#7dd3fc', aura: '#0284c7', bladeP: '#e0f2fe', hiltP: '#1e3a8a', sfx: 'swing_laser' },
      { id: 29, spriteId: 16, name: '판교 유니콘 RGB 체인소드',      baseAtk: 2.7e12,   waveCount: 5, waveColor: '#4ade80', aura: '#a855f7', bladeP: '#bbf7d0', hiltP: '#312e81', sfx: 'swing_laser' },
      { id: 30, spriteId: 45, name: '반포 다이아몬드 왕관 집행검',   baseAtk: 6.5e12,   waveCount: 6, waveColor: '#bae6fd', aura: '#38bdf8', bladeP: '#ffffff', hiltP: '#64748b', sfx: 'swing_laser' },
      { id: 31, spriteId: 17, name: '한남 프라이빗 흑요석 대검',     baseAtk: 1.6e13,   waveCount: 6, waveColor: '#fbbf24', aura: '#1e293b', bladeP: '#475569', hiltP: '#f59e0b', sfx: 'swing_heavy' },
      { id: 32, spriteId: 18, name: '알고리즘 급등차트 뇌전세검',    baseAtk: 3.8e13,   waveCount: 6, waveColor: '#34d399', aura: '#059669', bladeP: '#a7f3d0', hiltP: '#064e3b', sfx: 'swing_laser' },
      { id: 33, spriteId: 19, name: '그린벨트 해제 황금측량검',      baseAtk: 9.2e13,   waveCount: 6, waveColor: '#fcd34d', aura: '#ea580c', bladeP: '#fef3c7', hiltP: '#9a3412', sfx: 'swing_heavy' },
      { id: 34, spriteId: 20, name: '제1금융 VIP 마스터키 성검',     baseAtk: 2.2e14,   waveCount: 6, waveColor: '#fde68a', aura: '#eab308', bladeP: '#fef08a', hiltP: '#854d0e', sfx: 'swing_laser' },
      { id: 35, spriteId: 46, name: '남산 서울타워 크림슨 랜스',     baseAtk: 5.4e14,   waveCount: 6, waveColor: '#fb7185', aura: '#e11d48', bladeP: '#fecdd3', hiltP: '#e2e8f0', sfx: 'swing_laser' },
      { id: 36, spriteId: 21, name: '초고층 마천루 스파이어 창검',   baseAtk: 1.3e15,   waveCount: 7, waveColor: '#60a5fa', aura: '#3b82f6', bladeP: '#dbeafe', hiltP: '#1d4ed8', sfx: 'swing_heavy' },
      { id: 37, spriteId: 22, name: '유리천장 분쇄 파편뇌전검',      baseAtk: 3.2e15,   waveCount: 7, waveColor: '#67e8f9', aura: '#c084fc', bladeP: '#cffafe', hiltP: '#6b21a8', sfx: 'swing_laser' },
      { id: 38, spriteId: 47, name: '서울 황금 스카이라인 성검',     baseAtk: 7.8e15,   waveCount: 7, waveColor: '#fde047', aura: '#f59e0b', bladeP: '#fef9c3', hiltP: '#b45309', sfx: 'swing_laser' },
      { id: 39, spriteId: 23, name: '한강 스카이라인 절대집행검',    baseAtk: 1.9e16,   waveCount: 7, waveColor: '#ffd166', aura: '#f43f5e', bladeP: '#ffffff', hiltP: '#e11d48', sfx: 'swing_laser' },
      // World Major Cities Weapons (T41 ~ T50)
      { id: 40, spriteId: 48, name: '🇯🇵 도쿄 신주쿠 사이버 카타나', baseAtk: 4.8e16,   waveCount: 7, waveColor: '#22d3ee', aura: '#ec4899', bladeP: '#a5f3fc', hiltP: '#1e1b4b', sfx: 'swing_laser' },
      { id: 41, spriteId: 49, name: '🇫🇷 파리 황금 에펠탑 레이피어', baseAtk: 1.2e17,   waveCount: 8, waveColor: '#fde047', aura: '#f59e0b', bladeP: '#fef9c3', hiltP: '#b45309', sfx: 'swing_light' },
      { id: 42, spriteId: 50, name: '🇬🇧 런던 빅벤 클락워크 대검',   baseAtk: 3.0e17,   waveCount: 8, waveColor: '#fbbf24', aura: '#b45309', bladeP: '#fde68a', hiltP: '#78350f', sfx: 'swing_heavy' },
      { id: 43, spriteId: 51, name: '🇺🇸 자유의여신 횃불 대검',      baseAtk: 7.5e17,   waveCount: 8, waveColor: '#34d399', aura: '#f97316', bladeP: '#a7f3d0', hiltP: '#0f766e', sfx: 'swing_heavy' },
      { id: 44, spriteId: 24, name: '🇺🇸 월스트리트 자유의 대검',    baseAtk: 1.9e18,   waveCount: 8, waveColor: '#34d399', aura: '#10b981', bladeP: '#a7f3d0', hiltP: '#d97706', sfx: 'swing_heavy' },
      { id: 45, spriteId: 52, name: '🇦🇪 두바이 황금 초승달 시미터', baseAtk: 4.8e18,   waveCount: 8, waveColor: '#fcd34d', aura: '#d97706', bladeP: '#fef3c7', hiltP: '#92400e', sfx: 'swing_light' },
      { id: 46, spriteId: 25, name: '🇦🇪 부르즈 사파이어 태양검',    baseAtk: 1.2e19,   waveCount: 8, waveColor: '#22d3ee', aura: '#f59e0b', bladeP: '#fef08a', hiltP: '#b45309', sfx: 'swing_laser' },
      { id: 47, spriteId: 53, name: '🇦🇺 시드니 오페라 크리스탈검',  baseAtk: 3.1e19,   waveCount: 8, waveColor: '#7dd3fc', aura: '#0ea5e9', bladeP: '#e0f2fe', hiltP: '#0284c7', sfx: 'swing_laser' },
      { id: 48, spriteId: 54, name: '🇨🇭 스위스 알프스 빙하 대검',   baseAtk: 7.8e19,   waveCount: 9, waveColor: '#bae6fd', aura: '#38bdf8', bladeP: '#ffffff', hiltP: '#0369a1', sfx: 'swing_heavy' },
      { id: 49, spriteId: 26, name: '🛰️ 지구 궤도 펄사 플라즈마검', baseAtk: 2.0e20,   waveCount: 9, waveColor: '#38bdf8', aura: '#0284c7', bladeP: '#e0f2fe', hiltP: '#475569', sfx: 'swing_laser' },
      // Astronomical Space & Planet Weapons (T51 ~ T64)
      { id: 50, spriteId: 55, name: '🌕 달 궤도 문스톤 할버드',     baseAtk: 5.2e20,   waveCount: 9, waveColor: '#c7d2fe', aura: '#818cf8', bladeP: '#eef2ff', hiltP: '#4f46e5', sfx: 'swing_heavy' },
      { id: 51, spriteId: 27, name: '🌕 달 한강뷰 월광 대검',        baseAtk: 1.3e21,   waveCount: 9, waveColor: '#93c5fd', aura: '#6366f1', bladeP: '#dbeafe', hiltP: '#cbd5e1', sfx: 'swing_heavy' },
      { id: 52, spriteId: 56, name: '💛 금성 황금태양 플레어검',     baseAtk: 3.5e21,   waveCount: 9, waveColor: '#fde047', aura: '#ea580c', bladeP: '#fef08a', hiltP: '#c2410c', sfx: 'swing_laser' },
      { id: 53, spriteId: 57, name: '🔴 화성 올림푸스 마그마 대검',  baseAtk: 9.0e21,   waveCount: 9, waveColor: '#fb923c', aura: '#dc2626', bladeP: '#fed7aa', hiltP: '#7f1d1d', sfx: 'swing_heavy' },
      { id: 54, spriteId: 58, name: '🟠 목성 대적점 폭풍 클레이모어',baseAtk: 2.4e22,   waveCount: 9, waveColor: '#fdba74', aura: '#ea580c', bladeP: '#ffedd5', hiltP: '#9a3412', sfx: 'swing_heavy' },
      { id: 55, spriteId: 59, name: '🪐 토성 얼음고리 헤일로 대검',  baseAtk: 6.2e22,   waveCount: 10,waveColor: '#bae6fd', aura: '#facc15', bladeP: '#e0f2fe', hiltP: '#ca8a04', sfx: 'swing_laser' },
      { id: 56, spriteId: 28, name: '🪐 토성 링 중력파 참마도',      baseAtk: 1.6e23,   waveCount: 10,waveColor: '#c084fc', aura: '#eab308', bladeP: '#f3e8ff', hiltP: '#a855f7', sfx: 'swing_heavy' },
      { id: 57, spriteId: 60, name: '🌊 해왕성 심해 삼지창 성검',    baseAtk: 4.2e23,   waveCount: 10,waveColor: '#38bdf8', aura: '#1d4ed8', bladeP: '#bae6fd', hiltP: '#1e3a8a', sfx: 'swing_laser' },
      { id: 58, spriteId: 61, name: '⭐ 프록시마 적색왜성 블레이드', baseAtk: 1.1e24,   waveCount: 10,waveColor: '#fb7185', aura: '#f97316', bladeP: '#fecdd3', hiltP: '#991b1b', sfx: 'swing_laser' },
      { id: 59, spriteId: 62, name: '💎 55-Cancri-e 다이아 행성검',  baseAtk: 3.0e24,   waveCount: 10,waveColor: '#e0f2fe', aura: '#38bdf8', bladeP: '#ffffff', hiltP: '#64748b', sfx: 'swing_laser' },
      { id: 60, spriteId: 29, name: '🌌 은하수 다이슨스피어 성검',   baseAtk: 8.0e24,   waveCount: 10,waveColor: '#fde047', aura: '#8b5cf6', bladeP: '#fef9c3', hiltP: '#6d28d9', sfx: 'swing_laser' },
      { id: 61, spriteId: 30, name: '🌌 안드로메다 성운 단죄검',     baseAtk: 2.2e25,   waveCount: 10,waveColor: '#f43f5e', aura: '#9333ea', bladeP: '#fda4af', hiltP: '#1e1b4b', sfx: 'swing_laser' },
      { id: 62, spriteId: 63, name: '🕳️ M87* 블랙홀 사건지평선 검',  baseAtk: 6.0e25,   waveCount: 10,waveColor: '#fbbf24', aura: '#f97316', bladeP: '#fde68a', hiltP: '#09090b', sfx: 'swing_laser' },
      { id: 63, spriteId: 31, name: '✨ 멀티버스 절대등기 창세집행검',baseAtk: 1.7e26,  waveCount: 10,waveColor: '#fef08a', aura: '#ec4899', bladeP: '#ffffff', hiltP: '#ffd166', sfx: 'swing_laser' }
    ],

    MONSTERS: [
      '꼰대 직장상사 김부장', '괴팍한 집주인 할배', '악덕 전세사기 너구리', '분양 유혹 서큐버스',
      '세금 징수 사모님', '야근지옥 복사기 골렘', '떴다방 뱀파이어 레이디', '우주 부동산 외계지주',
      '월세독촉 고블린', '관리비 영수증 슬라임', '금리인상 망령 임프', '전세사기 이중계약 오우거',
      '허위매물 카멜레온', '층간소음 발망치 골렘', '보이스피싱 도플갱어', '떴다방 분양전단지 하피',
      '깡통전세 미믹', '체납고지서 가고일', '기획부동산 나가', '추가분담금 키메라'
    ],
    BOSSES: [
      '투기과열 레드드래곤', '고위 세무징수 사모님 [BOSS]', '매혹의 분양여왕 서큐버스 [BOSS]',
      '종부세 아크데몬', '블러드 경매 뱀파이어 백작부인 [BOSS]', 'DSR 유리장벽 철인가디언',
      '은하 지주 외계 대황제 [BOSS]', '심연의 세무 리바이어던'
    ],
    ELITE_PREFIXES: ['', '', '[야근폭탄] ', '[월세인상] ', '[변동금리] ', '[투기과열] ', '[압류딱지] ', '[초과이익환수] '],
    MARKET_CYCLES: [
      { id: 'normal',   label: '📊 관망 보합장',                 cls: '',      cashM: 1.0, stoneM: 1.0, costM: 1.00, anvilAdd: 0,  boxM: 1.0, dur: 45 },
      { id: 'gtx_boom', label: '🔥 GTX 조기개통 급등장(×2.5)',   cls: 'boom',  cashM: 2.5, stoneM: 2.4, costM: 1.00, anvilAdd: 0,  boxM: 1.2, dur: 38 },
      { id: 'rate_cut', label: '🧊 급매 폭락 바겐세일(-35%)',    cls: 'crash', cashM: 1.0, stoneM: 1.1, costM: 0.65, anvilAdd: 0,  boxM: 1.0, dur: 35 },
      { id: 'rally',    label: '⚡ 규제완화 모루·심사 랠리',     cls: 'rally', cashM: 1.5, stoneM: 1.6, costM: 0.90, anvilAdd: 12, boxM: 1.3, dur: 35 },
      { id: 'rocket',   label: '📦 새벽배송 물류대폭발(택배2배)',cls: 'boom',  cashM: 1.3, stoneM: 1.3, costM: 1.00, anvilAdd: 0,  boxM: 2.2, dur: 36 }
    ],
    REAL_ESTATES: [
      { id: 're_1',  name: '미아동 원룸 보증금 증액',       unlockStage: 1,   baseCost: 120,    costMult: 1.17, cashPerSec: 36,     stonePerSec: 0.22, desc: '월세를 아껴 종잣돈과 기초 강화석을 빠르게 모읍니다.', icon: 'house1' },
      { id: 're_2',  name: '구로 역세권 꼬마오피스텔',      unlockStage: 9,   baseCost: 2800,   costMult: 1.18, cashPerSec: 460,    stonePerSec: 0.65, desc: '직장인 월세 수요 탄탄! 안정적 초기 현금원.', icon: 'office' },
      { id: 're_3',  name: '동탄 GTX 역세권 갭투자',        unlockStage: 20,  baseCost: 75000,  costMult: 1.19, cashPerSec: 7200,   stonePerSec: 1.85, desc: '급행열차 호재! 중급 강화석 라인 가동.', icon: 'apt' },
      { id: 're_4',  name: '성수동 연무장길 팝업상가',      unlockStage: 35,  baseCost: 2.5e6,  costMult: 1.20, cashPerSec: 1.4e5,  stonePerSec: 5.40, desc: '주말마다 줄 서는 핫플 임대수익 폭발.', icon: 'shop' },
      { id: 're_5',  name: '광교 호수공원 주상복합',        unlockStage: 54,  baseCost: 1.2e8,  costMult: 1.21, cashPerSec: 3.5e6,  stonePerSec: 16.0, desc: '신도시 대장주 등극! 복리 자산이 가속됩니다.', icon: 'apt' },
      { id: 're_6',  name: '판교 테크노밸리 IT타워',        unlockStage: 78,  baseCost: 7.5e9,  costMult: 1.22, cashPerSec: 1.1e8,  stonePerSec: 48.0, desc: '레벨당 자동 모루 망치질 속도 +6% 영구 가속!', icon: 'tower' },
      { id: 're_7',  name: '분당 선도지구 재건축 지분',     unlockStage: 106, baseCost: 6.0e11, costMult: 1.23, cashPerSec: 4.5e9,  stonePerSec: 150,  desc: '용적률 상향! 자본소득이 근로소득을 압도합니다.', icon: 'apt' },
      { id: 're_8',  name: '강남 테헤란로 코너 메디컬빌딩', unlockStage: 140, baseCost: 7.0e13, costMult: 1.24, cashPerSec: 2.4e11, stonePerSec: 460,  desc: '공실률 0%! 레벨당 외형 신용점수 +15 영구 상승.', icon: 'tower' },
      { id: 're_9',  name: '한남동 프라이빗 단독주택단지',  unlockStage: 180, baseCost: 1.1e16, costMult: 1.25, cashPerSec: 1.8e13, stonePerSec: 1500, desc: '대한민국 상위 0.01% 부촌. 모든 여성 용병 화력 증폭!', icon: 'penthouse' },
      { id: 're_10', name: '반포 한강뷰 스카이브릿지 펜트', unlockStage: 210, baseCost: 2.8e18, costMult: 1.27, cashPerSec: 2.0e15, stonePerSec: 4800, desc: '대한민국 최종 종착지! 레벨당 최종 공격력 +15%!', icon: 'penthouse' },
      { id: 're_11', name: '🇯🇵 도쿄 신주쿠 & 🇫🇷 파리 센강 타워', unlockStage: 221, baseCost: 5.0e21, costMult: 1.28, cashPerSec: 3.0e17, stonePerSec: 22000, desc: '아시아·유럽 글로벌 핵심 랜드마크 월세 수익 폭증!', icon: 'tower' },
      { id: 're_12', name: '🇺🇸 맨해튼 & 🇦🇪 두바이 골드섬',  unlockStage: 355, baseCost: 3.0e25, costMult: 1.29, cashPerSec: 9.5e19, stonePerSec: 95000, desc: '달러·오일머니 황금 랜드마크! 강화석 채굴 +12%/Lv!', icon: 'penthouse' },
      { id: 're_13', name: '🌕 달·화성·토성 태양계 돔 도시',unlockStage: 525, baseCost: 2.0e29, costMult: 1.30, cashPerSec: 4.5e22, stonePerSec: 480000,desc: '태양계 행성 부동산 개척! 우주 월세 수익 가동!', icon: 'apt' },
      { id: 're_14', name: '🌌 외계행성·블랙홀 M87* 시타델',unlockStage: 940, baseCost: 1.8e34, costMult: 1.31, cashPerSec: 3.2e25, stonePerSec: 2.6e6, desc: '전 우주 부동산 정복! 레벨당 최종 공격력 +25%!', icon: 'penthouse' }
    ],
    // ALL-FEMALE 10 SD HEROINE COMPANIONS (3 Distinct Costume Illustration Sets: Stage 1 Summer Bikini -> Stage 2 Pro Dress -> Stage 3 Mythic Goddess!)
    COMPANIONS: [
      { id: 'al_1',  name: '복덕방 인턴 수연',       baseCost: 180,    costMult: 1.20, dpsRatio: 0.22, color: '#5eead4', projColor: '#99f6e4', desc: '보급상자 드랍 확률 +1.5%/Lv · 친절한 매물 브리핑 사격', tiers: ['🏖️ 민트 서머 비키니', '🎀 오피스 프로 배틀룩', '👑 에메랄드 대공비 드레스'] },
      { id: 'al_2',  name: '세무요정 지민',          baseCost: 1500,   costMult: 1.21, dpsRatio: 0.34, color: '#facc15', projColor: '#fef08a', desc: '터치 시 특별수당 증폭 + 황금 요정 마법탄 발사', tiers: ['🏖️ 옐로 스포티 비키니', '🎀 시크 세무 요정슈트', '👑 세라핌 황금 요정여왕'] },
      { id: 'al_3',  name: '경매 헌터 서아',         baseCost: 13000,  costMult: 1.22, dpsRatio: 0.50, color: '#fb7185', projColor: '#fda4af', desc: '급매물 스나이핑! 전체 월세 현금수익 +8%/Lv', tiers: ['🏖️ 레드 스트라이프 비키니', '🎀 크림슨 트렌치 헌터룩', '👑 진홍 불사조 발키리 여제'] },
      { id: 'al_4',  name: '인테리어 매지션 하윤',   baseCost: 130000, costMult: 1.23, dpsRatio: 0.72, color: '#f472b6', projColor: '#fbcfe8', desc: '별빛 설계도 폭격 + 보스 추가 피해 +12%/Lv', tiers: ['🏖️ 라벤더 별빛 비키니', '🎀 아티스트 스타 가디건', '👑 성좌 대마도사 프린세스'] },
      { id: 'al_5',  name: '여의도 퀸 채원',         baseCost: 1.4e6,  costMult: 1.24, dpsRatio: 0.98, color: '#c084fc', projColor: '#e9d5ff', desc: '황금 부채 마법탄 + 초당 강화석 생산 +7%/Lv', tiers: ['🏖️ 네이비 골드 리조트 비키니', '🎀 금융제국 임원 제복', '👑 백금 사파이어 여황제'] },
      { id: 'al_6',  name: '전설의 법무사 예린',     baseCost: 1.9e7,  costMult: 1.25, dpsRatio: 1.32, color: '#fde047', projColor: '#fef9c3', desc: '정의의 천칭 광선 + 갑주 장착 공격력 +10%/Lv', tiers: ['🏖️ 화이트 세일러 비키니', '🎀 정의의 화이트 제복', '👑 태양 성기사 대천사 발키리'] },
      { id: 'al_7',  name: '반포 스카이 아이돌 소희',baseCost: 3.0e8,  costMult: 1.26, dpsRatio: 1.75, color: '#fb923c', projColor: '#fed7aa', desc: '화려한 리본 오라 공격 + 치명타 확률 +1.5%/Lv', tiers: ['🏖️ 코랄 스파클 아이돌 비키니', '🎀 골드 스테이지 드레스', '👑 천상 스타아이돌 여황제'] },
      { id: 'al_8',  name: '두바이 골드 공주 나연',  baseCost: 6.0e9,  costMult: 1.27, dpsRatio: 2.30, color: '#34d399', projColor: '#a7f3d0', desc: '보석 홀 광선 폭격 + 치명타 피해량 +24%/Lv', tiers: ['🏖️ 에메랄드 리조트 비키니', '🎀 사막 실크 프린세스룩', '👑 황금 태양신전 대여신'] },
      { id: 'al_9',  name: '달빛 천문학자 아린',     baseCost: 1.4e11, costMult: 1.28, dpsRatio: 3.00, color: '#38bdf8', projColor: '#bae6fd', desc: '유리천장 호가 방어 & 신용점수 +14/Lv · 달빛 지팡이', tiers: ['🏖️ 스카이 사이버 비키니', '🎀 문라이트 우주 미니드레스', '👑 월광 성좌 우주 대여신'] },
      { id: 'al_10', name: '은하 성좌 여신 세라',    baseCost: 4.2e12, costMult: 1.29, dpsRatio: 4.10, color: '#fde68a', projColor: '#ffffff', desc: '성좌 탄막 폭격 + 김민준 최종 공격력 +16%/Lv', tiers: ['🏖️ 펄화이트 엔젤 비키니', '🎀 아크엔젤 천사 날개복', '👑 멀티버스 6익 창세 대여신'] }
    ],
    LANDMARKS: [
      { id: 'lm_skip',    name: '🚅 GTX-A 초고속 스킵 노선',      baseCost: 15, costStep: 14, icon: 'tower',     desc: '1방 컷(3배 오버킬) 시 보스 직행 스킵! 최종 공격력 ×1.25/Lv · 공속 +5%/Lv' },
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
    // Multi-Track Rich Reward Quests (Separate from normal kill cash -> huge dopamine bursts!)
    REPEAT_QUESTS: [
      { id: 'rq_kills',    icon: '⚔️', title: '몬스터 현상수배 토벌',  statKey: 'qKills',    baseGoal: 25,  goalMult: 1.45, cashSec: 90,  stoneSec: 55, boxes: 4, relicPts: 3 },
      { id: 'rq_boss',     icon: '👑', title: '수문장 보스 격파 지령',  statKey: 'qBoss',     baseGoal: 3,   goalMult: 1.50, cashSec: 150, stoneSec: 85, boxes: 6, relicPts: 6 },
      { id: 'rq_enhance',  icon: '🔨', title: '모루 대장간 장인 단련',  statKey: 'qEnhance',  baseGoal: 12,  goalMult: 1.45, cashSec: 110, stoneSec: 70, boxes: 5, relicPts: 4 },
      { id: 'rq_boxes',    icon: '📦', title: '새벽배송 갑주 대량 개봉',statKey: 'qBoxes',    baseGoal: 15,  goalMult: 1.55, cashSec: 120, stoneSec: 65, boxes: 6, relicPts: 5 },
      { id: 'rq_promote',  icon: '📈', title: '신분 계급·호봉 승급 달성',statKey: 'qPromote', baseGoal: 5,   goalMult: 1.45, cashSec: 140, stoneSec: 80, boxes: 5, relicPts: 6 },
      { id: 'rq_world',    icon: '🌍', title: '세계·우주 신도시 개척',  statKey: 'maxStage',  baseGoal: 15,  goalMult: 1.42, cashSec: 180, stoneSec: 110,boxes: 8, relicPts: 8 }
    ],
    QUIPS: [
      '대파대검부터 블랙홀 집행검까지! 64종 무기 다 모은다!!',
      '김부장 잔소리보다 내 집행검 크리티컬이 더 빠르다!!',
      '여성 용병단 10인 전원 출격! 코스튬 진화 화려하다!!',
      '치즈냥이랑 우주코기 펫 패시브 켜니까 재화가 폭주한다!!',
      '파리·런던·뉴욕·두바이 다 사고 이제 화성·토성·블랙홀로 간다!!',
      '모루 피버 터졌다! 지금 강화석 쏟아부으면 잭팟!!'
    ],
    getZoneInfo(stage) {
      const stg = Math.max(1, Math.floor(stage || 1));
      let chosen = this.WORLD_ZONES[0];
      for (let i = 0; i < this.WORLD_ZONES.length; i++) {
        if (stg >= this.WORLD_ZONES[i].minStage) chosen = this.WORLD_ZONES[i];
        else break;
      }
      if (stg >= 1450) {
        const extraLoop = this.WORLD_ZONES.slice(12); // Deep astronomical space cycle
        const pick = extraLoop[Math.floor((stg - 1450) / 80) % extraLoop.length];
        const cycleN = Math.floor((stg - 1450) / (80 * extraLoop.length)) + 2;
        return Object.assign({}, pick, { name: `${pick.name} [심우주 ${cycleN}구역]` });
      }
      return chosen;
    },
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
      const baseCost = Math.min(1e295, 8.0e70 * Math.pow(210, extra + 1));
      const ceil = base.ceiling
        ? { name: `[${awakening}차 각성] ${base.ceiling.name}`, baseRate: Math.max(2.5, base.ceiling.baseRate * 0.75), jump: base.ceiling.jump }
        : null;
      return {
        id: idx,
        awakening,
        rankInCycle: subIdx + 1,
        title: `${ico} [${awakening}차 각성] ${cleanName}`,
        shortTitle: `${ico} ${cleanName}`,
        skin: 16 + ((awakening + subIdx) % 16),
        laborEff: 0.002,
        basePromoteCost: baseCost,
        ceiling: ceil
      };
    },
    getWeaponData(tier) {
      const t = Math.max(0, Math.floor(tier || 0));
      if (t < this.WEAPONS.length) return this.WEAPONS[t];
      const extra = t - this.WEAPONS.length; // 0 => T65
      const gen = Math.floor(extra / 16) + 2;
      const baseRef = this.WEAPONS[48 + (extra % 16)];
      const prefixes = ['초신성', '성운제왕', '시공간', '은하창세', '차원군주', '영원불멸', '우주종결', '절대창세'];
      const nouns = ['빙하성검', '펄사검', '문스톤창', '월광집행검', '태양플레어', '올림푸스검', '대적점검', '토성고리검', '중력참마도', '해왕삼지창', '프록시마검', '다이아행성검', '다이슨성검', '안드로메다검', '블랙홀검', '멀티버스검'];
      return {
        id: t,
        spriteId: baseRef.spriteId,
        awakeningTag: `[${gen}차 각성] `,
        baseName: `${prefixes[extra % 8]} ${nouns[extra % 16]}`,
        name: `[${gen}차 각성] ${prefixes[extra % 8]} ${nouns[extra % 16]}`,
        baseAtk: Math.min(1e280, 1.7e26 * Math.pow(2.85, extra + 1)),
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
