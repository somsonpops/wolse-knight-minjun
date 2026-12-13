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
      { id: 15, unlockRank: 33, name: '초신성 절대창세 황금신',   tag: '종결 스킨',  desc: '블랙홀 M87* 너머 절대창세의 화신' },
      // Pack D — 8 Cosmic Awakening Tier SD Costumes (32..39, 1차 각성 고인물 전용!)
      { id: 32, unlockRank: 36, name: '태양신 아폴론 성기사',     tag: '1차 각성',   desc: '태양 왕관과 순백 황금갑주의 찬란한 태양기사' },
      { id: 33, unlockRank: 38, name: '은하수 발키리 황제',       tag: '1차 각성',   desc: '은하수 성운이 흐르는 별빛 망토의 제왕' },
      { id: 34, unlockRank: 40, name: '양자 건담SD 제로',         tag: '1차 각성',   desc: '순백-시안 차세대 양자컴퓨팅 메카나이트' },
      { id: 35, unlockRank: 42, name: '퀘이사 플라즈마 제왕',     tag: '1차 각성',   desc: '흑요석 갑주에 초신성 코어를 품은 패왕' },
      { id: 36, unlockRank: 44, name: '암흑물질 보이드 군주',     tag: '1차 각성',   desc: '우주의 85% 암흑물질을 지배하는 어둠의 황제' },
      { id: 37, unlockRank: 46, name: '초신성 황금불사조 기사',   tag: '1차 각성',   desc: '불멸의 황금 화염 날개를 펼친 초신성 기사' },
      { id: 38, unlockRank: 48, name: '성운 크리스탈 대마도사',   tag: '1차 각성',   desc: '독수리 성운의 별빛 마력을 다루는 대마도사' },
      { id: 39, unlockRank: 50, name: '시간의 수호자 크로노스',   tag: '1차 각성',   desc: '황금 시계 톱니 후광으로 시공간을 제어하는 수호자' },
      // Pack E — 8 Mythic Multiverse & Genesis Endgame SD Costumes (40..47, 2차 각성+ 초월 종결!)
      { id: 40, unlockRank: 54, name: '빅뱅 창세 빛의 대제',      tag: '2차 각성',   desc: '우주 탄생의 첫 빛을 두른 절대 창세 황제' },
      { id: 41, unlockRank: 58, name: '오메가 멀티버스 성좌신',   tag: '2차 각성',   desc: '행성 궤도 고리가 회전하는 다중우주 성좌신' },
      { id: 42, unlockRank: 62, name: '안드로메다 은하황제',      tag: '2차 각성',   desc: '1조 개의 별을 품은 은하 제국의 절대 황제' },
      { id: 43, unlockRank: 66, name: '사건지평선 블랙홀신',      tag: '2차 각성',   desc: '강착원반 후광을 두른 TON 618 블랙홀의 화신' },
      { id: 44, unlockRank: 70, name: '천상 백금세라핌 사령관',   tag: '2차 각성',   desc: '여섯 날개를 펼친 순백 백금 대천사 총사령관' },
      { id: 45, unlockRank: 74, name: '무한차원 아스트랄 로드',   tag: '3차 각성',   desc: '차원 크리스탈 조각이 떠다니는 시공 지배자' },
      { id: 46, unlockRank: 78, name: '우주건담SD 오메가 골드',   tag: '3차 각성',   desc: '순금 장갑과 빔 날개를 장착한 궁극 SD 메카' },
      { id: 47, unlockRank: 84, name: '절대창세 태초의 김민준',   tag: '신화 종결',  desc: '고시원 월세전사에서 멀티버스 창조주가 된 전설!' }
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

    // 82 REAL-WORLD ZONES: Korea Eup/Myeon/Ri -> Regional/Metro -> Seoul Flagship -> Global Top-GDP 16 Nations -> Solar System -> Confirmed Exoplanets -> Nebulae -> Galaxies -> Quasars!
    WORLD_ZONES: [
      // Phase 1: 대한민국 지방 읍·면·리 → 혁신도시 → 광역시 → 수도권 → 서울 대장주 (1~600지구, 15단계!)
      { minStage: 1,    bg: 'kr_rural',      name: '🌾 전남 해남군 송지면 땅끝리',   region: '🇰🇷 대한민국 지방',  fact: '보증금 100만원 시골 촌집 버스정류장에서 집행검 전설이 시작됩니다!' },
      { minStage: 25,   bg: 'kr_rural',      name: '🏡 충남 부여군 부여읍 읍내',     region: '🇰🇷 대한민국 읍내',  fact: '농협 하나로마트와 5일장이 열리는 정겨운 충청 읍내 상권 입성!' },
      { minStage: 55,   bg: 'alleys',        name: '🏔️ 강원 원주시 무실동 혁신도시', region: '🇰🇷 대한민국 지방',  fact: 'KTX 개통으로 수도권과 연결된 강원권 거점 신도시 진출!' },
      { minStage: 90,   bg: 'pangyo',        name: '🔬 대전 유성구 도룡동 연구단지', region: '🇰🇷 대한민국 광역',  fact: '대한민국 과학기술의 심장, 대덕특구 R&D 브레인 벨트!' },
      { minStage: 130,  bg: 'gangnam',       name: '🍎 대구 수성구 범어동 학군지',   region: '🇰🇷 대한민국 광역',  fact: '영남권 최고 교육·주거 1번지, 수성구 범어네거리 입성!' },
      { minStage: 170,  bg: 'kr_busan',      name: '🌊 부산 해운대 마린시티·광안대교',region: '🇰🇷 대한민국 광역', fact: '광안대교 영구 오션뷰 초고층 마천루! 영남권 부촌의 정점!' },
      { minStage: 210,  bg: 'kr_songdo',     name: '🏙️ 인천 송도 국제도시 센트럴파크',region: '🇰🇷 수도권 진출',  fact: '미래형 수상공원과 국제업무지구가 빛나는 수도권 서해 관문!' },
      { minStage: 250,  bg: 'newtown',       name: '🚅 경기 화성 동탄2 GTX 신도시',  region: '🇰🇷 수도권 신도시',  fact: 'GTX-A 초고속 개통으로 강남 20분 출근 혁명이 시작된 신도시!' },
      { minStage: 290,  bg: 'pangyo',        name: '⌨️ 경기 성남 판교 테크노밸리',   region: '🇰🇷 수도권 IT',      fact: '대한민국 IT·유니콘·스톡옵션의 심장, 야근의 불빛이 꺼지지 않는 곳!' },
      { minStage: 330,  bg: 'newtown',       name: '🏗️ 경기 분당·과천 선도지구',     region: '🇰🇷 준강남 입성',    fact: '재건축 선도지구 & 과천정부청사! 서울 입성 직전 마지막 관문!' },
      { minStage: 375,  bg: 'alleys',        name: '🏮 서울 노량진·마용성 한강벨트', region: '🇰🇷 서울 입성!',     fact: '드디어 서울특별시 입성! 고시원 전설에서 마포·용산·성동 한강벨트로!' },
      { minStage: 420,  bg: 'kr_jamsil',     name: '🗼 서울 송파 잠실 롯데월드타워', region: '🇰🇷 서울 강남3구',   fact: '555m 대한민국 최고층 마천루와 석촌호수 엘·리·트 대단지 정복!' },
      { minStage: 465,  bg: 'gangnam',       name: '🏦 서울 강남 테헤란로 금융밸리', region: '🇰🇷 서울 강남3구',   fact: '초고층 빌딩 숲과 프라이빗 뱅킹이 밀집한 대한민국 자본의 중심지!' },
      { minStage: 510,  bg: 'kr_jamsil',     name: '👑 서울 압구정·한남동 더힐',     region: '🇰🇷 서울 하이엔드',  fact: '대한민국 초고가 하이엔드 랜드마크, 한강 영구조망 절대 부촌!' },
      { minStage: 555,  bg: 'banpo',         name: '💎 서울 서초 반포 아크로 대장주', region: '🇰🇷 서울 절대대장',  fact: '대한민국 부동산 절대 대장주 완전 정복! 이제 세계 GDP 톱 국가로!' },
      // Phase 2: 전세계 GDP 순위 기준 글로벌 주요국 대도시 투어 (601~1510지구, 16개국!)
      { minStage: 601,  bg: 'kr_songdo',     name: '🇸🇬 싱가포르 마리나베이',         region: '🌏 세계 GDP 투어',  fact: '아시아 최고 1인당 GDP 금융 허브! 하늘 위 마리나베이 스카이라인.' },
      { minStage: 650,  bg: 'venice',        name: '🇨🇭 스위스 취리히·융프라우',      region: '🌍 세계 GDP 투어',  fact: '1인당 GDP 세계 최상위 · 글로벌 프라이빗 뱅킹과 알프스의 나라!' },
      { minStage: 700,  bg: 'dubai',         name: '🇦🇪 UAE 두바이 부르즈 칼리파',    region: '🌏 세계 GDP 투어',  fact: '사막 위 828m 세계 최고층 마천루와 오일머니 황금 인공섬!' },
      { minStage: 750,  bg: 'kr_busan',      name: '🇦🇺 호주 시드니 오페라 하버',     region: '🌏 세계 GDP 12위',  fact: '남반구 최대 금융·항구 도시! 하버브릿지 영구 조망권 확보.' },
      { minStage: 800,  bg: 'venice',        name: '🇪🇸 스페인 마드리드·바르셀로나',  region: '🌍 세계 GDP 15위',  fact: '지중해 유럽의 햇살과 가우디 건축이 빛나는 이베리아 경제 중심!' },
      { minStage: 850,  bg: 'world_brazil',  name: '🇲🇽 멕시코시티 레포르마 대로',    region: '🌎 세계 GDP 13위',  fact: '북중미 최대 메가시티! 고원 위 라틴아메리카 제조·금융 허브.' },
      { minStage: 900,  bg: 'world_brazil',  name: '🇧🇷 브라질 리우 코파카바나',      region: '🌎 세계 GDP 10위',  fact: '남미 최대 경제 대국! 코파카바나 해변과 슈가로프 산의 황금 노을.' },
      { minStage: 955,  bg: 'kr_songdo',     name: '🇨🇦 캐나다 토론토 CN타워',        region: '🌎 세계 GDP 9위',   fact: 'G7 북미 자원·금융 강국! 온타리오 호수변 초고층 스카이라인.' },
      { minStage: 1010, bg: 'venice',        name: '🇮🇹 이탈리아 베네치아·밀라노',    region: '🌍 세계 GDP 8위',   fact: 'G7 유럽 명품·디자인 경제 대국! 수상 궁전과 밀라노 금융가.' },
      { minStage: 1065, bg: 'paris',         name: '🇫🇷 프랑스 파리 에펠탑 센강',     region: '🌍 세계 GDP 7위',   fact: '유럽 문화·럭셔리·금융의 심장! 센강과 황금빛 에펠탑 1급지.' },
      { minStage: 1120, bg: 'london',        name: '🇬🇧 영국 런던 빅벤·시티 금융가',  region: '🌍 세계 GDP 6위',   fact: '글로벌 외환·파운드 금융의 고향! 타워브릿지와 빅벤 영구 조망.' },
      { minStage: 1180, bg: 'world_india',   name: '🇮🇳 인도 뭄바이 게이트웨이',      region: '🌏 세계 GDP 5위',   fact: '인구 14억 초고속 성장 대국! 아라비아해 타지마할 팰리스와 금융 중심.' },
      { minStage: 1240, bg: 'tokyo',         name: '🇯🇵 일본 도쿄 신주쿠·긴자',       region: '🌏 세계 GDP 4위',   fact: '세계 최대 도시권 도쿄! 신주쿠 네온과 긴자 초고가 황금 상권.' },
      { minStage: 1300, bg: 'world_germany', name: '🇩🇪 독일 프랑크푸르트 ECB 타워',  region: '🌍 세계 GDP 3위',   fact: '유럽 최대 경제 대국! 유럽중앙은행(ECB)과 마인강 금융 마천루.' },
      { minStage: 1365, bg: 'world_china',   name: '🇨🇳 중국 상하이 푸둥 동방명주',   region: '🌏 세계 GDP 2위',   fact: '아시아 초대형 금융 마천루! 황푸강 와이탄과 푸둥 동방명주 야경.' },
      { minStage: 1435, bg: 'manhattan',     name: '🇺🇸 미국 뉴욕 맨해튼 월스트리트', region: '🌎 세계 GDP 1위',   fact: '지구 최강 자본주의 심장부! 지구 전체 정복 완료 — 이제 우주로 출항!' },
      // Phase 3: 태양계 행성 & 주요 위성 (지구에서 먼 거리순 21개 천체, 1510~2800지구)
      { minStage: 1510, bg: 'lunar',         name: '🌕 달 (Moon)',                   region: '🚀 태양계',         fact: '지구에서 38만 km · 빛으로 1.28초 거리! 지구의 유일한 자연 위성.' },
      { minStage: 1570, bg: 'venus',         name: '💛 금성 (Venus)',                region: '🚀 태양계',         fact: '지구에서 약 4,100만 km · 가장 가까운 행성! 두꺼운 황금 구름과 465℃ 표면.' },
      { minStage: 1630, bg: 'mars',          name: '🔴 화성 (Mars)',                 region: '🚀 태양계',         fact: '지구에서 약 7,800만 km · 태양계 최고봉 올림푸스 화산(22km) 보유!' },
      { minStage: 1690, bg: 'mars',          name: '🪨 포보스 · 데이모스 (화성 위성)', region: '🚀 태양계 위성',    fact: '화성 주위를 도는 두 개의 작은 감자 모양 위성! 우주 전초기지 후보.' },
      { minStage: 1750, bg: 'exoplanet',     name: '☄️ 수성 (Mercury)',              region: '🚀 태양계',         fact: '지구에서 약 9,200만 km · 태양에 가장 가깝고 일교차가 600℃인 행성.' },
      { minStage: 1810, bg: 'lunar',         name: '🪨 세레스 (소행성대 왜소행성)',   region: '🚀 태양계',         fact: '지구에서 약 2.7억 km · 화성과 목성 사이 소행성대 최대 천체(지름 940km).' },
      { minStage: 1875, bg: 'jupiter',       name: '🟠 목성 (Jupiter)',              region: '🚀 태양계',         fact: '지구에서 약 6.3억 km · 지구 1,300개가 들어가는 태양계 최대 가스행성.' },
      { minStage: 1940, bg: 'exoplanet',     name: '🌋 이오 (목성 화산 위성)',        region: '🚀 태양계 위성',    fact: '목성의 강한 조석력으로 400개 이상의 활화산이 끊임없이 분출하는 위성!' },
      { minStage: 2005, bg: 'europa',        name: '🧊 유로파 (목성 얼음바다 위성)',  region: '🚀 태양계 위성',    fact: '두꺼운 얼음 지각 아래 지구 바다의 2배 규모 액체 바다가 숨겨진 생명 후보!' },
      { minStage: 2070, bg: 'jupiter',       name: '🌕 가니메데 (태양계 최대 위성)',  region: '🚀 태양계 위성',    fact: '지름 5,268km로 수성보다도 크며 자체 자기장을 지닌 목성의 거대 위성.' },
      { minStage: 2135, bg: 'saturn',        name: '🪐 토성 (Saturn)',               region: '🚀 태양계',         fact: '지구에서 약 12.8억 km · 물보다 밀도가 낮고 장대한 얼음 고리를 지닌 행성.' },
      { minStage: 2200, bg: 'venus',         name: '🟠 타이탄 (토성 메탄호수 위성)',  region: '🚀 태양계 위성',    fact: '짙은 주황색 대기와 액체 메탄·에탄의 강과 바다가 존재하는 신비의 위성.' },
      { minStage: 2265, bg: 'europa',        name: '❄️ 엔셀라두스 (토성 간헐천 위성)',region: '🚀 태양계 위성',    fact: '남극에서 우주 공간으로 거대한 얼음 물기둥을 뿜어내는 순백의 위성!' },
      { minStage: 2330, bg: 'neptune',       name: '🔵 천왕성 (Uranus)',             region: '🚀 태양계',         fact: '지구에서 약 27.2억 km · 자전축이 98도 누워서 굴러가는 메탄 얼음 거인.' },
      { minStage: 2395, bg: 'europa',        name: '🧊 미란다 (천왕성 절벽 위성)',    region: '🚀 태양계 위성',    fact: '태양계 최고 높이인 20km 수직 얼음 절벽(베로나 루페스)이 솟은 위성.' },
      { minStage: 2460, bg: 'neptune',       name: '🌊 해왕성 (Neptune)',            region: '🚀 태양계',         fact: '지구에서 약 43.5억 km · 초속 500m 폭풍이 불고 다이아몬드 비가 내리는 행성.' },
      { minStage: 2525, bg: 'europa',        name: '❄️ 트리톤 (해왕성 역행 위성)',    region: '🚀 태양계 위성',    fact: '영하 235℃ 질소 간헐천이 분출하며 해왕성과 반대 방향으로 공전하는 위성.' },
      { minStage: 2590, bg: 'lunar',         name: '🤍 명왕성 · 카이퍼 벨트',        region: '🚀 태양계 외곽',    fact: '지구에서 약 59억 km · 표면에 거대한 하트(톰보 지역) 빙하가 있는 왜소행성.' },
      { minStage: 2660, bg: 'europa',        name: '❄️ 에리스 · 세드나 (산란원반)',   region: '🚀 태양계 외곽',    fact: '지구에서 약 144억 km · 명왕성보다 무거운 왜소행성 에리스와 극원거리 세드나.' },
      { minStage: 2730, bg: 'galaxy',        name: '🛰️ 보이저 1호 헬리오포즈',       region: '🚀 성간 경계',      fact: '지구에서 245억 km · 태양풍이 멈추고 성간 우주가 시작되는 인류 최원거리 경계!' },
      { minStage: 2800, bg: 'nebula',        name: '☄️ 오르트 구름 (Oort Cloud)',    region: '🚀 태양계 최외곽',  fact: '태양에서 최대 1~2광년 · 수조 개의 얼음 혜성이 태양계를 감싼 거대 구형 껍질.' },
      // Phase 4: 천문학계 실측 확인 외계행성 거리순 (16개, 2875~4120지구)
      { minStage: 2875, bg: 'mars',          name: '⭐ 프록시마 센타우리 b',         region: '✨ 외계행성',       fact: '지구에서 4.24광년 · 태양계 밖에서 지구와 가장 가까운 암석형 외계행성!' },
      { minStage: 2950, bg: 'exoplanet',     name: '🔴 바너드별 b (Barnard b)',      region: '✨ 외계행성',       fact: '지구에서 5.96광년 · 밤하늘에서 가장 빠르게 움직이는 적색왜성 주위의 행성.' },
      { minStage: 3025, bg: 'mars',          name: '🐺 울프 1061c (Wolf 1061c)',     region: '✨ 외계행성',       fact: '지구에서 13.8광년 · 골디락스 존에 위치한 지구 4.3배 질량의 슈퍼지구.' },
      { minStage: 3100, bg: 'venus',         name: '🌅 글리제 667Cc (삼중성계)',      region: '✨ 외계행성',       fact: '지구에서 23.6광년 · 하늘에 태양이 세 개 떠 있는 삼중성계의 거주가능 후보!' },
      { minStage: 3175, bg: 'galaxy',        name: '🌍 트라피스트-1e (TRAPPIST-1)',  region: '✨ 외계행성',       fact: '지구에서 40광년 · 7개의 지구형 행성이 옹기종기 모인 대표적 생명 탐사 행성.' },
      { minStage: 3250, bg: 'exoplanet',     name: '💎 55 Cancri e (다이아 행성)',   region: '✨ 외계행성',       fact: '지구에서 41광년 · 탄소가 초고압으로 뭉쳐 내부가 거대한 다이아몬드와 용암!' },
      { minStage: 3325, bg: 'europa',        name: '🌊 글리제 1214b (물의 행성)',     region: '✨ 외계행성',       fact: '지구에서 48광년 · 행성 전체가 수백 km 깊이의 뜨거운 초임계 바다로 덮인 세계.' },
      { minStage: 3400, bg: 'neptune',       name: '💠 HD 189733b (유리비 행성)',    region: '✨ 외계행성',       fact: '지구에서 64.5광년 · 코발트빛 하늘에서 시속 8,700km로 녹은 유리 비가 가로로 쏟아짐!' },
      { minStage: 3480, bg: 'neptune',       name: '🌊 K2-18b (JWST 해양후보)',      region: '✨ 외계행성',       fact: '지구에서 124광년 · 제임스 웹 우주망원경이 메탄과 이산화탄소를 포착한 히시안 행성!' },
      { minStage: 3560, bg: 'jupiter',       name: '🔥 HD 209458b 오시리스',         region: '✨ 외계행성',       fact: '지구에서 159광년 · 인류 최초로 통과법과 대기가 관측된 증발하는 뜨거운 목성.' },
      { minStage: 3640, bg: 'saturn',        name: '💍 J1407b (슈퍼 토성 434광년)',  region: '✨ 외계행성',       fact: '지구에서 434광년 · 토성 고리의 200배 크기(지름 1.8억 km) 초대형 고리를 가진 행성!' },
      { minStage: 3720, bg: 'mars',          name: '🌿 케플러-186f (첫 지구크기)',   region: '✨ 외계행성',       fact: '지구에서 582광년 · 생명 거주가능 영역에서 최초로 발견된 지구 크기 암석 행성.' },
      { minStage: 3800, bg: 'neptune',       name: '🌟 케플러-22b (슈퍼지구)',       region: '✨ 외계행성',       fact: '지구에서 638광년 · 지구 반지름의 2.4배, 평균온도 22℃로 추정되는 바다 행성.' },
      { minStage: 3880, bg: 'exoplanet',     name: '🌑 WASP-12b (칠흑 달걀 행성)',   region: '✨ 외계행성',       fact: '지구에서 1,410광년 · 빛의 94%를 흡수하고 별의 중력에 달걀처럼 늘어난 행성.' },
      { minStage: 3960, bg: 'venus',         name: '🌎 케플러-452b (제2의 지구)',    region: '✨ 외계행성',       fact: '지구에서 1,800광년 · 태양과 매우 닮은 별을 385일 주기로 도는 지구의 사촌!' },
      { minStage: 4040, bg: 'quasar',        name: '⚡ PSR B1257+12 (펄사 행성)',    region: '✨ 극한 행성',      fact: '지구에서 2,300광년 · 초신성 잔해 중성자별 주위를 도는 인류 최초 발견 외계행성!' },
      // Phase 5: 거대 성운 & 우리은하 중심 (4개, 4120~4550지구)
      { minStage: 4120, bg: 'nebula',        name: '💥 게 성운 M1 (초신성 잔해)',    region: '🌌 우리은하',       fact: '지구에서 6,500광년 · 1054년 고려사에도 기록된 낮에도 보인 초신성 폭발의 흔적!' },
      { minStage: 4220, bg: 'nebula',        name: '🏛️ 창조의 기둥 (독수리 성운)',   region: '🌌 우리은하',       fact: '지구에서 7,000광년 · 길이 5광년에 달하는 거대 가스 기둥 속에서 아기 별들이 탄생!' },
      { minStage: 4320, bg: 'nebula',        name: '✨ 용골자리 성운 (카리나 성운)', region: '🌌 우리은하',       fact: '지구에서 8,500광년 · 제임스 웹 망원경 첫 공개 사진 "우주 절벽"의 찬란한 별 요람.' },
      { minStage: 4430, bg: 'blackhole',     name: '🕳️ 궁수자리 A* (우리은하 중심)', region: '🌌 은하 중심',      fact: '지구에서 26,000광년 · 태양 질량 430만 배! 우리은하 전체를 붙드는 중심 블랙홀.' },
      // Phase 6: 외부 은하 · 초은하단 · 퀘이사 · 관측가능 우주 끝 (12개, 4550~6200+지구!)
      { minStage: 4550, bg: 'galaxy',        name: '🌌 대마젤란 은하 (LMC)',         region: '🌌 국부은하군',     fact: '지구에서 16만 광년 · 남반구 밤하늘을 수놓는 우리은하의 최대 위성 은하.' },
      { minStage: 4670, bg: 'galaxy',        name: '🌌 안드로메다 은하 (M31)',       region: '🌌 국부은하군',     fact: '지구에서 250만 광년 · 약 1조 개의 별이 빛나며 45억 년 뒤 우리은하와 충돌 합병!' },
      { minStage: 4790, bg: 'nebula',        name: '🌀 삼각형자리 은하 (M33)',       region: '🌌 국부은하군',     fact: '지구에서 273만 광년 · 안드로메다 옆에서 초고속으로 별을 생산하는 나선은하.' },
      { minStage: 4920, bg: 'galaxy',        name: '🌀 소용돌이 은하 (M51)',         region: '🌌 심우주 은하',    fact: '지구에서 2,300만 광년 · 완벽한 황금 나선팔을 뽐내는 최초의 나선구조 발견 은하.' },
      { minStage: 5050, bg: 'saturn',        name: '👒 솜브레로 은하 (M104)',        region: '🌌 심우주 은하',    fact: '지구에서 2,900만 광년 · 멕시코 모자처럼 빛나는 우아한 황금빛 먼지 고리 은하.' },
      { minStage: 5180, bg: 'blackhole',     name: '🕳️ 블랙홀 M87* (처녀자리 은하)', region: '🌌 초은하단',       fact: '지구에서 5,500만 광년 · 태양 질량 65억 배! 인류가 최초로 직접 촬영한 블랙홀.' },
      { minStage: 5320, bg: 'quasar',        name: '🕸️ 라니아케아 초은하단',         region: '🌌 초은하단',       fact: '지름 5.2억 광년 · 우리은하를 포함한 10만 개 은하가 모인 "헤아릴 수 없는 천국"!' },
      { minStage: 5460, bg: 'quasar',        name: '⚡ 퀘이사 3C 273 (초광휘 핵)',   region: '🌌 심우주 퀘이사',  fact: '지구에서 24억 광년 · 태양 4조 개 밝기로 빛나는 인류 최초 발견 퀘이사!' },
      { minStage: 5620, bg: 'quasar',        name: '🕳️ TON 618 (초극대질량 블랙홀)', region: '🌌 심우주 퀘이사',  fact: '지구에서 104억 광년 · 태양 질량 660억 배! 사건지평선 안에 태양계 수십 개가 들어감!' },
      { minStage: 5790, bg: 'nebula',        name: '🌟 GN-z11 (태초의 원시은하)',    region: '🌌 태초 우주',      fact: '지구에서 320억 광년(공변거리) · 빅뱅 직후 4억 년 만에 태어난 고대 은하.' },
      { minStage: 5970, bg: 'quasar',        name: '🔭 JADES-GS-z14-0 (JWST 끝)',    region: '🌌 우주 최원거리',  fact: '지구에서 338억 광년 · 제임스 웹 망원경이 확인한 인류 역사상 가장 먼 은하!' },
      { minStage: 6180, bg: 'quasar',        name: '🌈 우주배경복사 CMB · 멀티버스', region: '✨ 관측가능 우주 끝',fact: '지구에서 465억 광년 · 빅뱅의 잔광을 넘어 끝없는 다중우주 차원으로 도약!' }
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
      { id: 63, spriteId: 31, name: '✨ 멀티버스 절대등기 창세집행검',baseAtk: 1.7e26,   waveCount: 10,waveColor: '#fef08a', aura: '#ec4899', bladeP: '#ffffff', hiltP: '#ffd166', sfx: 'swing_laser' },
      // V8.0 Cosmic Moon, Exoplanet & Nebula Weapons (T65 ~ T80, spriteId 64..79)
      { id: 64, spriteId: 64, name: '🌋 이오 유황화산 마그마 대검',    baseAtk: 4.8e26,   waveCount: 10,waveColor: '#fb923c', aura: '#ea580c', bladeP: '#fed7aa', hiltP: '#7c2d12', sfx: 'swing_heavy' },
      { id: 65, spriteId: 65, name: '🧊 유로파 얼음바다 크리스탈 창',  baseAtk: 1.4e27,   waveCount: 10,waveColor: '#7dd3fc', aura: '#0ea5e9', bladeP: '#e0f2fe', hiltP: '#0369a1', sfx: 'swing_laser' },
      { id: 66, spriteId: 66, name: '🟠 타이탄 메탄폭풍 초승달 낫',    baseAtk: 3.9e27,   waveCount: 10,waveColor: '#f59e0b', aura: '#d97706', bladeP: '#fde68a', hiltP: '#78350f', sfx: 'swing_heavy' },
      { id: 67, spriteId: 67, name: '❄️ 엔셀라두스 간헐천 빙결도',     baseAtk: 1.1e28,   waveCount: 10,waveColor: '#bae6fd', aura: '#38bdf8', bladeP: '#ffffff', hiltP: '#0284c7', sfx: 'swing_light' },
      { id: 68, spriteId: 68, name: '🤍 명왕성 하트빙하 절대 해머',    baseAtk: 3.2e28,   waveCount: 10,waveColor: '#cbd5e1', aura: '#60a5fa', bladeP: '#f8fafc', hiltP: '#334155', sfx: 'swing_heavy' },
      { id: 69, spriteId: 69, name: '🛰️ 보이저 골든레코드 태양검',     baseAtk: 9.2e28,   waveCount: 10,waveColor: '#fde047', aura: '#eab308', bladeP: '#fef08a', hiltP: '#a16207', sfx: 'swing_laser' },
      { id: 70, spriteId: 70, name: '☄️ 오르트 구름 혜성 빙결창',      baseAtk: 2.6e29,   waveCount: 10,waveColor: '#38bdf8', aura: '#6366f1', bladeP: '#e0f2fe', hiltP: '#312e81', sfx: 'swing_laser' },
      { id: 71, spriteId: 71, name: '🔴 바너드별 적색왜성 화염검',     baseAtk: 7.5e29,   waveCount: 10,waveColor: '#f87171', aura: '#dc2626', bladeP: '#fecaca', hiltP: '#7f1d1d', sfx: 'swing_heavy' },
      { id: 72, spriteId: 72, name: '💠 HD-189733b 유리비 레이피어',   baseAtk: 2.1e30,   waveCount: 10,waveColor: '#60a5fa', aura: '#2563eb', bladeP: '#dbeafe', hiltP: '#1e3a8a', sfx: 'swing_light' },
      { id: 73, spriteId: 73, name: '🌊 K2-18b 심해 히시안 삼지창',    baseAtk: 6.1e30,   waveCount: 10,waveColor: '#22d3ee', aura: '#0d9488', bladeP: '#a5f3fc', hiltP: '#115e59', sfx: 'swing_laser' },
      { id: 74, spriteId: 74, name: '🌎 케플러-452b 에메랄드 성검',    baseAtk: 1.7e31,   waveCount: 10,waveColor: '#34d399', aura: '#059669', bladeP: '#a7f3d0', hiltP: '#065f46', sfx: 'swing_light' },
      { id: 75, spriteId: 75, name: '⚡ 펄사 중성자별 빔 배틀액스',    baseAtk: 5.0e31,   waveCount: 10,waveColor: '#67e8f9', aura: '#0284c7', bladeP: '#cffafe', hiltP: '#1e3a8a', sfx: 'swing_heavy' },
      { id: 76, spriteId: 76, name: '💥 게 성운 초신성 은하대검',      baseAtk: 1.4e32,   waveCount: 10,waveColor: '#fb923c', aura: '#9333ea', bladeP: '#fed7aa', hiltP: '#581c87', sfx: 'swing_laser' },
      { id: 77, spriteId: 77, name: '🏛️ 창조의 기둥 별의 용광로검',    baseAtk: 4.1e32,   waveCount: 10,waveColor: '#2dd4bf', aura: '#f59e0b', bladeP: '#ccfbf1', hiltP: '#b45309', sfx: 'swing_laser' },
      { id: 78, spriteId: 78, name: '🔥 카리나 성운 천사화염 대검',    baseAtk: 1.2e33,   waveCount: 10,waveColor: '#fb7185', aura: '#e11d48', bladeP: '#fecdd3', hiltP: '#9f1239', sfx: 'swing_laser' },
      { id: 79, spriteId: 79, name: '🕳️ 궁수자리 A* 은하중심 할버드',  baseAtk: 3.4e33,   waveCount: 10,waveColor: '#fbbf24', aura: '#18181b', bladeP: '#fde68a', hiltP: '#d97706', sfx: 'swing_heavy' },
      // V8.0 Deep Galaxy, Quasar & Multiverse Mythic Weapons (T81 ~ T96, spriteId 80..95)
      { id: 80, spriteId: 80, name: '🌌 대마젤란 성좌 클레이모어',     baseAtk: 9.8e33,   waveCount: 10,waveColor: '#93c5fd', aura: '#3b82f6', bladeP: '#dbeafe', hiltP: '#1d4ed8', sfx: 'swing_laser' },
      { id: 81, spriteId: 81, name: '🌀 삼각형자리 나선은하 쌍검',     baseAtk: 2.8e34,   waveCount: 10,waveColor: '#c084fc', aura: '#7c3aed', bladeP: '#f3e8ff', hiltP: '#4c1d95', sfx: 'swing_laser' },
      { id: 82, spriteId: 82, name: '🌀 소용돌이 M51 보텍스 대검',     baseAtk: 8.1e34,   waveCount: 10,waveColor: '#818cf8', aura: '#312e81', bladeP: '#e0e7ff', hiltP: '#1e1b4b', sfx: 'swing_heavy' },
      { id: 83, spriteId: 83, name: '👒 솜브레로 M104 황금고리검',     baseAtk: 2.3e35,   waveCount: 10,waveColor: '#fde047', aura: '#ca8a04', bladeP: '#fef9c3', hiltP: '#854d0e', sfx: 'swing_laser' },
      { id: 84, spriteId: 84, name: '🕸️ 라니아케아 초은하단 신검',     baseAtk: 6.7e35,   waveCount: 10,waveColor: '#fcd34d', aura: '#d97706', bladeP: '#fef3c7', hiltP: '#92400e', sfx: 'swing_laser' },
      { id: 85, spriteId: 85, name: '⚡ 퀘이사 3C-273 하이퍼빔 랜스',  baseAtk: 1.9e36,   waveCount: 10,waveColor: '#38bdf8', aura: '#0284c7', bladeP: '#ffffff', hiltP: '#0c4a6e', sfx: 'swing_laser' },
      { id: 86, spriteId: 86, name: '🕳️ TON 618 특이점 절단 대검',    baseAtk: 5.5e36,   waveCount: 10,waveColor: '#f97316', aura: '#09090b', bladeP: '#fed7aa', hiltP: '#ea580c', sfx: 'swing_heavy' },
      { id: 87, spriteId: 87, name: '🌟 GN-z11 태초 여명 카타나',      baseAtk: 1.6e37,   waveCount: 10,waveColor: '#fda4af', aura: '#fb7185', bladeP: '#ffe4e6', hiltP: '#be123c', sfx: 'swing_light' },
      { id: 88, spriteId: 88, name: '🔭 제임스웹 황금벌집 거울대검',   baseAtk: 4.5e37,   waveCount: 10,waveColor: '#facc15', aura: '#b45309', bladeP: '#fef08a', hiltP: '#1e293b', sfx: 'swing_heavy' },
      { id: 89, spriteId: 89, name: '🌈 우주배경복사 프리즘 성검',     baseAtk: 1.3e38,   waveCount: 10,waveColor: '#f0abfc', aura: '#38bdf8', bladeP: '#ffffff', hiltP: '#eab308', sfx: 'swing_laser' },
      { id: 90, spriteId: 90, name: '🟣 암흑에너지 차원균열 대낫',     baseAtk: 3.7e38,   waveCount: 10,waveColor: '#a855f7', aura: '#581c87', bladeP: '#e9d5ff', hiltP: '#3b0764', sfx: 'swing_heavy' },
      { id: 91, spriteId: 91, name: '⏳ 크로노스 무한 모래시계 대검',  baseAtk: 1.1e39,   waveCount: 10,waveColor: '#34d399', aura: '#d97706', bladeP: '#a7f3d0', hiltP: '#065f46', sfx: 'swing_laser' },
      { id: 92, spriteId: 92, name: '🕊️ 세라핌 6익 백금 엑스칼리버',   baseAtk: 3.1e39,   waveCount: 10,waveColor: '#fef9c3', aura: '#facc15', bladeP: '#ffffff', hiltP: '#ca8a04', sfx: 'swing_laser' },
      { id: 93, spriteId: 93, name: '🤖 오메가 건담 빔 버스터 소드',   baseAtk: 8.9e39,   waveCount: 10,waveColor: '#22d3ee', aura: '#2563eb', bladeP: '#cffafe', hiltP: '#facc15', sfx: 'swing_laser' },
      { id: 94, spriteId: 94, name: '☀️ 빅뱅 특이점 창세 대전해머',    baseAtk: 2.5e40,   waveCount: 10,waveColor: '#fde047', aura: '#f59e0b', bladeP: '#ffffff', hiltP: '#b45309', sfx: 'swing_heavy' },
      { id: 95, spriteId: 95, name: '👑 절대창세 오메가 집행검 [신화]',baseAtk: 7.5e40,   waveCount: 10,waveColor: '#fef08a', aura: '#ec4899', bladeP: '#ffffff', hiltP: '#ffd166', sfx: 'swing_laser' }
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
      { id: 're_1',  name: '미아동 원룸 보증금 증액',       unlockStage: 1,    baseCost: 120,    costMult: 1.17, cashPerSec: 14,     stonePerSec: 0.25, desc: '월세를 아껴 종잣돈과 기초 강화석을 빠르게 모읍니다.', icon: 'house1' },
      { id: 're_2',  name: '구로 역세권 꼬마오피스텔',      unlockStage: 15,   baseCost: 1500,   costMult: 1.18, cashPerSec: 95,     stonePerSec: 0.65, desc: '직장인 월세 수요 탄탄! 안정적 초기 현금원.', icon: 'office' },
      { id: 're_3',  name: '동탄 GTX 역세권 갭투자',        unlockStage: 40,   baseCost: 1.8e4,  costMult: 1.19, cashPerSec: 720,    stonePerSec: 1.70, desc: '급행열차 호재! 중급 강화석 라인 가동.', icon: 'apt' },
      { id: 're_4',  name: '성수동 연무장길 팝업상가',      unlockStage: 80,   baseCost: 2.2e5,  costMult: 1.20, cashPerSec: 5800,   stonePerSec: 4.50, desc: '주말마다 줄 서는 핫플 임대수익 폭발.', icon: 'shop' },
      { id: 're_5',  name: '광교 호수공원 주상복합',        unlockStage: 140,  baseCost: 2.8e6,  costMult: 1.21, cashPerSec: 5.2e4,  stonePerSec: 12.0, desc: '신도시 대장주 등극! 복리 자산이 가속됩니다.', icon: 'apt' },
      { id: 're_6',  name: '판교 테크노밸리 IT타워',        unlockStage: 220,  baseCost: 3.8e7,  costMult: 1.22, cashPerSec: 5.0e5,  stonePerSec: 34.0, desc: '레벨당 자동 모루 망치질 속도 +6% 영구 가속!', icon: 'tower' },
      { id: 're_7',  name: '분당 선도지구 재건축 지분',     unlockStage: 310,  baseCost: 5.2e8,  costMult: 1.23, cashPerSec: 5.5e6,  stonePerSec: 95.0, desc: '용적률 상향! 자본소득이 근로소득을 압도합니다.', icon: 'apt' },
      { id: 're_8',  name: '강남 테헤란로 코너 메디컬빌딩', unlockStage: 410,  baseCost: 7.5e9,  costMult: 1.24, cashPerSec: 6.5e7,  stonePerSec: 280,  desc: '공실률 0%! 레벨당 외형 신용점수 +15 영구 상승.', icon: 'tower' },
      { id: 're_9',  name: '한남동 프라이빗 단독주택단지',  unlockStage: 500,  baseCost: 1.2e11, costMult: 1.25, cashPerSec: 8.2e8,  stonePerSec: 850,  desc: '대한민국 상위 0.01% 부촌. 모든 여성 용병 화력 증폭!', icon: 'penthouse' },
      { id: 're_10', name: '반포 한강뷰 스카이브릿지 펜트', unlockStage: 560,  baseCost: 2.0e12, costMult: 1.26, cashPerSec: 1.1e10, stonePerSec: 2600, desc: '대한민국 최종 종착지! 레벨당 최종 공격력 +15%!', icon: 'penthouse' },
      { id: 're_11', name: '🇯🇵 도쿄 신주쿠 & 🇫🇷 파리 센강 타워', unlockStage: 700,  baseCost: 4.5e13, costMult: 1.27, cashPerSec: 1.8e11, stonePerSec: 8500, desc: '아시아·유럽 글로벌 핵심 랜드마크 월세 수익 폭증!', icon: 'tower' },
      { id: 're_12', name: '🇺🇸 맨해튼 & 🇦🇪 두바이 골드섬',  unlockStage: 1050, baseCost: 1.1e15, costMult: 1.28, cashPerSec: 3.2e12, stonePerSec: 28000,desc: '달러·오일머니 황금 랜드마크! 강화석 채굴 +12%/Lv!', icon: 'penthouse' },
      { id: 're_13', name: '🌕 달·화성·토성 태양계 돔 도시',unlockStage: 1510, baseCost: 3.2e16, costMult: 1.29, cashPerSec: 6.5e13, stonePerSec: 95000,desc: '태양계 행성 부동산 개척! 우주 월세 수익 가동!', icon: 'apt' },
      { id: 're_14', name: '🌌 외계행성·블랙홀 M87* 시타델',unlockStage: 2800, baseCost: 1.2e18, costMult: 1.30, cashPerSec: 1.8e15, stonePerSec: 3.5e5,desc: '전 우주 부동산 정복! 레벨당 최종 공격력 +25%!', icon: 'penthouse' }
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
      { id: 'lm_skip',    name: '🚅 GTX-A 초고속 스킵 노선',      baseCost: 15, costStep: 14, icon: 'tower',     desc: '압도적 오버킬(8배) 시 보스 직행 스킵! 최종 공격력 +15%/Lv · 공속 +5%/Lv' },
      { id: 'lm_skyline', name: '🏙️ 반포 한강뷰 스카이 랜드마크', baseCost: 20, costStep: 18, icon: 'penthouse', desc: '무제한 상승! 최종 공격력 +22%/Lv · 수문장 보스 추가피해 +25%/Lv' },
      { id: 'lm_finance', name: '🏦 여의도 금융허브 타워',         baseCost: 18, costStep: 16, icon: 'apt',       desc: '안정적 복리! 월세·현금 +18%/Lv · 강화석 채굴 +16%/Lv' },
      { id: 'lm_forge',   name: '🔨 용산 신화 대장간 아카데미',   baseCost: 22, costStep: 16, icon: 'anvil',     desc: '강화석 비용 -8%/Lv(최대 -75%) · 드랍 강화석 +18%/Lv · 피버 +1.5초/Lv' }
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
      '대파대검부터 블랙홀 집행검까지! 96종 무기 다 모은다!!',
      '김부장 잔소리보다 내 집행검 크리티컬이 더 빠르다!!',
      '여성 용병단 10인 전원 출격! 코스튬 진화 화려하다!!',
      '치즈냥이랑 우주코기 펫 패시브 켜니까 재화가 폭주한다!!',
      '파리·런던·뉴욕·두바이 다 사고 이제 화성·토성·블랙홀로 간다!!',
      '모루 피버 터졌다! 지금 강화석 쏟아부으면 잭팟!!'
    ],
    // V9.0.0: 1-Line Satirical Battlefield Speech Bubbles (Hero & Monster Banter!)
    HERO_SPEECH_LINES: [
      '보증금 돌려줘!!',
      '전세사기 절대 용서 못 해!',
      'DSR 벽 집행검으로 뚫는다!',
      '오늘도 월세 탈출 가즈아!',
      '호가 장난질 그만해!!',
      '야근 수당으로 +12강 간다!',
      '청약 1순위 당첨시켜줘!',
      '반포 한강뷰 딱 기다려!'
    ],
    WORLD_HERO_SPEECH_LINES: [
      '월스트리트도 올현금 매입한다!',
      '파리 에펠탑 뷰 전세 놔주세요!',
      '두바이 부르즈 칼리파 층별 계약!',
      '도쿄 긴자 금싸라기 다 내꺼!',
      '전세계 GDP 1위까지 돌파한다!',
      '오늘 저녁은 미슐랭 3스타다!'
    ],
    COSMOS_HERO_SPEECH_LINES: [
      '화성 신도시도 등기부등본 뗀다!',
      '토성 고리 영구조망권 확보!!',
      '블랙홀 M87*까지 내 부동산!',
      '우주 등기까지 직진이다!!',
      '다이아몬드 행성 통째로 매입!',
      '은하수 스타더스트로 풀강 간다!'
    ],
    MONSTER_SPEECH_LINES: [
      '호가 1억 올렸습니다^^',
      '관리비 30만원 추가요~',
      '주인님이 실거주한대요!',
      '대출 심사 반려되었습니다!',
      '복비 0.9% 현금으로 주세요~',
      '층간소음은 윗집 탓입니다!',
      'DSR 40% 초과! 불가합니다!',
      '오늘도 야근 확정입니다 김대리'
    ],
    WORLD_MONSTER_SPEECH_LINES: [
      '환율 2,000원 돌파했습니다^^',
      '유럽 문화유산 보유세 50%!',
      '월스트리트 공매도 폭격이다!',
      '두바이 오일머니로 입찰가 2배!',
      '외국인 토지취득세 추가요~',
      '글로벌 금리 또 인상합니다!'
    ],
    COSMOS_MONSTER_SPEECH_LINES: [
      '우주선 주차비 시간당 1조원~',
      '광년당 복비 0.9%입니다^^',
      '블랙홀 사건지평선 통행료 내놔!',
      '태양계 행성 등기권 심사 반려!',
      '외계행성 산소관리비 별도요~',
      '은하단 종부세 고지서 도착!!'
    ],
    // V9.0.0: Offline NPC Real-Estate Rival Overtake Track!
    RIVALS: [
      { id: 'rv_1',  stage: 12,   ico: '🧢', name: '옆방 고시생 철수',       taunt: '나 먼저 원룸 간다ㅋㅋ',      stones: 40,   relics: 5,  ingr: 20 },
      { id: 'rv_2',  stage: 28,   ico: '👔', name: '신림동 반지하 박대리',   taunt: '보증금 500 모았어!',         stones: 90,   relics: 8,  ingr: 30 },
      { id: 'rv_3',  stage: 55,   ico: '💼', name: '원주 혁신도시 김과장',   taunt: 'KTX 역세권 잡았다~',         stones: 180,  relics: 12, ingr: 40 },
      { id: 'rv_4',  stage: 95,   ico: '🔬', name: '대덕특구 연구원 수진',   taunt: '청약 가점 50점 돌파!',       stones: 350,  relics: 18, ingr: 50 },
      { id: 'rv_5',  stage: 135,  ico: '📚', name: '수성구 범어동 최팀장',   taunt: '학군지 대장주 입성!',        stones: 650,  relics: 24, ingr: 60 },
      { id: 'rv_6',  stage: 175,  ico: '🕶️', name: '해운대 오션뷰 박사장',   taunt: '광안대교가 내 마당^^',       stones: 1200, relics: 32, ingr: 75 },
      { id: 'rv_7',  stage: 215,  ico: '🏙️', name: '송도 센트럴 이부장',     taunt: '수상공원 영구조망권!',       stones: 2400, relics: 40, ingr: 90 },
      { id: 'rv_8',  stage: 255,  ico: '🚄', name: '동탄 영끌 대리',         taunt: 'GTX 20분 출근 컷!',          stones: 4800, relics: 52, ingr: 110 },
      { id: 'rv_9',  stage: 295,  ico: '💻', name: '판교 네카라쿠배 팀장',   taunt: '스톡옵션 대박났다!!',        stones: 9500, relics: 65, ingr: 130 },
      { id: 'rv_10', stage: 340,  ico: '🏗️', name: '분당 선도지구 조합장',   taunt: '용적률 500% 가즈아!',        stones: 20000,relics: 80, ingr: 150 },
      { id: 'rv_11', stage: 385,  ico: '🏮', name: '마용성 한강벨트 VIP',    taunt: '드디어 서울 입성!',          stones: 45000,relics: 100,ingr: 180 },
      { id: 'rv_12', stage: 430,  ico: '🗼', name: '잠실 엘리트 건물주',     taunt: '롯데타워가 옆집이야~',       stones: 95000,relics: 125,ingr: 200 },
      { id: 'rv_13', stage: 475,  ico: '🏦', name: '강남 테헤란로 매니저',   taunt: '월세로 슈퍼카 뽑음!',        stones: 220000,relics:150,ingr: 230 },
      { id: 'rv_14', stage: 520,  ico: '💎', name: '압구정 금수저 도련님',   taunt: '올현금 박치기 실화?',        stones: 500000,relics:185,ingr: 260 },
      { id: 'rv_15', stage: 570,  ico: '👑', name: '반포 아크로 펜트 회장',  taunt: '한강뷰는 내꺼라구!',         stones: 1.2e6,relics: 230,ingr: 300 },
      { id: 'rv_16', stage: 660,  ico: '🏔️', name: '스위스 취리히 은행총재', taunt: '알프스 별장 매입 완료',      stones: 3.0e6,relics: 280,ingr: 350 },
      { id: 'rv_17', stage: 720,  ico: '🐪', name: '두바이 오일왕자 만수르', taunt: '부르즈 칼리파 층별 매입!',   stones: 7.5e6,relics: 340,ingr: 400 },
      { id: 'rv_18', stage: 1080, ico: '🍷', name: '파리 센강 와인 백작',    taunt: '에펠탑 조망권 독점!',        stones: 2.0e7,relics: 420,ingr: 450 },
      { id: 'rv_19', stage: 1260, ico: '🗼', name: '도쿄 긴자 황금 지주',    taunt: '신주쿠 빌딩 10채 보유!',     stones: 6.0e7,relics: 520,ingr: 500 },
      { id: 'rv_20', stage: 1460, ico: '🗽', name: '월스트리트 헤지펀드 왕', taunt: '지구 땅값 내가 정한다!',     stones: 2.0e8,relics: 650,ingr: 600 },
      { id: 'rv_21', stage: 1660, ico: '🚀', name: '화성 테라포밍 총독',     taunt: '화성 1호 신도시 분양!',      stones: 7.0e8,relics: 800,ingr: 700 },
      { id: 'rv_22', stage: 2200, ico: '🪐', name: '토성 얼음링 대공작',     taunt: '고리 뷰 프리미엄 10배!',     stones: 2.5e9,relics: 1000,ingr:850 },
      { id: 'rv_23', stage: 3300, ico: '💠', name: '다이아 행성 우주재벌',   taunt: '행성 자체가 다이아몬드!',    stones: 1.0e10,relics:1300,ingr:1000 },
      { id: 'rv_24', stage: 4700, ico: '🌌', name: '안드로메다 은하 대지주', taunt: '은하 1조 개 등기 완료!',     stones: 5.0e10,relics:1800,ingr:1200 }
    ],
    getNextRival(maxStage) {
      const stg = Math.max(1, Math.floor(maxStage || 1));
      let prevStage = 1;
      for (let i = 0; i < this.RIVALS.length; i++) {
        if (stg < this.RIVALS[i].stage) {
          return Object.assign({}, this.RIVALS[i], { prevStage, idx: i });
        }
        prevStage = this.RIVALS[i].stage;
      }
      const extraStep = Math.floor((stg - 4700) / 200) + 1;
      const targetStage = 4700 + extraStep * 200;
      return {
        id: 'rv_inf_' + extraStep,
        idx: this.RIVALS.length + extraStep - 1,
        stage: targetStage,
        prevStage: targetStage - 200,
        ico: '✨',
        name: `제${extraStep + 1}차원 멀티버스 대황제`,
        taunt: `차원 ${extraStep + 1} 우주 부동산 독점 중!`,
        stones: Math.floor(5.0e10 * Math.pow(1.45, extraStep)),
        relics: 1800 + extraStep * 350,
        ingr: 1200 + extraStep * 150
      };
    },
    // V9.0.0: 세계관 진화 만찬 (자취 야식 -> 글로벌 파인다이닝 -> 우주 암브로시아 · 3슬롯 동시 장착!)
    COOKING_RECIPES: [
      { id: 'cook_gimbap',    icon: '🍙', name: '편의점 삼각김밥',   era: '자취편',     unlockStage: 1,    buffLabel: '공격력 +35%',             buffType: 'atk',     val: 35, durSec: 1200, cost: 15,  desc: '바쁜 자취생의 한 끼! 최종 공격력 +35% (20분 누적)' },
      { id: 'cook_ramen',     icon: '🍜', name: '계란탁 컵라면',     era: '자취편',     unlockStage: 1,    buffLabel: '월세·현금 +45%',          buffType: 'cash',    val: 45, durSec: 1800, cost: 25,  desc: '방치 파밍 필수 야식! 월세·현금 수익 +45% (30분 누적)' },
      { id: 'cook_chicken',   icon: '🍗', name: '반반 치킨',         era: '신도시편',   unlockStage: 1,    buffLabel: '보스 치명타 +60%',        buffType: 'bossCrit',val: 60, durSec: 1500, cost: 40,  desc: '수문장 돌파 특식! 보스·치명타 화력 +60% (25분 누적)' },
      { id: 'cook_omakase',   icon: '🥩', name: '한우 오마카세',     era: '반포편',     unlockStage: 1,    buffLabel: '심사+10% · 강화석+40%',   buffType: 'ceiling', val: 40, durSec: 1200, cost: 65,  desc: '유리천장 돌파 만찬! 심사 합격 +10%p & 강화석 +40% (20분)' },
      { id: 'cook_michelin',  icon: '🥂', name: '파리 미슐랭 3스타', era: '세계투어편', unlockStage: 601,  buffLabel: '공격+55% · 월세+55%',     buffType: 'global',  val: 55, durSec: 1800, cost: 120, desc: '세계 GDP 투어 만찬! 최종 공격 +55% & 월세 +55% (30분)' },
      { id: 'cook_ambrosia',  icon: '🌌', name: '은하 스타 암브로시아',era: '우주개척편',unlockStage: 1510, buffLabel: '공격+80% · 보스+90% · 💎+60%', buffType: 'cosmos', val: 80, durSec: 2100, cost: 220, desc: '우주 대황제 전용 만찬! 공격·보스·강화석 초월 증폭 (35분)' }
    ],
    // V9.0.0: 민준의 보금자리 (한국 지방 -> 반포 -> 글로벌 스위트 -> 우주 시타델 7단계 풀 진화!)
    MY_ROOMS: [
      { id: 0, minRank: 0,  minStage: 1,    name: '1단계: 땅끝리·노량진 1.5평 고시원',    img: 'public/assets/myroom/myroom_1_gosiwon.jpg',   desc: '보증금 100만원 단칸방. 라면 포트 하나와 집행검으로 전설이 시작된다!' },
      { id: 1, minRank: 4,  minStage: 45,   name: '2단계: 화곡동 반지하 원룸',           img: 'public/assets/myroom/myroom_2_banjiha.jpg',   desc: '드디어 고시원 탈출! 치즈냥이와 함께하는 포근한 나만의 보금자리.' },
      { id: 2, minRank: 8,  minStage: 170,  name: '3단계: 광교·송도 신도시 오피스텔',    img: 'public/assets/myroom/myroom_3_officetel.jpg', desc: '채광 좋은 우드톤 신도시 오피스텔! 등기 서랍에 권리증이 쌓인다.' },
      { id: 3, minRank: 12, minStage: 330,  name: '4단계: 판교 테크노밸리 하이엔드 아파트',img: 'public/assets/myroom/myroom_4_pangyo.jpg',    desc: '대한민국 IT 심장부 대단지! 트로피 장식장이 황금빛으로 반짝인다.' },
      { id: 4, minRank: 15, minStage: 555,  name: '5단계: 반포 한강뷰 펜트하우스',       img: 'public/assets/myroom/myroom_5_banpo.jpg',     desc: '통유리 한강 무지개분수 야경! 대한민국 부동산 절대 대장주의 성채!' },
      { id: 5, minRank: 20, minStage: 601,  name: '6단계: 맨해튼·두바이 글로벌 스카이 스위트', img: 'public/assets/bg_biome_10_manhattan.jpg', desc: '세계 GDP 16개국 정복 본부! 글로벌 금융 패권과 초고층 야경을 한눈에!' },
      { id: 6, minRank: 27, minStage: 1510, name: '7단계: 달·블랙홀 우주 관측 시타델',   img: 'public/assets/bg_biome_16_blackhole.jpg',     desc: '태양계·외계행성·은하단을 관장하는 멀티버스 절대 대지주의 우주 사령부!' }
    ],
    getMyRoomStage(rankIdx, maxStage) {
      let pick = this.MY_ROOMS[0];
      for (let i = 0; i < this.MY_ROOMS.length; i++) {
        if ((rankIdx || 0) >= this.MY_ROOMS[i].minRank || (maxStage || 1) >= this.MY_ROOMS[i].minStage) pick = this.MY_ROOMS[i];
      }
      return pick;
    },
    // V9.0.0: 4컷 만화 '월세기사 인간극장' (유리천장 돌파 보상 에피소드!)
    STORY_EPISODES: [
      {
        id: 'ep1', num: 1, title: '제1화 · 제1금융 전세대출 유리천장 돌파!',
        unlockRank: 4, unlockStage: 25,
        img: 'public/assets/story/story_ep1_gosiwon.jpg',
        rewardTxt: '💎강화석 +200 · 🏅가점석 +25 · 🥬식재료 +40',
        stones: 200, relics: 25, ingr: 40,
        panels: [
          '은행원: "소득 증빙 부족! 전세대출 반려!"',
          '민준: "라면 먹고 밤새 모루질한다...!"',
          '와장창!! 집행검 일격에 전세 유리벽 파쇄!',
          '민준: "드디어 내 첫 전세 등기 획득!!"'
        ]
      },
      {
        id: 'ep2', num: 2, title: '제2화 · 스트레스 DSR 40% 규제 벽 파쇄!',
        unlockRank: 7, unlockStage: 90,
        img: 'public/assets/story/story_ep2_dsr.jpg',
        rewardTxt: '💎강화석 +1,500 · 🏅가점석 +60 · 🥬식재료 +70',
        stones: 1500, relics: 60, ingr: 70,
        panels: [
          '거대한 스트레스 DSR 40% 규제 장벽 출현!',
          '매운 컵라면 + 설움 스택 100% 풀충전!!',
          '콰직!! 초승달 검기로 DSR 유리장벽 양단!',
          '민준: "동탄 GTX 역세권 신도시 등기 완료!"'
        ]
      },
      {
        id: 'ep3', num: 3, title: '제3화 · 청약 가점 84점 만점 벽 돌파!',
        unlockRank: 10, unlockStage: 250,
        img: 'public/assets/story/story_ep3_pangyo.jpg',
        rewardTxt: '💎강화석 +12,000 · 🏅가점석 +140 · 🥬식재료 +110',
        stones: 12000, relics: 140, ingr: 110,
        panels: [
          '모델하우스 앞 경쟁률 850 대 1 인파!',
          '새벽 임장 & 가점석 풀파밍으로 84점 완성!',
          '띠링♪ [축하합니다! 1순위 로열층 당첨!!]',
          '민준: "판교 테크노밸리 대장주 입성이다!"'
        ]
      },
      {
        id: 'ep4', num: 4, title: '제4화 · 반포 종부세 & 한강뷰 펜트하우스!',
        unlockRank: 15, unlockStage: 555,
        img: 'public/assets/story/story_ep4_banpo.jpg',
        rewardTxt: '💎강화석 +150,000 · 🏅가점석 +320 · 🥬식재료 +160',
        stones: 150000, relics: 320, ingr: 160,
        panels: [
          '강남 금고 수호룡: "토지거래허가 심사 통과해봐!"',
          '만검 집행검 각성! 황금 오라 전장 폭발!',
          '한강 하늘을 가르는 절대 집행검 참격!!',
          '민준: "대한민국 최고 반포 펜트하우스 성주!"'
        ]
      },
      {
        id: 'ep5', num: 5, title: '제5화 · 지구 정복 & 전 우주 등기 개척!',
        unlockRank: 26, unlockStage: 1510,
        img: 'public/assets/story/story_ep5_cosmos.jpg',
        rewardTxt: '💎강화석 +5,000,000 · 🏅가점석 +800 · 🥬식재료 +250',
        stones: 5000000, relics: 800, ingr: 250,
        panels: [
          '지구 전 대륙 정복 완료! 눈앞엔 무한한 우주!',
          '집행검 로켓 점화! 대기권 돌파 출항!!',
          '토성 고리와 은하수 차원문을 일도양단!',
          '민준: "달·화성·블랙홀까지 전부 내 부동산!!"'
        ]
      }
    ],
    getZoneInfo(stage) {
      const stg = Math.max(1, Math.floor(stage || 1));
      let chosen = this.WORLD_ZONES[0];
      for (let i = 0; i < this.WORLD_ZONES.length; i++) {
        if (stg >= this.WORLD_ZONES[i].minStage) chosen = this.WORLD_ZONES[i];
        else break;
      }
      if (stg >= 6400) {
        const extraLoop = this.WORLD_ZONES.slice(31); // All 51 Solar System, Exoplanet, Nebula, Galaxy & Quasar worlds!
        const pick = extraLoop[Math.floor((stg - 6400) / 90) % extraLoop.length];
        const dimN = Math.floor((stg - 6400) / (90 * extraLoop.length)) + 2;
        return Object.assign({}, pick, { name: `${pick.name} [제${dimN}차원 우주]` });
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
      // Progression across brand-new Pack D (32..39) in 1차 각성 & Pack E (40..47) in 2차 각성+!
      const cosmicSkin = awakening === 1
        ? (32 + (Math.floor(subIdx / 4) % 8))
        : (40 + ((awakening - 2 + Math.floor(subIdx / 4)) % 8));
      return {
        id: idx,
        awakening,
        rankInCycle: subIdx + 1,
        title: `${ico} [${awakening}차 각성] ${cleanName}`,
        shortTitle: `${ico} ${cleanName}`,
        skin: cosmicSkin,
        laborEff: 0.002,
        basePromoteCost: baseCost,
        ceiling: ceil
      };
    },
    getWeaponData(tier) {
      const t = Math.max(0, Math.floor(tier || 0));
      if (t < this.WEAPONS.length) return this.WEAPONS[t];
      const extra = t - this.WEAPONS.length; // 0 => T97
      const gen = Math.floor(extra / 24) + 2;
      const baseRef = this.WEAPONS[48 + (extra % 48)];
      const prefixes = ['초신성', '성운제왕', '시공간', '은하창세', '차원군주', '영원불멸', '우주종결', '절대창세', '빅뱅오메가', '멀티버스'];
      const nouns = ['유로파창', '타이탄낫', '보이저검', '혜성빙결창', '유리비검', '히시안창', '펄사액스', '창조기둥검', '카리나화염검', '궁수자리할버드', '마젤란대검', '나선은하검', '소용돌이검', '솜브레로검', '라니아케아검', '퀘이사랜스', 'TON618대검', '태초여명도', '제임스웹대검', '프리즘성검', '암흑균열낫', '크로노스검', '세라핌성검', '오메가집행검'];
      return {
        id: t,
        spriteId: baseRef.spriteId,
        awakeningTag: `[${gen}차 각성] `,
        baseName: `${prefixes[extra % prefixes.length]} ${nouns[extra % nouns.length]}`,
        name: `[${gen}차 각성] ${prefixes[extra % prefixes.length]} ${nouns[extra % nouns.length]}`,
        baseAtk: Math.min(1e280, 7.5e40 * Math.pow(2.85, extra + 1)),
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
