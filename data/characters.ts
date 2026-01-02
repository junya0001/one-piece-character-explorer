import { Character } from '@/types/character';

export const characters: Character[] = [
  {
    id: 'kurapika',
    name: 'クラピカ',
    nameEn: 'Kurapika',
    affiliationGroup: 'hunter',
    statusByEpisode: [
      {
        episodeRange: [340, 349],
        status: 'ALIVE',
        location: 'カキン王国',
        tags: ['交渉', '準備期間', 'ミザイストムと交渉中'],
      },
      {
        episodeRange: [350, 400],
        status: 'ALIVE',
        location: 'B・W号 1層',
        ability: '緋の眼',
        tags: ['警護中', '王位継承戦', '第14王子警護'],
      },
    ],
  },
  {
    id: 'benjamin',
    name: '第1王子ベンジャミン',
    nameEn: 'Benjamin Hui Guo Rou',
    affiliationGroup: 'succession',
    statusByEpisode: [
      {
        episodeRange: [340, 400],
        status: 'ALIVE',
        location: 'ブラックホエール号',
        ability: '星を継ぐもの（ベンジャミンバトン）',
        tags: ['第1王子', '王位継承戦'],
      },
    ],
  },
  {
    id: 'hisoka',
    name: 'ヒソカ',
    nameEn: 'Hisoka Morow',
    affiliationGroup: 'troupe',
    statusByEpisode: [
      {
        episodeRange: [340, 349],
        status: 'UNKNOWN',
        location: '不明',
        tags: ['潜伏中', '行動不明'],
      },
      {
        episodeRange: [350, 356],
        status: 'ENGAGED',
        location: '天空闘技場',
        ability: '伸縮自在の愛（バンジーガム）',
        tags: ['戦闘中', '対クロロ'],
      },
      {
        episodeRange: [357, 357],
        status: 'DEAD',
        location: '天空闘技場',
        killer: 'クロロ',
        tags: ['死亡確認', '復活', '念能力行使'],
      },
      {
        episodeRange: [358, 400],
        status: 'ALIVE',
        location: 'ブラックホエール号',
        ability: '伸縮自在の愛（バンジーガム）',
        tags: ['旅団狩り', '復讐'],
      },
    ],
  },
  {
    id: 'chrollo',
    name: 'クロロ',
    nameEn: 'Chrollo Lucilfer',
    affiliationGroup: 'troupe',
    statusByEpisode: [
      {
        episodeRange: [340, 349],
        status: 'ALIVE',
        location: '不明',
        ability: '盗賊の極意（スキルハンター）',
        tags: ['幻影旅団団長', '準備中'],
      },
      {
        episodeRange: [350, 356],
        status: 'ENGAGED',
        location: '天空闘技場',
        ability: '盗賊の極意（スキルハンター）',
        tags: ['戦闘中', '対ヒソカ'],
      },
      {
        episodeRange: [357, 400],
        status: 'ALIVE',
        location: 'B・W号 5層',
        ability: '盗賊の極意（スキルハンター）',
        tags: ['幻影旅団団長', 'ヒソカ追跡', '旅団員保護'],
      },
    ],
  },
  {
    id: 'shalnark',
    name: 'シャルナーク',
    nameEn: 'Shalnark',
    affiliationGroup: 'troupe',
    statusByEpisode: [
      {
        episodeRange: [340, 356],
        status: 'ALIVE',
        location: '公園',
        ability: '携帯する他人の運命（ブラックボイス）',
        tags: ['幻影旅団団員', '旅団No.6'],
      },
      {
        episodeRange: [357, 400],
        status: 'DEAD',
        location: '公衆トイレ',
        killer: 'ヒソカ',
        tags: ['幻影旅団団員', '旅団No.6'],
      },
    ],
  },
  {
    id: 'kortopi',
    name: 'コルトピ',
    nameEn: 'Kortopi',
    affiliationGroup: 'troupe',
    statusByEpisode: [
      {
        episodeRange: [340, 356],
        status: 'ALIVE',
        location: '公園',
        ability: '神の左手悪魔の右手（ギャラリーフェイク）',
        tags: ['幻影旅団団員', '旅団No.12'],
      },
      {
        episodeRange: [357, 400],
        status: 'DEAD',
        location: '路地裏',
        killer: 'ヒソカ',
        tags: ['幻影旅団団員', '旅団No.12'],
      },
    ],
  },
  {
    id: 'machi',
    name: 'マチ',
    nameEn: 'Machi Komacine',
    affiliationGroup: 'troupe',
    statusByEpisode: [
      {
        episodeRange: [340, 356],
        status: 'ALIVE',
        location: '天空闘技場',
        ability: '念糸（ネンシ）',
        tags: ['幻影旅団団員', '旅団No.3'],
      },
      {
        episodeRange: [357, 400],
        status: 'ALIVE',
        location: 'B・W号 5層',
        ability: '念糸（ネンシ）',
        tags: ['幻影旅団団員', '旅団No.3', 'ヒソカ追跡'],
      },
    ],
  },
  {
    id: 'nobunaga',
    name: 'ノブナガ',
    nameEn: 'Nobunaga Hazama',
    affiliationGroup: 'troupe',
    statusByEpisode: [
      {
        episodeRange: [340, 400],
        status: 'ALIVE',
        location: 'B・W号 5層',
        ability: '居合（円の範囲4m）',
        tags: ['幻影旅団団員', '旅団No.1'],
      },
    ],
  },
  {
    id: 'feitan',
    name: 'フェイタン',
    nameEn: 'Feitan Portor',
    affiliationGroup: 'troupe',
    statusByEpisode: [
      {
        episodeRange: [340, 400],
        status: 'ALIVE',
        location: 'B・W号 5層',
        ability: '許されざる者（ペインパッカー）',
        tags: ['幻影旅団団員', '旅団No.2'],
      },
    ],
  },
  {
    id: 'phinks',
    name: 'フィンクス',
    nameEn: 'Phinks Magcub',
    affiliationGroup: 'troupe',
    statusByEpisode: [
      {
        episodeRange: [340, 400],
        status: 'ALIVE',
        location: 'B・W号 5層',
        ability: '廻天（リッパー・サイクロトロン）',
        tags: ['幻影旅団団員', '旅団No.5'],
      },
    ],
  },
  {
    id: 'bonolenov',
    name: 'ボノレノフ',
    nameEn: 'Bonolenov Ndongo',
    affiliationGroup: 'troupe',
    statusByEpisode: [
      {
        episodeRange: [340, 400],
        status: 'ALIVE',
        location: 'B・W号 5層',
        ability: '戦闘円舞曲（バトルカンタービレ）',
        tags: ['幻影旅団団員', '旅団No.10'],
      },
    ],
  },
  {
    id: 'franklin',
    name: 'フランクリン',
    nameEn: 'Franklin Bordeau',
    affiliationGroup: 'troupe',
    statusByEpisode: [
      {
        episodeRange: [340, 400],
        status: 'ALIVE',
        location: 'B・W号 5層',
        ability: '俺の両手は機関銃（ダブルマシンガン）',
        tags: ['幻影旅団団員', '旅団No.7'],
      },
    ],
  },
  {
    id: 'leorio',
    name: 'レオリオ',
    nameEn: 'Leorio Paradinight',
    affiliationGroup: 'hunter',
    statusByEpisode: [
      {
        episodeRange: [340, 400],
        status: 'ALIVE',
        location: 'ハンター協会',
        ability: '放出系能力',
        tags: ['十二支ん', '医学生'],
      },
    ],
  },
  {
    id: 'woble',
    name: '第14王子ワブル',
    nameEn: 'Woble Hui Guo Rou',
    affiliationGroup: 'succession',
    statusByEpisode: [
      {
        episodeRange: [340, 349],
        status: 'ALIVE',
        location: 'カキン王国',
        tags: ['第14王子', '赤子', '乗船準備中'],
      },
      {
        episodeRange: [350, 400],
        status: 'ALIVE',
        location: 'ブラックホエール号 1層',
        tags: ['第14王子', '王位継承戦', '守護霊獣所持', 'クラピカに護られている'],
      },
    ],
  },
];
