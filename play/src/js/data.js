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

    // 142 REAL-WORLD & COSMIC ZONES across 48 Bespoke Backgrounds:
    // Phase 1: 대한민국 읍·면·리·지방·광역시·수도권·서울 (1~1,600지구, 46개 세부 지역)
    // Phase 2: 전세계 주요 대도시 글로벌 투어 (1,601~3,600지구, 44개 대도시)
    // Phase 3: 태양계 · 외계행성 · 성운 · 은하 · 퀘이사 (3,601~10,500+지구, 52개 천체)
    WORLD_ZONES: [
      // === PHASE 1: 대한민국 지방 읍·면·리 → 소도시 → 광역시 → 수도권 → 서울 대장주 (1~1,600지구) ===
      { minStage: 1,    bg: 'kr_rural',       name: '🌾 전남 해남군 송지면 땅끝리',       region: '🇰🇷 대한민국 읍·면·리', fact: '보증금 100만원 시골 촌집 버스정류장에서 집행검 전설이 시작됩니다!' },
      { minStage: 25,   bg: 'kr_rural',       name: '🍵 전남 보성군 보성읍 녹차골',       region: '🇰🇷 대한민국 읍·면·리', fact: '푸른 차밭 언덕 너머 첫 종잣돈을 모으는 평화로운 남도 읍내!' },
      { minStage: 50,   bg: 'kr_rural',       name: '🏡 충남 부여군 부여읍 읍내',         region: '🇰🇷 대한민국 읍·면·리', fact: '백제의 숨결과 5일장 호떡 냄새가 가득한 정겨운 충청 읍내 상권!' },
      { minStage: 80,   bg: 'kr_rural',       name: '⛰️ 충북 단양군 단양읍 남한강',       region: '🇰🇷 대한민국 지방',     fact: '도담삼봉과 패러글라이딩이 펼쳐지는 내륙 관광 부동산 입문지!' },
      { minStage: 110,  bg: 'kr_jeonju',      name: '🏮 경북 안동시 풍천면 하회마을',     region: '🇰🇷 대한민국 지방',     fact: '낙동강이 감싸 도는 유네스코 전통 한옥 주거지의 품격!' },
      { minStage: 140,  bg: 'kr_gyeongju',    name: '🏛️ 경북 경주시 황남동 황리단길',     region: '🇰🇷 대한민국 지방',     fact: '천년 고도 첨성대와 황금 은행나무 한옥 카페거리가 빛나는 곳!' },
      { minStage: 175,  bg: 'kr_yeosu',       name: '🚢 경남 통영시 강구안 항구마을',     region: '🇰🇷 대한민국 지방',     fact: '동피랑 벽화마을과 한려수도 바다 조망권이 살아 숨 쉬는 항구!' },
      { minStage: 210,  bg: 'kr_yeosu',       name: '🌃 전남 여수시 돌산대교 밤바다',     region: '🇰🇷 대한민국 지방',     fact: '낭만 포차와 해상 케이블카가 빛나는 여수 밤바다 오션뷰 상권!' },
      { minStage: 245,  bg: 'kr_jeonju',      name: '🌸 전북 전주시 완산구 한옥마을',     region: '🇰🇷 대한민국 지방',     fact: '700여 채 기와지붕과 청사초롱이 반짝이는 미식·전통 1번지!' },
      { minStage: 280,  bg: 'kr_gangneung',   name: '🌲 강원 강릉시 경포대 동해바다',     region: '🇰🇷 대한민국 강원',     fact: '소나무 숲과 에메랄드빛 동해 일출을 품은 세컨드하우스 성지!' },
      { minStage: 315,  bg: 'kr_gangneung',   name: '⛰️ 강원 속초시 설악산·청초호',       region: '🇰🇷 대한민국 강원',     fact: '설악산 울산바위와 동해바다를 동시에 조망하는 더블 뷰 입지!' },
      { minStage: 350,  bg: 'kr_rural',       name: '🏞️ 강원 춘천시 의암호 호반도시',     region: '🇰🇷 대한민국 강원',     fact: 'ITX 청춘열차로 수도권과 직결되는 호수 위 낭만 신도시!' },
      { minStage: 385,  bg: 'alleys',         name: '🏔️ 강원 원주시 무실동 혁신도시',     region: '🇰🇷 대한민국 지방',     fact: 'KTX 개통으로 수도권 생활권에 편입된 강원권 거점 신도시!' },
      { minStage: 420,  bg: 'kr_jeju',        name: '🍊 제주시 애월읍 해안도로',          region: '🇰🇷 대한민국 제주',     fact: '검은 현무암 돌담과 감귤밭, 에메랄드빛 바다가 펼쳐진 워너비 별장!' },
      { minStage: 460,  bg: 'kr_jeju',        name: '🌋 서귀포시 중문·한라산 전망대',     region: '🇰🇷 대한민국 제주',     fact: '한라산 남쪽 프리미엄 리조트 벨트와 국제영어교육도시 입성!' },
      { minStage: 500,  bg: 'newtown',        name: '🚄 충남 천안시 불당동 신도시',       region: '🇰🇷 대한민국 충청',     fact: 'KTX 천안아산역과 삼성 디스플레이 벨트가 받쳐주는 충청 대장!' },
      { minStage: 535,  bg: 'newtown',        name: '🏛️ 세종특별자치시 어진동 호수공원',  region: '🇰🇷 대한민국 행정수도', fact: '정부청사와 계획도시 인프라가 집약된 행정수도 핵심 입지!' },
      { minStage: 570,  bg: 'pangyo',         name: '🔬 대전 유성구 도룡동 대덕특구',     region: '🇰🇷 대한민국 광역시',   fact: '대한민국 과학기술 연구단지와 둔산 학군지가 빛나는 브레인 벨트!' },
      { minStage: 605,  bg: 'alleys',         name: '🎨 광주 서구 상무지구 신도심',       region: '🇰🇷 대한민국 광역시',   fact: '호남권 최대 금융·행정·상업 중심지 상무지구 입성!' },
      { minStage: 640,  bg: 'kr_busan',       name: '🏭 울산 남구 삼산동·태화강',         region: '🇰🇷 대한민국 광역시',   fact: '대한민국 산업수도 최고 1인당 GRDP를 자랑하는 태화강 국가정원 뷰!' },
      { minStage: 680,  bg: 'gangnam',        name: '🍎 대구 수성구 범어동 학군지',       region: '🇰🇷 대한민국 광역시',   fact: '영남권 최고 교육·주거 1번지, 수성구 범어네거리 초고층 마천루!' },
      { minStage: 720,  bg: 'kr_busan',       name: '🏖️ 부산 수영구 광안리 오션뷰',       region: '🇰🇷 대한민국 광역시',   fact: '광안대교 불꽃놀이를 거실 통창으로 직관하는 영구 오션뷰!' },
      { minStage: 760,  bg: 'kr_busan',       name: '🌊 부산 해운대 마린시티·엘시티',     region: '🇰🇷 대한민국 광역시',   fact: '대한민국 대표 초고층 해안 마천루! 영남권 부촌의 정점!' },
      { minStage: 800,  bg: 'kr_songdo',      name: '🏙️ 인천 연수구 송도 센트럴파크',     region: '🇰🇷 수도권 입성!',      fact: '미래형 해수공원과 국제업무지구가 빛나는 수도권 서해 관문!' },
      { minStage: 840,  bg: 'kr_songdo',      name: '🌊 인천 서구 청라 국제도시',         region: '🇰🇷 수도권 신도시',     fact: '스타필드·금융복합단지와 커낼웨이가 어우러진 서북부 핵심지!' },
      { minStage: 880,  bg: 'newtown',        name: '🌳 경기 수원시 영통구 광교호수',     region: '🇰🇷 수도권 신도시',     fact: '경기도청과 광교호수공원 영구 조망권을 품은 경기 남부 대장주!' },
      { minStage: 920,  bg: 'newtown',        name: '🚅 경기 화성시 동탄2 GTX 신도시',    region: '🇰🇷 수도권 신도시',     fact: 'GTX-A 초고속 개통! 수서 20분 출근 혁명이 시작된 메가 신도시!' },
      { minStage: 960,  bg: 'pangyo',         name: '⌨️ 경기 성남시 판교 테크노밸리',     region: '🇰🇷 수도권 IT',         fact: '네카라쿠배·유니콘·스톡옵션의 심장, 야근의 불빛이 꺼지지 않는 곳!' },
      { minStage: 1000, bg: 'newtown',        name: '🏗️ 경기 성남시 분당 선도지구',       region: '🇰🇷 준강남 입성',       fact: '1기 신도시 재건축 선도지구! 용적률 500%의 전설이 시작된다!' },
      { minStage: 1040, bg: 'newtown',        name: '🌿 경기 과천시 중앙동 준강남',       region: '🇰🇷 준강남 대장',       fact: '관악산 숲세권과 강남 10분 생활권! 서울 입성 직전 마지막 관문!' },
      { minStage: 1080, bg: 'alleys',         name: '🏮 서울 동작구 노량진·흑석 뉴타운',  region: '🇰🇷 서울특별시 입성!',  fact: '드디어 서울 입성! 고시원 전설의 땅에서 한강변 신축 뉴타운으로!' },
      { minStage: 1120, bg: 'alleys',         name: '📚 서울 양천구 목동 신시가지',       region: '🇰🇷 서울 서남권',       fact: '대한민국 대표 명문 학군지와 14개 단지 재건축 대장 벨트!' },
      { minStage: 1160, bg: 'kr_yeouido',     name: '🏦 서울 영등포구 여의도 63빌딩',     region: '🇰🇷 서울 금융중심',     fact: '증권가·63빌딩·더현대서울! 대한민국 자본시장의 심장부 입성!' },
      { minStage: 1200, bg: 'alleys',         name: '🎸 서울 마포구 홍대·마용성 벨트',    region: '🇰🇷 서울 한강벨트',     fact: '글로벌 힙스터 상권과 마포래미안푸르지오 한강 직주근접 1급지!' },
      { minStage: 1240, bg: 'kr_seongsu',     name: '🧱 서울 성동구 성수동·서울숲',       region: '🇰🇷 서울 트렌드 1번지', fact: '붉은 벽돌 팝업성지와 아크로서울포레스트·트리마제가 솟은 핫플!' },
      { minStage: 1285, bg: 'kr_jamsil',      name: '🗼 서울 송파구 잠실 롯데월드타워',   region: '🇰🇷 서울 강남3구',      fact: '555m 대한민국 최고층 마천루와 석촌호수 엘·리·트 대단지 정복!' },
      { minStage: 1330, bg: 'gangnam',        name: '🏢 서울 강남구 테헤란로·역삼',       region: '🇰🇷 서울 강남3구',      fact: '초고층 빌딩 숲과 프라이빗 뱅킹이 밀집한 대한민국 자본의 중심!' },
      { minStage: 1375, bg: 'gangnam',        name: '💎 서울 강남구 삼성동·GBC·코엑스',   region: '🇰🇷 서울 강남3구',      fact: '영동대로 복합환승센터와 국제교류복합지구 초메가 랜드마크!' },
      { minStage: 1420, bg: 'kr_jamsil',      name: '🥂 서울 강남구 청담동 명품거리',     region: '🇰🇷 서울 하이엔드',     fact: '에테르노·PH129 초고가 하이엔드 빌라와 명품 플래그십 거리!' },
      { minStage: 1465, bg: 'kr_jamsil',      name: '👑 서울 용산구 한남더힐·나인원',     region: '🇰🇷 서울 하이엔드',     fact: '남산과 한강을 품은 배산임수 대한민국 최고위 프라이빗 부촌!' },
      { minStage: 1510, bg: 'banpo',          name: '🏛️ 서울 강남구 압구정 현대 재건축',  region: '🇰🇷 서울 절대대장',     fact: '대한민국 부의 상징 압구정 한강변 초고층 재건축 조합원 등극!' },
      { minStage: 1555, bg: 'banpo',          name: '💎 서울 서초구 반포 아크로·원베일리',region: '🇰🇷 대한민국 정복!',    fact: '대한민국 부동산 절대 대장주 완전 정복!! 이제 전세계 대도시 투어로 출항!' },

      // === PHASE 2: 전세계 주요 대도시 글로벌 투어 (1,601~3,600지구, 44개 대도시!) ===
      { minStage: 1601, bg: 'world_hongkong', name: '🧋 대만 타이베이 101 스카이라인',    region: '🌏 아시아 투어',       fact: '글로벌 반도체 중심지 대만! 508m 타이베이 101 야경 상권 입성!' },
      { minStage: 1645, bg: 'world_bangkok',  name: '🛕 태국 방콕 짜오프라야 새벽사원',   region: '🌏 아시아 투어',       fact: '황금 사원과 초고층 루프탑 바가 공존하는 동남아 관광·물류 허브!' },
      { minStage: 1690, bg: 'world_bangkok',  name: '🏮 베트남 호치민·하노이 랜드마크',   region: '🌏 아시아 투어',       fact: '초고속 성장 중인 동남아 제조·IT 신흥 거점 대도시 진출!' },
      { minStage: 1735, bg: 'kr_songdo',      name: '🏙️ 말레이시아 쿠알라룸푸르 트윈타워',region: '🌏 아시아 투어',       fact: '페트로나스 트윈타워와 메르데카 118이 솟은 동남아 금융 허브!' },
      { minStage: 1780, bg: 'kr_songdo',      name: '🦁 싱가포르 마리나베이 샌즈',        region: '🌏 세계 금융 허브',    fact: '아시아 최고 1인당 GDP! 하늘 위 인피니티풀과 글로벌 금융 거점!' },
      { minStage: 1825, bg: 'world_hongkong', name: '🌃 홍콩 빅토리아 하버·피크',         region: '🌏 세계 금융 허브',    fact: '백만 불짜리 네온 야경과 아시아 최고가 평당 분양가의 전설!' },
      { minStage: 1870, bg: 'tokyo',          name: '🐙 일본 오사카 도톤보리·우메다',     region: '🌏 동아시아 투어',     fact: '화려한 네온 간판과 미식 상권이 24시간 불타는 간사이 경제 중심!' },
      { minStage: 1915, bg: 'tokyo',          name: '🗼 일본 도쿄 신주쿠·긴자·롯폰기',    region: '🌏 세계 GDP 4위',      fact: '세계 최대 메갈로폴리스 도쿄! 긴자 1번지 황금 상권 완전 매입!' },
      { minStage: 1960, bg: 'world_china',    name: '🐉 중국 베이징 CBD·자금성',          region: '🌏 세계 GDP 2위',      fact: '천년 황실의 스케일과 거대 현대 마천루가 어우러진 대륙의 수도!' },
      { minStage: 2005, bg: 'world_china',    name: '🌆 중국 상하이 푸둥 동방명주',       region: '🌏 세계 GDP 2위',      fact: '황푸강 와이탄과 632m 상하이 타워가 빛나는 아시아 초대형 금융가!' },
      { minStage: 2050, bg: 'world_india',    name: '🕌 인도 뭄바이 게이트웨이 금융가',   region: '🌏 세계 GDP 5위',      fact: '인구 14억 초고속 성장 대국! 아라비아해 타지마할 팰리스 앞 대단지!' },
      { minStage: 2095, bg: 'world_sydney',   name: '⛵ 호주 시드니 오페라하우스 하버',   region: '🌏 오세아니아',        fact: '하버브릿지와 순백의 오페라하우스를 마당처럼 누리는 남반구 1급지!' },
      { minStage: 2140, bg: 'world_sydney',   name: '☕ 호주 멜버른·뉴질랜드 오클랜드',   region: '🌏 오세아니아',        fact: '세계에서 가장 살기 좋은 도시 단골 1위! 청정 남태평양 프리미엄!' },
      { minStage: 2185, bg: 'dubai',          name: '🐪 UAE 두바이 부르즈 칼리파 828m',   region: '🌏 중동 오일머니',     fact: '사막 위 828m 세계 최고층 마천루와 황금 팜 주메이라 인공섬!' },
      { minStage: 2230, bg: 'dubai',          name: '🕌 UAE 아부다비·카타르 도하',        region: '🌏 중동 오일머니',     fact: '페르시아만 오일머니 국부펀드가 모여드는 초호화 사막 랜드마크!' },
      { minStage: 2275, bg: 'world_cairo',    name: '🏺 이집트 카이로 기자 피라미드',     region: '🌍 아프리카 투어',     fact: '4,500년 역사의 대피라미드 영구 조망권! 인류 최초의 불멸 건축!' },
      { minStage: 2320, bg: 'world_istanbul', name: '🕌 튀르키예 이스탄불 보스포루스',    region: '🌍 유라시아 관문',     fact: '아시아와 유럽 두 대륙을 다리 하나로 잇는 황금빛 보스포루스 해협!' },
      { minStage: 2365, bg: 'world_rome',     name: '🏛️ 그리스 아테네 아크로폴리스',      region: '🌍 유럽 투어',         fact: '지중해 찬란한 햇살 아래 파르테논 신전이 내려다보이는 고대 명당!' },
      { minStage: 2410, bg: 'world_rome',     name: '🏟️ 이탈리아 로마 콜로세움 광장',     region: '🌍 세계 GDP 8위',      fact: '영원의 도시 로마! 콜로세움과 트레비 분수 옆 역세권 펜트하우스!' },
      { minStage: 2455, bg: 'venice',         name: '🚤 이탈리아 베네치아·밀라노',        region: '🌍 세계 GDP 8위',      fact: '물의 도시 대운하 수상 궁전과 세계 패션·디자인 수도 밀라노!' },
      { minStage: 2500, bg: 'world_barcelona',name: '⛪ 스페인 바르셀로나 사그라다파밀리아',region: '🌍 유럽 투어',       fact: '가우디의 천재적 모자이크와 지중해 해변이 빛나는 이베리아 보석!' },
      { minStage: 2545, bg: 'world_barcelona',name: '🏰 스페인 마드리드·포르투갈 리스본', region: '🌍 유럽 투어',         fact: '황금 노을 트램과 대서양 해안 절경이 어우러진 서유럽 핵심 상권!' },
      { minStage: 2590, bg: 'venice',         name: '🌷 네덜란드 암스테르담 운하 지구',   region: '🌍 유럽 투어',         fact: '17세기 세계 최초 주식거래소가 탄생한 운하 도시 금융의 원조!' },
      { minStage: 2635, bg: 'world_germany',  name: '🎻 오스트리아 비엔나·체코 프라하',   region: '🌍 중부 유럽',         fact: '동화 같은 붉은 지붕과 황금 음악홀이 숨 쉬는 유럽 문화의 심장!' },
      { minStage: 2680, bg: 'venice',         name: '🏔️ 스위스 취리히·융프라우 알프스',   region: '🌍 프라이빗 뱅킹',     fact: '1인당 GDP 세계 최상위! 알프스 만년설과 글로벌 비밀금고의 본산!' },
      { minStage: 2725, bg: 'world_germany',  name: '🍺 독일 뮌헨·베를린 브란덴부르크',   region: '🌍 세계 GDP 3위',      fact: '유럽 제조·엔지니어링 강국 독일의 첨단 산업·문화 대도시!' },
      { minStage: 2770, bg: 'world_germany',  name: '🏦 독일 프랑크푸르트 ECB 타워',      region: '🌍 세계 GDP 3위',      fact: '유럽중앙은행(ECB)이 자리한 유로존 금융 패권의 중심지!' },
      { minStage: 2815, bg: 'paris',          name: '🥐 프랑스 파리 에펠탑·샹젤리제',     region: '🌍 세계 GDP 7위',      fact: '센강과 황금빛 에펠탑 영구조망권! 유럽 럭셔리 부동산의 정점!' },
      { minStage: 2865, bg: 'london',         name: '🎡 영국 런던 빅벤·시티 금융가',      region: '🌍 세계 GDP 6위',      fact: '글로벌 외환·파운드 금융의 심장! 타워브릿지와 켄싱턴 고급 저택!' },
      { minStage: 2915, bg: 'world_reykjavik',name: '👑 스웨덴 스톡홀름·노르웨이 오슬로', region: '🌍 북유럽 투어',       fact: '북유럽 국부펀드와 피오르드 청정 해안의 프리미엄 복지 왕국!' },
      { minStage: 2965, bg: 'world_reykjavik',name: '🌌 아이슬란드 레이캬비크 오로라',    region: '🌍 북극권 투어',       fact: '밤하늘에 에메랄드빛 오로라가 춤추는 지구 최북단 힐링 별장!' },
      { minStage: 3015, bg: 'world_brazil',   name: '⚽ 브라질 리우 코파카바나·상파울루', region: '🌎 남미 최대국',       fact: '코파카바나 해변의 황금 노을과 남미 최대 경제권 상파울루!' },
      { minStage: 3065, bg: 'world_brazil',   name: '🌮 멕시코시티 레포르마 금융대로',    region: '🌎 북중미 투어',       fact: '해발 2,240m 고원 위 라틴아메리카 최대 메가시티 랜드마크!' },
      { minStage: 3115, bg: 'kr_songdo',      name: '🍁 캐나다 토론토 CN타워·밴쿠버',     region: '🌎 G7 북미 강국',      fact: '온타리오 호수변 초고층 스카이라인과 태평양 천혜의 밴쿠버!' },
      { minStage: 3165, bg: 'manhattan',      name: '🌬️ 미국 시카고 미시간호 마천루',     region: '🌎 미국 투어',         fact: '현대 초고층 마천루의 발상지! 윌리스 타워와 시카고 상품거래소!' },
      { minStage: 3215, bg: 'world_sydney',   name: '🌴 미국 마이애미 비치·라스베이거스', region: '🌎 미국 투어',         fact: '화려한 네온 카지노 스트립과 대서양 초호화 요트 오션프론트!' },
      { minStage: 3270, bg: 'world_sf',       name: '🎬 미국 LA 할리우드·베벌리힐스',     region: '🌎 미국 서부',         fact: '세계 엔터테인먼트 수도! 베벌리힐스 90210 슈퍼스타 대저택!' },
      { minStage: 3330, bg: 'world_sf',       name: '🌉 미국 샌프란시스코 금문교·실리콘밸리',region: '🌎 글로벌 테크 본산', fact: '전세계 AI·빅테크 본사가 총집결한 금문교와 실리콘밸리!' },
      { minStage: 3400, bg: 'manhattan',      name: '🏛️ 미국 워싱턴 D.C.·보스턴 하버드', region: '🌎 세계 패권국',       fact: '세계 정치와 최정상 지성이 모이는 미 동부 역사 명당!' },
      { minStage: 3480, bg: 'manhattan',      name: '🗽 미국 뉴욕 맨해튼 월스트리트·센트럴파크', region: '🌎 지구 완전 정복!', fact: '지구 최강 자본주의 심장부 완전 매입!! 이제 전 인류를 넘어 우주로 발사!' },

      // === PHASE 3: 태양계 · 외계행성 · 성운 · 은하 · 퀘이사 · 멀티버스 (3,601~10,500+지구!) ===
      { minStage: 3601, bg: 'lunar',          name: '🌕 달 (Moon) — 고요의 바다 돔',     region: '🚀 태양계 개척!',      fact: '지구에서 38만 km · 빛으로 1.28초! 인류 최초 우주 부동산 1호 지구!' },
      { minStage: 3690, bg: 'venus',          name: '💛 금성 (Venus) — 황금 구름 도시',  region: '🚀 태양계',            fact: '지구에서 약 4,100만 km · 상층부 50km 구름 위 부유 랜드마크!' },
      { minStage: 3780, bg: 'mars',           name: '🔴 화성 (Mars) — 올림푸스 테라포밍',region: '🚀 태양계',            fact: '지구에서 약 7,800만 km · 높이 22km 태양계 최고봉 화산 전망대!' },
      { minStage: 3870, bg: 'mars',           name: '🪨 포보스 · 데이모스 (화성 위성)',   region: '🚀 태양계 위성',       fact: '화성 하늘을 가로지르는 두 위성! 우주 궤도 엘리베이터 환승역!' },
      { minStage: 3960, bg: 'exoplanet',      name: '☄️ 수성 (Mercury) — 태양 발전소',   region: '🚀 태양계',            fact: '지구에서 약 9,200만 km · 일교차 600℃ 극한 태양광 채굴 기지!' },
      { minStage: 4050, bg: 'lunar',          name: '🪨 세레스 (소행성대 왜소행성)',     region: '🚀 태양계',            fact: '지구에서 약 2.7억 km · 소행성대 광물 자원의 핵심 물류 허브!' },
      { minStage: 4140, bg: 'jupiter',        name: '🟠 목성 (Jupiter) — 대적점 궤도',   region: '🚀 태양계',            fact: '지구에서 약 6.3억 km · 지구 1,300개가 들어가는 태양계 최대 행성!' },
      { minStage: 4230, bg: 'exoplanet',      name: '🌋 이오 (목성 화산 위성)',          region: '🚀 태양계 위성',       fact: '400개 이상의 활화산이 분출하는 지열 발전 무한 에너지 위성!' },
      { minStage: 4320, bg: 'europa',         name: '🧊 유로파 (목성 얼음바다 위성)',    region: '🚀 태양계 위성',       fact: '얼음 지각 아래 지구 바다의 2배 액체 바다가 숨겨진 오션뷰 명당!' },
      { minStage: 4410, bg: 'jupiter',        name: '🌕 가니메데 (태양계 최대 위성)',    region: '🚀 태양계 위성',       fact: '지름 5,268km로 수성보다 크며 자체 자기장을 지닌 거대 위성!' },
      { minStage: 4500, bg: 'saturn',         name: '🪐 토성 (Saturn) — 황금 얼음 고리', region: '🚀 태양계',            fact: '지구에서 약 12.8억 km · 장대한 얼음 고리 영구조망권의 제왕!' },
      { minStage: 4590, bg: 'venus',          name: '🟠 타이탄 (토성 메탄호수 위성)',    region: '🚀 태양계 위성',       fact: '짙은 주황색 대기와 액체 메탄의 강과 바다가 흐르는 신비 위성!' },
      { minStage: 4680, bg: 'europa',         name: '❄️ 엔셀라두스 (토성 간헐천 위성)',  region: '🚀 태양계 위성',       fact: '남극에서 거대한 순백의 얼음 물기둥이 우주로 솟구치는 절경!' },
      { minStage: 4770, bg: 'neptune',        name: '🔵 천왕성 (Uranus) — 98도 얼음거인',region: '🚀 태양계',            fact: '지구에서 약 27.2억 km · 자전축이 누워 구르는 청록빛 얼음 행성!' },
      { minStage: 4860, bg: 'europa',         name: '🧊 미란다 (20km 수직 얼음 절벽)',   region: '🚀 태양계 위성',       fact: '태양계 최고 높이 20km 수직 절벽(베로나 루페스)의 아찔한 뷰!' },
      { minStage: 4950, bg: 'neptune',        name: '🌊 해왕성 (Neptune) — 다이아몬드비',region: '🚀 태양계',            fact: '지구에서 약 43.5억 km · 초속 500m 폭풍 속에 다이아몬드 비가 내림!' },
      { minStage: 5040, bg: 'europa',         name: '❄️ 트리톤 (해왕성 역행 위성)',      region: '🚀 태양계 위성',       fact: '영하 235℃ 질소 간헐천이 분출하며 역행 공전하는 신비 위성!' },
      { minStage: 5130, bg: 'lunar',          name: '🤍 명왕성 · 카이퍼 벨트',          region: '🚀 태양계 외곽',       fact: '지구에서 약 59억 km · 거대한 하트 빙하(톰보 지역)가 빛나는 땅!' },
      { minStage: 5230, bg: 'europa',         name: '❄️ 에리스 · 세드나 (산란원반)',     region: '🚀 태양계 외곽',       fact: '지구에서 약 144억 km · 태양계 최외곽 신비의 왜소행성 벨트!' },
      { minStage: 5330, bg: 'galaxy',         name: '🛰️ 보이저 1호 헬리오포즈',         region: '🚀 성간 경계',         fact: '지구에서 245억 km · 태양풍이 멈추고 성간 우주가 열리는 관문!' },
      { minStage: 5430, bg: 'nebula',         name: '☄️ 오르트 구름 (Oort Cloud)',      region: '🚀 태양계 최외곽',     fact: '태양에서 1~2광년 · 수조 개의 얼음 혜성이 감싼 태양계 최외곽!' },
      // Phase 4: 천문학계 실측 확인 외계행성 (5,540~7,400지구)
      { minStage: 5540, bg: 'mars',           name: '⭐ 프록시마 센타우리 b (4.24광년)', region: '✨ 외계행성',          fact: '태양계 밖에서 지구와 가장 가까운 암석형 외계행성 첫 분양!' },
      { minStage: 5650, bg: 'exoplanet',      name: '🔴 바너드별 b (5.96광년)',         region: '✨ 외계행성',          fact: '밤하늘에서 가장 빠르게 달리는 적색왜성 주위의 신비 행성!' },
      { minStage: 5760, bg: 'mars',           name: '🐺 울프 1061c (13.8광년)',         region: '✨ 외계행성',          fact: '골디락스 존에 자리한 지구 4.3배 질량의 슈퍼지구 대단지!' },
      { minStage: 5870, bg: 'venus',          name: '🌅 글리제 667Cc (삼중성계 23광년)',region: '✨ 외계행성',          fact: '하늘에 태양이 세 개 떠 있는 삼중성계의 환상적 남향 뷰!' },
      { minStage: 5980, bg: 'galaxy',         name: '🌍 트라피스트-1e (40광년)',        region: '✨ 외계행성',          fact: '7개의 지구형 행성이 나란히 도는 대표적 우주 신도시 클러스터!' },
      { minStage: 6100, bg: 'exoplanet',      name: '💎 55 Cancri e (다이아몬드 행성)', region: '✨ 외계행성',          fact: '41광년 거리 · 행성 내부가 거대한 순수 다이아몬드와 용암!' },
      { minStage: 6220, bg: 'europa',         name: '🌊 글리제 1214b (물의 행성)',       region: '✨ 외계행성',          fact: '48광년 거리 · 행성 전체가 수백 km 깊이의 뜨거운 초임계 바다!' },
      { minStage: 6340, bg: 'neptune',        name: '💠 HD 189733b (유리비 행성)',      region: '✨ 외계행성',          fact: '64.5광년 · 코발트 하늘에서 시속 8,700km로 녹은 유리비가 내림!' },
      { minStage: 6460, bg: 'neptune',        name: '🌊 K2-18b (JWST 해양후보)',        region: '✨ 외계행성',          fact: '124광년 · 제임스 웹 우주망원경이 메탄을 포착한 히시안 행성!' },
      { minStage: 6580, bg: 'jupiter',        name: '🔥 HD 209458b 오시리스',           region: '✨ 외계행성',          fact: '159광년 · 인류 최초로 통과법과 대기가 관측된 뜨거운 목성!' },
      { minStage: 6700, bg: 'saturn',         name: '💍 J1407b (슈퍼 토성 434광년)',    region: '✨ 외계행성',          fact: '토성 고리의 200배(지름 1.8억 km) 초대형 반지 고리 행성!' },
      { minStage: 6820, bg: 'mars',           name: '🌿 케플러-186f (첫 지구크기)',     region: '✨ 외계행성',          fact: '582광년 · 생명 거주가능 영역 최초 발견 지구 크기 암석 행성!' },
      { minStage: 6940, bg: 'neptune',        name: '🌟 케플러-22b (슈퍼지구 638광년)', region: '✨ 외계행성',          fact: '지구 반지름 2.4배, 평균온도 22℃ 추정 쾌적한 바다 행성!' },
      { minStage: 7060, bg: 'exoplanet',      name: '🌑 WASP-12b (칠흑 달걀 행성)',     region: '✨ 외계행성',          fact: '1,410광년 · 빛의 94%를 흡수하고 별의 중력에 늘어난 행성!' },
      { minStage: 7180, bg: 'venus',          name: '🌎 케플러-452b (제2의 지구)',      region: '✨ 외계행성',          fact: '1,800광년 · 태양과 닮은 별을 385일 주기로 도는 지구의 사촌!' },
      { minStage: 7300, bg: 'quasar',         name: '⚡ PSR B1257+12 (펄사 행성)',      region: '✨ 극한 행성',         fact: '2,300광년 · 중성자별 주위를 도는 인류 최초 발견 외계행성!' },
      // Phase 5: 거대 성운 · 은하 · 초은하단 · 퀘이사 · 관측가능 우주 끝 (7,450~10,200+지구!)
      { minStage: 7450, bg: 'nebula',         name: '💥 게 성운 M1 (6,500광년)',        region: '🌌 우리은하',          fact: '1054년 고려사에도 기록된 초신성 대폭발의 찬란한 잔해!' },
      { minStage: 7600, bg: 'nebula',         name: '🏛️ 창조의 기둥 (독수리 성운)',     region: '🌌 우리은하',          fact: '7,000광년 · 길이 5광년 가스 기둥 속에서 아기 별들이 탄생!' },
      { minStage: 7750, bg: 'nebula',         name: '✨ 용골자리 성운 (카리나 절벽)',   region: '🌌 우리은하',          fact: '8,500광년 · 제임스 웹 망원경 첫 공개 "우주 절벽" 별 요람!' },
      { minStage: 7900, bg: 'blackhole',      name: '🕳️ 궁수자리 A* (우리은하 중심)',   region: '🌌 은하 중심',         fact: '26,000광년 · 태양 질량 430만 배 우리은하 중심 초거대 블랙홀!' },
      { minStage: 8060, bg: 'galaxy',         name: '🌌 대마젤란 은하 (16만 광년)',     region: '🌌 국부은하군',        fact: '남반구 밤하늘을 수놓는 우리은하의 최대 위성 은하!' },
      { minStage: 8220, bg: 'galaxy',         name: '🌌 안드로메다 은하 M31 (250만광년)',region: '🌌 국부은하군',       fact: '약 1조 개의 별이 빛나며 45억 년 뒤 우리은하와 합병할 거대 은하!' },
      { minStage: 8380, bg: 'nebula',         name: '🌀 삼각형자리 은하 M33',           region: '🌌 국부은하군',        fact: '273만 광년 · 초고속으로 새 별을 생산하는 푸른 나선은하!' },
      { minStage: 8550, bg: 'galaxy',         name: '🌀 소용돌이 은하 M51 (2,300만광년)',region: '🌌 심우주 은하',      fact: '완벽한 황금 나선팔을 뽐내는 최초 나선구조 관측 은하!' },
      { minStage: 8720, bg: 'saturn',         name: '👒 솜브레로 은하 M104 (2,900만광년)',region: '🌌 심우주 은하',     fact: '멕시코 모자처럼 빛나는 우아한 황금빛 먼지 고리 은하!' },
      { minStage: 8900, bg: 'blackhole',      name: '🕳️ 블랙홀 M87* (5,500만 광년)',    region: '🌌 초은하단',          fact: '태양 질량 65억 배! 인류가 최초로 직접 촬영한 거대 블랙홀!' },
      { minStage: 9080, bg: 'quasar',         name: '🕸️ 라니아케아 초은하단',           region: '🌌 초은하단',          fact: '지름 5.2억 광년 · 10만 개 은하가 모인 "헤아릴 수 없는 천국"!' },
      { minStage: 9260, bg: 'quasar',         name: '⚡ 퀘이사 3C 273 (24억 광년)',     region: '🌌 심우주 퀘이사',     fact: '태양 4조 개 밝기로 빛나는 인류 최초 발견 초광휘 퀘이사!' },
      { minStage: 9450, bg: 'quasar',         name: '🕳️ TON 618 (104억 광년)',         region: '🌌 심우주 퀘이사',     fact: '태양 질량 660억 배! 사건지평선 안에 태양계 수십 개가 들어감!' },
      { minStage: 9650, bg: 'nebula',         name: '🌟 GN-z11 (태초의 원시은하)',      region: '🌌 태초 우주',         fact: '빅뱅 직후 4억 년 만에 태어난 태초 우주의 고대 은하!' },
      { minStage: 9850, bg: 'quasar',         name: '🔭 JADES-GS-z14-0 (JWST 끝)',      region: '🌌 우주 최원거리',     fact: '338억 광년 · 제임스 웹 망원경이 확인한 인류 역사상 최원거리!' },
      { minStage: 10100,bg: 'quasar',         name: '🌈 우주배경복사 CMB · 멀티버스',   region: '✨ 관측가능 우주 끝',  fact: '465억 광년 · 빅뱅의 잔광을 넘어 끝없는 다중우주 차원으로 도약!' }
    ],

    SOCIAL_RANKS: [
      { id: 0, title: '📦 보증금 깎아달라는 땅끝리 고시원 총무', skin: 0, laborEff: 1.0, basePromoteCost: 3.20e+02 },
      { id: 1, title: '🍵 녹차잎 세며 월세 모으는 보성읍 자취생', skin: 0, laborEff: 0.9, basePromoteCost: 5.76e+02 },
      { id: 2, title: '🛵 비 오는 날 짬뽕 배달하는 부여읍 반지하 기사', skin: 1, laborEff: 0.81, basePromoteCost: 1.04e+03 },
      { id: 3, title: '⛰️ 패러글라이딩 타고 임장하는 단양 남한강 월세러', skin: 1, laborEff: 0.729, basePromoteCost: 1.87e+03 },
      { id: 4, title: '🏮 기와 밑에 비상금 숨기는 안동 하회마을 세입자', skin: 2, laborEff: 0.6561, basePromoteCost: 3.36e+03 },
      { id: 5, title: '🏛️ 첨성대 앞에서 청약 비는 경주 황리단길 알바생', skin: 2, laborEff: 0.5905, basePromoteCost: 6.05e+03, ceiling: { name: '제1유리천장: 시골 농협 전세자금 심사', baseRate: 46, jump: 1.04 } },
      { id: 6, title: '🚢 충무김밥 씹으며 매물 보는 통영 항구 방랑자', skin: 3, laborEff: 0.5314, basePromoteCost: 1.09e+04 },
      { id: 7, title: '🌃 밤바다 버스킹 구경하는 여수 촌집 보증금 수호자', skin: 3, laborEff: 0.4783, basePromoteCost: 1.96e+04 },
      { id: 8, title: '🌸 비빔밥 한 그릇에 종잣돈 아끼는 전주 한옥 세입자', skin: 4, laborEff: 0.4305, basePromoteCost: 3.53e+04 },
      { id: 9, title: '🌲 소나무 향 맡으며 발품 파는 강릉 경포대 임장러', skin: 4, laborEff: 0.3874, basePromoteCost: 6.35e+04 },
      { id: 10, title: '⛰️ 닭강정 들고 등기부 떼는 속초 청초호 투잡러', skin: 5, laborEff: 0.3487, basePromoteCost: 1.14e+05 },
      { id: 11, title: '🏞️ ITX 자유석 서서 타는 춘천 의암호 통근전사', skin: 5, laborEff: 0.3138, basePromoteCost: 2.06e+05 },
      { id: 12, title: '🏔️ KTX 막차 타고 출근하는 원주 혁신도시 새내기', skin: 6, laborEff: 0.2824, basePromoteCost: 3.70e+05, ceiling: { name: '제2유리천장: 제1금융 전세대출 한도 심사', baseRate: 36, jump: 1.04 } },
      { id: 13, title: '🍊 감귤밭 돌담 너머 급매물 노리는 제주 애월 자취러', skin: 6, laborEff: 0.2542, basePromoteCost: 6.66e+05 },
      { id: 14, title: '🌋 한라산 정기를 모아 모루질하는 서귀포 중문 지망생', skin: 7, laborEff: 0.2288, basePromoteCost: 1.20e+06 },
      { id: 15, title: '🚄 SRT 환승 3분 컷 찍는 천안 불당동 실수요자', skin: 8, laborEff: 0.2059, basePromoteCost: 2.16e+06 },
      { id: 16, title: '🏛️ 호수공원 산책하며 공시지가 외우는 세종시 공시생', skin: 9, laborEff: 0.1853, basePromoteCost: 3.89e+06 },
      { id: 17, title: '🔬 실험실 밤새며 청약 가점 계산하는 대전 도룡동 연구원', skin: 10, laborEff: 0.1668, basePromoteCost: 6.99e+06 },
      { id: 18, title: '🎨 무등산 바라보며 급매 사냥하는 광주 상무지구 사냥꾼', skin: 11, laborEff: 0.1501, basePromoteCost: 1.26e+07 },
      { id: 19, title: '🏭 성과급 통장째 부동산 던지는 울산 태화강 엔지니어', skin: 12, laborEff: 0.1351, basePromoteCost: 2.27e+07, ceiling: { name: '제3유리천장: 스트레스 DSR 40% 규제 벽', baseRate: 28, jump: 1.04 } },
      { id: 20, title: '🍎 학원가 셔틀버스 피하며 임장하는 대구 수성구 수호자', skin: 13, laborEff: 0.1216, basePromoteCost: 4.08e+07 },
      { id: 21, title: '🏖️ 불꽃축제 베란다 직관 노리는 부산 광안리 계약자', skin: 14, laborEff: 0.1094, basePromoteCost: 7.34e+07 },
      { id: 22, title: '🌊 파도 소리 들으며 월세 걷는 해운대 마린시티 매수자', skin: 15, laborEff: 0.0985, basePromoteCost: 1.32e+08 },
      { id: 23, title: '🏙️ 수상택시 타고 단지 투어하는 송도 센트럴파크 입주민', skin: 16, laborEff: 0.0886, basePromoteCost: 2.38e+08 },
      { id: 24, title: '🌊 커낼웨이 야경 보며 등기 찍는 청라 국제도시 주인', skin: 17, laborEff: 0.0798, basePromoteCost: 4.28e+08 },
      { id: 25, title: '🌳 호수뷰 로열층만 고집하는 광교 주상복합 대주주', skin: 18, laborEff: 0.0718, basePromoteCost: 7.71e+08 },
      { id: 26, title: '🚅 GTX 20분 출근에 눈물 흘리는 동탄2 영끌 해방자', skin: 19, laborEff: 0.0646, basePromoteCost: 1.39e+09, ceiling: { name: '제4유리천장: 수도권 청약 가점 84점 만점 벽', baseRate: 22, jump: 1.04 } },
      { id: 27, title: '⌨️ 새벽 3시 배포하다 스톡옵션 터진 판교 밸리 마도사', skin: 20, laborEff: 0.0581, basePromoteCost: 2.50e+09 },
      { id: 28, title: '🏗️ 용적률 500% 기도하는 분당 선도지구 재건축 조합장', skin: 21, laborEff: 0.0523, basePromoteCost: 4.50e+09 },
      { id: 29, title: '🌿 관악산 다람쥐도 인사하는 과천 준강남 대단지 지주', skin: 22, laborEff: 0.0471, basePromoteCost: 8.09e+09 },
      { id: 30, title: '🏮 컵밥 전설에서 뉴타운 등기로 역전한 노량진 개선장군', skin: 23, laborEff: 0.0424, basePromoteCost: 1.46e+10 },
      { id: 31, title: '📚 학군지 대장 단지 싹쓸이하는 목동 신시가지 영주', skin: 24, laborEff: 0.0382, basePromoteCost: 2.62e+10 },
      { id: 32, title: '🏦 아이스아메리카노 4잔째 여의도 63빌딩 금융집행관', skin: 25, laborEff: 0.0343, basePromoteCost: 4.72e+10 },
      { id: 33, title: '🎸 힙스터 상권 건물마다 도장 찍는 마용성 한강벨트 VIP', skin: 26, laborEff: 0.0309, basePromoteCost: 8.49e+10, ceiling: { name: '제5유리천장: 서울 토지거래허가 & 자금소명', baseRate: 16, jump: 1.04 } },
      { id: 34, title: '🧱 붉은 벽돌 팝업스토어 다 사버린 성수동 서울숲 황태자', skin: 27, laborEff: 0.0278, basePromoteCost: 1.53e+11 },
      { id: 35, title: '🗼 555m 롯데타워 내려다보는 잠실 시그니엘 스카이 제왕', skin: 28, laborEff: 0.025, basePromoteCost: 2.75e+11 },
      { id: 36, title: '🏢 테헤란로 코너 빌딩 7채 굴리는 강남 불패 금고지배자', skin: 29, laborEff: 0.0225, basePromoteCost: 4.95e+11 },
      { id: 37, title: '💎 코엑스 지하상가까지 내 땅 삼은 삼성동 GBC 대공작', skin: 30, laborEff: 0.0203, basePromoteCost: 8.92e+11 },
      { id: 38, title: '🥂 명품거리 발렛파킹 프리패스 청담동 올현금 황제', skin: 31, laborEff: 0.0182, basePromoteCost: 1.61e+12 },
      { id: 39, title: '👑 한강 무지개분수 거실 직관 반포 아크로 절대대장주 성주', skin: 31, laborEff: 0.0164, basePromoteCost: 2.89e+12, ceiling: { name: '제6유리천장: 반포 종부세 & 대한민국 0.01% 가문 심사', baseRate: 12, jump: 1.04 } },
      { id: 40, title: '🧋 흑당버블티 빨며 타워 매입하는 타이베이 101 투자자', skin: 20, laborEff: 0.0148, basePromoteCost: 5.20e+12 },
      { id: 41, title: '🛕 황금 보트 타고 수상 임장하는 방콕 짜오프라야 월세왕', skin: 20, laborEff: 0.0133, basePromoteCost: 7.38e+12 },
      { id: 42, title: '🏮 쌀국수 먹다 신도시 통째로 계약한 호치민 랜드마크 주인', skin: 21, laborEff: 0.012, basePromoteCost: 1.05e+13 },
      { id: 43, title: '🏙️ 쌍둥이 빌딩 스카이브릿지 소유주 쿠알라룸푸르 거상', skin: 21, laborEff: 0.0108, basePromoteCost: 1.49e+13 },
      { id: 44, title: '🦁 인피니티풀에서 월세 정산하는 싱가포르 마리나베이 거물', skin: 22, laborEff: 0.0097, basePromoteCost: 2.11e+13 },
      { id: 45, title: '🌃 백만불 야경 보며 딤섬 먹는 홍콩 빅토리아피크 금융경', skin: 22, laborEff: 0.0087, basePromoteCost: 3.00e+13, ceiling: { name: '제7유리천장: 아시아 글로벌 외환보유고 심사', baseRate: 10, jump: 1.04 } },
      { id: 46, title: '🐙 타코야키 굽다 상가 10채 사버린 오사카 도톤보리 지주', skin: 23, laborEff: 0.0079, basePromoteCost: 4.26e+13 },
      { id: 47, title: '🗼 시부야 스크램블 횡단보도 등기권자 도쿄 긴자 황제', skin: 23, laborEff: 0.0071, basePromoteCost: 6.05e+13 },
      { id: 48, title: '🐉 자금성 옆 초고층 빌딩 올현금 매입 베이징 대재벌', skin: 24, laborEff: 0.0064, basePromoteCost: 8.60e+13 },
      { id: 49, title: '🌆 동방명주 조명 색깔 직접 고르는 상하이 푸둥 금융제왕', skin: 24, laborEff: 0.0057, basePromoteCost: 1.22e+14 },
      { id: 50, title: '🕌 아라비아해 궁전 호텔 통매입 뭄바이 마하라자 대지주', skin: 25, laborEff: 0.0052, basePromoteCost: 1.73e+14 },
      { id: 51, title: '⛵ 요트 타고 오페라하우스 출근하는 시드니 하버 영주', skin: 25, laborEff: 0.0046, basePromoteCost: 2.46e+14 },
      { id: 52, title: '☕ 플랫화이트 마시며 대륙 매입하는 멜버른 남반구 공작', skin: 26, laborEff: 0.0042, basePromoteCost: 3.50e+14 },
      { id: 53, title: '🐪 황금 낙타 타고 인공섬 분양받는 두바이 부르즈 술탄', skin: 26, laborEff: 0.0038, basePromoteCost: 4.96e+14, ceiling: { name: '제8유리천장: 중동 오일머니 국부펀드 심사', baseRate: 9, jump: 1.04 } },
      { id: 54, title: '🕌 사막 한가운데 금괴 빌딩 세운 아부다비·도하 석유황제', skin: 27, laborEff: 0.0034, basePromoteCost: 7.05e+14 },
      { id: 55, title: '🏺 피라미드 영구 조망권 독점한 카이로 파라오 대지주', skin: 27, laborEff: 0.003, basePromoteCost: 1.00e+15 },
      { id: 56, title: '🕌 아시아·유럽 두 대륙 월세 동시에 걷는 이스탄불 제독', skin: 28, laborEff: 0.0027, basePromoteCost: 1.42e+15 },
      { id: 57, title: '🏛️ 파르테논 신전 옆 올리브 별장 주인 아테네 현자왕', skin: 28, laborEff: 0.0025, basePromoteCost: 2.02e+15 },
      { id: 58, title: '🏟️ 콜로세움 앞 에스프레소 원샷 로마 제국 귀족 대지주', skin: 29, laborEff: 0.0022, basePromoteCost: 2.87e+15 },
      { id: 59, title: '🚤 곤돌라 100척 굴리는 베네치아 대운하 수상 궁전주', skin: 29, laborEff: 0.002, basePromoteCost: 4.07e+15 },
      { id: 60, title: '⛪ 가우디 모자이크 성당 옆 황금 저택 바르셀로나 대공', skin: 30, laborEff: 0.002, basePromoteCost: 5.78e+15, ceiling: { name: '제9유리천장: 유럽 문화유산 부동산 통합 심사', baseRate: 8, jump: 1.04 } },
      { id: 61, title: '🏰 트램 타고 대서양 절경 수금하는 마드리드·리스본 후작', skin: 30, laborEff: 0.002, basePromoteCost: 8.21e+15 },
      { id: 62, title: '🌷 튤립 대신 빌딩으로 포트폴리오 짠 암스테르담 금융원조', skin: 31, laborEff: 0.002, basePromoteCost: 1.17e+16 },
      { id: 63, title: '🎻 모차르트 들으며 고성 5채 수집한 비엔나·프라하 백작', skin: 31, laborEff: 0.002, basePromoteCost: 1.65e+16 },
      { id: 64, title: '🏔️ 알프스 비밀금고 비밀번호 99개 보유 취리히 은행 총재', skin: 32, laborEff: 0.002, basePromoteCost: 2.35e+16 },
      { id: 65, title: '🍺 옥토버페스트 맥주 대신 월세 따르는 뮌헨 산업 대주주', skin: 32, laborEff: 0.002, basePromoteCost: 3.34e+16 },
      { id: 66, title: '🏦 유럽중앙은행 금리 회의 참관하는 프랑크푸르트 총재', skin: 33, laborEff: 0.002, basePromoteCost: 4.74e+16 },
      { id: 67, title: '🥐 크루아상 굽는 에펠탑 직관 테라스 파리 센강 대백작', skin: 33, laborEff: 0.002, basePromoteCost: 6.73e+16 },
      { id: 68, title: '🎡 안개 뚫고 파운드화 긁어모으는 런던 시티 금융 대공작', skin: 34, laborEff: 0.002, basePromoteCost: 9.55e+16 },
      { id: 69, title: '👑 피오르드 빙하 별장 10채 보유 스톡홀름 북유럽 대왕', skin: 34, laborEff: 0.002, basePromoteCost: 1.36e+17, ceiling: { name: '제10유리천장: G7 글로벌 중앙은행 패권 심사', baseRate: 7, jump: 1.04 } },
      { id: 70, title: '🌌 오로라 밑에서 온천하며 월세 걷는 레이캬비크 빙하 영주', skin: 35, laborEff: 0.002, basePromoteCost: 1.93e+17 },
      { id: 71, title: '⚽ 코파카바나 삼바 추며 해변 매입한 리우 남미 대지주', skin: 35, laborEff: 0.002, basePromoteCost: 2.74e+17 },
      { id: 72, title: '🌮 고원 메가시티 스카이라인 정복한 멕시코시티 총독', skin: 36, laborEff: 0.002, basePromoteCost: 3.88e+17 },
      { id: 73, title: '🍁 메이플 시럽처럼 달콤한 수익 캐나다 CN타워 대주주', skin: 36, laborEff: 0.002, basePromoteCost: 5.52e+17 },
      { id: 74, title: '🌬️ 강풍에도 등기부 안 놓치는 시카고 마천루 선물제왕', skin: 37, laborEff: 0.002, basePromoteCost: 7.83e+17 },
      { id: 75, title: '🌴 네온 카지노 스트립 통째로 인수한 라스베이거스 대부', skin: 37, laborEff: 0.002, basePromoteCost: 1.11e+18 },
      { id: 76, title: '🎬 베벌리힐스 90210 전 구역 소유주 할리우드 대황제', skin: 38, laborEff: 0.002, basePromoteCost: 1.58e+18 },
      { id: 77, title: '🌉 금문교 위에서 AI 코딩하는 실리콘밸리 유니콘 절대제왕', skin: 38, laborEff: 0.002, basePromoteCost: 2.24e+18 },
      { id: 78, title: '🏛️ 백악관 앞 잔디밭 시세 감정하는 워싱턴·보스턴 거두', skin: 39, laborEff: 0.002, basePromoteCost: 3.18e+18 },
      { id: 79, title: '🗽 월스트리트 황소 동상 위에 앉은 지구 연방 절대 대지주', skin: 39, laborEff: 0.002, basePromoteCost: 4.52e+18, ceiling: { name: '제11유리천장: 지구 궤도 국제우주청 발사 인허가', baseRate: 6, jump: 1.04 } },
      { id: 80, title: '🌕 무중력 덤블링하며 월세 걷는 달 궤도 한강뷰 돔 총독', skin: 40, laborEff: 0.002, basePromoteCost: 6.42e+18 },
      { id: 81, title: '💛 황산 구름 위 공중정원 분양하는 금성 클라우드 백작', skin: 40, laborEff: 0.002, basePromoteCost: 8.99e+18 },
      { id: 82, title: '🔴 올림푸스 화산 꼭대기 분양소장 화성 테라포밍 대왕', skin: 41, laborEff: 0.002, basePromoteCost: 1.26e+19 },
      { id: 83, title: '🪨 화성 두 위성에 셔틀버스 놓은 포보스 궤도 역세권주', skin: 41, laborEff: 0.002, basePromoteCost: 1.76e+19 },
      { id: 84, title: '☄️ 600도 일교차로 태양광 월세 뽑는 수성 발전소 제왕', skin: 42, laborEff: 0.002, basePromoteCost: 2.47e+19 },
      { id: 85, title: '🪨 소행성대 희토류 광산 1만 개 소유 세레스 광물 대부', skin: 42, laborEff: 0.002, basePromoteCost: 3.45e+19 },
      { id: 86, title: '🟠 지구 1300개 크기 대적점 관장하는 목성 가스제국 군주', skin: 43, laborEff: 0.002, basePromoteCost: 4.83e+19 },
      { id: 87, title: '🌋 활화산 400개 온천 리조트 주인 목성 이오 화산 대공', skin: 43, laborEff: 0.002, basePromoteCost: 6.77e+19 },
      { id: 88, title: '🧊 얼음바다 밑 잠수함 펜트하우스 유로파 심해 제독', skin: 44, laborEff: 0.002, basePromoteCost: 9.48e+19 },
      { id: 89, title: '🌕 수성보다 큰 자기장 위성 통치자 가니메데 대총독', skin: 44, laborEff: 0.002, basePromoteCost: 1.33e+20, ceiling: { name: '제12유리천장: 태양계 행성 등기권 초월 심사', baseRate: 5, jump: 1.04 } },
      { id: 90, title: '🪐 얼음 고리 위에서 스케이트 타는 토성 링 프라이빗 황제', skin: 45, laborEff: 0.002, basePromoteCost: 1.86e+20 },
      { id: 91, title: '🟠 메탄 호수 옆 요트 선착장 지은 타이탄 신비 대공작', skin: 45, laborEff: 0.002, basePromoteCost: 2.60e+20 },
      { id: 92, title: '❄️ 우주 간헐천 분수쇼 전세 놓는 엔셀라두스 순백 영주', skin: 46, laborEff: 0.002, basePromoteCost: 3.64e+20 },
      { id: 93, title: '🔵 98도 누워 구르는 행성 수평 맞춘 천왕성 균형 제왕', skin: 46, laborEff: 0.002, basePromoteCost: 5.10e+20 },
      { id: 94, title: '🧊 20km 수직 얼음절벽 번지점프장 사장 미란다 모험왕', skin: 47, laborEff: 0.002, basePromoteCost: 7.13e+20 },
      { id: 95, title: '🌊 다이아몬드 비 우산으로 받아먹는 해왕성 초억만장자', skin: 47, laborEff: 0.002, basePromoteCost: 9.99e+20 },
      { id: 96, title: '❄️ 영하 235도 역행 궤도 마스터 트리톤 빙결 대공', skin: 40, laborEff: 0.002, basePromoteCost: 1.40e+21 },
      { id: 97, title: '🤍 하트 빙하 위에 등기 도장 찍은 명왕성 외곽 대지주', skin: 41, laborEff: 0.002, basePromoteCost: 1.96e+21 },
      { id: 98, title: '❄️ 태양빛도 희미한 산란원반 정복자 에리스·세드나 수호신', skin: 42, laborEff: 0.002, basePromoteCost: 2.74e+21 },
      { id: 99, title: '🛰️ 보이저 1호에 복비 청구서 붙인 성간 개척 총사령관', skin: 43, laborEff: 0.002, basePromoteCost: 3.84e+21, ceiling: { name: '제13유리천장: 성간 다이아몬드 외계행성 등기 심사', baseRate: 4.5, jump: 1.04 } },
      { id: 100, title: '☄️ 수조 개 혜성으로 담장 쌓은 오르트 구름 대성주', skin: 44, laborEff: 0.002, basePromoteCost: 5.37e+21 },
      { id: 101, title: '⭐ 4.24광년 너머 1호 신도시 분양 프록시마 개척황제', skin: 45, laborEff: 0.002, basePromoteCost: 7.52e+21 },
      { id: 102, title: '🔴 초고속 적색왜성 따라잡아 계약한 바너드별 질주왕', skin: 46, laborEff: 0.002, basePromoteCost: 1.05e+22 },
      { id: 103, title: '🐺 골디락스 슈퍼지구 전 구역 매입 울프1061c 대지주', skin: 47, laborEff: 0.002, basePromoteCost: 1.47e+22 },
      { id: 104, title: '🌅 태양 세 개 남향 프리미엄 챙기는 삼중성계 일조권왕', skin: 40, laborEff: 0.002, basePromoteCost: 2.06e+22 },
      { id: 105, title: '🌍 행성 7개 대단지 한꺼번에 당첨 트라피스트 조합장', skin: 41, laborEff: 0.002, basePromoteCost: 2.89e+22 },
      { id: 106, title: '💎 행성 자체가 다이아몬드인 55 Cancri e 우주재벌', skin: 42, laborEff: 0.002, basePromoteCost: 4.04e+22 },
      { id: 107, title: '🌊 수백km 심해 바다 통째로 임대하는 글리제 해왕신', skin: 43, laborEff: 0.002, basePromoteCost: 5.66e+22 },
      { id: 108, title: '💠 시속 8700km 유리비 맞으며 임장하는 강철 대지주', skin: 44, laborEff: 0.002, basePromoteCost: 7.93e+22 },
      { id: 109, title: '🌊 제임스 웹 망원경으로 급매물 찾는 K2-18b 성좌관', skin: 45, laborEff: 0.002, basePromoteCost: 1.11e+23, ceiling: { name: '제14유리천장: 은하단 초거대 블랙홀 세무심사', baseRate: 4, jump: 1.04 } },
      { id: 110, title: '💍 1.8억km 초대형 반지 고리 소유주 슈퍼토성 대황제', skin: 46, laborEff: 0.002, basePromoteCost: 1.55e+23 },
      { id: 111, title: '🌿 제2의 지구 그린벨트 해제한 케플러 452b 창조주', skin: 47, laborEff: 0.002, basePromoteCost: 2.18e+23 },
      { id: 112, title: '⚡ 중성자별 펄사 리듬 맞춰 모루질하는 극한 우주장인', skin: 40, laborEff: 0.002, basePromoteCost: 3.05e+23 },
      { id: 113, title: '💥 1054년 초신성 불꽃으로 검 벼리는 게성운 대장장이', skin: 41, laborEff: 0.002, basePromoteCost: 4.26e+23 },
      { id: 114, title: '🏛️ 아기 별 요람에 분양 현수막 거는 창조의기둥 대현자', skin: 42, laborEff: 0.002, basePromoteCost: 5.97e+23 },
      { id: 115, title: '✨ 우주 절벽 카리나 성운 펜트하우스 성좌 대군주', skin: 43, laborEff: 0.002, basePromoteCost: 8.36e+23 },
      { id: 116, title: '🕳️ 우리은하 중심 430만 태양질량 궁수자리 A* 절대지배자', skin: 44, laborEff: 0.002, basePromoteCost: 1.17e+24 },
      { id: 117, title: '🌌 별 1조 개 등기권리증 품에 안은 안드로메다 은하황제', skin: 45, laborEff: 0.002, basePromoteCost: 1.64e+24 },
      { id: 118, title: '🕳️ 사건지평선 너머로 종부세 던지는 블랙홀 M87* 창세신', skin: 46, laborEff: 0.002, basePromoteCost: 2.29e+24 },
      { id: 119, title: '✨ 465억 광년 우주배경복사에 등기 찍는 멀티버스 절대대황제', skin: 47, laborEff: 0.002, basePromoteCost: 3.21e+24, ceiling: { name: '초월관문: 제1차원 멀티버스 창세 심사', baseRate: 3.5, jump: 1.04 } }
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
      { id: 're_1',  name: '땅끝리·미아동 원룸 보증금 증액',     unlockStage: 1,    baseCost: 120,    costMult: 1.17, cashPerSec: 14,     stonePerSec: 0.25, desc: '월세를 아껴 종잣돈과 기초 강화석을 빠르게 모읍니다.', icon: 'house1' },
      { id: 're_2',  name: '경주·여수 관광 오피스텔',            unlockStage: 45,   baseCost: 1500,   costMult: 1.18, cashPerSec: 95,     stonePerSec: 0.65, desc: '지방 관광 수요 탄탄! 안정적 초기 현금원.', icon: 'office' },
      { id: 're_3',  name: '제주 애월·강릉 세컨드하우스',        unlockStage: 140,  baseCost: 1.8e4,  costMult: 1.19, cashPerSec: 720,    stonePerSec: 1.70, desc: '휴양지 오션뷰 임대수익! 중급 강화석 라인 가동.', icon: 'apt' },
      { id: 're_4',  name: '대전·대구·부산 광역시 팝업상가',      unlockStage: 350,  baseCost: 2.2e5,  costMult: 1.20, cashPerSec: 5800,   stonePerSec: 4.50, desc: '6대 광역시 핵심 상권 임대수익 폭발!', icon: 'shop' },
      { id: 're_5',  name: '송도·광교·동탄 GTX 주상복합',        unlockStage: 760,  baseCost: 2.8e6,  costMult: 1.21, cashPerSec: 5.2e4,  stonePerSec: 12.0, desc: '수도권 신도시 대장주 등극! 복리 자산 가속.', icon: 'apt' },
      { id: 're_6',  name: '판교 테크노밸리 IT타워',             unlockStage: 960,  baseCost: 3.8e7,  costMult: 1.22, cashPerSec: 5.0e5,  stonePerSec: 34.0, desc: '레벨당 자동 모루 망치질 속도 +6% 영구 가속!', icon: 'tower' },
      { id: 're_7',  name: '분당·과천·여의도 재건축 지분',       unlockStage: 1120, baseCost: 5.2e8,  costMult: 1.23, cashPerSec: 5.5e6,  stonePerSec: 95.0, desc: '용적률 상향! 자본소득이 근로소득을 압도합니다.', icon: 'apt' },
      { id: 're_8',  name: '성수·잠실·강남 테헤란로 빌딩',       unlockStage: 1280, baseCost: 7.5e9,  costMult: 1.24, cashPerSec: 6.5e7,  stonePerSec: 280,  desc: '공실률 0%! 레벨당 외형 신용점수 +15 영구 상승.', icon: 'tower' },
      { id: 're_9',  name: '한남더힐·압구정 현대 대단지',        unlockStage: 1450, baseCost: 1.2e11, costMult: 1.25, cashPerSec: 8.2e8,  stonePerSec: 850,  desc: '대한민국 상위 0.01% 부촌. 모든 여성 용병 화력 증폭!', icon: 'penthouse' },
      { id: 're_10', name: '반포 한강뷰 아크로·원베일리 펜트',   unlockStage: 1550, baseCost: 2.0e12, costMult: 1.26, cashPerSec: 1.1e10, stonePerSec: 2600, desc: '대한민국 최종 종착지! 레벨당 최종 공격력 +15%!', icon: 'penthouse' },
      { id: 're_11', name: '🌏 도쿄·홍콩·싱가포르 아시아 타워',  unlockStage: 1650, baseCost: 4.5e13, costMult: 1.27, cashPerSec: 1.8e11, stonePerSec: 8500, desc: '아시아·오세아니아 글로벌 핵심 랜드마크 월세 폭증!', icon: 'tower' },
      { id: 're_12', name: '🌍 두바이·파리·런던·뉴욕 월스트리트', unlockStage: 2400, baseCost: 1.1e15, costMult: 1.28, cashPerSec: 3.2e12, stonePerSec: 28000,desc: '달러·유로·오일머니 황금 랜드마크! 강화석 +12%/Lv!', icon: 'penthouse' },
      { id: 're_13', name: '🌕 달·화성·토성 태양계 돔 도시',     unlockStage: 3601, baseCost: 3.2e16, costMult: 1.29, cashPerSec: 6.5e13, stonePerSec: 95000,desc: '태양계 행성 부동산 개척! 우주 월세 수익 가동!', icon: 'apt' },
      { id: 're_14', name: '🌌 외계행성·블랙홀 M87* 시타델',     unlockStage: 6000, baseCost: 1.2e18, costMult: 1.30, cashPerSec: 1.8e15, stonePerSec: 3.5e5,desc: '전 우주 부동산 정복! 레벨당 최종 공격력 +25%!', icon: 'penthouse' }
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
      { id: 'lm_skip',    name: '🚅 GTX-A 초고속 급행 노선',      baseCost: 15, costStep: 14, icon: 'tower',     desc: '전장 행군 속도 +20% 가속! 최종 공격력 +15%/Lv · 공속 +5%/Lv (모든 웨이브 보상 풀수령)' },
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
      { id: 'rv_1', stage: 12, ico: '🧢', name: '옆방 고시생 철수', taunt: '나 먼저 원룸 간다ㅋㅋ', stones: 35, relics: 5, ingr: 20 },
      { id: 'rv_2', stage: 30, ico: '🍵', name: '보성 녹차밭 김알바', taunt: '보증금 300 모았다!', stones: 44, relics: 27, ingr: 45 },
      { id: 'rv_3', stage: 60, ico: '👔', name: '부여 5일장 박대리', taunt: '호떡 팔아 종잣돈 컷!', stones: 57, relics: 51, ingr: 70 },
      { id: 'rv_4', stage: 115, ico: '🏮', name: '안동 하회마을 이도령', taunt: '전통 한옥이 최고지~', stones: 73, relics: 78, ingr: 95 },
      { id: 'rv_5', stage: 160, ico: '🏛️', name: '경주 황리단길 최사장', taunt: '한옥 카페 3호점 오픈!', stones: 93, relics: 106, ingr: 120 },
      { id: 'rv_6', stage: 220, ico: '🌃', name: '여수 밤바다 오션뷰 팀장', taunt: '돌산대교가 내 마당^^', stones: 120, relics: 136, ingr: 145 },
      { id: 'rv_7', stage: 285, ico: '🌲', name: '강릉 경포대 서핑 부장', taunt: '동해 세컨드하우스 완공!', stones: 153, relics: 166, ingr: 170 },
      { id: 'rv_8', stage: 360, ico: '🏔️', name: '원주 혁신도시 KTX 과장', taunt: '수도권 1시간 출근 컷!', stones: 197, relics: 198, ingr: 195 },
      { id: 'rv_9', stage: 430, ico: '🍊', name: '제주 애월 감귤농장 대표', taunt: '돌담 너머 바다 뷰 실화?', stones: 252, relics: 230, ingr: 220 },
      { id: 'rv_10', stage: 540, ico: '🏛️', name: '세종시 호수공원 사무관', taunt: '행정수도 로열층 당첨!', stones: 322, relics: 263, ingr: 245 },
      { id: 'rv_11', stage: 615, ico: '🔬', name: '대덕특구 브레인 박사', taunt: '청약 가점 65점 돌파!', stones: 413, relics: 297, ingr: 270 },
      { id: 'rv_12', stage: 690, ico: '🍎', name: '수성구 범어동 학군지 여왕', taunt: '영남 1번지는 못 참지!', stones: 528, relics: 332, ingr: 295 },
      { id: 'rv_13', stage: 770, ico: '🌊', name: '해운대 마린시티 요트 회장', taunt: '광안대교가 내 베란다!', stones: 676, relics: 367, ingr: 320 },
      { id: 'rv_14', stage: 820, ico: '🏙️', name: '송도 센트럴파크 이이사', taunt: '수상공원 영구조망권!', stones: 866, relics: 403, ingr: 345 },
      { id: 'rv_15', stage: 930, ico: '🚅', name: '동탄2 GTX 영끌 대리', taunt: '수서 20분 출근 혁명!', stones: 1109, relics: 440, ingr: 370 },
      { id: 'rv_16', stage: 975, ico: '⌨️', name: '판교 네카라쿠배 수석팀장', taunt: '스톡옵션 대박났다!!', stones: 1419, relics: 477, ingr: 395 },
      { id: 'rv_17', stage: 1020, ico: '🏗️', name: '분당 선도지구 조합장', taunt: '용적률 500% 가즈아!', stones: 1817, relics: 515, ingr: 420 },
      { id: 'rv_18', stage: 1170, ico: '🏦', name: '여의도 63빌딩 펀드매니저', taunt: '코스피보다 월세가 안전해!', stones: 2326, relics: 554, ingr: 445 },
      { id: 'rv_19', stage: 1250, ico: '🧱', name: '성수동 서울숲 팝업 재벌', taunt: '붉은 벽돌 빌딩 5채 보유!', stones: 2977, relics: 593, ingr: 470 },
      { id: 'rv_20', stage: 1300, ico: '🗼', name: '잠실 롯데타워 엘리트 건물주', taunt: '석촌호수가 내 앞마당~', stones: 3811, relics: 632, ingr: 495 },
      { id: 'rv_21', stage: 1385, ico: '🏢', name: '강남 테헤란로 올현금 대표', taunt: '월세로 슈퍼카 뽑음!', stones: 4878, relics: 673, ingr: 520 },
      { id: 'rv_22', stage: 1480, ico: '💎', name: '압구정·한남 금수저 도련님', taunt: '올현금 박치기 실화?', stones: 6244, relics: 713, ingr: 545 },
      { id: 'rv_23', stage: 1570, ico: '👑', name: '반포 아크로 펜트 대회장', taunt: '한강뷰는 내꺼라구!!', stones: 7992, relics: 754, ingr: 570 },
      { id: 'rv_24', stage: 1790, ico: '🦁', name: '싱가포르 마리나베이 거상', taunt: '아시아 금융은 내 손안에!', stones: 10230, relics: 796, ingr: 595 },
      { id: 'rv_25', stage: 1840, ico: '🌃', name: '홍콩 빅토리아피크 금융경', taunt: '평당 5억쯤이야 껌이지^^', stones: 13095, relics: 838, ingr: 620 },
      { id: 'rv_26', stage: 1930, ico: '🗼', name: '도쿄 긴자 황금 대지주', taunt: '신주쿠 빌딩 10채 보유!', stones: 16761, relics: 880, ingr: 645 },
      { id: 'rv_27', stage: 2020, ico: '🌆', name: '상하이 푸둥 동방명주 거두', taunt: '황푸강 스카이라인 접수!', stones: 21454, relics: 923, ingr: 670 },
      { id: 'rv_28', stage: 2110, ico: '⛵', name: '시드니 오페라 하버 귀족', taunt: '남반구 1급지 완전 독점!', stones: 27462, relics: 966, ingr: 695 },
      { id: 'rv_29', stage: 2200, ico: '🐪', name: '두바이 오일왕자 만수르', taunt: '부르즈 칼리파 층별 매입!', stones: 35151, relics: 1010, ingr: 720 },
      { id: 'rv_30', stage: 2420, ico: '🏟️', name: '로마 콜로세움 귀족 대지주', taunt: '영원의 도시 내 땅이야!', stones: 44994, relics: 1054, ingr: 745 },
      { id: 'rv_31', stage: 2690, ico: '🏔️', name: '스위스 취리히 은행 총재', taunt: '알프스 비밀금고 만석!', stones: 57592, relics: 1099, ingr: 770 },
      { id: 'rv_32', stage: 2830, ico: '🥐', name: '파리 센강 에펠탑 와인백작', taunt: '에펠탑 조망권 독점!', stones: 66807, relics: 1144, ingr: 795 },
      { id: 'rv_33', stage: 2880, ico: '🎡', name: '런던 시티 파운드 금융공작', taunt: '빅벤 종소리가 내 알람~', stones: 77496, relics: 1189, ingr: 820 },
      { id: 'rv_34', stage: 2980, ico: '🌌', name: '레이캬비크 오로라 빙하영주', taunt: '북극권 별장 10채 보유!', stones: 89896, relics: 1235, ingr: 845 },
      { id: 'rv_35', stage: 3350, ico: '🌉', name: '실리콘밸리 AI 유니콘 제왕', taunt: '금문교 통째로 매입 완료!', stones: 104279, relics: 1281, ingr: 870 },
      { id: 'rv_36', stage: 3510, ico: '🗽', name: '월스트리트 헤지펀드 대황제', taunt: '지구 땅값 내가 정한다!!', stones: 120964, relics: 1328, ingr: 895 },
      { id: 'rv_37', stage: 3650, ico: '🌕', name: '달 궤도 한강뷰 돔 초대총독', taunt: '지구 뷰 프리미엄 10배!', stones: 140318, relics: 1375, ingr: 920 },
      { id: 'rv_38', stage: 3820, ico: '🔴', name: '화성 일론 테라포밍 총독', taunt: '화성 1호 신도시 분양!', stones: 162769, relics: 1422, ingr: 945 },
      { id: 'rv_39', stage: 4550, ico: '🪐', name: '토성 얼음링 프라이빗 대공', taunt: '고리 뷰 펜트하우스 완판!', stones: 188812, relics: 1470, ingr: 970 },
      { id: 'rv_40', stage: 5000, ico: '🌊', name: '해왕성 다이아몬드비 억만장자', taunt: '우산만 써도 보석 수확!', stones: 219022, relics: 1518, ingr: 995 },
      { id: 'rv_41', stage: 6150, ico: '💎', name: '55 Cancri e 다이아 우주재벌', taunt: '행성 자체가 다이아몬드!', stones: 254066, relics: 1566, ingr: 1020 },
      { id: 'rv_42', stage: 7650, ico: '🏛️', name: '창조의 기둥 성운 대현자', taunt: '아기 별마다 분양권 부착!', stones: 294716, relics: 1615, ingr: 1045 },
      { id: 'rv_43', stage: 8280, ico: '🌌', name: '안드로메다 은하단 대지주', taunt: '별 1조 개 등기 완료!', stones: 341871, relics: 1664, ingr: 1070 },
      { id: 'rv_44', stage: 8980, ico: '🕳️', name: '블랙홀 M87* 사건지평선 신', taunt: '중력까지 내 월세로 묶음!', stones: 396571, relics: 1713, ingr: 1095 },
      { id: 'rv_45', stage: 10150, ico: '🌈', name: '우주배경복사 멀티버스 대황제', taunt: '465억 광년 끝에서 기다린다!', stones: 460022, relics: 1763, ingr: 1120 }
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
      const extraStep = Math.floor((stg - 10150) / 250) + 1;
      const targetStage = 10150 + extraStep * 250;
      return {
        id: 'rv_inf_' + extraStep,
        idx: this.RIVALS.length + extraStep - 1,
        stage: targetStage,
        prevStage: targetStage - 250,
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
      { id: 'cook_michelin',  icon: '🥂', name: '파리 미슐랭 3스타', era: '세계투어편', unlockStage: 1601,  buffLabel: '공격+55% · 월세+55%',     buffType: 'global',  val: 55, durSec: 1800, cost: 120, desc: '세계 GDP 투어 만찬! 최종 공격 +55% & 월세 +55% (30분)' },
      { id: 'cook_ambrosia',  icon: '🌌', name: '은하 스타 암브로시아',era: '우주개척편',unlockStage: 3601, buffLabel: '공격+80% · 보스+90% · 💎+60%', buffType: 'cosmos', val: 80, durSec: 2100, cost: 220, desc: '우주 대황제 전용 만찬! 공격·보스·강화석 초월 증폭 (35분)' }
    ],
    // V9.0.0: 민준의 보금자리 (한국 지방 -> 반포 -> 글로벌 스위트 -> 우주 시타델 7단계 풀 진화!)
    MY_ROOMS: [
      { id: 0, minRank: 0, minStage: 1, name: '1단계: 해남 땅끝리·노량진 1.5평 고시원', img: 'public/assets/myroom/myroom_1_gosiwon.jpg', desc: '보증금 100만원 단칸방. 라면 포트 하나와 집행검으로 전설이 시작된다!' },
      { id: 1, minRank: 3, minStage: 50, name: '2단계: 부여읍 5일장 촌집 단칸방', img: 'public/assets/bg_biome_25_kr_rural_eupmyeon.jpg', desc: '창밖으로 황금 들판이 펼쳐지는 정겨운 충청 읍내 보금자리!' },
      { id: 2, minRank: 5, minStage: 110, name: '3단계: 화곡동 반지하 아늑한 원룸', img: 'public/assets/myroom/myroom_2_banjiha.jpg', desc: '드디어 고시원 탈출! 치즈냥이와 함께하는 포근한 나만의 원룸.' },
      { id: 3, minRank: 7, minStage: 140, name: '4단계: 경주 황리단길 기와 한옥 스테이', img: 'public/assets/bg_biome_34_kr_gyeongju.jpg', desc: '첨성대와 황금 은행나무가 마당 너머로 보이는 천년 고도 한옥!' },
      { id: 4, minRank: 9, minStage: 210, name: '5단계: 여수 돌산대교 밤바다 오션뷰', img: 'public/assets/bg_biome_35_kr_yeosu.jpg', desc: '반짝이는 여수 밤바다와 해상 케이블카를 감상하는 낭만 숙소!' },
      { id: 5, minRank: 11, minStage: 245, name: '6단계: 전주 한옥마을 청사초롱 사랑채', img: 'public/assets/bg_biome_36_kr_jeonju.jpg', desc: '따스한 한지 등불과 벚꽃이 어우러진 전통 한옥 대저택!' },
      { id: 6, minRank: 13, minStage: 280, name: '7단계: 강릉 경포대 동해 소나무 별장', img: 'public/assets/bg_biome_37_kr_gangneung.jpg', desc: '파도 소리와 소나무 향기가 거실로 밀려드는 동해안 세컨드하우스!' },
      { id: 7, minRank: 15, minStage: 420, name: '8단계: 제주 애월 감귤밭 돌담 한옥 빌라', img: 'public/assets/myroom/myroom_6_jeju_hanok.jpg', desc: '감귤 나무와 에메랄드 제주 바다가 한눈에 펼쳐지는 힐링 별장!' },
      { id: 8, minRank: 20, minStage: 680, name: '9단계: 대구 수성구 범어동 하이엔드 주상복합', img: 'public/assets/bg_biome_4_gangnam_teheran.jpg', desc: '영남권 최고 학군지 중심에 마련한 첫 초고층 보금자리!' },
      { id: 9, minRank: 22, minStage: 760, name: '10단계: 부산 해운대 마린시티 오션뷰 펜트', img: 'public/assets/bg_biome_26_kr_busan_haeundae.jpg', desc: '광안대교와 해운대 바다를 발아래 두는 영남 최고 마천루!' },
      { id: 10, minRank: 24, minStage: 800, name: '11단계: 송도·광교 신도시 우드 복층 오피스텔', img: 'public/assets/myroom/myroom_3_officetel.jpg', desc: '채광 좋은 우드톤 신도시 오피스텔! 등기 서랍에 권리증이 쌓인다.' },
      { id: 11, minRank: 27, minStage: 960, name: '12단계: 판교 테크노밸리 하이엔드 아파트', img: 'public/assets/myroom/myroom_4_pangyo.jpg', desc: '대한민국 IT 심장부 대단지! 트로피 장식장이 황금빛으로 반짝인다.' },
      { id: 12, minRank: 32, minStage: 1160, name: '13단계: 서울 여의도 63빌딩 한강뷰 스위트', img: 'public/assets/bg_biome_39_kr_yeouido.jpg', desc: '금융의 심장 여의도! 벚꽃 흩날리는 한강을 내려다보는 스위트룸.' },
      { id: 13, minRank: 34, minStage: 1240, name: '14단계: 서울 성수동 서울숲 루프탑 로프트', img: 'public/assets/bg_biome_38_kr_seongsu.jpg', desc: '트렌디한 붉은 벽돌과 서울숲 녹음을 품은 하이엔드 로프트!' },
      { id: 14, minRank: 36, minStage: 1285, name: '15단계: 잠실 롯데월드타워 시그니엘 레지던스', img: 'public/assets/bg_biome_28_kr_seoul_lotte_jamsil.jpg', desc: '555m 구름 위에서 서울 전역을 조망하는 초고층 시그니엘!' },
      { id: 15, minRank: 39, minStage: 1555, name: '16단계: 반포 아크로 한강뷰 대성주 펜트하우스', img: 'public/assets/myroom/myroom_5_banpo.jpg', desc: '통유리 한강 무지개분수 야경! 대한민국 부동산 절대 대장주의 성채!' },
      { id: 16, minRank: 42, minStage: 1645, name: '17단계: 방콕 짜오프라야 리버프론트 풀빌라', img: 'public/assets/bg_biome_41_world_bangkok.jpg', desc: '황금 새벽사원 노을을 바라보는 동남아 초호화 풀빌라!' },
      { id: 17, minRank: 45, minStage: 1825, name: '18단계: 홍콩 빅토리아피크 네온 펜트하우스', img: 'public/assets/bg_biome_40_world_hongkong.jpg', desc: '백만 불짜리 빅토리아 하버 야경을 독점한 아시아 금융 거점!' },
      { id: 18, minRank: 48, minStage: 1915, name: '19단계: 일본 도쿄 긴자 네온 하이엔드 로프트', img: 'public/assets/myroom/myroom_7_tokyo_loft.jpg', desc: '도쿄타워와 긴자 불빛을 내려다보는 다다미 모던 럭셔리 로프트!' },
      { id: 19, minRank: 50, minStage: 2005, name: '20단계: 상하이 푸둥 동방명주 스카이 스위트', img: 'public/assets/bg_biome_29_world_china_shanghai.jpg', desc: '황푸강 와이탄과 동방명주 야경이 펼쳐지는 초대형 스카이 스위트!' },
      { id: 20, minRank: 52, minStage: 2095, name: '21단계: 호주 시드니 오페라 하버 요트 저택', img: 'public/assets/bg_biome_48_world_sydney.jpg', desc: '전용 선착장과 오페라하우스 영구 조망권을 지닌 남반구 저택!' },
      { id: 21, minRank: 54, minStage: 2185, name: '22단계: 두바이 부르즈 칼리파 황금 스카이 빌라', img: 'public/assets/myroom/myroom_9_dubai_villa.jpg', desc: '사막 위 828m 황금 아치와 오일머니 궁전 인테리어의 극치!' },
      { id: 22, minRank: 56, minStage: 2275, name: '23단계: 카이로 기자 피라미드 선셋 팰리스', img: 'public/assets/bg_biome_46_world_cairo.jpg', desc: '4,500년 역사의 대피라미드를 테라스에서 감상하는 황금 궁전!' },
      { id: 23, minRank: 58, minStage: 2320, name: '24단계: 이스탄불 보스포루스 해협 궁전', img: 'public/assets/bg_biome_42_world_istanbul.jpg', desc: '아시아와 유럽을 동시에 품은 황금빛 보스포루스 대저택!' },
      { id: 24, minRank: 60, minStage: 2410, name: '25단계: 로마 콜로세움 귀족 테라코타 빌라', img: 'public/assets/bg_biome_43_world_rome.jpg', desc: '고대 로마의 영광과 지중해 햇살이 가득한 귀족 대저택!' },
      { id: 25, minRank: 62, minStage: 2500, name: '26단계: 바르셀로나 가우디 모자이크 펜트하우스', img: 'public/assets/bg_biome_44_world_barcelona.jpg', desc: '사그라다 파밀리아 첨탑을 마주 보는 예술적 지중해 펜트하우스!' },
      { id: 26, minRank: 67, minStage: 2815, name: '27단계: 프랑스 파리 에펠탑 오스만 스위트', img: 'public/assets/myroom/myroom_8_paris_suite.jpg', desc: '황금빛 에펠탑과 센강 노을이 창문에 가득한 파리 최고급 스위트!' },
      { id: 27, minRank: 69, minStage: 2865, name: '28단계: 영국 런던 켄싱턴·빅벤 로열 맨션', img: 'public/assets/bg_biome_13_london.jpg', desc: '템즈강과 빅벤을 내려다보는 영국 왕실급 프라이빗 맨션!' },
      { id: 28, minRank: 71, minStage: 2965, name: '29단계: 아이슬란드 레이캬비크 오로라 글래스룸', img: 'public/assets/bg_biome_47_world_reykjavik.jpg', desc: '천장 통유리로 에메랄드 오로라가 쏟아지는 북극권 힐링 별장!' },
      { id: 29, minRank: 77, minStage: 3330, name: '30단계: 샌프란시스코 금문교 실리콘밸리 맨션', img: 'public/assets/bg_biome_45_world_sf.jpg', desc: '금문교와 베이 에어리어를 한눈에 내려다보는 빅테크 제왕 저택!' },
      { id: 30, minRank: 79, minStage: 3480, name: '31단계: 뉴욕 맨해튼 센트럴파크 100층 펜트', img: 'public/assets/bg_biome_7_manhattan.jpg', desc: '지구 최강 금융 심장부 월스트리트와 센트럴파크를 독점한 제왕궁!' },
      { id: 31, minRank: 81, minStage: 3601, name: '32단계: 달 궤도 한강뷰 글래스 돔 관측저택', img: 'public/assets/myroom/myroom_10_lunar_dome.jpg', desc: '푸른 지구가 떠오르는 달 분화구 위 인류 최초 우주 펜트하우스!' },
      { id: 32, minRank: 91, minStage: 4500, name: '33단계: 토성 얼음고리 프라이빗 궤도 궁전', img: 'public/assets/bg_biome_15_saturn.jpg', desc: '장대한 토성 얼음 고리가 창문 밖으로 흐르는 태양계 최고 별장!' },
      { id: 33, minRank: 110, minStage: 7900, name: '34단계: 안드로메다·블랙홀 멀티버스 우주 시타델', img: 'public/assets/myroom/myroom_11_cosmic_citadel.jpg', desc: '은하단과 블랙홀 M87*을 관장하는 멀티버스 절대 창세 대황제의 성채!' }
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
        unlockRank: 5, unlockStage: 50,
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
        unlockRank: 19, unlockStage: 350,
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
        unlockRank: 26, unlockStage: 960,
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
        unlockRank: 39, unlockStage: 1555,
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
        unlockRank: 80, unlockStage: 3601,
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
      if (stg >= 10500) {
        const extraLoop = this.WORLD_ZONES.slice(86); // All 51 Solar System, Exoplanet, Nebula, Galaxy & Quasar worlds!
        const pick = extraLoop[Math.floor((stg - 10500) / 140) % extraLoop.length];
        const dimN = Math.floor((stg - 6400) / (140 * extraLoop.length)) + 2;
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
