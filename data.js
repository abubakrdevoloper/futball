/* ==========================================================================
   ARENA 360° FOOTBALL (GOALVERSE PRO) - Master Football Dataset & AI Engine
   ========================================================================== */

window.LEAGUES = [
  { id: 'ALL', name: 'Barchasi', icon: '🌐' },
  { id: 'UCL', name: 'UEFA Chempionlar Ligasi', icon: '⭐' },
  { id: 'APL', name: 'Angliya Premyer-ligasi', icon: '🦁' },
  { id: 'LALIGA', name: 'Ispaniya La Ligasi', icon: '🇪🇸' },
  { id: 'SERIEA', name: 'Italiya Serie A', icon: '🇮🇹' },
  { id: 'BUNDESLIGA', name: 'Germaniya Bundesliga', icon: '🇩🇪' },
  { id: 'LIGUE1', name: 'Fransiya Ligue 1', icon: '🇫🇷' },
  { id: 'WORLDCUP', name: 'Jahon Chempionati', icon: '🌍' },
  { id: 'UZB', name: "O'zbekiston Superligasi", icon: '🇺🇿' }
];

window.CLUBS = {
  rma: { id: 'rma', name: 'Real Madrid', short: 'RMA', logo: 'https://thumb.wikimedia.org/wikipedia/en/thumb/5/56/Real_Madrid_CF.svg/330px-Real_Madrid_CF.svg.png' },
  fcb: { id: 'fcb', name: 'FC Barcelona', short: 'BAR', logo: 'https://thumb.wikimedia.org/wikipedia/en/thumb/4/47/FC_Barcelona_%28crest%29.svg/330px-FC_Barcelona_%28crest%29.svg.png' },
  atm: { id: 'atm', name: 'Atlético Madrid', short: 'ATM', logo: 'https://thumb.wikimedia.org/wikipedia/en/thumb/f/f9/Atletico_Madrid_Logo_2024.svg/330px-Atletico_Madrid_Logo_2024.svg.png' },
  mci: { id: 'mci', name: 'Manchester City', short: 'MCI', logo: 'https://thumb.wikimedia.org/wikipedia/en/thumb/e/eb/Manchester_City_FC_badge.svg/330px-Manchester_City_FC_badge.svg.png' },
  liv: { id: 'liv', name: 'Liverpool FC', short: 'LIV', logo: 'https://thumb.wikimedia.org/wikipedia/en/thumb/0/0c/Liverpool_FC.svg/330px-Liverpool_FC.svg.png' },
  ars: { id: 'ars', name: 'Arsenal FC', short: 'ARS', logo: 'https://thumb.wikimedia.org/wikipedia/en/thumb/5/53/Arsenal_FC.svg/330px-Arsenal_FC.svg.png' },
  mun: { id: 'mun', name: 'Manchester United', short: 'MUN', logo: 'https://thumb.wikimedia.org/wikipedia/en/thumb/7/7a/Manchester_United_FC_crest.svg/330px-Manchester_United_FC_crest.svg.png' },
  che: { id: 'che', name: 'Chelsea FC', short: 'CHE', logo: 'https://thumb.wikimedia.org/wikipedia/en/thumb/c/cc/Chelsea_FC.svg/330px-Chelsea_FC.svg.png' },
  bay: { id: 'bay', name: 'Bayern Munich', short: 'BAY', logo: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/FC_Bayern_M%C3%BCnchen_logo_%282024%29.svg/330px-FC_Bayern_M%C3%BCnchen_logo_%282024%29.svg.png' },
  bvb: { id: 'bvb', name: 'Borussia Dortmund', short: 'BVB', logo: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/Borussia_Dortmund_logo.svg/330px-Borussia_Dortmund_logo.svg.png' },
  lev: { id: 'lev', name: 'Bayer Leverkusen', short: 'B04', logo: 'https://thumb.wikimedia.org/wikipedia/en/thumb/5/59/Bayer_04_Leverkusen_logo.svg/330px-Bayer_04_Leverkusen_logo.svg.png' },
  int: { id: 'int', name: 'Inter Milan', short: 'INT', logo: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/05/FC_Internazionale_Milano_2021.svg/330px-FC_Internazionale_Milano_2021.svg.png' },
  acm: { id: 'acm', name: 'AC Milan', short: 'MIL', logo: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d0/Logo_of_AC_Milan.svg/330px-Logo_of_AC_Milan.svg.png' },
  juv: { id: 'juv', name: 'Juventus FC', short: 'JUV', logo: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Juventus_FC_-_logo_black_%28Italy%2C_2020%29.svg/330px-Juventus_FC_-_logo_black_%28Italy%2C_2020%29.svg.png' },
  nap: { id: 'nap', name: 'SSC Napoli', short: 'NAP', logo: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4d/SSC_Napoli_2025_%28white_and_azure%29.svg/330px-SSC_Napoli_2025_%28white_and_azure%29.svg.png' },
  psg: { id: 'psg', name: 'Paris Saint-Germain', short: 'PSG', logo: 'https://thumb.wikimedia.org/wikipedia/en/thumb/a/a7/Paris_Saint-Germain_F.C..svg/500px-Paris_Saint-Germain_F.C..svg.png' },
  mar: { id: 'mar', name: 'Olympique Marseille', short: 'OM', logo: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/Olympique_de_Marseille_2026_logo.svg/330px-Olympique_de_Marseille_2026_logo.svg.png' },
  mon: { id: 'mon', name: 'AS Monaco', short: 'ASM', logo: 'https://thumb.wikimedia.org/wikipedia/en/thumb/c/cf/LogoASMonacoFC2021.svg/330px-LogoASMonacoFC2021.svg.png' },
  pak: { id: 'pak', name: 'Pakhtakor Toshkent', short: 'PAK', logo: 'https://thumb.wikimedia.org/wikipedia/en/thumb/7/78/Pakhtakor_FC_logo.svg/330px-Pakhtakor_FC_logo.svg.png' },
  nas: { id: 'nas', name: 'Nasaf Qarshi', short: 'NAS', logo: 'https://thumb.wikimedia.org/wikipedia/en/thumb/b/bd/FC_Nasaf_logo.svg/330px-FC_Nasaf_logo.svg.png' },
  bun: { id: 'bun', name: 'Bunyodkor Toshkent', short: 'BUN', logo: 'https://thumb.wikimedia.org/wikipedia/en/thumb/c/c0/FC_Bunyodkor_logo.svg/330px-FC_Bunyodkor_logo.svg.png' },
  arg: { id: 'arg', name: 'Argentina', short: 'ARG', logo: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1a/Flag_of_Argentina.svg/330px-Flag_of_Argentina.svg.png' },
  fra: { id: 'fra', name: 'Fransiya', short: 'FRA', logo: 'https://thumb.wikimedia.org/wikipedia/en/thumb/c/c3/Flag_of_France.svg/330px-Flag_of_France.svg.png' },
  uzb: { id: 'uzb', name: "O'zbekiston", short: 'UZB', logo: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/84/Flag_of_Uzbekistan.svg/330px-Flag_of_Uzbekistan.svg.png' },
  esp: { id: 'esp', name: 'Ispaniya', short: 'ESP', logo: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/Flag_of_the_Kingdom_of_Spain.svg/330px-Flag_of_the_Kingdom_of_Spain.svg.png' }
};

window.MATCHES = [
  {
    id: 'm1',
    leagueId: 'UCL',
    leagueName: 'UEFA Chempionlar Ligasi',
    leagueShort: 'UCL',
    leagueIcon: '⭐',
    status: 'LIVE',
    minute: 74,
    date: 'Bugun, 00:00',
    stadium: 'Santiago Bernabéu, Madrid',
    homeId: 'rma',
    awayId: 'mci',
    homeScore: 3,
    awayScore: 3,
    videoId: 'zRth8txD7n0',
    stats: {
      possession: [42, 58],
      xg: [1.94, 2.31],
      shots: [14, 17],
      shotsOnTarget: [6, 8],
      corners: [4, 7],
      fouls: [11, 9],
      yellowCards: [2, 2],
      redCards: [0, 0]
    },
    events: [
      { min: 2, side: 'away', type: 'goal', player: 'Bernardo Silva', detail: 'Jarima zarbasidan aniq gol (0-1)' },
      { min: 12, side: 'home', type: 'goal', player: 'Eduardo Camavinga', detail: 'Rikoshet orqali uzoq masofadan gol (1-1)' },
      { min: 14, side: 'home', type: 'goal', player: 'Rodrygo', detail: 'Vinícius Jr. uzatmasidan qarshi hujum (2-1)' },
      { min: 66, side: 'away', type: 'goal', player: 'Phil Foden', detail: 'Jarima maydoni tashqarisidan chap oyoq zarbasi (2-2)' },
      { min: 71, side: 'away', type: 'goal', player: 'Joško Gvardiol', detail: 'O\'ng oyoqda to\'qqizlikka super zarba (2-3)' },
      { min: 73, side: 'home', type: 'yellow', player: 'Aurélien Tchouaméni', detail: 'Qoidabuzarlik uchun sariq kartochka' },
      { min: 74, side: 'home', type: 'goal', player: 'Federico Valverde', detail: 'Vinícius uzatmasidan volley uslubida gol (3-3)' }
    ],
    lineups: {
      home: {
        formation: '4-2-3-1',
        lines: [
          [{ num: 13, name: 'Lunin' }],
          [{ num: 2, name: 'Carvajal' }, { num: 22, name: 'Rüdiger' }, { num: 18, name: 'Tchouaméni' }, { num: 23, name: 'Mendy' }],
          [{ num: 15, name: 'Valverde' }, { num: 12, name: 'Camavinga' }],
          [{ num: 11, name: 'Rodrygo' }, { num: 5, name: 'Bellingham' }, { num: 7, name: 'Vinícius' }],
          [{ num: 9, name: 'Mbappé' }]
        ]
      },
      away: {
        formation: '4-3-3',
        lines: [
          [{ num: 31, name: 'Ederson' }],
          [{ num: 2, name: 'Walker' }, { num: 3, name: 'Dias' }, { num: 5, name: 'Stones' }, { num: 24, name: 'Gvardiol' }],
          [{ num: 16, name: 'Rodri' }, { num: 8, name: 'Kovačić' }, { num: 20, name: 'Bernardo' }],
          [{ num: 47, name: 'Foden' }, { num: 9, name: 'Haaland' }, { num: 10, name: 'Grealish' }]
        ]
      }
    }
  },
  {
    id: 'm2',
    leagueId: 'LALIGA',
    leagueName: 'Ispaniya La Ligasi',
    leagueShort: 'LaLiga',
    leagueIcon: '🇪🇸',
    status: 'FT',
    minute: 90,
    date: 'El Clásico • Santiago Bernabéu',
    stadium: 'Santiago Bernabéu, Madrid',
    homeId: 'rma',
    awayId: 'fcb',
    homeScore: 2,
    awayScore: 1,
    videoId: 'LFzrA492gdw',
    stats: {
      possession: [47, 53],
      xg: [2.18, 1.42],
      shots: [15, 11],
      shotsOnTarget: [7, 4],
      corners: [5, 6],
      fouls: [12, 14],
      yellowCards: [3, 3],
      redCards: [0, 0]
    },
    events: [
      { min: 22, side: 'home', type: 'goal', player: 'Kylian Mbappé', detail: 'Bellinghamning kesuvchi pasidan gol (1-0)' },
      { min: 38, side: 'away', type: 'goal', player: 'Fermín López', detail: 'Yakkama-yakka vaziyatdan hisob tenglashdi (1-1)' },
      { min: 43, side: 'home', type: 'goal', player: 'Jude Bellingham', detail: 'Yaqin masofadan hal qiluvchi zarba (2-1)' },
      { min: 78, side: 'away', type: 'yellow', player: 'Gavi', detail: 'Markazda qo\'pol o\'yin' }
    ],
    lineups: {
      home: {
        formation: '4-3-1-2',
        lines: [
          [{ num: 1, name: 'Courtois' }],
          [{ num: 2, name: 'Carvajal' }, { num: 3, name: 'Militão' }, { num: 22, name: 'Rüdiger' }, { num: 23, name: 'Mendy' }],
          [{ num: 15, name: 'Valverde' }, { num: 14, name: 'Tchouaméni' }, { num: 6, name: 'Camavinga' }],
          [{ num: 5, name: 'Bellingham' }],
          [{ num: 7, name: 'Vinícius' }, { num: 9, name: 'Mbappé' }]
        ]
      },
      away: {
        formation: '4-3-3',
        lines: [
          [{ num: 13, name: 'Peña' }],
          [{ num: 23, name: 'Koundé' }, { num: 2, name: 'Cubarsí' }, { num: 5, name: 'I. Martínez' }, { num: 3, name: 'Balde' }],
          [{ num: 8, name: 'Pedri' }, { num: 17, name: 'Casadó' }, { num: 16, name: 'Fermín' }],
          [{ num: 19, name: 'Yamal' }, { num: 9, name: 'Lewandowski' }, { num: 11, name: 'Raphinha' }]
        ]
      }
    }
  },
  {
    id: 'm3',
    leagueId: 'APL',
    leagueName: 'Angliya Premyer-ligasi',
    leagueShort: 'APL',
    leagueIcon: '🦁',
    status: 'LIVE',
    minute: 63,
    date: 'Bugun, 21:30',
    stadium: 'Etihad Stadium, Manchester',
    homeId: 'mci',
    awayId: 'ars',
    homeScore: 2,
    awayScore: 2,
    videoId: '3wNVuqviFKY',
    stats: {
      possession: [67, 33],
      xg: [2.15, 0.98],
      shots: [24, 5],
      shotsOnTarget: [9, 3],
      corners: [8, 2],
      fouls: [7, 13],
      yellowCards: [2, 4],
      redCards: [0, 1]
    },
    events: [
      { min: 9, side: 'home', type: 'goal', player: 'Erling Haaland', detail: 'Savinho pasidan 100-gol! (1-0)' },
      { min: 22, side: 'away', type: 'goal', player: 'Riccardo Calafiori', detail: 'Uzoq burchakka ajoyib zarba (1-1)' },
      { min: 45, side: 'away', type: 'goal', player: 'Gabriel Magalhães', detail: 'Burchak to\'pidan bosh bilan gol (1-2)' },
      { min: 45, side: 'away', type: 'red', player: 'Leandro Trossard', detail: 'Ikkinchi sariq kartochka' },
      { min: 61, side: 'home', type: 'goal', player: 'John Stones', detail: 'Qaytarilgan to\'pdan gol (2-2)' }
    ],
    lineups: {
      home: {
        formation: '4-2-3-1',
        lines: [
          [{ num: 31, name: 'Ederson' }],
          [{ num: 2, name: 'Walker' }, { num: 3, name: 'Dias' }, { num: 25, name: 'Akanji' }, { num: 24, name: 'Gvardiol' }],
          [{ num: 16, name: 'Rodri' }, { num: 19, name: 'Gündoğan' }],
          [{ num: 26, name: 'Savinho' }, { num: 20, name: 'Bernardo' }, { num: 11, name: 'Doku' }],
          [{ num: 9, name: 'Haaland' }]
        ]
      },
      away: {
        formation: '4-4-2',
        lines: [
          [{ num: 22, name: 'Raya' }],
          [{ num: 12, name: 'Timber' }, { num: 2, name: 'Saliba' }, { num: 6, name: 'Gabriel' }, { num: 33, name: 'Calafiori' }],
          [{ num: 7, name: 'Saka' }, { num: 5, name: 'Partey' }, { num: 41, name: 'Rice' }, { num: 11, name: 'Martinelli' }],
          [{ num: 29, name: 'Havertz' }, { num: 19, name: 'Trossard' }]
        ]
      }
    }
  },
  {
    id: 'm4',
    leagueId: 'APL',
    leagueName: 'Angliya Premyer-ligasi',
    leagueShort: 'APL',
    leagueIcon: '🦁',
    status: 'FT',
    minute: 90,
    date: 'Anfield Classic',
    stadium: 'Anfield, Liverpool',
    homeId: 'liv',
    awayId: 'mun',
    homeScore: 4,
    awayScore: 0,
    videoId: 'E0KcxU7aiv4',
    stats: {
      possession: [69, 31],
      xg: [3.12, 0.44],
      shots: [19, 4],
      shotsOnTarget: [10, 1],
      corners: [9, 1],
      fouls: [8, 12],
      yellowCards: [1, 3],
      redCards: [0, 0]
    },
    events: [
      { min: 5, side: 'home', type: 'goal', player: 'Luis Díaz', detail: 'Salahning uzatmasidan tezkor gol (1-0)' },
      { min: 22, side: 'home', type: 'goal', player: 'Mohamed Salah', detail: 'Mané pasidan jarima maydonida gol (2-0)' },
      { min: 68, side: 'home', type: 'goal', player: 'Sadio Mané', detail: 'Chap oyoq bilan aniq zarba (3-0)' },
      { min: 85, side: 'home', type: 'goal', player: 'Mohamed Salah', detail: 'Dubl va yakuniy nuqta (4-0)' }
    ],
    lineups: {
      home: {
        formation: '4-3-3',
        lines: [
          [{ num: 1, name: 'Alisson' }],
          [{ num: 66, name: 'Alexander-Arnold' }, { num: 4, name: 'Van Dijk' }, { num: 5, name: 'Konaté' }, { num: 26, name: 'Robertson' }],
          [{ num: 38, name: 'Gravenberch' }, { num: 10, name: 'Mac Allister' }, { num: 8, name: 'Szoboszlai' }],
          [{ num: 11, name: 'Salah' }, { num: 9, name: 'Núñez' }, { num: 7, name: 'Díaz' }]
        ]
      },
      away: {
        formation: '4-2-3-1',
        lines: [
          [{ num: 24, name: 'Onana' }],
          [{ num: 20, name: 'Dalot' }, { num: 4, name: 'De Ligt' }, { num: 6, name: 'Martínez' }, { num: 3, name: 'Mazraoui' }],
          [{ num: 18, name: 'Casemiro' }, { num: 37, name: 'Mainoo' }],
          [{ num: 16, name: 'Amad' }, { num: 8, name: 'Fernandes' }, { num: 10, name: 'Rashford' }],
          [{ num: 9, name: 'Højlund' }]
        ]
      }
    }
  },
  {
    id: 'm5',
    leagueId: 'SERIEA',
    leagueName: 'Italiya Serie A',
    leagueShort: 'Serie A',
    leagueIcon: '🇮🇹',
    status: 'FT',
    minute: 90,
    date: 'Derby d\'Italia • San Siro',
    stadium: 'San Siro, Milan',
    homeId: 'int',
    awayId: 'juv',
    homeScore: 3,
    awayScore: 2,
    videoId: '72hcJkY0evk',
    stats: {
      possession: [55, 45],
      xg: [2.46, 1.71],
      shots: [16, 12],
      shotsOnTarget: [8, 5],
      corners: [7, 4],
      fouls: [10, 13],
      yellowCards: [2, 3],
      redCards: [0, 0]
    },
    events: [
      { min: 15, side: 'home', type: 'goal', player: 'Marcus Thuram', detail: 'Dimarco uzatmasidan gol (1-0)' },
      { min: 34, side: 'away', type: 'goal', player: 'Dušan Vlahović', detail: 'Markaziy hujumdan aniq zarba (1-1)' },
      { min: 52, side: 'home', type: 'goal', player: 'Lautaro Martínez', detail: 'Sardorlik goli (2-1)' },
      { min: 71, side: 'away', type: 'goal', player: 'Kenan Yıldız', detail: 'Qanotdan yorib kirib gol (2-2)' },
      { min: 88, side: 'home', type: 'goal', player: 'Hakan Çalhanoğlu', detail: 'Hal qiluvchi zarba (3-2)' }
    ],
    lineups: {
      home: {
        formation: '3-5-2',
        lines: [
          [{ num: 1, name: 'Sommer' }],
          [{ num: 28, name: 'Pavard' }, { num: 15, name: 'Acerbi' }, { num: 95, name: 'Bastoni' }],
          [{ num: 2, name: 'Dumfries' }, { num: 23, name: 'Barella' }, { num: 20, name: 'Çalhanoğlu' }, { num: 22, name: 'Mkhitaryan' }, { num: 32, name: 'Dimarco' }],
          [{ num: 9, name: 'Thuram' }, { num: 10, name: 'Lautaro' }]
        ]
      },
      away: {
        formation: '4-2-3-1',
        lines: [
          [{ num: 29, name: 'Di Gregorio' }],
          [{ num: 37, name: 'Savona' }, { num: 4, name: 'Gatti' }, { num: 15, name: 'Kalulu' }, { num: 27, name: 'Cambiaso' }],
          [{ num: 5, name: 'Locatelli' }, { num: 19, name: 'K. Thuram' }],
          [{ num: 7, name: 'Conceição' }, { num: 8, name: 'Koopmeiners' }, { num: 10, name: 'Yıldız' }],
          [{ num: 9, name: 'Vlahović' }]
        ]
      }
    }
  },
  {
    id: 'm6',
    leagueId: 'SERIEA',
    leagueName: 'Italiya Serie A',
    leagueShort: 'Serie A',
    leagueIcon: '🇮🇹',
    status: 'HT',
    minute: 45,
    date: 'Bugun • Allianz Stadium',
    stadium: 'Allianz Stadium, Turin',
    homeId: 'juv',
    awayId: 'acm',
    homeScore: 1,
    awayScore: 1,
    videoId: 'wiS2ce3pbkA',
    stats: {
      possession: [51, 49],
      xg: [1.05, 0.92],
      shots: [8, 7],
      shotsOnTarget: [3, 3],
      corners: [4, 3],
      fouls: [6, 7],
      yellowCards: [1, 1],
      redCards: [0, 0]
    },
    events: [
      { min: 19, side: 'home', type: 'goal', player: 'Dušan Vlahović', detail: 'Chap burchakka kuchli zarba (1-0)' },
      { min: 41, side: 'away', type: 'goal', player: 'Rafael Leão', detail: 'Tezkor dribling va gol (1-1)' }
    ],
    lineups: {
      home: {
        formation: '4-2-3-1',
        lines: [
          [{ num: 29, name: 'Di Gregorio' }],
          [{ num: 27, name: 'Cambiaso' }, { num: 4, name: 'Gatti' }, { num: 15, name: 'Kalulu' }, { num: 32, name: 'Cabal' }],
          [{ num: 5, name: 'Locatelli' }, { num: 16, name: 'McKennie' }],
          [{ num: 22, name: 'Weah' }, { num: 8, name: 'Koopmeiners' }, { num: 10, name: 'Yıldız' }],
          [{ num: 9, name: 'Vlahović' }]
        ]
      },
      away: {
        formation: '4-2-3-1',
        lines: [
          [{ num: 16, name: 'Maignan' }],
          [{ num: 22, name: 'Emerson' }, { num: 28, name: 'Thiaw' }, { num: 23, name: 'Tomori' }, { num: 19, name: 'Theo' }],
          [{ num: 29, name: 'Fofana' }, { num: 14, name: 'Reijnders' }],
          [{ num: 11, name: 'Pulisic' }, { num: 8, name: 'Loftus-Cheek' }, { num: 10, name: 'Leão' }],
          [{ num: 7, name: 'Morata' }]
        ]
      }
    }
  },
  {
    id: 'm7',
    leagueId: 'BUNDESLIGA',
    leagueName: 'Germaniya Bundesliga',
    leagueShort: 'Bundesliga',
    leagueIcon: '🇩🇪',
    status: 'FT',
    minute: 90,
    date: 'Der Klassiker • Allianz Arena',
    stadium: 'Allianz Arena, Munich',
    homeId: 'bay',
    awayId: 'bvb',
    homeScore: 2,
    awayScore: 2,
    videoId: 'zm9kftTvCOQ',
    stats: {
      possession: [62, 38],
      xg: [2.44, 1.38],
      shots: [18, 9],
      shotsOnTarget: [7, 4],
      corners: [8, 3],
      fouls: [9, 11],
      yellowCards: [2, 3],
      redCards: [0, 0]
    },
    events: [
      { min: 18, side: 'home', type: 'goal', player: 'Michael Olise', detail: 'Qanotdan kirib uzoq burchakka gol (1-0)' },
      { min: 44, side: 'away', type: 'goal', player: 'Jamie Gittens', detail: 'Tezkor qarshi hujum goli (1-1)' },
      { min: 65, side: 'home', type: 'goal', player: 'Harry Kane', detail: 'Bosh bilan aniq zarba (2-1)' },
      { min: 85, side: 'away', type: 'goal', player: 'Serhou Guirassy', detail: 'Oxirgi daqiqalarda hisobni tenglashtirdi (2-2)' }
    ],
    lineups: {
      home: {
        formation: '4-2-3-1',
        lines: [
          [{ num: 1, name: 'Neuer' }],
          [{ num: 27, name: 'Laimer' }, { num: 2, name: 'Upamecano' }, { num: 3, name: 'Kim' }, { num: 19, name: 'Davies' }],
          [{ num: 6, name: 'Kimmich' }, { num: 8, name: 'Goretzka' }],
          [{ num: 17, name: 'Olise' }, { num: 42, name: 'Musiala' }, { num: 7, name: 'Gnabry' }],
          [{ num: 9, name: 'Kane' }]
        ]
      },
      away: {
        formation: '4-2-3-1',
        lines: [
          [{ num: 1, name: 'Kobel' }],
          [{ num: 26, name: 'Ryerson' }, { num: 3, name: 'Anton' }, { num: 4, name: 'Schlotterbeck' }, { num: 5, name: 'Bensebaini' }],
          [{ num: 23, name: 'Can' }, { num: 8, name: 'Nmecha' }],
          [{ num: 14, name: 'Beier' }, { num: 10, name: 'Brandt' }, { num: 43, name: 'Gittens' }],
          [{ num: 9, name: 'Guirassy' }]
        ]
      }
    }
  },
  {
    id: 'm8',
    leagueId: 'BUNDESLIGA',
    leagueName: 'Germaniya Bundesliga',
    leagueShort: 'Bundesliga',
    leagueIcon: '🇩🇪',
    status: 'FT',
    minute: 90,
    date: 'BayArena • Leverkusen',
    stadium: 'BayArena, Leverkusen',
    homeId: 'lev',
    awayId: 'bvb',
    homeScore: 2,
    awayScore: 1,
    videoId: 'YlgBS9Gq5t8',
    stats: {
      possession: [58, 42],
      xg: [1.89, 1.24],
      shots: [14, 10],
      shotsOnTarget: [6, 4],
      corners: [6, 5],
      fouls: [10, 12],
      yellowCards: [2, 2],
      redCards: [0, 0]
    },
    events: [
      { min: 27, side: 'home', type: 'goal', player: 'Jonathan Tah', detail: 'Grimaldo uzatmasidan bosh bilan gol (1-0)' },
      { min: 59, side: 'away', type: 'goal', player: 'Julian Brandt', detail: 'Jarima maydoni chizig\'idan zarba (1-1)' },
      { min: 82, side: 'home', type: 'goal', player: 'Victor Boniface', detail: 'Ikkinchi qavatda ustunlik va gol (2-1)' }
    ],
    lineups: {
      home: {
        formation: '3-4-2-1',
        lines: [
          [{ num: 1, name: 'Hrádecký' }],
          [{ num: 12, name: 'Tapsoba' }, { num: 4, name: 'Tah' }, { num: 3, name: 'Hincapié' }],
          [{ num: 30, name: 'Frimpong' }, { num: 34, name: 'Xhaka' }, { num: 8, name: 'Andrich' }, { num: 20, name: 'Grimaldo' }],
          [{ num: 10, name: 'Wirtz' }, { num: 7, name: 'Hofmann' }],
          [{ num: 22, name: 'Boniface' }]
        ]
      },
      away: {
        formation: '4-2-3-1',
        lines: [
          [{ num: 1, name: 'Kobel' }],
          [{ num: 26, name: 'Ryerson' }, { num: 25, name: 'Süle' }, { num: 4, name: 'Schlotterbeck' }, { num: 5, name: 'Bensebaini' }],
          [{ num: 13, name: 'Groß' }, { num: 20, name: 'Sabitzer' }],
          [{ num: 27, name: 'Adeyemi' }, { num: 10, name: 'Brandt' }, { num: 43, name: 'Gittens' }],
          [{ num: 9, name: 'Guirassy' }]
        ]
      }
    }
  },
  {
    id: 'm9',
    leagueId: 'LIGUE1',
    leagueName: 'Fransiya Ligue 1',
    leagueShort: 'Ligue 1',
    leagueIcon: '🇫🇷',
    status: 'FT',
    minute: 90,
    date: 'Le Classique • Parc des Princes',
    stadium: 'Parc des Princes, Paris',
    homeId: 'psg',
    awayId: 'mar',
    homeScore: 2,
    awayScore: 1,
    videoId: 'EhQ7p_wFEQA',
    stats: {
      possession: [64, 36],
      xg: [2.25, 1.08],
      shots: [17, 8],
      shotsOnTarget: [7, 3],
      corners: [7, 3],
      fouls: [11, 15],
      yellowCards: [2, 4],
      redCards: [0, 0]
    },
    events: [
      { min: 14, side: 'home', type: 'goal', player: 'Ousmane Dembélé', detail: 'Qanotdan yorib kirib gol (1-0)' },
      { min: 48, side: 'away', type: 'goal', player: 'Mason Greenwood', detail: 'Qarshi hujumdan javob goli (1-1)' },
      { min: 76, side: 'home', type: 'goal', player: 'Bradley Barcola', detail: 'Hakimi uzatmasidan g\'alaba goli (2-1)' }
    ],
    lineups: {
      home: {
        formation: '4-3-3',
        lines: [
          [{ num: 1, name: 'Donnarumma' }],
          [{ num: 2, name: 'Hakimi' }, { num: 5, name: 'Marquinhos' }, { num: 51, name: 'Pacho' }, { num: 25, name: 'Mendes' }],
          [{ num: 87, name: 'Neves' }, { num: 17, name: 'Vitinha' }, { num: 33, name: 'Zaïre-Emery' }],
          [{ num: 10, name: 'Dembélé' }, { num: 9, name: 'Ramos' }, { num: 29, name: 'Barcola' }]
        ]
      },
      away: {
        formation: '4-2-3-1',
        lines: [
          [{ num: 1, name: 'Rulli' }],
          [{ num: 62, name: 'Murillo' }, { num: 5, name: 'Balerdi' }, { num: 13, name: 'Cornelius' }, { num: 3, name: 'Merlin' }],
          [{ num: 23, name: 'Højbjerg' }, { num: 25, name: 'Rabiot' }],
          [{ num: 10, name: 'Greenwood' }, { num: 11, name: 'Harit' }, { num: 44, name: 'Henrique' }],
          [{ num: 9, name: 'Maupay' }]
        ]
      }
    }
  },
  {
    id: 'm10',
    leagueId: 'WORLDCUP',
    leagueName: 'FIFA Jahon Chempionati',
    leagueShort: 'World Cup',
    leagueIcon: '🌍',
    status: 'FT',
    minute: 120,
    date: 'Lusail Final • Qatar 2022',
    stadium: 'Lusail Iconic Stadium, Doha',
    homeId: 'arg',
    awayId: 'fra',
    homeScore: 3,
    awayScore: 3,
    videoId: 'zhEWqfP6V_w',
    stats: {
      possession: [54, 46],
      xg: [3.26, 2.21],
      shots: [20, 10],
      shotsOnTarget: [10, 5],
      corners: [6, 5],
      fouls: [26, 19],
      yellowCards: [5, 3],
      redCards: [0, 0]
    },
    events: [
      { min: 23, side: 'home', type: 'goal', player: 'Lionel Messi (Pen)', detail: 'Argentina hisobni ochdi (1-0)' },
      { min: 36, side: 'home', type: 'goal', player: 'Ángel Di María', detail: 'Tarixiy tezkor kombinatsiya (2-0)' },
      { min: 80, side: 'away', type: 'goal', player: 'Kylian Mbappé (Pen)', detail: 'Fransiya umidini qaytardi (2-1)' },
      { min: 81, side: 'away', type: 'goal', player: 'Kylian Mbappé', detail: '97 soniyada dubl! (2-2)' },
      { min: 108, side: 'home', type: 'goal', player: 'Lionel Messi', detail: 'Qo\'shimcha bo\'limda gol (3-2)' },
      { min: 118, side: 'away', type: 'goal', player: 'Kylian Mbappé (Pen)', detail: 'Final xet-triki! Penaltilarda ARG 4-2 g\'alaba (3-3)' }
    ],
    lineups: {
      home: {
        formation: '4-3-3',
        lines: [
          [{ num: 23, name: 'E. Martínez' }],
          [{ num: 26, name: 'Molina' }, { num: 13, name: 'Romero' }, { num: 19, name: 'Otamendi' }, { num: 3, name: 'Tagliafico' }],
          [{ num: 7, name: 'De Paul' }, { num: 24, name: 'Enzo' }, { num: 20, name: 'Mac Allister' }],
          [{ num: 10, name: 'Messi' }, { num: 9, name: 'Álvarez' }, { num: 11, name: 'Di María' }]
        ]
      },
      away: {
        formation: '4-2-3-1',
        lines: [
          [{ num: 1, name: 'Lloris' }],
          [{ num: 5, name: 'Koundé' }, { num: 4, name: 'Varane' }, { num: 18, name: 'Upamecano' }, { num: 22, name: 'Theo' }],
          [{ num: 8, name: 'Tchouaméni' }, { num: 14, name: 'Rabiot' }],
          [{ num: 11, name: 'Dembélé' }, { num: 7, name: 'Griezmann' }, { num: 10, name: 'Mbappé' }],
          [{ num: 9, name: 'Giroud' }]
        ]
      }
    }
  },
  {
    id: 'm11',
    leagueId: 'UZB',
    leagueName: "O'zbekiston Superligasi",
    leagueShort: 'Superliga',
    leagueIcon: '🇺🇿',
    status: 'LIVE',
    minute: 68,
    date: 'Toshkent • Paxtakor Markaziy',
    stadium: 'Paxtakor Markaziy Stadioni, Toshkent',
    homeId: 'pak',
    awayId: 'nas',
    homeScore: 2,
    awayScore: 1,
    videoId: 'L-C-neBWBoQ',
    stats: {
      possession: [53, 47],
      xg: [1.85, 1.34],
      shots: [13, 10],
      shotsOnTarget: [6, 4],
      corners: [6, 5],
      fouls: [11, 13],
      yellowCards: [2, 2],
      redCards: [0, 0]
    },
    events: [
      { min: 17, side: 'home', type: 'goal', player: 'Dragan Ćeran', detail: 'Jarima maydonida bosh bilan aniq zarba (1-0)' },
      { min: 41, side: 'away', type: 'goal', player: 'Zoran Marušić', detail: 'Qarshi hujumda javob goli (1-1)' },
      { min: 64, side: 'home', type: 'goal', player: 'Diyor Xolmatov', detail: 'Uzoq masofadan super zarba (2-1)' }
    ],
    lineups: {
      home: {
        formation: '4-2-3-1',
        lines: [
          [{ num: 35, name: 'Nazarov' }],
          [{ num: 3, name: 'Alijonov' }, { num: 5, name: 'Azmiddinov' }, { num: 23, name: 'Abdumajidov' }, { num: 34, name: 'Sayfiev' }],
          [{ num: 27, name: 'Sobirxo\'jaev' }, { num: 8, name: 'Xolmatov' }],
          [{ num: 17, name: 'Hamdamov' }, { num: 10, name: 'Ćeran' }, { num: 77, name: 'Turg\'unboev' }],
          [{ num: 11, name: 'Sergeev' }]
        ]
      },
      away: {
        formation: '4-3-3',
        lines: [
          [{ num: 35, name: 'Ne\'matov' }],
          [{ num: 8, name: 'Muhitdinov' }, { num: 5, name: 'G\'olibov' }, { num: 92, name: 'Eshmurodov' }, { num: 34, name: 'Nasrullaev' }],
          [{ num: 7, name: 'Mozgovoy' }, { num: 88, name: 'Stanojević' }, { num: 77, name: 'Bozorov' }],
          [{ num: 10, name: 'Norchaev' }, { num: 32, name: 'Marušić' }, { num: 14, name: 'Kenjabaev' }]
        ]
      }
    }
  },
  {
    id: 'm12',
    leagueId: 'UCL',
    leagueName: 'UEFA Chempionlar Ligasi',
    leagueShort: 'UCL Final',
    leagueIcon: '⭐',
    status: 'FT',
    minute: 90,
    date: 'Istanbul Final • Atatürk Stadium',
    stadium: 'Atatürk Olympic Stadium, Istanbul',
    homeId: 'mci',
    awayId: 'int',
    homeScore: 1,
    awayScore: 0,
    videoId: 'AXEG_lagq9E',
    stats: {
      possession: [56, 44],
      xg: [0.95, 1.65],
      shots: [7, 14],
      shotsOnTarget: [4, 6],
      corners: [2, 4],
      fouls: [11, 18],
      yellowCards: [2, 3],
      redCards: [0, 0]
    },
    events: [
      { min: 36, side: 'home', type: 'sub', player: 'Phil Foden (Kevin De Bruyne o\'rniga)', detail: 'Jarohat sababli majburiy almashtirish' },
      { min: 68, side: 'home', type: 'goal', player: 'Rodri', detail: 'Bernardo Silva qaytargan to\'pga oltin zarba! (1-0)' },
      { min: 88, side: 'away', type: 'var', player: 'Ederson super seyvi', detail: 'Lukaku bosh zarbasini tizzasi bilan qaytardi' }
    ],
    lineups: {
      home: {
        formation: '3-2-4-1',
        lines: [
          [{ num: 31, name: 'Ederson' }],
          [{ num: 25, name: 'Akanji' }, { num: 3, name: 'Dias' }, { num: 6, name: 'Aké' }],
          [{ num: 5, name: 'Stones' }, { num: 16, name: 'Rodri' }],
          [{ num: 20, name: 'Bernardo' }, { num: 17, name: 'De Bruyne' }, { num: 8, name: 'Gündoğan' }, { num: 10, name: 'Grealish' }],
          [{ num: 9, name: 'Haaland' }]
        ]
      },
      away: {
        formation: '3-5-2',
        lines: [
          [{ num: 24, name: 'Onana' }],
          [{ num: 36, name: 'Darmian' }, { num: 15, name: 'Acerbi' }, { num: 95, name: 'Bastoni' }],
          [{ num: 2, name: 'Dumfries' }, { num: 23, name: 'Barella' }, { num: 77, name: 'Brozović' }, { num: 20, name: 'Çalhanoğlu' }, { num: 32, name: 'Dimarco' }],
          [{ num: 9, name: 'Džeko' }, { num: 10, name: 'Lautaro' }]
        ]
      }
    }
  }
];

window.TROPHIES = [
  {
    id: 't_wc',
    category: 'international',
    name: 'FIFA Jahon Kubogi (World Cup)',
    founded: '1930',
    specs: '6.175 kg • 18 karatli sof oltin',
    recordHolder: 'Braziliya (5 marta)',
    currentHolder: 'Argentina (2022)',
    image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/FIFA_World_Cup_Trophy_photo_by_Djuradj_Vujcic.jpg/330px-FIFA_World_Cup_Trophy_photo_by_Djuradj_Vujcic.jpg',
    facts: 'Sayyoramizdagi eng nufuzli sport musobaqasi. Hozirgi kubok dizayni 1974-yilda italiyalik haykaltarosh Silvio Gazzaniga tomonidan yaratilgan.',
    funFact: 'Asl oltin kubok FIFA muzeyida saqlanadi, chempionlarga esa oltin bilan qoplangan bronza nusxasi topshiriladi.',
    champions: [
      { year: '2022', winner: 'Argentina', note: 'Final: 3-3 (pen. 4-2) vs Fransiya' },
      { year: '2018', winner: 'Fransiya', note: 'Final: 4-2 vs Xorvatiya' },
      { year: '2014', winner: 'Germaniya', note: 'Final: 1-0 (ET) vs Argentina' },
      { year: '2010', winner: 'Ispaniya', note: 'Final: 1-0 (ET) vs Niderlandiya' },
      { year: '2006', winner: 'Italiya', note: 'Final: 1-1 (pen. 5-3) vs Fransiya' },
      { year: '2002', winner: 'Braziliya', note: 'Final: 2-0 vs Germaniya' },
      { year: '1998', winner: 'Fransiya', note: 'Final: 3-0 vs Braziliya' },
      { year: '1994', winner: 'Braziliya', note: 'Final: 0-0 (pen. 3-2) vs Italiya' },
      { year: '1990', winner: 'G\'arbiy Germaniya', note: 'Final: 1-0 vs Argentina' },
      { year: '1986', winner: 'Argentina', note: 'Final: 3-2 vs G\'arbiy Germaniya' },
      { year: '1982', winner: 'Italiya', note: 'Final: 3-1 vs G\'arbiy Germaniya' },
      { year: '1978', winner: 'Argentina', note: 'Final: 3-1 (ET) vs Niderlandiya' },
      { year: '1970', winner: 'Braziliya', note: 'Final: 4-1 vs Italiya (Pele 3-kubogi)' },
      { year: '1966', winner: 'Angliya', note: 'Final: 4-2 (ET) vs G\'arbiy Germaniya' },
      { year: '1958', winner: 'Braziliya', note: 'Final: 5-2 vs Shvetsiya' },
      { year: '1930', winner: 'Urugvay', note: 'Ilk chempionat: 4-2 vs Argentina' }
    ]
  },
  {
    id: 't_ucl',
    category: 'club',
    name: 'UEFA Chempionlar Ligasi ("Big Ears")',
    founded: '1955',
    specs: '7.5 kg • Kumush (73.5 sm balandlik)',
    recordHolder: 'Real Madrid (15 marta)',
    currentHolder: 'PSG (2025) / Real Madrid (2024)',
    image: 'https://upload.wikimedia.org/wikipedia/commons/c/c5/Trofeo_UEFA_Champions_League.jpg',
    facts: 'Yevropaning eng kuchli klublari o\'rtasidagi bosh turnir. 1992-yilgacha "Yevropa Chempion Klublari Kubogi" deb atalgan.',
    funFact: 'Katta quloqli mashhur dizayn 1967-yilda shveytsariyalik zargar Jürg Stadelmann tomonidan yasalgan.',
    champions: [
      { year: '2025', winner: 'Paris Saint-Germain', note: 'Final: 5-0 vs Inter Milan (Myunxen)' },
      { year: '2024', winner: 'Real Madrid', note: 'Final: 2-0 vs Borussia Dortmund (Uembli)' },
      { year: '2023', winner: 'Manchester City', note: 'Final: 1-0 vs Inter Milan (Istanbul)' },
      { year: '2022', winner: 'Real Madrid', note: 'Final: 1-0 vs Liverpool (Parij)' },
      { year: '2021', winner: 'Chelsea', note: 'Final: 1-0 vs Manchester City (Portu)' },
      { year: '2020', winner: 'Bayern Munich', note: 'Final: 1-0 vs PSG (Lissabon)' },
      { year: '2019', winner: 'Liverpool', note: 'Final: 2-0 vs Tottenham (Madrid)' },
      { year: '2018', winner: 'Real Madrid', note: 'Final: 3-1 vs Liverpool (Kiyev)' },
      { year: '2015', winner: 'FC Barcelona', note: 'Final: 3-1 vs Juventus (Berlin)' },
      { year: '2013', winner: 'Bayern Munich', note: 'Final: 2-1 vs Dortmund (Uembli)' },
      { year: '2010', winner: 'Inter Milan', note: 'Final: 2-0 vs Bayern Munich (Mourinho trebli)' },
      { year: '2007', winner: 'AC Milan', note: 'Final: 2-1 vs Liverpool (Afina)' },
      { year: '2005', winner: 'Liverpool', note: 'Istanbul mo\'jizasi: 3-3 (pen.) vs Milan' },
      { year: '1999', winner: 'Manchester United', note: 'Kamp Nou mo\'jizasi: 2-1 vs Bayern' },
      { year: '1956', winner: 'Real Madrid', note: 'Ilk final: 4-3 vs Reims' }
    ]
  },
  {
    id: 't_euro',
    category: 'international',
    name: 'UEFA Yevropa Chempionati (EURO)',
    founded: '1960',
    specs: '8 kg • Sof kumush (Henri Delaunay kubogi)',
    recordHolder: 'Ispaniya (4 marta)',
    currentHolder: 'Ispaniya (2024)',
    image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/81/Coupe_Henri_Delaunay_2017.jpg/500px-Coupe_Henri_Delaunay_2017.jpg',
    facts: 'Yevropa qit\'asining asosiy terma jamoalar turniri. Kubok UEFAning ilk bosh kotibi Henri Delaunay sharafiga nomlangan.',
    funFact: '2024-yilda Ispaniya barcha 7 o\'yinda g\'alaba qozonib, rekord darajadagi 4-chempionligini nishonladi.',
    champions: [
      { year: '2024', winner: 'Ispaniya', note: 'Final: 2-1 vs Angliya (Berlin)' },
      { year: '2020', winner: 'Italiya', note: 'Final: 1-1 (pen. 3-2) vs Angliya' },
      { year: '2016', winner: 'Portugaliya', note: 'Final: 1-0 (ET) vs Fransiya' },
      { year: '2012', winner: 'Ispaniya', note: 'Final: 4-0 vs Italiya' },
      { year: '2008', winner: 'Ispaniya', note: 'Final: 1-0 vs Germaniya' },
      { year: '2004', winner: 'Gretsiya', note: 'Final: 1-0 vs Portugaliya' },
      { year: '2000', winner: 'Fransiya', note: 'Final: 2-1 (Oltin gol) vs Italiya' },
      { year: '1996', winner: 'Germaniya', note: 'Final: 2-1 (Oltin gol) vs Chexiya' },
      { year: '1988', winner: 'Niderlandiya', note: 'Van Bastenning afsonaviy goli (2-0)' },
      { year: '1960', winner: 'SSSR', note: 'Ilk final: 2-1 vs Yugoslaviya' }
    ]
  },
  {
    id: 't_copa',
    category: 'international',
    name: 'Copa América (Amerika Kubogi)',
    founded: '1916',
    specs: '9 kg • Kumush & yog\'och taglik (75 sm)',
    recordHolder: 'Argentina (16 marta)',
    currentHolder: 'Argentina (2024)',
    image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/Copa_Am%C3%A9rica.JPG/500px-Copa_Am%C3%A9rica.JPG',
    facts: 'Dunyodagi eng qadimiy xalqaro terma jamoalar turniri. CONMEBOL tomonidan 1916-yildan beri o\'tkazib kelinadi.',
    funFact: 'Kubok 1916-yilda Buenos-Ayresdagi Casa Escasany zargarlik uyida yasalgan.',
    champions: [
      { year: '2024', winner: 'Argentina', note: 'Final: 1-0 (ET) vs Kolumbiya' },
      { year: '2021', winner: 'Argentina', note: 'Final: 1-0 vs Braziliya (Marakana)' },
      { year: '2019', winner: 'Braziliya', note: 'Final: 3-1 vs Peru' },
      { year: '2016', winner: 'Chili', note: 'Centenario: 0-0 (pen.) vs Argentina' },
      { year: '2015', winner: 'Chili', note: 'Final: 0-0 (pen.) vs Argentina' },
      { year: '2011', winner: 'Urugvay', note: 'Final: 3-0 vs Paragvay' },
      { year: '2007', winner: 'Braziliya', note: 'Final: 3-0 vs Argentina' },
      { year: '1916', winner: 'Urugvay', note: 'Tarixdagi ilk chempion' }
    ]
  },
  {
    id: 't_pl',
    category: 'club',
    name: 'Angliya Premyer-ligasi (Premier League)',
    founded: '1992 (Liga 1888)',
    specs: '25.4 kg • Kumush & 24 karatli oltin toj',
    recordHolder: 'Manchester United (20 / APL 13)',
    currentHolder: 'Liverpool (2025) / Man City (2024)',
    image: 'https://thumb.wikimedia.org/wikipedia/en/thumb/f/f2/Premier_League_Logo.svg/330px-Premier_League_Logo.svg.png',
    facts: 'Dunyodagi eng ko\'p tomosha qilinadigan va moliyaviy jihatdan eng qudratli milliy chempionat.',
    funFact: 'Arsenalning 2003/04-yilgi "Invincibles" jamoasi uchun yagona maxsus oltin kubok yasalgan.',
    champions: [
      { year: '2025', winner: 'Liverpool', note: 'Arne Slot boshqaruvidagi chempionlik' },
      { year: '2024', winner: 'Manchester City', note: 'Ketma-ket 4-chempionlik (rekord)' },
      { year: '2023', winner: 'Manchester City', note: 'Tarixiy Trebl mavsumi' },
      { year: '2020', winner: 'Liverpool', note: '99 ochko bilan 30 yillik tanaffusdan so\'ng' },
      { year: '2016', winner: 'Leicester City', note: '5000:1 koeffitsiyentli ertak' },
      { year: '2012', winner: 'Manchester City', note: 'Aguerooo 93:20 daqiqa!' },
      { year: '2004', winner: 'Arsenal', note: 'Mag\'lubiyatsiz mavsum (26G 12D 0L)' },
      { year: '1993', winner: 'Manchester United', note: 'APL erasining ilk chempioni' }
    ]
  },
  {
    id: 't_laliga',
    category: 'club',
    name: 'Ispaniya La Ligasi (LaLiga EA Sports)',
    founded: '1929',
    specs: '15 kg • Kumush (Primera División kubogi)',
    recordHolder: 'Real Madrid (36 marta)',
    currentHolder: 'FC Barcelona (2025) / Real Madrid (2024)',
    image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/54/LaLiga_EA_Sports_2023_Vertical_Logo.svg/330px-LaLiga_EA_Sports_2023_Vertical_Logo.svg.png',
    facts: 'El Clásico (Real Madrid vs Barcelona) qarama-qarshiligi bilan mashhur Ispaniya oliy divizioni.',
    funFact: 'La Ligada "Pichichi" (to\'purar) va "Zamora" (eng yaxshi darvozabon) sovrinlari topshiriladi.',
    champions: [
      { year: '2025', winner: 'FC Barcelona', note: 'Hansi Flick qo\'l ostida 28-chempionlik' },
      { year: '2024', winner: 'Real Madrid', note: '95 ochko, 36-chempionlik' },
      { year: '2023', winner: 'FC Barcelona', note: 'Xavi boshqaruvida mustahkam himoya' },
      { year: '2021', winner: 'Atlético Madrid', note: 'Luis Suárez gollari bilan' },
      { year: '2015', winner: 'FC Barcelona', note: 'MSN triosi trebl mavsumi' },
      { year: '2012', winner: 'Real Madrid', note: '100 ochko va 121 gol rekordi' },
      { year: '1929', winner: 'FC Barcelona', note: 'La Liganing ilk g\'olibi' }
    ]
  },
  {
    id: 't_seriea',
    category: 'club',
    name: 'Italiya Serie A (Scudetto)',
    founded: '1898 (Serie A 1929)',
    specs: '8 kg • Oltin bilan qoplangan kumush (Coppa Campioni)',
    recordHolder: 'Juventus (36 marta)',
    currentHolder: 'Napoli (2025) / Inter Milan (2024)',
    image: 'https://thumb.wikimedia.org/wikipedia/en/thumb/a/ab/Serie_A_ENILIVE_logo.svg/330px-Serie_A_ENILIVE_logo.svg.png',
    facts: 'Taktik intizom va afsonaviy himoya maktabi (Catenaccio) bilan mashhur Italiya oliy ligasi.',
    funFact: 'Chempion jamoa keyingi mavsumda libosiga Italiya bayrog\'i rangidagi "Scudetto" qalqonini taqadi.',
    champions: [
      { year: '2025', winner: 'SSC Napoli', note: 'Antonio Conte bilan 4-Skudetto' },
      { year: '2024', winner: 'Inter Milan', note: '20-Skudetto (ikkinchi yulduz!)' },
      { year: '2023', winner: 'SSC Napoli', note: '33 yillik tanaffusdan so\'ng' },
      { year: '2022', winner: 'AC Milan', note: '19-Skudetto' },
      { year: '2020', winner: 'Juventus', note: 'Ketma-ket 9-chempionlik rekordi' },
      { year: '1990', winner: 'SSC Napoli', note: 'Diego Maradona davri' }
    ]
  },
  {
    id: 't_bundesliga',
    category: 'club',
    name: 'Germaniya Bundesligasi (Meisterschale)',
    founded: '1963',
    specs: '11 kg • Kumush lagan & turmalin toshlari',
    recordHolder: 'Bayern Munich (33+ marta)',
    currentHolder: 'Bayern Munich (2025) / Leverkusen (2024)',
    image: 'https://thumb.wikimedia.org/wikipedia/en/thumb/d/df/Bundesliga_logo_%282017%29.svg/330px-Bundesliga_logo_%282017%29.svg.png',
    facts: 'Dunyodagi stadionlarga eng ko\'p muxlis tashrif buyuradigan va yuqori gollar seriyali liga.',
    funFact: '2023/24-mavsumda Bayer Leverkusen tarixda ilk bor butun mavsumni mag\'lubiyatsiz yakunladi!',
    champions: [
      { year: '2025', winner: 'Bayern Munich', note: 'Harry Kane faoliyatidagi ilk yirik sovrin' },
      { year: '2024', winner: 'Bayer Leverkusen', note: 'Tarixiy mag\'lubiyatsiz mavsum (28G 6D 0L)' },
      { year: '2023', winner: 'Bayern Munich', note: 'So\'nggi turda Musiala goli bilan' },
      { year: '2012', winner: 'Borussia Dortmund', note: 'Jürgen Klopp qo\'l ostida dubl' },
      { year: '1964', winner: '1. FC Köln', note: 'Ilk Bundesliga chempioni' }
    ]
  },
  {
    id: 't_goldenshoe',
    category: 'individual',
    name: 'Yevropa Oltin Butsasi (European Golden Shoe)',
    founded: '1968',
    specs: '3.5 kg • Oltin suvi yuritilgan bronza butsa',
    recordHolder: 'Lionel Messi (6 marta)',
    currentHolder: 'Kylian Mbappé (2025) / Harry Kane (2024)',
    image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/73/2011_ESM_European_Golden_Shoe_Award_CR7_Museum.jpg/500px-2011_ESM_European_Golden_Shoe_Award_CR7_Museum.jpg',
    facts: 'Yevropa milliy ligalarida bir mavsumda eng ko\'p gol urgan futbolchiga (liga koeffitsiyenti bilan) beriladigan nufuzli mukofot.',
    funFact: 'Lionel Messi 2011/12-mavsumda La Ligada 50 ta gol urib mutlaq rekord o\'rnatgan.',
    champions: [
      { year: '2025', winner: 'Kylian Mbappé (Real Madrid)', note: '31 gol (62 ochko)' },
      { year: '2024', winner: 'Harry Kane (Bayern Munich)', note: '36 gol (72 ochko)' },
      { year: '2023', winner: 'Erling Haaland (Man City)', note: '36 gol (72 ochko)' },
      { year: '2022', winner: 'Robert Lewandowski (Bayern)', note: '35 gol (70 ochko)' },
      { year: '2021', winner: 'Robert Lewandowski (Bayern)', note: '41 gol (82 ochko)' },
      { year: '2019', winner: 'Lionel Messi (Barcelona)', note: '36 gol (6-Oltin Butsa rekordi)' },
      { year: '2015', winner: 'Cristiano Ronaldo (Real Madrid)', note: '48 gol (4-Oltin Butsa)' },
      { year: '2012', winner: 'Lionel Messi (Barcelona)', note: '50 gol (Mutlaq rekord!)' },
      { year: '1968', winner: 'Eusébio (Benfica)', note: '42 gol — ilk g\'olib' }
    ]
  },
  {
    id: 't_ballon',
    category: 'individual',
    name: "Oltin To'p (Ballon d'Or)",
    founded: '1956',
    specs: '12 kg • Oltin qoplangan jez & pirit toshi',
    recordHolder: 'Lionel Messi (8 marta)',
    currentHolder: 'Ousmane Dembélé (2025) / Rodri (2024)',
    image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/04/2016_Ballon_dOr_CR7Museum.jpg/500px-2016_Ballon_dOr_CR7Museum.jpg',
    facts: 'France Football jurnali tomonidan yilning eng yaxshi futbolchisiga beriladigan eng nufuzli shaxsiy sovrin.',
    funFact: 'Lev Yashin (1963) — Oltin To\'pni qo\'lga kiritgan tarixdagi yagona darvozabon.',
    champions: [
      { year: '2025', winner: 'Ousmane Dembélé', note: 'PSG bilan UCL va Trebl mavsumi' },
      { year: '2024', winner: 'Rodri', note: 'Man City & Ispaniya (EURO 2024)' },
      { year: '2023', winner: 'Lionel Messi', note: '8-Oltin To\'p (Jahon chempionati)' },
      { year: '2022', winner: 'Karim Benzema', note: 'Real Madrid UCL va La Liga' },
      { year: '2018', winner: 'Luka Modrić', note: 'Messi-Ronaldo erasini to\'xtatgan' },
      { year: '2017', winner: 'Cristiano Ronaldo', note: '5-Oltin To\'p' },
      { year: '1956', winner: 'Stanley Matthews', note: 'Ilk Oltin To\'p sohibi' }
    ]
  }
];

// Complete Ballon d'Or Archive (1956 - 2025) with verified Wikimedia URLs
(function () {
  const IMG = {
    dembele: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Ousmane_Dembele_France_v_Senegal_16_June_2026-341_%28cropped%29_2.jpg/330px-Ousmane_Dembele_France_v_Senegal_16_June_2026-341_%28cropped%29_2.jpg',
    rodri: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/Rodri_Argentina_v_Spain_19_July_2026-187_%28cropped%29.jpg/330px-Rodri_Argentina_v_Spain_19_July_2026-187_%28cropped%29.jpg',
    messi: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/Leo_Messi_Argentina_v_Egypt_7_July_2026-1.jpg/330px-Leo_Messi_Argentina_v_Egypt_7_July_2026-1.jpg',
    benzema: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/Karim_Benzema_vs._FC_Schalke_04_%2816647992937%29.jpg/330px-Karim_Benzema_vs._FC_Schalke_04_%2816647992937%29.jpg',
    modric: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/Luka_Modric_Croatia_v_Portugal_2_July_2026-055.jpg/330px-Luka_Modric_Croatia_v_Portugal_2_July_2026-055.jpg',
    ronaldo: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Cristiano_Ronaldo_Croatia_v_Portugal_2_July_2026-075_%28cropped%29.jpg/330px-Cristiano_Ronaldo_Croatia_v_Portugal_2_July_2026-075_%28cropped%29.jpg',
    kaka: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6d/Kak%C3%A1_visited_Stadium_St._Petersburg.jpg/330px-Kak%C3%A1_visited_Stadium_St._Petersburg.jpg',
    cannavaro: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/09/Fabio_Cannavaro_2011.jpg/330px-Fabio_Cannavaro_2011.jpg',
    ronaldinho: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/2019_-_Press_conferences_-_Day_1_ENX_6950_%2849019873887%29_%28cropped%29.jpg/500px-2019_-_Press_conferences_-_Day_1_ENX_6950_%2849019873887%29_%28cropped%29.jpg',
    shevchenko: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c0/Andriy_Shevchenko_Volia_Space_03_%28cropped%29.png/330px-Andriy_Shevchenko_Volia_Space_03_%28cropped%29.png',
    nedved: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/Pavel_Nedv%C4%9Bd.jpg/330px-Pavel_Nedv%C4%9Bd.jpg',
    r9: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/36/12.12.2025_%E2%80%93_Cerim%C3%B4nia_de_lan%C3%A7amento_do_SBT_News_-_54980664160_%28cropped2%29.jpg/500px-12.12.2025_%E2%80%93_Cerim%C3%B4nia_de_lan%C3%A7amento_do_SBT_News_-_54980664160_%28cropped2%29.jpg',
    owen: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/Michael_Owen.jpg/330px-Michael_Owen.jpg',
    figo: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/Luis_Figo_2023.jpg/500px-Luis_Figo_2023.jpg',
    rivaldo: 'https://upload.wikimedia.org/wikipedia/commons/8/8e/Rivaldo.jpg',
    zidane: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/Zinedine_Zidane_by_Tasnim_03.jpg/330px-Zinedine_Zidane_by_Tasnim_03.jpg',
    sammer: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/Matthias_Sammer_2722.jpg/500px-Matthias_Sammer_2722.jpg',
    weah: 'https://upload.wikimedia.org/wikipedia/commons/5/53/Clar_Weah%2C_George_Weah%2C_Joe_Biden%2C_Jill_Biden_%28cropped%29.jpg',
    stoichkov: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/Stoichkov_in_2016.jpg/500px-Stoichkov_in_2016.jpg',
    baggio: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/%D8%B1%D9%88%D8%A8%D8%B1%D8%AA%D9%88_%D8%A8%D8%A7%D8%AC%D9%88_%28cropped%29.jpg/330px-%D8%B1%D9%88%D8%A8%D8%B1%D8%AA%D9%88_%D8%A8%D8%A7%D8%AC%D9%88_%28cropped%29.jpg',
    vanbasten: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/Marco_van_Basten_%282%29_%28cropped%29.jpg/330px-Marco_van_Basten_%282%29_%28cropped%29.jpg',
    papin: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/PapinJP1997_%28cropped%29.jpg/330px-PapinJP1997_%28cropped%29.jpg',
    matthaus: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/84/2019_Lothar_Matth%C3%A4us.jpg/330px-2019_Lothar_Matth%C3%A4us.jpg',
    gullit: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/25th_Laureus_World_Sports_Awards_-_Ruud_Gullit_-_240422_131911_%28cropped%29.jpg/330px-25th_Laureus_World_Sports_Awards_-_Ruud_Gullit_-_240422_131911_%28cropped%29.jpg',
    belanov: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/Ihor_Belanov.jpeg/330px-Ihor_Belanov.jpeg',
    platini: 'https://upload.wikimedia.org/wikipedia/commons/6/66/Michel_Platini_2010_%28cropped%29.jpg',
    rossi: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7d/Paolo_Rossi_Vicenza.jpg/500px-Paolo_Rossi_Vicenza.jpg',
    rummenigge: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/2015-02-06_Rummenigge_0370_%28cropped%29.JPG/500px-2015-02-06_Rummenigge_0370_%28cropped%29.JPG',
    keegan: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/37/Kevin_keegan_panini_card_%28cropped%29.jpg/500px-Kevin_keegan_panini_card_%28cropped%29.jpg',
    simonsen: 'https://upload.wikimedia.org/wikipedia/commons/a/a4/Allan_Simonsen_%281976%29.jpg',
    beckenbauer: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Franz_Beckenbauer_%281975%29.jpg/500px-Franz_Beckenbauer_%281975%29.jpg',
    blokhin: 'https://upload.wikimedia.org/wikipedia/commons/7/74/Oleg_Blokhin2013.jpg',
    cruyff: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/Johan_Cruijff_%281974%29.jpg/330px-Johan_Cruijff_%281974%29.jpg',
    muller: 'https://upload.wikimedia.org/wikipedia/commons/9/9a/Gerd_M%C3%BCller_c1973_%28cropped%29.jpg',
    rivera: 'https://upload.wikimedia.org/wikipedia/commons/7/7d/Rivera.jpg',
    best: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a5/George_best_1976.jpg/330px-George_best_1976.jpg',
    albert: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/Fl%C3%B3ri%C3%A1n_Albert_cropped.jpg/330px-Fl%C3%B3ri%C3%A1n_Albert_cropped.jpg',
    charlton: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/09/LondonHouseAmsterdam1966_Bobby_Charlton.jpg/330px-LondonHouseAmsterdam1966_Bobby_Charlton.jpg',
    eusebio: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/Eusebio_en_1973.jpg/330px-Eusebio_en_1973.jpg',
    law: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Denis_Law_%284x5_cropped%29.jpg/500px-Denis_Law_%284x5_cropped%29.jpg',
    yashin: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f5/LevYashin.JPG/500px-LevYashin.JPG',
    masopust: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Josef_Masopust_official_photo.jpg/500px-Josef_Masopust_official_photo.jpg',
    sivori: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/87/Omar_Sivori.jpg/500px-Omar_Sivori.jpg',
    suarez: 'https://upload.wikimedia.org/wikipedia/commons/0/0b/Luis_Su%C3%A1rez_Miramontes_1962.jpg',
    distefano: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/Alfredo_Di_Stefano_River_Plate.jpg/500px-Alfredo_Di_Stefano_River_Plate.jpg',
    kopa: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/68/Raymond_Kopa%2C_Estadio%2C_1962-03-01.jpg/330px-Raymond_Kopa%2C_Estadio%2C_1962-03-01.jpg',
    matthews: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Stanley_Matthews_1962_%28crop%29.jpg/500px-Stanley_Matthews_1962_%28crop%29.jpg',
    trophy: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/04/2016_Ballon_dOr_CR7Museum.jpg/500px-2016_Ballon_dOr_CR7Museum.jpg'
  };

  window.BALLON_DOR_WINNERS = [
    { year: 2025, player: 'Ousmane Dembélé', country: 'Fransiya', flag: '🇫🇷', club: 'Paris Saint-Germain', goals: 35, assists: 16, trophies: 'UEFA Chempionlar Ligasi, Ligue 1, Fransiya Kubogi', image: IMG.dembele, note: 'PSG bilan tarixiy trebl qayd etib, Lamine Yamalni ortda qoldirgan holda Oltin To\'pni qo\'lga kiritdi.' },
    { year: 2024, player: 'Rodri', country: 'Ispaniya', flag: '🇪🇸', club: 'Manchester City', goals: 12, assists: 15, trophies: 'EURO 2024, Angliya Premyer-ligasi, Klublar JCh', image: IMG.rodri, note: '1960-yildan beri ilk ispan erkak g\'olibi. Man City va Ispaniyaning yuragi.' },
    { year: 2023, player: 'Lionel Messi', country: 'Argentina', flag: '🇦🇷', club: 'PSG / Inter Miami', goals: 38, assists: 25, trophies: 'FIFA Jahon Chempionati 2022, Ligue 1', image: IMG.messi, note: 'Qatardagi afsonaviy Jahon Chempionati g\'alabasidan so\'ng rekord darajadagi 8-Oltin To\'p!' },
    { year: 2022, player: 'Karim Benzema', country: 'Fransiya', flag: '🇫🇷', club: 'Real Madrid', goals: 44, assists: 15, trophies: 'UEFA Chempionlar Ligasi, La Liga', image: IMG.benzema, note: 'Chempionlar Ligasining pley-off bosqichidagi tarixiy xet-triklari bilan mutlaq yetakchi.' },
    { year: 2021, player: 'Lionel Messi', country: 'Argentina', flag: '🇦🇷', club: 'Barcelona / PSG', goals: 43, assists: 18, trophies: 'Copa América 2021, Ispaniya Kubogi', image: IMG.messi, note: 'Argentina bilan ilk yirik sovrini (Copa América) va 7-Oltin To\'p.' },
    { year: 2020, player: 'Bekor qilingan (COVID-19)', country: 'Xalqaro', flag: '🕊️', club: 'Topshirilmadi', goals: '—', assists: '—', trophies: 'Pandemiya sababli marosim o\'tkazilmagan', image: IMG.trophy, cancelled: true, note: '2020-yilda Robert Lewandowski asosiy favorit edi, ammo France Football marosimni bekor qilgan.' },
    { year: 2019, player: 'Lionel Messi', country: 'Argentina', flag: '🇦🇷', club: 'FC Barcelona', goals: 51, assists: 22, trophies: 'La Liga, Yevropa Oltin Butsasi', image: IMG.messi, note: 'Virgil van Dijk bilan atigi 7 ochko farq bilan 6-Oltin To\'pni yutdi.' },
    { year: 2018, player: 'Luka Modrić', country: 'Xorvatiya', flag: '🇭🇷', club: 'Real Madrid', goals: 4, assists: 11, trophies: 'UEFA Chempionlar Ligasi, JCh-2018 kumush', image: IMG.modric, note: 'Messi va Ronalduning 10 yillik gegemoniyasini to\'xtatgan maestro.' },
    { year: 2017, player: 'Cristiano Ronaldo', country: 'Portugaliya', flag: '🇵🇹', club: 'Real Madrid', goals: 42, assists: 12, trophies: 'UEFA Chempionlar Ligasi, La Liga', image: IMG.ronaldo, note: 'UCL pley-offda 10 ta gol urib, 5-Oltin To\'piga ega chiqdi.' },
    { year: 2016, player: 'Cristiano Ronaldo', country: 'Portugaliya', flag: '🇵🇹', club: 'Real Madrid', goals: 51, assists: 15, trophies: 'EURO 2016, UEFA Chempionlar Ligasi', image: IMG.ronaldo, note: 'Terma jamoa bilan EURO 2016 va Real bilan UCL g\'olibligi.' },
    { year: 2015, player: 'Lionel Messi', country: 'Argentina', flag: '🇦🇷', club: 'FC Barcelona', goals: 58, assists: 27, trophies: 'Trebl (UCL, La Liga, Copa del Rey)', image: IMG.messi, note: 'MSN triosi yetakchisi sifatida 5-Oltin To\'p.' },
    { year: 2014, player: 'Cristiano Ronaldo', country: 'Portugaliya', flag: '🇵🇹', club: 'Real Madrid', goals: 61, assists: 22, trophies: 'UEFA Chempionlar Ligasi ("La Décima")', image: IMG.ronaldo, note: 'Bir UCL mavsumida rekord — 17 ta gol urgan.' },
    { year: 2013, player: 'Cristiano Ronaldo', country: 'Portugaliya', flag: '🇵🇹', club: 'Real Madrid', goals: 69, assists: 17, trophies: 'Shvetsiyaga qarshi pley-off xet-triki', image: IMG.ronaldo, note: 'Kalendar yilida 69 ta gol urib 2-Oltin To\'pini oldi.' },
    { year: 2012, player: 'Lionel Messi', country: 'Argentina', flag: '🇦🇷', club: 'FC Barcelona', goals: 91, assists: 22, trophies: 'Ispaniya Kubogi, 91 gol (Jahon rekordi)', image: IMG.messi, note: 'Bir kalendar yilida 91 gol urib Gerd Müller rekordini yangiladi.' },
    { year: 2011, player: 'Lionel Messi', country: 'Argentina', flag: '🇦🇷', club: 'FC Barcelona', goals: 53, assists: 24, trophies: 'UEFA Chempionlar Ligasi, La Liga', image: IMG.messi, note: 'Uembli finalida gol urib, ketma-ket 3-marta Oltin To\'p yutdi.' },
    { year: 2010, player: 'Lionel Messi', country: 'Argentina', flag: '🇦🇷', club: 'FC Barcelona', goals: 60, assists: 17, trophies: 'La Liga, Klublar JCh', image: IMG.messi, note: 'Iniesta va Xavi bilan kuchli uchlikda g\'olib bo\'lgan.' },
    { year: 2009, player: 'Lionel Messi', country: 'Argentina', flag: '🇦🇷', club: 'FC Barcelona', goals: 38, assists: 18, trophies: 'Sextuple (6 sovrin bir yilda)', image: IMG.messi, note: '22 yoshida faoliyatidagi ilk Oltin To\'pini qo\'lga kiritdi.' },
    { year: 2008, player: 'Cristiano Ronaldo', country: 'Portugaliya', flag: '🇵🇹', club: 'Manchester United', goals: 42, assists: 8, trophies: 'UEFA Chempionlar Ligasi, Premyer-liga', image: IMG.ronaldo, note: 'APLda 31 gol va Moskva finalidagi gol bilan ilk Oltin To\'p.' },
    { year: 2007, player: 'Kaká', country: 'Braziliya', flag: '🇧🇷', club: 'AC Milan', goals: 18, assists: 11, trophies: 'UEFA Chempionlar Ligasi, Klublar JCh', image: IMG.kaka, note: 'UCLda 10 gol bilan eng yaxshi to\'purar bo\'lgan.' },
    { year: 2006, player: 'Fabio Cannavaro', country: 'Italiya', flag: '🇮🇹', club: 'Juventus / Real Madrid', goals: 4, assists: 1, trophies: 'FIFA Jahon Chempionati 2006', image: IMG.cannavaro, note: '2006-yilgi Jahon Chempionati sardori — zamonaviy davrdagi kam sonli himoyachi g\'olibi.' },
    { year: 2005, player: 'Ronaldinho', country: 'Braziliya', flag: '🇧🇷', club: 'FC Barcelona', goals: 26, assists: 21, trophies: 'La Liga, Ispaniya Superkubogi', image: IMG.ronaldinho, note: 'Santiago Bernabéuda olqishlangan sehrgar.' },
    { year: 2004, player: 'Andriy Shevchenko', country: 'Ukraina', flag: '🇺🇦', club: 'AC Milan', goals: 29, assists: 7, trophies: 'Serie A, Italiya Superkubogi', image: IMG.shevchenko, note: 'Serie A to\'purari va Milan hujum yetakchisi.' },
    { year: 2003, player: 'Pavel Nedvěd', country: 'Chexiya', flag: '🇨🇿', club: 'Juventus', goals: 14, assists: 12, trophies: 'Serie A, UCL Finali', image: IMG.nedved, note: 'Juventusni Chempionlar Ligasi finaliga olib chiqqan motor.' },
    { year: 2002, player: 'Ronaldo Nazário', country: 'Braziliya', flag: '🇧🇷', club: 'Inter Milan / Real Madrid', goals: 25, assists: 5, trophies: 'FIFA Jahon Chempionati 2002 (8 gol)', image: IMG.r9, note: 'Og\'ir jarohatlardan qaytib Braziliyani 5-marta jahon chempioni qildi.' },
    { year: 2001, player: 'Michael Owen', country: 'Angliya', flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', club: 'Liverpool', goals: 24, assists: 7, trophies: 'UEFA Kubogi, FA Cup, Liga Kubogi', image: IMG.owen, note: 'Liverpoolning kuboklar trebli qahramoni.' },
    { year: 2000, player: 'Luís Figo', country: 'Portugaliya', flag: '🇵🇹', club: 'Barcelona / Real Madrid', goals: 14, assists: 19, trophies: 'EURO 2000 yarim final', image: IMG.figo, note: 'Portugaliya "Oltin avlodi" yetakchisi.' },
    { year: 1999, player: 'Rivaldo', country: 'Braziliya', flag: '🇧🇷', club: 'FC Barcelona', goals: 29, assists: 14, trophies: 'La Liga, Copa América 1999', image: IMG.rivaldo, note: 'Barcelona va Braziliyaning eng kreativ yulduzi.' },
    { year: 1998, player: 'Zinedine Zidane', country: 'Fransiya', flag: '🇫🇷', club: 'Juventus', goals: 11, assists: 14, trophies: 'FIFA Jahon Chempionati 1998, Serie A', image: IMG.zidane, note: 'JCh-98 finalida Braziliyaga ikkita gol urgan afsona.' },
    { year: 1997, player: 'Ronaldo Nazário', country: 'Braziliya', flag: '🇧🇷', club: 'Barcelona / Inter Milan', goals: 47, assists: 12, trophies: 'Kubok Egalari Kubogi, Copa América', image: IMG.r9, note: '21 yoshida Oltin To\'pni yutgan eng yosh g\'olib (hali ham rekord!).' },
    { year: 1996, player: 'Matthias Sammer', country: 'Germaniya', flag: '🇩🇪', club: 'Borussia Dortmund', goals: 5, assists: 6, trophies: 'EURO 1996, Bundesliga', image: IMG.sammer, note: 'EURO 1996 turnirining eng yaxshi futbolchisi.' },
    { year: 1995, player: 'George Weah', country: 'Liberiya', flag: '🇱🇷', club: 'PSG / AC Milan', goals: 26, assists: 9, trophies: 'Ligue 1 to\'purari, Fransiya Kubogi', image: IMG.weah, note: 'Oltin To\'pni yutgan tarixdagi yagona afrikalik futbolchi!' },
    { year: 1994, player: 'Hristo Stoichkov', country: 'Bolgariya', flag: '🇧🇬', club: 'FC Barcelona', goals: 24, assists: 11, trophies: 'La Liga, JCh-1994 to\'purari (6 gol)', image: IMG.stoichkov, note: 'Bolgariyani JCh-1994 yarim finaliga olib chiqqan.' },
    { year: 1993, player: 'Roberto Baggio', country: 'Italiya', flag: '🇮🇹', club: 'Juventus', goals: 30, assists: 10, trophies: 'UEFA Kubogi', image: IMG.baggio, note: '"Il Divin Codino" — italiyalik daho.' },
    { year: 1992, player: 'Marco van Basten', country: 'Niderlandiya', flag: '🇳🇱', club: 'AC Milan', goals: 29, assists: 8, trophies: 'Serie A', image: IMG.vanbasten, note: '3-Oltin To\'pini qo\'lga kiritdi.' },
    { year: 1991, player: 'Jean-Pierre Papin', country: 'Fransiya', flag: '🇫🇷', club: 'Olympique Marseille', goals: 36, assists: 6, trophies: 'Ligue 1, Chempionlar Kubogi finali', image: IMG.papin, note: 'Fransiya chempionatining tengsiz to\'purari.' },
    { year: 1990, player: 'Lothar Matthäus', country: 'Germaniya', flag: '🇩🇪', club: 'Inter Milan', goals: 15, assists: 10, trophies: 'FIFA Jahon Chempionati 1990', image: IMG.matthaus, note: 'JCh-1990 g\'olibi Germaniya sardori.' },
    { year: 1989, player: 'Marco van Basten', country: 'Niderlandiya', flag: '🇳🇱', club: 'AC Milan', goals: 33, assists: 7, trophies: 'Yevropa Chempionlar Kubogi', image: IMG.vanbasten, note: 'Steaua darvozasiga finalda dubl qayd etgan.' },
    { year: 1988, player: 'Marco van Basten', country: 'Niderlandiya', flag: '🇳🇱', club: 'AC Milan', goals: 25, assists: 6, trophies: 'EURO 1988, Serie A', image: IMG.vanbasten, note: 'EURO 1988 finalidagi mashhur volley gol muallifi.' },
    { year: 1987, player: 'Ruud Gullit', country: 'Niderlandiya', flag: '🇳🇱', club: 'PSV / AC Milan', goals: 24, assists: 13, trophies: 'Eredivisie', image: IMG.gullit, note: 'Sovrinni Nelson Mandelaga bag\'ishlagan.' },
    { year: 1986, player: 'Igor Belanov', country: 'SSSR (Ukraina)', flag: '🇺🇦', club: 'Dynamo Kyiv', goals: 22, assists: 9, trophies: 'Kubok Egalari Kubogi, SSSR Ligasi', image: IMG.belanov, note: 'JCh-1986 da Belgiyaga xet-trik qayd etgan.' },
    { year: 1985, player: 'Michel Platini', country: 'Fransiya', flag: '🇫🇷', club: 'Juventus', goals: 27, assists: 12, trophies: 'Yevropa Chempionlar Kubogi', image: IMG.platini, note: 'Ketma-ket 3 marta Oltin To\'p yutgan ilk futbolchi!' },
    { year: 1984, player: 'Michel Platini', country: 'Fransiya', flag: '🇫🇷', club: 'Juventus', goals: 34, assists: 11, trophies: 'EURO 1984 (9 gol — rekord), Serie A', image: IMG.platini, note: 'EURO 1984 da 5 o\'yinda 9 ta gol urgan.' },
    { year: 1983, player: 'Michel Platini', country: 'Fransiya', flag: '🇫🇷', club: 'Juventus', goals: 28, assists: 10, trophies: 'Italiya Kubogi, Serie A to\'purari', image: IMG.platini, note: 'Yarim himoyachi bo\'lishiga qaramay ketma-ket to\'purar.' },
    { year: 1982, player: 'Paolo Rossi', country: 'Italiya', flag: '🇮🇹', club: 'Juventus', goals: 19, assists: 4, trophies: 'FIFA Jahon Chempionati 1982 (6 gol)', image: IMG.rossi, note: 'JCh-1982 to\'purari va eng yaxshi o\'yinchisi.' },
    { year: 1981, player: 'Karl-Heinz Rummenigge', country: 'Germaniya', flag: '🇩🇪', club: 'Bayern Munich', goals: 35, assists: 9, trophies: 'Bundesliga', image: IMG.rummenigge, note: 'Ikkinchi bor Oltin To\'pni qo\'lga kiritdi.' },
    { year: 1980, player: 'Karl-Heinz Rummenigge', country: 'Germaniya', flag: '🇩🇪', club: 'Bayern Munich', goals: 36, assists: 8, trophies: 'EURO 1980, Bundesliga', image: IMG.rummenigge, note: 'Bayern va G\'arbiy Germaniya yetakchisi.' },
    { year: 1979, player: 'Kevin Keegan', country: 'Angliya', flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', club: 'Hamburger SV', goals: 22, assists: 11, trophies: 'Bundesliga', image: IMG.keegan, note: 'Germaniya chempionatida porlagan ingliz yulduzi.' },
    { year: 1978, player: 'Kevin Keegan', country: 'Angliya', flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', club: 'Hamburger SV', goals: 19, assists: 9, trophies: 'UEFA Superkubogi', image: IMG.keegan, note: 'Ilk Oltin To\'pini qo\'lga kiritdi.' },
    { year: 1977, player: 'Allan Simonsen', country: 'Daniya', flag: '🇩🇰', club: 'Borussia Mönchengladbach', goals: 23, assists: 10, trophies: 'Bundesliga, Chempionlar Kubogi finali', image: IMG.simonsen, note: 'Daniyalik yagona Oltin To\'p sohibi.' },
    { year: 1976, player: 'Franz Beckenbauer', country: 'Germaniya', flag: '🇩🇪', club: 'Bayern Munich', goals: 6, assists: 9, trophies: 'Yevropa Chempionlar Kubogi (3-ketma-ket)', image: IMG.beckenbauer, note: '"Der Kaiser" — libero pozitsiyasi ixtirochisi.' },
    { year: 1975, player: 'Oleg Blokhin', country: 'SSSR (Ukraina)', flag: '🇺🇦', club: 'Dynamo Kyiv', goals: 26, assists: 8, trophies: 'Kubok Egalari Kubogi, UEFA Superkubogi', image: IMG.blokhin, note: 'UEFA Superkubogida Bayern darvozasiga 3 gol urgan.' },
    { year: 1974, player: 'Johan Cruyff', country: 'Niderlandiya', flag: '🇳🇱', club: 'FC Barcelona', goals: 24, assists: 15, trophies: 'La Liga, JCh-1974 kumush', image: IMG.cruyff, note: '"Total Football" timsoli — 3-Oltin To\'p.' },
    { year: 1973, player: 'Johan Cruyff', country: 'Niderlandiya', flag: '🇳🇱', club: 'Ajax / FC Barcelona', goals: 27, assists: 14, trophies: 'Yevropa Chempionlar Kubogi', image: IMG.cruyff, note: 'Ajax bilan uchinchi ketma-ket Yevropa kubogi.' },
    { year: 1972, player: 'Franz Beckenbauer', country: 'Germaniya', flag: '🇩🇪', club: 'Bayern Munich', goals: 8, assists: 11, trophies: 'EURO 1972, Bundesliga', image: IMG.beckenbauer, note: 'Ilk himoyachi Oltin To\'p g\'olibi.' },
    { year: 1971, player: 'Johan Cruyff', country: 'Niderlandiya', flag: '🇳🇱', club: 'Ajax', goals: 33, assists: 13, trophies: 'Yevropa Chempionlar Kubogi', image: IMG.cruyff, note: 'Ajax bilan Yevropa futbolini o\'zgartirgan yil.' },
    { year: 1970, player: 'Gerd Müller', country: 'Germaniya', flag: '🇩🇪', club: 'Bayern Munich', goals: 52, assists: 5, trophies: 'JCh-1970 to\'purari (10 gol)', image: IMG.muller, note: '"Der Bomber" — bir mavsumda 50+ gol urgan mashina.' },
    { year: 1969, player: 'Gianni Rivera', country: 'Italiya', flag: '🇮🇹', club: 'AC Milan', goals: 14, assists: 15, trophies: 'Yevropa Chempionlar Kubogi', image: IMG.rivera, note: 'Italiyaning "Oltin bolasi" (Il Bambino d\'Oro).' },
    { year: 1968, player: 'George Best', country: 'Shimoliy Irlandiya', flag: '🇬🇧', club: 'Manchester United', goals: 32, assists: 10, trophies: 'Yevropa Chempionlar Kubogi', image: IMG.best, note: 'Uembli finalida Benficaga gol urgan daho.' },
    { year: 1967, player: 'Flórián Albert', country: 'Vengriya', flag: '🇭🇺', club: 'Ferencváros', goals: 28, assists: 9, trophies: 'Vengriya chempionati', image: IMG.albert, note: 'Vengriyalik yagona Oltin To\'p g\'olibi.' },
    { year: 1966, player: 'Bobby Charlton', country: 'Angliya', flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', club: 'Manchester United', goals: 24, assists: 11, trophies: 'FIFA Jahon Chempionati 1966', image: IMG.charlton, note: 'Angliya terma jamoasining jahon chempioni.' },
    { year: 1965, player: 'Eusébio', country: 'Portugaliya', flag: '🇵🇹', club: 'Benfica', goals: 48, assists: 8, trophies: 'Portugaliya Ligasi', image: IMG.eusebio, note: '"Qora Pantera" — Portugaliya va Benfica afsonasi.' },
    { year: 1964, player: 'Denis Law', country: 'Shotlandiya', flag: '🏴󠁧󠁢󠁳󠁣󠁴󠁿', club: 'Manchester United', goals: 46, assists: 7, trophies: 'Angliya Birinchi Divizioni to\'purari', image: IMG.law, note: 'Shotlandiyalik yagona Oltin To\'p sohibi.' },
    { year: 1963, player: 'Lev Yashin', country: 'SSSR', flag: '🇷🇺', club: 'Dynamo Moscow', goals: 0, assists: 0, trophies: 'SSSR chempionati', image: IMG.yashin, note: '"Qora o\'rgimchak" — Oltin To\'pni yutgan yagona darvozabon!' },
    { year: 1962, player: 'Josef Masopust', country: 'Chexoslovakiya', flag: '🇨🇿', club: 'Dukla Prague', goals: 12, assists: 11, trophies: 'JCh-1962 kumush medali', image: IMG.masopust, note: '1962-yilgi Jahon Chempionati finalida Braziliyaga gol urgan.' },
    { year: 1961, player: 'Omar Sívori', country: 'Italiya / Argentina', flag: '🇮🇹', club: 'Juventus', goals: 28, assists: 9, trophies: 'Serie A', image: IMG.sivori, note: 'Juventus hujum triosi yulduzi.' },
    { year: 1960, player: 'Luis Suárez', country: 'Ispaniya', flag: '🇪🇸', club: 'FC Barcelona', goals: 17, assists: 14, trophies: 'La Liga, Yarmarkalar Kubogi', image: IMG.suarez, note: 'Ispaniyada tug\'ilgan ilk Oltin To\'p g\'olibi.' },
    { year: 1959, player: 'Alfredo Di Stéfano', country: 'Ispaniya / Argentina', flag: '🇪🇸', club: 'Real Madrid', goals: 34, assists: 10, trophies: 'Yevropa Chempionlar Kubogi (4-ketma-ket)', image: IMG.distefano, note: 'Ikkinchi bor Oltin To\'pni yutdi.' },
    { year: 1958, player: 'Raymond Kopa', country: 'Fransiya', flag: '🇫🇷', club: 'Real Madrid', goals: 15, assists: 16, trophies: 'Yevropa Chempionlar Kubogi, JCh-1958 bronza', image: IMG.kopa, note: 'Fransiyalik ilk Oltin To\'p sohibi.' },
    { year: 1957, player: 'Alfredo Di Stéfano', country: 'Ispaniya / Argentina', flag: '🇪🇸', club: 'Real Madrid', goals: 43, assists: 11, trophies: 'Yevropa Chempionlar Kubogi, La Liga', image: IMG.distefano, note: 'Real Madrid hukmronligining asosiy me\'mori.' },
    { year: 1956, player: 'Stanley Matthews', country: 'Angliya', flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', club: 'Blackpool', goals: 6, assists: 18, trophies: 'Tarixdagi ilk Oltin To\'p', image: IMG.matthews, note: '41 yoshida tarixdagi birinchi Ballon d\'Or g\'olibi bo\'lgan.' }
  ];
})();

// 100% Verified Embeddable Official YouTube Videos
window.VIDEOS = [
  {
    id: 'v1',
    youtubeId: 'zRth8txD7n0',
    title: 'Real Madrid 3-3 Manchester City | Rasmiy Highlights | UEFA Chempionlar Ligasi',
    channel: 'Real Madrid Official',
    category: 'UCL',
    quality: '4K HD',
    description: 'Santiago Bernabéudagi aql bovar qilmas 6 gollik triller: Valverde, Foden, Gvardiol va Rodrygo gollari.'
  },
  {
    id: 'v2',
    youtubeId: 'zhEWqfP6V_w',
    title: 'Argentina vs Fransiya (3-3) | JCh-2022 Finali Rasmiy Highlights',
    channel: 'FIFA Official',
    category: 'World Cup',
    quality: '4K HD',
    description: 'Futbol tarixidagi eng buyuk final: Messi dubli va Mbappening xet-triki.'
  },
  {
    id: 'v3',
    youtubeId: 'lAJVri8pFn8',
    title: 'Argentina vs Fransiya | To\'liq Penaltilar Seriyasi | JCh-2022 Final',
    channel: 'FIFA Official',
    category: 'World Cup',
    quality: '4K HD',
    description: 'Emiliano Martínez seyvlari va Gonzalo Montielning jahon chempionligi zarbasi.'
  },
  {
    id: 'v4',
    youtubeId: 'AXEG_lagq9E',
    title: 'Manchester City 1-0 Inter Milan | UEFA Chempionlar Ligasi Finali',
    channel: 'Manchester City Official',
    category: 'UCL',
    quality: '4K HD',
    description: 'Rodri goli Manchester Cityga ilk Chempionlar Ligasi kubogi va Treblni taqdim etdi.'
  },
  {
    id: 'v5',
    youtubeId: 'LFzrA492gdw',
    title: 'Real Madrid 2-1 FC Barcelona | El Clásico Rasmiy Highlights',
    channel: 'Real Madrid Official',
    category: 'Top Leagues',
    quality: '4K HD',
    description: 'La Liga El Clásico: Mbappé va Bellingham gollari evaziga muhim g\'alaba.'
  },
  {
    id: 'v6',
    youtubeId: '3wNVuqviFKY',
    title: 'Arsenal 2-2 Manchester City | Premyer-liga Trilleri Highlights',
    channel: 'Premier League Highlights',
    category: 'Top Leagues',
    quality: 'HD',
    description: 'Haalandning 100-goli, Calafiori super zarbasi va 98-daqiqadagi John Stones goli.'
  },
  {
    id: 'v7',
    youtubeId: 'E0KcxU7aiv4',
    title: 'Liverpool 4-0 Manchester United | Anfielddagi Yirik G\'alaba',
    channel: 'Premier League Highlights',
    category: 'Top Leagues',
    quality: 'HD',
    description: 'Salah dubli, Díaz va Mané gollari bilan Liverpoolning mutlaq ustunligi.'
  },
  {
    id: 'v8',
    youtubeId: '72hcJkY0evk',
    title: 'Inter Milan 3-2 Juventus | Derby d\'Italia Highlights',
    channel: 'Inter Official',
    category: 'Top Leagues',
    quality: '4K HD',
    description: 'San Sirodagi hayajonli bahsda Inter so\'nggi daqiqalarda g\'alabani ilib ketdi.'
  },
  {
    id: 'v9',
    youtubeId: 'wiS2ce3pbkA',
    title: 'Juventus 1-1 AC Milan | Serie A Kengaytirilgan Highlights',
    channel: 'Serie A Official',
    category: 'Top Leagues',
    quality: '4K HD',
    description: 'Turindagi klassik italyan derbisidagi barcha xavfli vaziyatlar.'
  },
  {
    id: 'v10',
    youtubeId: 'zm9kftTvCOQ',
    title: 'Bayern Munich vs Borussia Dortmund | Der Klassiker Highlights',
    channel: 'Bundesliga Official',
    category: 'Top Leagues',
    quality: '4K HD',
    description: 'Myunxendagi shiddatli bahsda Olise, Kane, Gittens va Guirassy gollari.'
  },
  {
    id: 'v11',
    youtubeId: 'YlgBS9Gq5t8',
    title: 'Bayer Leverkusen vs Borussia Dortmund | Bundesliga Highlights',
    channel: 'Bundesliga Official',
    category: 'Top Leagues',
    quality: '4K HD',
    description: 'Ikki bosh zarba va taktik kurashga boy Bundesliga uchrashuvi.'
  },
  {
    id: 'v12',
    youtubeId: 'EhQ7p_wFEQA',
    title: 'PSG vs Olympique Marseille | Ligue 1 Le Classique Highlights',
    channel: 'Ligue 1 Highlights',
    category: 'Top Leagues',
    quality: 'HD',
    description: 'Fransiyaning eng prinsipial qarama-qarshiligidagi gollar va muhim lahzalar.'
  },
  {
    id: 'v13',
    youtubeId: 'L-C-neBWBoQ',
    title: 'Al Ittihad vs Pakhtakor | ACL Elite Rasmiy Highlights',
    channel: 'The AFC Hub Official',
    category: 'Uzbekistan',
    quality: 'HD',
    description: 'Toshkentning Pakhtakor klubi Osiyo Chempionlar Ligasi Elitasida.'
  },
  {
    id: 'v14',
    youtubeId: 'jqlxti9oYzw',
    title: 'Lionel Messi — Afsonaviy Gollar & Barcelona Xotiralari',
    channel: 'FC Barcelona Official',
    category: 'Legends',
    quality: '4K HD',
    description: 'FC Barcelona rasmiy kanalidan Leo Messining eng chiroyli gollari va lahzalari.'
  }
];

// ==================== AI FOOTBALL ANALYST KNOWLEDGE BASE ====================
window.AI_PROMPT_CHIPS = [
  'Messi va Ronaldo statistikasini taqqosla',
  'Chempionlar ligasini eng ko\'p kim yutgan?',
  'Gegenpressing taktikasi nima?',
  'O\'zbekiston terma jamoasi tarixi',
  'VAR va Ofsayd qoidalari tushuntir',
  'Tiki-taka va Catenaccio farqi nima?'
];

window.AI_KNOWLEDGE = {
  comparisons: {
    messi_vs_ronaldo: `👑 LIONEL MESSI vs CRISTIANO RONALDO — TO'LIQ STATISTIK VA TAKTIK TAQQOSLASH:

1. Shaxsiy va Jamoaviy Rekordlar:
• Oltin To'p (Ballon d'Or): Messi — 8 marta (rekord) | Ronaldo — 5 marta
• Yevropa Oltin Butsasi: Messi — 6 marta | Ronaldo — 4 marta
• Jami Rasmiy Gollar: Ronaldo — 920+ gol (tarixdagi mutlaq rekord) | Messi — 850+ gol
• Jami Assistlar: Messi — 375+ assist (tarixdagi eng ko'p) | Ronaldo — 255+ assist
• Jami Rasmiy Sovrinlar: Messi — 45+ sovrin (tarixdagi eng ko'p sovrin yutgan futbolchi) | Ronaldo — 35+ sovrin

2. Muhim Turnirlar:
• UEFA Chempionlar Ligasi: Ronaldo — 5 kubok, 140 gol (UCL qiroli) | Messi — 4 kubok, 129 gol
• Terma Jamoa: Messi — Jahon Chempionati (2022) + 2x Copa América | Ronaldo — EURO 2016 + Millatlar Ligasi

3. O'yin uslubi tahlili:
• Messi — pleymeyker + dribling + o'yin ritmini boshqaruvchi mutlaq daho (har ~104 daqiqada gol, ~73 daqiqada gol+assist).
• Ronaldo — jismoniy mukammallik, ikkinchi qavat, jarima zarbalari va hal qiluvchi daqiqalar qotili ("Clutch King").`,

    real_vs_barca: `⚔️ REAL MADRID vs FC BARCELONA (EL CLÁSICO) TAHLILI:

• UEFA Chempionlar Ligasi: Real Madrid — 15 marta (mutlaq rekord) | Barcelona — 5 marta
• La Liga chempionligi: Real Madrid — 36 marta | Barcelona — 28 marta
• Falsafa:
  - Real Madrid: "Never give up" ruhi, tezkor o'tishlar (transitions), yulduzlarning individual mahorati.
  - FC Barcelona: "La Masia" akademiyasi, to'p nazorati (Tiki-taka / positional play), yosh iqtidorlar (Yamal, Pedri, Gavi, Cubarsí).`,

    mbappe_vs_haaland: `⚡ KYLIAN MBAPPÉ vs ERLING HAALAND — YANGI ERA DUELI:

• Kylian Mbappé: Tezlik (37 km/soat), chap qanotdan markazga yorib kirish, JCh-2018 chempioni va JCh-2022 final xet-triki, 300+ faoliyat goli.
• Erling Haaland: Sof "9-raqam" mashinasi, jarima maydonida pozitsiya tanlash va bir teginishda yakunlash, APLda bir mavsumda 36 gol rekordi, UCLda eng tez 40+ gol.`
  },

  entries: [
    // Tactics
    {
      keywords: ['gegenpressing', 'klopp', 'rangnick', 'pressing', 'kontrpressing'],
      answer: `🔥 GEGENPRESSING (KONTR-PRESSING) TAKTIKASI:

• Mualliflari: Ralf Rangnick nazariyasidan kelib chiqib, Jürgen Klopp (Dortmund va Liverpool) va Hansi Flick uni cho'qqiga olib chiqqan.
• Asosiy g'oya: To'p yo'qotilgan zahoti himoyaga qaytish o'rniga, 5–6 soniya ichida butun jamoa bo'lib raqibni to'p yo'qotilgan hududda qattiq bosim (pressing) ostiga olish.
• Nega xavfli? Raqib to'pni olib qo'ygan paytda hali hujumga qayta joylashib ulgurmagan bo'ladi — shuning uchun to'p qaytarib olinsa, darvozaga eng qisqa yo'l ochiladi ("Eng yaxshi pleymeyker — bu qarshi pressing", — Klopp).`
    },
    {
      keywords: ['tiki-taka', 'tikitaka', 'guardiola', 'gvardiola', 'xavi', 'iniesta', 'barcelona', 'possesion'],
      answer: `🎯 TIKI-TAKA VA POSITIONAL PLAY (JUEGO DE POSICIÓN):

• Mohiyati: Qisqa va tezkor paslar (uchburchaklar va romblar hosil qilib) orqali to'pni maksimal darajada nazorat qilish, raqibni to'psiz yugurtirib charchatish va bo'sh hududlar yaratish.
• Pep Guardiola falsafasi: "To'p bizda bo'lsa, raqib gol ura olmaydi". Bunda darvozabon ham 11-maydon o'yinchisi sifatida hujumni boshlaydi (Sweeper Keeper).
• Eng yuqori cho'qqisi: Guardiola boshqaruvidagi FC Barcelona (2008–2012) va Ispaniya terma jamoasi (EURO 2008, JCh 2010, EURO 2012).`
    },
    {
      keywords: ['catenaccio', 'katenachcho', 'italiya himoya', 'libero', 'herrera'],
      answer: `🛡️ CATENACCIO ("ZANJIRLI QULF") TAKTIKASI:

• Kelib chiqishi: 1930-yillarda Karl Rappan boshlagan, 1960-yillarda Helenio Herrera ("Grande Inter") va Nereo Rocco uni mukammallashtirgan italyan himoya tizimi.
• Tuzilishi: To'rtta himoyachi ortida erkin harakatlanuvchi "Libero" (Sweeper) bo'ladi — u himoya chizig'idan o'tib ketgan har qanday xavfni tozalaydi.
• Maqsad: Darvoza daxlsizligini 100% saqlagan holda, raqib xatosini kutib tezkor qarshi hujum (Contropiede) bilan 1-0 yoki 2-0 g'alaba qozonish.`
    },
    {
      keywords: ['total football', 'total futbol', 'cruyff', 'kroyf', 'michels', 'ajax'],
      answer: `🌀 TOTAL FOOTBALL (TOTAL FUTBOL):

• Yaratuvchisi: Rinus Michels va maydondagi ijrochisi Johan Cruyff (1970-yillar Ajax va Niderlandiya).
• Qoidasi: Darvozabondan tashqari istalgan maydon o'yinchisi kerak paytda istalgan boshqa pozitsiyani egallay oladi. Agar himoyachi hujumga chiqsa, yarim himoyachi uning o'rnini yopadi. Zamonaviy futbolning barcha taktikalari shu poydevorga qurilgan.`
    },
    {
      keywords: ['4-3-3', '4-2-3-1', '3-5-2', 'sxema', 'taktik sxema', 'formasiya', 'formation', 'false 9'],
      answer: `🗺️ ZAMONAVIY FUTBOL TAKTIK SXEMALARI:

• 4-3-3: Qanotlarda tezlik va yuqori pressing uchun ideal (Liverpool, Barcelona, Man City).
• 4-2-3-1: Ikki tayanch yarim himoyachi ("double pivot") bilan muvozanatli himoya va 10-raqam orqali kreativ hujum (Real Madrid, Bayern).
• 3-5-2 / 3-4-2-1: Wingbacklar (qanot himoyachilari) yordamida maydon markazida son jihatdan ustunlik yaratish (Inter Milan, Bayer Leverkusen).
• False 9 (Soxta to'qqizlik): Markaziy hujumchi orqaga tushib, himoyachilarni chalg'itadi va qanot vingerlariga bo'sh koridor ochadi (Messi 2009–2012).`
    },
    // Rules
    {
      keywords: ['var', 'video assistent', 'hakam', 'video'],
      answer: `📺 VAR (VIDEO ASSISTANT REFEREE) QOIDALARI:

VAR hakamga faqat 4 ta holatda aralashishi mumkin ("aniq va yaqqol xato" bo'lsa):
1. Gol urilishi (ofsayd, gol oldidan qoidabuzarlik yoki to'p chiqib ketgani).
2. Penalti belgilanishi yoki bekor qilinishi.
3. To'g'ridan-to'g'ri Qizil kartochka (ikkinchi sariq kartochkaga VAR aralashmaydi!).
4. Xato futbolchiga kartochka ko'rsatilishi (Mistaken identity).
Zamonaviy turnirlarda Yarim Avtomatik Ofsayd (SAOT) tizimi 3D model orqali 25 soniyada qaror chiqaradi.`
    },
    {
      keywords: ['ofsayd', 'offside', 'oyindan tashqari'],
      answer: `🚩 OFSAYD (O'YINDAN TASHQARI HOLAT) QOIDASI:

Futbolchi raqib maydonida to'p o'ynalayotgan lahzada to'pdan ham, oxirgidan oldingi raqib o'yinchisidan ham (odatda oxirgi himoyachidan) raqib darvozasiga yaqinroq bo'lsa — ofsayd hisoblanadi.
• Muhim istisnolar:
  1. Qo'l va kaft qismi ofsaydga kirmaydi (faqat gol urish mumkin bo'lgan tana qismlari: bosh, tana, oyoq).
  2. Burchak to'pi, aut (yon chiziqdan tashlash) va darvozadan tepishda ofsayd yo'q!
  3. O'z maydonida turgan futbolchi hech qachon ofsaydda bo'lmaydi.`
    },
    {
      keywords: ['xg', 'expected goals', 'kutilgan gollar'],
      answer: `📊 xG (EXPECTED GOALS — KUTILGAN GOLLAR) NIMA?

xG — bu har bir zarbaning gol bo'lish ehtimolini 0.00 dan 1.00 gacha o'lchaydigan zamonaviy statistika modeli.
• Masalan: Jarima maydoni tashqarisidan zarba = ~0.04 xG;
• Penalti = 0.76 – 0.79 xG;
• Bo'sh darvozaga yaqindan zarba = ~0.90 xG.
Agar jamoa 2.8 xG to'plab 1 ta gol urgan bo'lsa, demak ular ko'p vaziyat yaratgan, ammo yakunlashda omadi kelmagan yoki raqib darvozaboni super o'yin ko'rsatgan.`
    },
    {
      keywords: ['ffp', 'financial fair play', 'moliyaviy'],
      answer: `💼 UEFA MOLIYAVIY BARQARORLIK (FFP / SQUAD COST RULE):

UEFA klublarning daromadidan ko'p xarajat qilib bankrot bo'lishini oldini olish uchun qoidalar joriy qilgan. Yangi "Squad Cost Ratio" qoidasiga ko'ra, klublar futbolchilar maoshi, transfer amortizatsiyasi va agent to'lovlariga yillik daromadining maksimal 70% idan oshiq mablag' sarflay olmaydi.`
    },
    // Uzbekistan Football
    {
      keywords: ['uzbekiston', 'o\'zbekiston', 'ozbekiston', 'terma jamoa', 'shomurodov', 'fayzullayev', 'husanov', 'xusanov', 'masharipov', 'qosimov', 'jeparov', 'pakhtakor', 'paxtakor', 'nasaf', 'superliga'],
      answer: `🇺🇿 O'ZBEKISTON FUTBOLI TARIXI VA ZAMONAVIY AVLODI:

1. Tarixiy Cho'qqilar:
• 1994-yil Xirosima Osiyo O'yinlari Chempioni! (Mirjalol Qosimov, Igor Shkvirin, Azamat Abduraimov avlodining oltin g'alabasi).
• Server Jeparov — Osiyoning 2 karra eng yaxshi futbolchisi (2008, 2011).
• Odil Ahmedov — O'zbekiston futbolining uzoq yillik sardori va timsoli.
• Ravshan Ermatov — Jahon Chempionatlarida eng ko'p o'yin boshqargan hakam (11 o'yin — Jahon rekordi!).

2. Zamonaviy Oltin Avlod & Yevropa Ligalari:
• Abduqodir Xusanov (Manchester City) — APLda to'p surayotgan ilk o'zbekistonlik futbolchi!
• Eldor Shomurodov (Serie A / Roma) — O'zbekiston terma jamoasi tarixidagi eng yaxshi to'purar.
• Abbosbek Fayzullayev — Osiyoning eng yaxshi yosh futbolchisi (2023), ijodkor hujumkor yarim himoyachi.
• Jaloliddin Masharipov, Oston O'runov, Husniddin Aliqulov — terma jamoaning JCh-2026 saralashidagi yetakchilari.

3. O'zbekiston Superligasi:
• Pakhtakor (eng ko'p chempion — 16 marta), Nasaf Qarshi (2024 chempioni va OFK Kubogi g'olibi), Neftchi Farg'ona, Navbahor Namangan, Bunyodkor.`
    },
    // UCL & World Cup records
    {
      keywords: ['chempionlar ligasi', 'ucl', 'eng kop kim yutgan', 'champions league'],
      answer: `⭐ UEFA CHEMPIONLAR LIGASI REKORDLARI:

• Eng ko'p kubok yutgan klublar:
  1. Real Madrid — 15 marta (mutlaq rekord!)
  2. AC Milan — 7 marta
  3. Bayern Munich & Liverpool — 6 martadan
  4. FC Barcelona — 5 marta
  5. Ajax — 4 marta
• Eng ko'p gol urgan futbolchi: Cristiano Ronaldo — 140 gol (2-o'rin: Messi 129, 3-o'rin: Lewandowski 100+).
• Eng ko'p g'olib bo'lgan murabbiy: Carlo Ancelotti — 5 marta!`
    },
    {
      keywords: ['jahon chempionati', 'world cup', 'jch', 'pele', 'maradona'],
      answer: `🌍 FIFA JAHON CHEMPIONATI TARIXI VA REKORDLARI:

• Eng ko'p chempion bo'lgan davlatlar:
  1. Braziliya — 5 marta (1958, 1962, 1970, 1994, 2002)
  2. Germaniya — 4 marta (1954, 1974, 1990, 2014)
  3. Italiya — 4 marta (1934, 1938, 1982, 2006)
  4. Argentina — 3 marta (1978, 1986, 2022)
• Eng ko'p gol urgan to'purar: Miroslav Klose (16 gol).
• Yagona 3 karra jahon chempioni: Pelé (Braziliya).
• Bir turnirda eng ko'p gol: Just Fontaine (1958-yilda 13 gol).`
    },
    // Legends & Players
    {
      keywords: ['pele', 'maradona', 'cruyff', 'zidane', 'zidan', 'ronaldinho', 'r9', 'nazario', 'buffon', 'neuer', 'maldini'],
      answer: `🌟 FUTBOL AFSONALARI HAQIDA QISQACHA MA'LUMOT:

• Pelé (Braziliya): 3 karra Jahon Chempioni, rasmiy o'yinlarda 760+ gol, "Futbol Qiroli".
• Diego Maradona (Argentina): 1986-yilgi JChda Argentinani yolg'iz o'zi chempion qilgan, "Asr goli" muallifi.
• Zinedine Zidane (Fransiya): JCh-1998 va EURO 2000 g'olibi, UCL-2002 finalidagi volley goli va murabbiy sifatida ketma-ket 3 ta UCL (Real Madrid).
• Ronaldo Nazário (R9): 21 yoshida Ballon d'Or yutgan "Fenomen", 2 karra Jahon Chempioni.
• Paolo Maldini & Gianluigi Buffon: Italiya himoya va darvozabonlik san'ati cho'qqisi.`
    },
    {
      keywords: ['yamal', 'bellingham', 'vinicius', 'rodri', 'kane', 'salah', 'dembele'],
      answer: `🚀 ZAMONAVIY YULDUZLAR TAHLILI:

• Lamine Yamal (Barcelona / Ispaniya): 16-17 yoshida EURO 2024 g'olibi va turnirning eng yaxshi yosh o'yinchisi, Kopa Trophy sohibi.
• Jude Bellingham (Real Madrid / Angliya): Box-to-box yarim himoyadan gol mashinasiga aylangan yosh lider.
• Vinícius Jr. (Real Madrid / Braziliya): 1v1 dribling qiroli, 2 ta UCL finalida gol urgan.
• Rodri (Man City / Ispaniya): 2024-yilgi Ballon d'Or sohibi, maydon markazining eng barqaror tayanchi.
• Ousmane Dembélé (PSG / Fransiya): 2025-yilgi Ballon d'Or g'olibi va UCL chempioni.`
    }
  ],

  fallback: `🤖 Savolingiz uchun rahmat! Men ARENA 360° AI Futbol Ekspertiman.

Quyidagi mavzularda chuqur tahlil bera olaman:
• ⚔️ Taqqoslashlar: "Messi va Ronaldo", "Real Madrid vs Barcelona", "Mbappe va Haaland"
• 🧠 Taktikalar: "Gegenpressing", "Tiki-taka", "Catenaccio", "Total Football", "4-3-3", "xG"
• 📏 Qoidalar: "VAR qoidalari", "Ofsayd qanday aniqlanadi?", "FFP"
• 🏆 Rekordlar: "Chempionlar ligasi rekordlari", "1998-yilgi Oltin To'p kim?" (istalgan yilni yozing!)
• 👤 100+ Futbolchilar: Pelé, Maradona, Mbappé, Haaland, Bellingham, Xusanov, Shomurodov va b.
• 🇺🇿 O'zbekiston futboli: "O'zbekiston terma jamoasi tarixi", "Pakhtakor", "Nasaf"

💡 Agar yuqoridagi ⚙️ Sozlamalar tugmasidan OpenAI yoki Gemini API kalitingizni kiritsangiz, cheksiz jonli suhbat rejimiga ham o'tishingiz mumkin!`
};

// 60+ Additional Legends, Modern Superstars & Uzbek Icons (combined with 47 Ballon d'Or winners = 107+ players!)
window.PLAYERS_ENCYCLOPEDIA = [
  { keys: ['pele', 'edson arantes'], name: 'Pelé', nation: 'Braziliya 🇧🇷', pos: 'Hujumchi', info: '3 karra Jahon Chempioni (1958, 1962, 1970 — yagona rekord), Santos afsonasi, 760+ rasmiy gol. "Futbol Qiroli".' },
  { keys: ['maradona', 'diego maradona'], name: 'Diego Armando Maradona', nation: 'Argentina 🇦🇷', pos: 'Hujumkor yarim himoyachi', info: 'JCh-1986 chempioni va "Asr goli" muallifi. Napoli bilan 2 ta Skudetto yutgan daho.' },
  { keys: ['mbappe', 'kilian mbappe', 'kylian'], name: 'Kylian Mbappé', nation: 'Fransiya 🇫🇷', pos: 'Hujumchi', info: 'Real Madrid yulduzi, JCh-2018 chempioni, JCh-2022 final xet-triki va Oltin Butsa sohibi (8 gol).' },
  { keys: ['haaland', 'xoland', 'erling'], name: 'Erling Haaland', nation: 'Norvegiya 🇳🇴', pos: 'Markaziy hujumchi', info: 'Manchester City to\'purari. APLda bir mavsumda 36 gol rekordi va 2023-yilgi Trebl qahramoni.' },
  { keys: ['bellingham', 'jude', 'jud'], name: 'Jude Bellingham', nation: 'Angliya 🏴󠁧󠁢󠁥󠁮󠁧󠁿', pos: 'Yarim himoyachi', info: 'Real Madrid yetakchisi, 2023-yilgi Golden Boy va Kopa Trophy sohibi, La Liga 2023/24 eng yaxshi o\'yinchisi.' },
  { keys: ['vinicius', 'vini jr', 'vinisius'], name: 'Vinícius Júnior', nation: 'Braziliya 🇧🇷', pos: 'Chap vinger', info: 'Real Madridning asosiy qanot hujumchisi, 2022 va 2024-yilgi UCL finallarida gol urgan, 2024 FIFA The Best g\'olibi.' },
  { keys: ['yamal', 'lamine yamal'], name: 'Lamine Yamal', nation: 'Ispaniya 🇪🇸', pos: 'O\'ng vinger', info: 'FC Barcelona va Ispaniya vunderkindi. EURO 2024 chempioni va Kopa Trophy sohibi.' },
  { keys: ['salah', 'mohamed salah', 'saloh'], name: 'Mohamed Salah', nation: 'Misr 🇪🇬', pos: 'O\'ng vinger', info: 'Liverpool afsonasi ("Misr Qiroli"), 3+ marta APL Oltin Butsasi va UCL-2019 chempioni.' },
  { keys: ['de bruyne', 'kevin de bruyne', 'kdb'], name: 'Kevin De Bruyne', nation: 'Belgiya 🇧🇪', pos: 'Pleymeyker', info: 'Premyer-liga tarixidagi eng yaxshi assistentlardan biri, Man City bilan 6x APL va UCL chempioni.' },
  { keys: ['kane', 'harry kane', 'harri keyn'], name: 'Harry Kane', nation: 'Angliya 🏴󠁧󠁢󠁥󠁮󠁧󠁿', pos: 'Hujumchi', info: 'Bayern Munich va Angliya terma jamoasi tarixidagi eng yaxshi to\'purar, 2024 Yevropa Oltin Butsasi sohibi.' },
  { keys: ['lewandowski', 'levandovski', 'robert'], name: 'Robert Lewandowski', nation: 'Polsha 🇵🇱', pos: 'Hujumchi', info: 'Bundesligada bir mavsumda 41 gol rekordi, 2x Yevropa Oltin Butsasi, UCLda 100+ gol.' },
  { keys: ['neymar', 'neymar jr'], name: 'Neymar Jr.', nation: 'Braziliya 🇧🇷', pos: 'Hujumchi / Vinger', info: 'Braziliya terma jamoasi tarixidagi eng yaxshi to\'purar (79 gol), Barcelona bilan 2015-yilgi Trebl qahramoni.' },
  { keys: ['luis suarez', 'suares', 'el pistolero'], name: 'Luis Suárez', nation: 'Urugvay 🇺🇾', pos: 'Hujumchi', info: '2 karra Yevropa Oltin Butsasi sohibi, Copa América 2011 chempioni, MSN triosi a\'zosi.' },
  { keys: ['xavi', 'xavi hernandez'], name: 'Xavi Hernández', nation: 'Ispaniya 🇪🇸', pos: 'Yarim himoyachi', info: 'Tiki-taka dirijyori, JCh-2010, 2x EURO va 4x UCL chempioni.' },
  { keys: ['iniesta', 'andres iniesta'], name: 'Andrés Iniesta', nation: 'Ispaniya 🇪🇸', pos: 'Yarim himoyachi', info: 'JCh-2010 finalidagi oltin gol muallifi, FC Barcelona bilan 32 sovrin yutgan afsona.' },
  { keys: ['busquets', 'sergio busquets'], name: 'Sergio Busquets', nation: 'Ispaniya 🇪🇸', pos: 'Tayanch yarim himoyachi', info: 'Zamonaviy futbolning eng aqlli "6-raqami", Barcelona va Ispaniya oltin davri tayanchi.' },
  { keys: ['kroos', 'toni kroos'], name: 'Toni Kroos', nation: 'Germaniya 🇩🇪', pos: 'Yarim himoyachi', info: '6 karra Chempionlar Ligasi g\'olibi (Bayern + Real Madrid) va JCh-2014 chempioni.' },
  { keys: ['ramos', 'sergio ramos'], name: 'Sergio Ramos', nation: 'Ispaniya 🇪🇸', pos: 'Markaziy himoyachi', info: '4x UCL, 2x EURO va JCh-2010 chempioni. 92:48 daqiqadagi mashhur bosh zarbasi muallifi.' },
  { keys: ['maldini', 'paolo maldini'], name: 'Paolo Maldini', nation: 'Italiya 🇮🇹', pos: 'Himoyachi', info: 'AC Milan afsonasi, 5 karra Yevropa Chempionlar Ligasi g\'olibi, himoya san\'ati etaloni.' },
  { keys: ['buffon', 'gianluigi buffon'], name: 'Gianluigi Buffon', nation: 'Italiya 🇮🇹', pos: 'Darvozabon', info: 'JCh-2006 chempioni, 10x Serie A g\'olibi, futbol tarixidagi eng buyuk darvozabonlardan biri.' },
  { keys: ['neuer', 'manuel neuer'], name: 'Manuel Neuer', nation: 'Germaniya 🇩🇪', pos: 'Darvozabon', info: '"Sweeper-Keeper" uslubini ommalashtirgan darvozabon, JCh-2014 va 2x UCL Trebl g\'olibi.' },
  { keys: ['casillas', 'iker casillas'], name: 'Iker Casillas', nation: 'Ispaniya 🇪🇸', pos: 'Darvozabon', info: '"San Iker" — JCh-2010, 2x EURO va 3x UCL chempioni.' },
  { keys: ['henry', 'thierry henry', 'anri'], name: 'Thierry Henry', nation: 'Fransiya 🇫🇷', pos: 'Hujumchi', info: 'Arsenal tarixidagi eng yaxshi to\'purar (228 gol), "Invincibles" sardori, JCh-1998 va Trebl g\'olibi.' },
  { keys: ['rooney', 'wayne rooney', 'runi'], name: 'Wayne Rooney', nation: 'Angliya 🏴󠁧󠁢󠁥󠁮󠁧󠁿', pos: 'Hujumchi', info: 'Manchester United tarixidagi eng yaxshi to\'purar (253 gol), 5x APL va UCL g\'olibi.' },
  { keys: ['gerrard', 'steven gerrard'], name: 'Steven Gerrard', nation: 'Angliya 🏴󠁧󠁢󠁥󠁮󠁧󠁿', pos: 'Yarim himoyachi', info: 'Liverpool afsonasi, 2005-yilgi Istanbul finalining bosh qahramoni.' },
  { keys: ['lampard', 'frank lampard'], name: 'Frank Lampard', nation: 'Angliya 🏴󠁧󠁢󠁥󠁮󠁧󠁿', pos: 'Yarim himoyachi', info: 'Chelsea tarixidagi eng yaxshi to\'purar (211 gol), APLda 177 gol urgan yarim himoyachi.' },
  { keys: ['ibrahimovic', 'zlatan'], name: 'Zlatan Ibrahimović', nation: 'Shvetsiya 🇸🇪', pos: 'Hujumchi', info: '570+ faoliyat goli, Puskás mukofoti sohibi, Ajax, Inter, Milan, Barca, PSG va Man Utd yulduzi.' },
  { keys: ['drogba', 'didier drogba'], name: 'Didier Drogba', nation: 'Kot-d\'Ivuar 🇨🇮', pos: 'Hujumchi', info: 'Chelsea afsonasi, 2012-yilgi UCL finalining hal qiluvchi goli va penaltisi muallifi.' },
  { keys: ['pirlo', 'andrea pirlo'], name: 'Andrea Pirlo', nation: 'Italiya 🇮🇹', pos: 'Regista', info: '"Il Maestro" — JCh-2006 va 2x UCL g\'olibi, uzoq paslar ustasi.' },
  { keys: ['totti', 'francesco totti'], name: 'Francesco Totti', nation: 'Italiya 🇮🇹', pos: 'Hujumchi', info: '"Rim Imperatori" — butun faoliyatini AS Romada o\'tkazgan (25 yil) va JCh-2006 chempioni.' },
  { keys: ['del piero', 'alessandro del piero'], name: 'Alessandro Del Piero', nation: 'Italiya 🇮🇹', pos: 'Hujumchi', info: 'Juventus tarixidagi eng yaxshi to\'purar (290 gol), JCh-2006 chempioni.' },
  { keys: ['bale', 'gareth bale'], name: 'Gareth Bale', nation: 'Uels 🏴󠁧󠁢󠁷󠁬󠁳󠁿', pos: 'Vinger', info: 'Real Madrid bilan 5x UCL chempioni, 2018-yilgi UCL finalidagi qaychi uslubidagi gol muallifi.' },
  { keys: ['roberto carlos', 'karlos'], name: 'Roberto Carlos', nation: 'Braziliya 🇧🇷', pos: 'Chap qanot himoyachisi', info: 'Dahshatli jarima zarbalari qiroli, JCh-2002 va 3x UCL chempioni.' },
  { keys: ['cafu', 'kafu'], name: 'Cafu', nation: 'Braziliya 🇧🇷', pos: 'O\'ng himoyachi', info: 'Ketma-ket 3 ta Jahon Chempionati finalida o\'ynagan yagona futbolchi (2x chempion).' },
  { keys: ['pedri', 'gavi', 'cubarsi'], name: 'Pedri / Gavi / Cubarsí', nation: 'Ispaniya 🇪🇸', pos: 'Barcelona yosh yulduzlari', info: 'Golden Boy sohiblari Pedri (2021) va Gavi (2022) hamda himoyachi Pau Cubarsí — Barcelonaning yangi avlod poydevori.' },
  { keys: ['saka', 'bukayo saka'], name: 'Bukayo Saka', nation: 'Angliya 🏴󠁧󠁢󠁥󠁮󠁧󠁿', pos: 'O\'ng vinger', info: 'Arsenalning yetakchi vingeri va Angliya terma jamoasining asosiy kreativ kuchi.' },
  { keys: ['palmer', 'cole palmer'], name: 'Cole Palmer', nation: 'Angliya 🏴󠁧󠁢󠁥󠁮󠁧󠁿', pos: 'Hujumkor yarim himoyachi', info: '"Cold Palmer" — Chelsea yulduzi, EURO 2024 finalida gol muallifi.' },
  { keys: ['musiala', 'jamal musiala'], name: 'Jamal Musiala', nation: 'Germaniya 🇩🇪', pos: 'Hujumkor yarim himoyachi', info: '"Bambi" — Bayern Munich va Germaniyaning eng texnikali dribling ustasi.' },
  { keys: ['wirtz', 'florian wirtz'], name: 'Florian Wirtz', nation: 'Germaniya 🇩🇪', pos: 'Hujumkor yarim himoyachi', info: 'Bayer Leverkusenning 2023/24-yilgi mag\'lubiyatsiz Bundesliga chempionligidagi bosh yulduzi.' },
  { keys: ['valverde', 'federico valverde'], name: 'Federico Valverde', nation: 'Urugvay 🇺🇾', pos: 'Yarim himoyachi', info: 'Real Madridning universal motori, kuchli uzoq zarbalar va chidamlilik timsoli.' },
  { keys: ['courtois', 'thibaut courtois'], name: 'Thibaut Courtois', nation: 'Belgiya 🇧🇪', pos: 'Darvozabon', info: '2022-yilgi UCL finalida Liverpoolga qarshi 9 ta seyv bilan tarixiy rekord o\'rnatgan darvozabon.' },
  { keys: ['van dijk', 'virgil van dijk'], name: 'Virgil van Dijk', nation: 'Niderlandiya 🇳🇱', pos: 'Markaziy himoyachi', info: 'Liverpool sardori, 2019-yilgi UEFA Eng yaxshi o\'yinchisi va Ballon d\'Or 2-o\'rin sohibi.' },
  { keys: ['lautaro', 'lautaro martinez'], name: 'Lautaro Martínez', nation: 'Argentina 🇦🇷', pos: 'Hujumchi', info: 'Inter Milan sardori, Copa América 2024 to\'purari (5 gol) va Serie A MVP.' },
  { keys: ['griezmann', 'antoine griezmann'], name: 'Antoine Griezmann', nation: 'Fransiya 🇫🇷', pos: 'Hujumchi', info: 'Atlético Madrid tarixidagi eng yaxshi to\'purar, JCh-2018 chempioni.' },
  { keys: ['kante', 'ngolo kante'], name: 'N\'Golo Kanté', nation: 'Fransiya 🇫🇷', pos: 'Tayanch yarim himoyachi', info: 'Leicester, Chelsea va Fransiya bilan APL, UCL va JCh-2018 g\'olibi.' },
  { keys: ['saliba', 'william saliba'], name: 'William Saliba', nation: 'Fransiya 🇫🇷', pos: 'Markaziy himoyachi', info: 'Arsenal va Fransiya himoyasining metin ustuni.' },
  { keys: ['donnarumma', 'gianluigi donnarumma'], name: 'Gianluigi Donnarumma', nation: 'Italiya 🇮🇹', pos: 'Darvozabon', info: 'EURO 2020 eng yaxshi o\'yinchisi, PSG bilan UCL-2025 g\'olibi.' },
  { keys: ['puyol', 'carles puyol'], name: 'Carles Puyol', nation: 'Ispaniya 🇪🇸', pos: 'Himoyachi', info: 'FC Barcelona afsonaviy sardori, 3x UCL, EURO 2008 va JCh-2010 chempioni.' },
  { keys: ['scholes', 'paul scholes'], name: 'Paul Scholes', nation: 'Angliya 🏴󠁧󠁢󠁥󠁮󠁧󠁿', pos: 'Yarim himoyachi', info: 'Manchester Unitedning "Class of 92" yulduzi, 11x APL va 2x UCL g\'olibi.' },
  { keys: ['etoo', 'samuel eto'], name: 'Samuel Eto\'o', nation: 'Kamerun 🇨🇲', pos: 'Hujumchi', info: 'Ikki xil klub (Barcelona va Inter) bilan ketma-ket Trebl yutgan yagona futbolchi!' },
  { keys: ['bergkamp', 'dennis bergkamp'], name: 'Dennis Bergkamp', nation: 'Niderlandiya 🇳🇱', pos: 'Hujumchi', info: '"Non-Flying Dutchman" — Arsenal afsonasi, to\'pni qabul qilish texnikasi ustasi.' },
  { keys: ['kahn', 'oliver kahn'], name: 'Oliver Kahn', nation: 'Germaniya 🇩🇪', pos: 'Darvozabon', info: '"Der Titan" — JCh-2002 Oltin To\'p (eng yaxshi o\'yinchi) sovrinini olgan yagona darvozabon.' },
  { keys: ['shomurodov', 'eldor shomurodov'], name: 'Eldor Shomurodov', nation: 'O\'zbekiston 🇺🇿', pos: 'Hujumchi', info: 'O\'zbekiston milliy terma jamoasi sardori va tarixidagi eng yaxshi to\'purari (40+ gol), Serie A (Genoa, Roma, Cagliari) tajribasiga ega.' },
  { keys: ['fayzullayev', 'abbosbek', 'abbos'], name: 'Abbosbek Fayzullayev', nation: 'O\'zbekiston 🇺🇿', pos: 'Hujumkor yarim himoyachi', info: 'Osiyoning 2023-yilgi eng yaxshi yosh futbolchisi, O\'zbekiston terma jamoasining kreativ yetakchisi.' },
  { keys: ['husanov', 'xusanov', 'abduqodir'], name: 'Abduqodir Xusanov', nation: 'O\'zbekiston 🇺🇿', pos: 'Markaziy himoyachi', info: 'Manchester City futbolchisi — Angliya Premyer-ligasida o\'ynayotgan tarixdagi ilk o\'zbekistonlik!' },
  { keys: ['masharipov', 'jaloliddin'], name: 'Jaloliddin Masharipov', nation: 'O\'zbekiston 🇺🇿', pos: 'Vinger', info: 'O\'zbekiston terma jamoasi yetakchilaridan biri, 1v1 dribling va jarima zarbalari ustasi.' },
  { keys: ['ahmedov', 'odil ahmedov'], name: 'Odil Ahmedov', nation: 'O\'zbekiston 🇺🇿', pos: 'Yarim himoyachi', info: 'O\'zbekiston futbolining afsonaviy sardori (108 o\'yin), Krasnodar va Anji yulduzi.' },
  { keys: ['qosimov', 'mirjalol qosimov'], name: 'Mirjalol Qosimov', nation: 'O\'zbekiston 🇺🇿', pos: 'Yarim himoyachi / Murabbiy', info: '1994-yilgi Osiyo O\'yinlari chempioni, "O\'zbek futboli professori" — jarima zarbalari qiroli.' },
  { keys: ['jeparov', 'server jeparov'], name: 'Server Jeparov', nation: 'O\'zbekiston 🇺🇿', pos: 'Yarim himoyachi', info: '2008 va 2011-yillarda Osiyoning eng yaxshi futbolchisi deb topilgan yagona o\'zbekistonlik.' },
  { keys: ['ermatov', 'ravshan ermatov'], name: 'Ravshan Ermatov', nation: 'O\'zbekiston 🇺🇿', pos: 'FIFA Hakami', info: 'Jahon Chempionatlarida 11 ta o\'yin boshqarib, mutlaq Jahon rekordini o\'rnatgan afsonaviy o\'zbekistonlik hakam.' }
];

