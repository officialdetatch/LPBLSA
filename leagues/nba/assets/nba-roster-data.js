/* ============================================================
   NBA ROSTERS & FREE AGENTS
   Kept up to date from ESPN Fantasy by the "ESPN sync" robot
   (.github/workflows/espn-sync.yml, every 3 hours) - see README.md,
   "Rosters and standings from ESPN". Changes made here or in the
   roster manager are replaced on the next sync.

   Each player:  name, espn (his ESPN id, for the photo), status (Q, D,
   OUT, IR, DTD, BYE... or null when fine), team_abbr, pos (every position
   he can play - the first one is his main one), fpts (ESPN's season
   projection), avg (average per game this season) and last (his last
   game) - null = not known yet.
   ============================================================ */
window.NBA_STARTER_SLOTS = ["PG","SG","SF","PF","C","G","F","UTIL","UTIL"];

window.NBA_ROSTERS = {
  "puntos": {
    "starters": [
      {
        "name": "Keyonte George",
        "espn": "4433627",
        "status": null,
        "team_abbr": "UTAH",
        "pos": "PG, SG",
        "fpts": 2768,
        "avg": 41.11,
        "last": 45.5
      },
      {
        "name": "VJ Edgecombe",
        "espn": "5124612",
        "status": null,
        "team_abbr": "PHI",
        "pos": "SG",
        "fpts": 2402.25,
        "avg": 37.57,
        "last": 54.5
      },
      {
        "name": "Michael Porter Jr.",
        "espn": "4278104",
        "status": "DTD",
        "team_abbr": "NO",
        "pos": "SF, PF",
        "fpts": 2721.5,
        "avg": 37.19,
        "last": 18
      },
      {
        "name": "Zion Williamson",
        "espn": "4395628",
        "status": null,
        "team_abbr": "NO",
        "pos": "PF, C",
        "fpts": 2796.75,
        "avg": 48.13,
        "last": 14.5
      },
      {
        "name": "Alperen Sengun",
        "espn": "4871144",
        "status": null,
        "team_abbr": "HOU",
        "pos": "C",
        "fpts": 2989.75,
        "avg": 59.03,
        "last": 54.75
      },
      {
        "name": "Amen Thompson",
        "espn": "4684740",
        "status": null,
        "team_abbr": "HOU",
        "pos": "SF, SG",
        "fpts": 3078.5,
        "avg": 40.22,
        "last": 45.5
      },
      {
        "name": "Kyshawn George",
        "espn": "5174563",
        "status": "DTD",
        "team_abbr": "WSH",
        "pos": "SG, SF",
        "fpts": 1937,
        "avg": 39.27,
        "last": 0
      },
      {
        "name": "Luka Doncic",
        "espn": "3945274",
        "status": null,
        "team_abbr": "LAL",
        "pos": "PG",
        "fpts": 4329.5,
        "avg": 70.19,
        "last": 86.25
      },
      {
        "name": "Cooper Flagg",
        "espn": "5041939",
        "status": "DTD",
        "team_abbr": "DAL",
        "pos": "SF, PF",
        "fpts": 3438,
        "avg": 68.1,
        "last": 114
      }
    ],
    "bench": [
      {
        "name": "Pascal Siakam",
        "espn": "3149673",
        "status": null,
        "team_abbr": "IND",
        "pos": "PF",
        "fpts": 3134.25,
        "avg": 43.5,
        "last": 51.75
      },
      {
        "name": "Evan Mobley",
        "espn": "4432158",
        "status": null,
        "team_abbr": "CLE",
        "pos": "PF, C",
        "fpts": 2627.5,
        "avg": 40.7,
        "last": 51
      },
      {
        "name": "Donovan Clingan",
        "espn": "5105565",
        "status": null,
        "team_abbr": "POR",
        "pos": "C",
        "fpts": 1970.25,
        "avg": 40.46,
        "last": 46.25
      },
      {
        "name": "Davion Mitchell",
        "espn": "4278053",
        "status": null,
        "team_abbr": "MIA",
        "pos": "PG",
        "fpts": 1840.5,
        "avg": 40.29,
        "last": 38
      },
      {
        "name": "Kel'el Ware",
        "espn": "5105623",
        "status": null,
        "team_abbr": "MIL",
        "pos": "C",
        "fpts": 2295,
        "avg": 32.53,
        "last": 40
      }
    ],
    "ir": []
  },
  "sin-talento": {
    "starters": [
      {
        "name": "Derrick White",
        "espn": "3078576",
        "status": null,
        "team_abbr": "BOS",
        "pos": "SG, PG",
        "fpts": 2866.75,
        "avg": 35.68,
        "last": 29.5
      },
      {
        "name": "Immanuel Quickley",
        "espn": "4395724",
        "status": "DTD",
        "team_abbr": "TOR",
        "pos": "PG, SG",
        "fpts": 2357.5,
        "avg": 40.61,
        "last": 55.75
      },
      {
        "name": "Ausar Thompson",
        "espn": "4684742",
        "status": null,
        "team_abbr": "DET",
        "pos": "SF, PF",
        "fpts": 2027,
        "avg": 42.31,
        "last": 45
      },
      {
        "name": "Jalen Smith",
        "espn": "4397189",
        "status": "OUT",
        "team_abbr": "CHI",
        "pos": "PF, C",
        "fpts": 1268,
        "avg": 34.01,
        "last": 0
      },
      {
        "name": "Joel Embiid",
        "espn": "3059318",
        "status": null,
        "team_abbr": "PHI",
        "pos": "C",
        "fpts": 2581.5,
        "avg": 44.11,
        "last": 40.25
      },
      {
        "name": "Tyrese Maxey",
        "espn": "4431678",
        "status": null,
        "team_abbr": "PHI",
        "pos": "PG, SG",
        "fpts": 3552,
        "avg": 50.31,
        "last": 56.25
      },
      {
        "name": "RJ Barrett",
        "espn": "4395625",
        "status": null,
        "team_abbr": "TOR",
        "pos": "SF, SG",
        "fpts": 2245.75,
        "avg": 37.29,
        "last": 39
      },
      {
        "name": "Giannis Antetokounmpo",
        "espn": "3032977",
        "status": null,
        "team_abbr": "MIA",
        "pos": "PF, C",
        "fpts": 4028,
        "avg": 64.09,
        "last": 16.25
      },
      {
        "name": "Yaxel Lendeborg",
        "espn": "5175737",
        "status": null,
        "team_abbr": "GS",
        "pos": "SF, PF",
        "fpts": 2460.25,
        "avg": 40.71,
        "last": 22.75
      }
    ],
    "bench": [
      {
        "name": "Jonathan Kuminga",
        "espn": "4433247",
        "status": "OUT",
        "team_abbr": "MIN",
        "pos": "PF, SF",
        "fpts": 1709.25,
        "avg": 30.67,
        "last": 0
      },
      {
        "name": "Wendell Carter Jr.",
        "espn": "4277847",
        "status": null,
        "team_abbr": "ORL",
        "pos": "C",
        "fpts": 1442.25,
        "avg": 31.67,
        "last": 13.25
      },
      {
        "name": "Brook Lopez",
        "espn": "3448",
        "status": null,
        "team_abbr": "LAC",
        "pos": "C",
        "fpts": 1823,
        "avg": 30.75,
        "last": 16
      },
      {
        "name": "James Harden",
        "espn": "3992",
        "status": null,
        "team_abbr": "CLE",
        "pos": "PG, SG",
        "fpts": 3205.25,
        "avg": 43.07,
        "last": 43.5
      },
      {
        "name": "Devin Vassell",
        "espn": "4395630",
        "status": null,
        "team_abbr": "SA",
        "pos": "SG, SF",
        "fpts": 1917.75,
        "avg": 31.72,
        "last": 28.25
      }
    ],
    "ir": [
      {
        "name": "Cade Cunningham",
        "espn": "4432166",
        "status": "OUT",
        "team_abbr": "DET",
        "pos": "PG",
        "fpts": 3426,
        "avg": 55.57,
        "last": 0
      },
      {
        "name": "Franz Wagner",
        "espn": "4566434",
        "status": "OUT",
        "team_abbr": "ORL",
        "pos": "SF, PF",
        "fpts": 2552.5,
        "avg": 53.49,
        "last": 0
      }
    ]
  },
  "imcebollin": {
    "starters": [
      {
        "name": "Jamal Murray",
        "espn": "3936299",
        "status": null,
        "team_abbr": "DEN",
        "pos": "PG",
        "fpts": 3292.5,
        "avg": 57.63,
        "last": 54
      },
      {
        "name": "Scottie Barnes",
        "espn": "4433134",
        "status": "OUT",
        "team_abbr": "TOR",
        "pos": "SF, SG",
        "fpts": 3091.75,
        "avg": 61.3,
        "last": 0
      },
      {
        "name": "Jayson Tatum",
        "espn": "4065648",
        "status": null,
        "team_abbr": "BOS",
        "pos": "PF, SF",
        "fpts": 3389.5,
        "avg": 55.74,
        "last": 32.25
      },
      {
        "name": "Collin Murray-Boyles",
        "espn": "5093267",
        "status": null,
        "team_abbr": "TOR",
        "pos": "PF",
        "fpts": 1547.25,
        "avg": 34.4,
        "last": 42.75
      },
      {
        "name": "Anthony Davis",
        "espn": "6583",
        "status": "OUT",
        "team_abbr": "GS",
        "pos": "C, PF",
        "fpts": 2890.75,
        "avg": 58.22,
        "last": 42.25
      },
      {
        "name": "Stephon Castle",
        "espn": "4845367",
        "status": null,
        "team_abbr": "SA",
        "pos": "PG, SG",
        "fpts": 2727,
        "avg": 42.23,
        "last": 55.75
      },
      {
        "name": "Caleb Wilson",
        "espn": "5095151",
        "status": null,
        "team_abbr": "CHI",
        "pos": "SF",
        "fpts": 2232.25,
        "avg": 35.48,
        "last": 20.5
      },
      {
        "name": "Deni Avdija",
        "espn": "4683021",
        "status": null,
        "team_abbr": "POR",
        "pos": "SF, PF",
        "fpts": 3002.25,
        "avg": 47.85,
        "last": 75.75
      },
      {
        "name": "Desmond Bane",
        "espn": "4066320",
        "status": null,
        "team_abbr": "ORL",
        "pos": "SG, SF",
        "fpts": 2922,
        "avg": 37.31,
        "last": -5.25
      }
    ],
    "bench": [
      {
        "name": "Cameron Boozer",
        "espn": "5041935",
        "status": null,
        "team_abbr": "MEM",
        "pos": "PF",
        "fpts": 2236.75,
        "avg": 35.4,
        "last": 11
      },
      {
        "name": "Jarrett Allen",
        "espn": "4066328",
        "status": null,
        "team_abbr": "CLE",
        "pos": "C",
        "fpts": 2407.75,
        "avg": 37.65,
        "last": 27.25
      },
      {
        "name": "Ayo Dosunmu",
        "espn": "4397002",
        "status": null,
        "team_abbr": "MIN",
        "pos": "SG, PG",
        "fpts": 2311.5,
        "avg": 38.6,
        "last": 44.25
      },
      {
        "name": "Zach LaVine",
        "espn": "3064440",
        "status": null,
        "team_abbr": "SAC",
        "pos": "SG, SF",
        "fpts": 2146.75,
        "avg": 36.95,
        "last": 6.25
      },
      {
        "name": "Ivica Zubac",
        "espn": "4017837",
        "status": null,
        "team_abbr": "IND",
        "pos": "C",
        "fpts": 2112.5,
        "avg": 31.51,
        "last": 21.25
      }
    ],
    "ir": [
      {
        "name": "Anthony Edwards",
        "espn": "4594268",
        "status": "OUT",
        "team_abbr": "MIN",
        "pos": "SG, SF",
        "fpts": 3152.5,
        "avg": 61.5,
        "last": 0
      },
      {
        "name": "Tyrese Haliburton",
        "espn": "4396993",
        "status": "OUT",
        "team_abbr": "IND",
        "pos": "PG, SG",
        "fpts": 3071,
        "avg": 49.88,
        "last": 0
      }
    ]
  },
  "concheros": {
    "starters": [
      {
        "name": "Shai Gilgeous-Alexander",
        "espn": "4278073",
        "status": null,
        "team_abbr": "OKC",
        "pos": "PG",
        "fpts": 4891.5,
        "avg": 60.23,
        "last": 101
      },
      {
        "name": "Jaylen Brown",
        "espn": "3917376",
        "status": "DTD",
        "team_abbr": "PHI",
        "pos": "SF, SG",
        "fpts": 2933.5,
        "avg": 39.8,
        "last": 0
      },
      {
        "name": "Matas Buzelis",
        "espn": "4711294",
        "status": null,
        "team_abbr": "CHI",
        "pos": "SF, PF",
        "fpts": 2367,
        "avg": 31.46,
        "last": 32
      },
      {
        "name": "Julius Randle",
        "espn": "3064514",
        "status": null,
        "team_abbr": "BKN",
        "pos": "PF",
        "fpts": 2666.5,
        "avg": 42.45,
        "last": 51.5
      },
      {
        "name": "Karl-Anthony Towns",
        "espn": "3136195",
        "status": null,
        "team_abbr": "NY",
        "pos": "C",
        "fpts": 2875.75,
        "avg": 53.91,
        "last": 52.25
      },
      {
        "name": "De'Aaron Fox",
        "espn": "4066259",
        "status": "OUT",
        "team_abbr": "SA",
        "pos": "PG, SG",
        "fpts": 2605.5,
        "avg": 32.44,
        "last": 0
      },
      {
        "name": "Bam Adebayo",
        "espn": "4066261",
        "status": null,
        "team_abbr": "MIA",
        "pos": "C, PF",
        "fpts": 2674.75,
        "avg": 47.89,
        "last": 35.5
      },
      {
        "name": "Jalen Brunson",
        "espn": "3934672",
        "status": null,
        "team_abbr": "NY",
        "pos": "PG",
        "fpts": 3604.25,
        "avg": 46.66,
        "last": 55.25
      },
      {
        "name": "Austin Reaves",
        "espn": "4066457",
        "status": null,
        "team_abbr": "LAL",
        "pos": "SG, PG",
        "fpts": 3188.75,
        "avg": 47.59,
        "last": 39.5
      }
    ],
    "bench": [
      {
        "name": "OG Anunoby",
        "espn": "3934719",
        "status": null,
        "team_abbr": "NY",
        "pos": "SF, PF",
        "fpts": 2283.25,
        "avg": 33.75,
        "last": 37.75
      },
      {
        "name": "Onyeka Okongwu",
        "espn": "4431680",
        "status": null,
        "team_abbr": "ATL",
        "pos": "C",
        "fpts": 2315.75,
        "avg": 38.56,
        "last": 25.25
      },
      {
        "name": "Aaron Gordon",
        "espn": "3064290",
        "status": null,
        "team_abbr": "LAC",
        "pos": "PF",
        "fpts": 2102,
        "avg": 25.42,
        "last": 38.5
      },
      {
        "name": "Aaron Wiggins",
        "espn": "4397183",
        "status": "OUT",
        "team_abbr": "ATL",
        "pos": "SG, SF",
        "fpts": 1385.75,
        "avg": 27.2,
        "last": 0
      },
      {
        "name": "Brandin Podziemski",
        "espn": "4709138",
        "status": null,
        "team_abbr": "GS",
        "pos": "SG, PG",
        "fpts": 2370.5,
        "avg": 37.79,
        "last": 26
      }
    ],
    "ir": []
  },
  "mugiwaras": {
    "starters": [
      {
        "name": "Devin Booker",
        "espn": "3136193",
        "status": null,
        "team_abbr": "PHX",
        "pos": "PG, SG",
        "fpts": 3501.25,
        "avg": 48.11,
        "last": 61.75
      },
      {
        "name": "Cedric Coward",
        "espn": "4903027",
        "status": null,
        "team_abbr": "MEM",
        "pos": "SF, SG",
        "fpts": 1971.5,
        "avg": 40.48,
        "last": 43.5
      },
      {
        "name": "AJ Dybantsa",
        "espn": "5142718",
        "status": null,
        "team_abbr": "WSH",
        "pos": "SF",
        "fpts": 2718.25,
        "avg": 34.96,
        "last": 19.75
      },
      {
        "name": "Jabari Smith Jr.",
        "espn": "4432639",
        "status": null,
        "team_abbr": "HOU",
        "pos": "PF, C",
        "fpts": 1850.25,
        "avg": 34,
        "last": 24.75
      },
      {
        "name": "John Collins",
        "espn": "3908845",
        "status": "OUT",
        "team_abbr": "DET",
        "pos": "PF, C",
        "fpts": 2052.75,
        "avg": 26.84,
        "last": 0
      },
      {
        "name": "Stephen Curry",
        "espn": "3975",
        "status": "OUT",
        "team_abbr": "GS",
        "pos": "PG",
        "fpts": 2774,
        "avg": 54.86,
        "last": 0
      },
      {
        "name": "LeBron James",
        "espn": "1966",
        "status": null,
        "team_abbr": "PHI",
        "pos": "SF, PF",
        "fpts": 2821.25,
        "avg": 47.36,
        "last": 65.5
      },
      {
        "name": "Victor Wembanyama",
        "espn": "5104157",
        "status": null,
        "team_abbr": "SA",
        "pos": "C",
        "fpts": 4065,
        "avg": 79.17,
        "last": 70.5
      },
      {
        "name": "Jalen Duren",
        "espn": "4433621",
        "status": "OUT",
        "team_abbr": "DET",
        "pos": "C",
        "fpts": 2650.25,
        "avg": 34,
        "last": 0
      }
    ],
    "bench": [
      {
        "name": "LaMelo Ball",
        "espn": "4432816",
        "status": null,
        "team_abbr": "MIN",
        "pos": "PG",
        "fpts": 3232.75,
        "avg": 39.77,
        "last": 32.5
      },
      {
        "name": "Tyler Herro",
        "espn": "4395725",
        "status": null,
        "team_abbr": "MIL",
        "pos": "SG, PG",
        "fpts": 2766,
        "avg": 39.41,
        "last": 44.25
      },
      {
        "name": "Day'Ron Sharpe",
        "espn": "4432194",
        "status": null,
        "team_abbr": "BKN",
        "pos": "C",
        "fpts": 1552.25,
        "avg": 35.04,
        "last": 28
      },
      {
        "name": "Toumani Camara",
        "espn": "4431736",
        "status": null,
        "team_abbr": "POR",
        "pos": "PF, SF",
        "fpts": 1650.25,
        "avg": 29.36,
        "last": 23
      },
      {
        "name": "Cam Spencer",
        "espn": "4433083",
        "status": null,
        "team_abbr": "MEM",
        "pos": "SG, PG",
        "fpts": null,
        "avg": 37.64,
        "last": 34.75
      }
    ],
    "ir": [
      {
        "name": "Jalen Johnson",
        "espn": "4701230",
        "status": "OUT",
        "team_abbr": "ATL",
        "pos": "PF",
        "fpts": 3207,
        "avg": 45.64,
        "last": 0
      },
      {
        "name": "Paolo Banchero",
        "espn": "4432573",
        "status": "OUT",
        "team_abbr": "ORL",
        "pos": "PF, SF",
        "fpts": 2340.5,
        "avg": 54.63,
        "last": 0
      }
    ]
  },
  "pantyman": {
    "starters": [
      {
        "name": "Trae Young",
        "espn": "4277905",
        "status": null,
        "team_abbr": "WSH",
        "pos": "PG",
        "fpts": 3512.75,
        "avg": 41.65,
        "last": 61
      },
      {
        "name": "Donovan Mitchell",
        "espn": "3908809",
        "status": null,
        "team_abbr": "CLE",
        "pos": "SG, PG",
        "fpts": 3603,
        "avg": 51.15,
        "last": 45.5
      },
      {
        "name": "Miles Bridges",
        "espn": "4066383",
        "status": null,
        "team_abbr": "PHX",
        "pos": "SF, PF",
        "fpts": 2384.25,
        "avg": 36.68,
        "last": 42.25
      },
      {
        "name": "Paul George",
        "espn": "4251",
        "status": null,
        "team_abbr": "BOS",
        "pos": "SF, PF",
        "fpts": 2166.75,
        "avg": 39.99,
        "last": 68.5
      },
      {
        "name": "Nikola Jokic",
        "espn": "3112335",
        "status": null,
        "team_abbr": "DEN",
        "pos": "C",
        "fpts": 4739.25,
        "avg": 64.58,
        "last": 53
      },
      {
        "name": "Darius Acuff Jr.",
        "espn": "5142620",
        "status": null,
        "team_abbr": "SAC",
        "pos": "PG",
        "fpts": 2779.5,
        "avg": 44.43,
        "last": 21.25
      },
      {
        "name": "Kevin Durant",
        "espn": "3202",
        "status": null,
        "team_abbr": "HOU",
        "pos": "PF, SF",
        "fpts": 3356.5,
        "avg": 42.42,
        "last": 32.25
      },
      {
        "name": "Dyson Daniels",
        "espn": "4869342",
        "status": null,
        "team_abbr": "ATL",
        "pos": "SG, PG",
        "fpts": 2519.75,
        "avg": 44.2,
        "last": 81.75
      },
      {
        "name": "Walker Kessler",
        "espn": "4433136",
        "status": null,
        "team_abbr": "LAL",
        "pos": "C",
        "fpts": 2000.5,
        "avg": 44.13,
        "last": 49.75
      }
    ],
    "bench": [
      {
        "name": "Domantas Sabonis",
        "espn": "3155942",
        "status": null,
        "team_abbr": "SAC",
        "pos": "C, PF",
        "fpts": 2825.75,
        "avg": 40.7,
        "last": 9
      },
      {
        "name": "Jaden McDaniels",
        "espn": "4431671",
        "status": null,
        "team_abbr": "MIN",
        "pos": "SF, PF",
        "fpts": 2249.25,
        "avg": 42.67,
        "last": 42.75
      },
      {
        "name": "Moussa Diabate",
        "espn": "4433249",
        "status": null,
        "team_abbr": "CHA",
        "pos": "PF, C",
        "fpts": 1330,
        "avg": 35.67,
        "last": 36.5
      },
      {
        "name": "Dylan Harper",
        "espn": "5037871",
        "status": null,
        "team_abbr": "SA",
        "pos": "PG, SG",
        "fpts": 2392.75,
        "avg": 41.4,
        "last": 53.25
      },
      {
        "name": "Nickeil Alexander-Walker",
        "espn": "4278039",
        "status": null,
        "team_abbr": "ATL",
        "pos": "SG, PG",
        "fpts": 2905.75,
        "avg": 36.89,
        "last": 49.25
      }
    ],
    "ir": [
      {
        "name": "Kawhi Leonard",
        "espn": "6450",
        "status": "OUT",
        "team_abbr": "TOR",
        "pos": "SF, PF",
        "fpts": 1753.5,
        "avg": 42.38,
        "last": 0
      }
    ]
  }
};

window.NBA_FREE_AGENTS = [
  {
    "name": "Josh Giddey",
    "espn": "4871145",
    "status": null,
    "team_abbr": "CHI",
    "pos": "PG, SG",
    "fpts": 2938.5,
    "avg": 35.53,
    "last": 52
  },
  {
    "name": "Kyrie Irving",
    "espn": "6442",
    "status": "OUT",
    "team_abbr": "DAL",
    "pos": "PG",
    "fpts": 2823.5,
    "avg": 41.06,
    "last": 0
  },
  {
    "name": "Naz Reid",
    "espn": "4396971",
    "status": null,
    "team_abbr": "CHA",
    "pos": "C, PF",
    "fpts": 2529,
    "avg": 35.66,
    "last": 66
  },
  {
    "name": "Darius Garland",
    "espn": "4396907",
    "status": "OUT",
    "team_abbr": "LAC",
    "pos": "PG",
    "fpts": 3066,
    "avg": 37.38,
    "last": 0
  },
  {
    "name": "Ja Morant",
    "espn": "4279888",
    "status": null,
    "team_abbr": "POR",
    "pos": "PG",
    "fpts": 2476.25,
    "avg": 38.35,
    "last": 25
  },
  {
    "name": "Damian Lillard",
    "espn": "6606",
    "status": null,
    "team_abbr": "POR",
    "pos": "PG",
    "fpts": 2722.75,
    "avg": 37.96,
    "last": 50.5
  },
  {
    "name": "Brandon Miller",
    "espn": "4433287",
    "status": null,
    "team_abbr": "CHA",
    "pos": "SF, SG",
    "fpts": 2643,
    "avg": 35.31,
    "last": 36.75
  },
  {
    "name": "Ty Jerome",
    "espn": "4065733",
    "status": "OUT",
    "team_abbr": "MEM",
    "pos": "SG, PG",
    "fpts": 2570,
    "avg": 42.29,
    "last": 0
  },
  {
    "name": "Lauri Markkanen",
    "espn": "4066336",
    "status": null,
    "team_abbr": "UTAH",
    "pos": "PF, SF",
    "fpts": 2133.25,
    "avg": 36.62,
    "last": 59
  },
  {
    "name": "Trey Murphy III",
    "espn": "4397688",
    "status": null,
    "team_abbr": "BKN",
    "pos": "SF, SG",
    "fpts": 2576.75,
    "avg": 35.85,
    "last": 21.75
  },
  {
    "name": "Mikal Bridges",
    "espn": "3147657",
    "status": null,
    "team_abbr": "NY",
    "pos": "SF, SG",
    "fpts": 2802.75,
    "avg": 29.28,
    "last": 50.75
  },
  {
    "name": "Chet Holmgren",
    "espn": "4433255",
    "status": "OUT",
    "team_abbr": "OKC",
    "pos": "C, PF",
    "fpts": 1681.5,
    "avg": 40.17,
    "last": 0
  },
  {
    "name": "Alex Sarr",
    "espn": "5160992",
    "status": null,
    "team_abbr": "WSH",
    "pos": "C, PF",
    "fpts": 2294.25,
    "avg": 30.71,
    "last": 18.5
  },
  {
    "name": "Norman Powell",
    "espn": "2595516",
    "status": null,
    "team_abbr": "CHI",
    "pos": "SG, SF",
    "fpts": 2787.5,
    "avg": 34.42,
    "last": 24
  },
  {
    "name": "Kon Knueppel",
    "espn": "5061575",
    "status": "OUT",
    "team_abbr": "CHA",
    "pos": "SF, SG",
    "fpts": 2527,
    "avg": -0.75,
    "last": 0
  },
  {
    "name": "Fred VanVleet",
    "espn": "2991230",
    "status": null,
    "team_abbr": "HOU",
    "pos": "PG, SG",
    "fpts": 2308.25,
    "avg": 33.01,
    "last": 15.25
  },
  {
    "name": "Jeremiah Fears",
    "espn": "5144091",
    "status": null,
    "team_abbr": "NO",
    "pos": "SG, PG",
    "fpts": 2203.5,
    "avg": 33.74,
    "last": 25.75
  },
  {
    "name": "Rudy Gobert",
    "espn": "3032976",
    "status": null,
    "team_abbr": "MIN",
    "pos": "C",
    "fpts": 2016.25,
    "avg": 31.7,
    "last": 58
  },
  {
    "name": "Ace Bailey",
    "espn": "4873138",
    "status": null,
    "team_abbr": "UTAH",
    "pos": "SF, PF",
    "fpts": 1943,
    "avg": 33.99,
    "last": 42
  },
  {
    "name": "Brandon Ingram",
    "espn": "3913176",
    "status": null,
    "team_abbr": "LAC",
    "pos": "SF, PF",
    "fpts": 2774.25,
    "avg": 30.7,
    "last": 38
  },
  {
    "name": "Josh Hart",
    "espn": "3062679",
    "status": null,
    "team_abbr": "NY",
    "pos": "SF, SG",
    "fpts": 2011.25,
    "avg": 28.31,
    "last": 27
  },
  {
    "name": "Dejounte Murray",
    "espn": "3907497",
    "status": null,
    "team_abbr": "PHX",
    "pos": "SG, PG",
    "fpts": 2323.25,
    "avg": 27.49,
    "last": 58
  },
  {
    "name": "Darryn Peterson",
    "espn": "5041955",
    "status": "OUT",
    "team_abbr": "UTAH",
    "pos": "SG, PG",
    "fpts": 2632.75,
    "avg": 34.35,
    "last": 0
  },
  {
    "name": "Payton Pritchard",
    "espn": "4066354",
    "status": null,
    "team_abbr": "BOS",
    "pos": "PG, SG",
    "fpts": 2356.75,
    "avg": 30.19,
    "last": 59
  },
  {
    "name": "Anthony Black",
    "espn": "4712849",
    "status": null,
    "team_abbr": "ORL",
    "pos": "PG, SG",
    "fpts": 2009.5,
    "avg": 34.95,
    "last": 9.5
  },
  {
    "name": "Andrew Nembhard",
    "espn": "4395712",
    "status": null,
    "team_abbr": "IND",
    "pos": "PG, SG",
    "fpts": 2094.75,
    "avg": 30.63,
    "last": 28.75
  },
  {
    "name": "Coby White",
    "espn": "4395651",
    "status": "OUT",
    "team_abbr": "CHA",
    "pos": "PG, SG",
    "fpts": 2541.25,
    "avg": 32.6,
    "last": 0
  },
  {
    "name": "Derik Queen",
    "espn": "4869780",
    "status": null,
    "team_abbr": "NO",
    "pos": "C, PF",
    "fpts": 2122.75,
    "avg": 28.97,
    "last": 21.25
  },
  {
    "name": "Jalen Green",
    "espn": "4437244",
    "status": null,
    "team_abbr": "NO",
    "pos": "SG, SF",
    "fpts": 2048.75,
    "avg": 26.94,
    "last": 21.75
  },
  {
    "name": "Jaren Jackson Jr.",
    "espn": "4277961",
    "status": null,
    "team_abbr": "UTAH",
    "pos": "C, PF",
    "fpts": 1686.5,
    "avg": 26.75,
    "last": 29.75
  },
  {
    "name": "Isaiah Hartenstein",
    "espn": "4222252",
    "status": null,
    "team_abbr": "OKC",
    "pos": "C",
    "fpts": 1601.25,
    "avg": 33.83,
    "last": 52.75
  },
  {
    "name": "CJ McCollum",
    "espn": "2490149",
    "status": null,
    "team_abbr": "ATL",
    "pos": "SG, PG",
    "fpts": 2244.5,
    "avg": 29.9,
    "last": 1.25
  },
  {
    "name": "Jared McCain",
    "espn": "4683778",
    "status": null,
    "team_abbr": "OKC",
    "pos": "SG, PG",
    "fpts": 1726.75,
    "avg": 29.4,
    "last": 20.5
  },
  {
    "name": "Ryan Rollins",
    "espn": "4591725",
    "status": "DTD",
    "team_abbr": "MIL",
    "pos": "SG, PG",
    "fpts": 2253.25,
    "avg": 29.52,
    "last": 0
  },
  {
    "name": "Daniel Gafford",
    "espn": "4278049",
    "status": null,
    "team_abbr": "DAL",
    "pos": "C",
    "fpts": 1841.5,
    "avg": 33.1,
    "last": 9.5
  },
  {
    "name": "Aday Mara",
    "espn": "5174983",
    "status": null,
    "team_abbr": "OKC",
    "pos": "C",
    "fpts": null,
    "avg": 36,
    "last": 43.5
  },
  {
    "name": "Jrue Holiday",
    "espn": "3995",
    "status": null,
    "team_abbr": "POR",
    "pos": "PG, SG",
    "fpts": 1866.75,
    "avg": 34.1,
    "last": 47.5
  },
  {
    "name": "Christian Braun",
    "espn": "4431767",
    "status": null,
    "team_abbr": "DEN",
    "pos": "SG, SF",
    "fpts": 1497.75,
    "avg": 31.57,
    "last": 44.5
  },
  {
    "name": "Reed Sheppard",
    "espn": "4711272",
    "status": null,
    "team_abbr": "HOU",
    "pos": "SG, PG",
    "fpts": 2326,
    "avg": 22.02,
    "last": 51.5
  },
  {
    "name": "Jalen Suggs",
    "espn": "4432165",
    "status": null,
    "team_abbr": "ORL",
    "pos": "PG, SG",
    "fpts": 1705.5,
    "avg": 31.23,
    "last": 23.75
  },
  {
    "name": "Tobias Harris",
    "espn": "6440",
    "status": null,
    "team_abbr": "SA",
    "pos": "PF, SF",
    "fpts": 2093.25,
    "avg": 27.31,
    "last": 24.25
  },
  {
    "name": "Jaime Jaquez Jr.",
    "espn": "4432848",
    "status": "OUT",
    "team_abbr": "MIL",
    "pos": "SF, SG",
    "fpts": 2123.5,
    "avg": 30.4,
    "last": 0
  },
  {
    "name": "Daniss Jenkins",
    "espn": "5107199",
    "status": null,
    "team_abbr": "DET",
    "pos": "PG",
    "fpts": null,
    "avg": 32.55,
    "last": 17.25
  },
  {
    "name": "DeMar DeRozan",
    "espn": "3978",
    "status": null,
    "team_abbr": "FA",
    "pos": "SF, PF",
    "fpts": 2588,
    "avg": 18.93,
    "last": 0
  },
  {
    "name": "Jakob Poeltl",
    "espn": "3134908",
    "status": null,
    "team_abbr": "TOR",
    "pos": "C",
    "fpts": 1886.5,
    "avg": 31.26,
    "last": 56.25
  },
  {
    "name": "Julian Champagnie",
    "espn": "4592479",
    "status": null,
    "team_abbr": "SA",
    "pos": "SF, PF",
    "fpts": 1722.75,
    "avg": 25.59,
    "last": 26
  },
  {
    "name": "Saddiq Bey",
    "espn": "4397136",
    "status": "OUT",
    "team_abbr": "NO",
    "pos": "SF, PF",
    "fpts": 1838.75,
    "avg": 30.93,
    "last": 33.25
  },
  {
    "name": "Nic Claxton",
    "espn": "4278067",
    "status": null,
    "team_abbr": "CHI",
    "pos": "C",
    "fpts": 1934.5,
    "avg": 25.9,
    "last": 34.75
  },
  {
    "name": "Zach Edey",
    "espn": "4600663",
    "status": null,
    "team_abbr": "MEM",
    "pos": "C",
    "fpts": 1722,
    "avg": 25.53,
    "last": 20.25
  },
  {
    "name": "Quentin Grimes",
    "espn": "4397014",
    "status": null,
    "team_abbr": "LAL",
    "pos": "SG, SF",
    "fpts": 2101.5,
    "avg": 26.91,
    "last": 44.25
  },
  {
    "name": "Andrew Wiggins",
    "espn": "3059319",
    "status": null,
    "team_abbr": "MIA",
    "pos": "SF, PF",
    "fpts": 2171,
    "avg": 18.44,
    "last": 1.5
  },
  {
    "name": "Klay Thompson",
    "espn": "6475",
    "status": null,
    "team_abbr": "MIA",
    "pos": "SG, SF",
    "fpts": 1418.25,
    "avg": 27.64,
    "last": 31.75
  },
  {
    "name": "Collin Gillespie",
    "espn": "4278585",
    "status": null,
    "team_abbr": "PHX",
    "pos": "PG",
    "fpts": 2024,
    "avg": 27.45,
    "last": 20
  },
  {
    "name": "Neemias Queta",
    "espn": "4397424",
    "status": null,
    "team_abbr": "BOS",
    "pos": "C",
    "fpts": 1706.5,
    "avg": 31.51,
    "last": 41.5
  },
  {
    "name": "Peyton Watson",
    "espn": "4576087",
    "status": null,
    "team_abbr": "CLE",
    "pos": "SF, PF",
    "fpts": 2080,
    "avg": 27.52,
    "last": 36.25
  },
  {
    "name": "Nikola Vucevic",
    "espn": "6478",
    "status": null,
    "team_abbr": "ORL",
    "pos": "C",
    "fpts": 1969.5,
    "avg": 16.34,
    "last": 33.5
  },
  {
    "name": "Kevin Porter Jr.",
    "espn": "4397140",
    "status": null,
    "team_abbr": "ORL",
    "pos": "SG, PG",
    "fpts": 1555.75,
    "avg": 23.94,
    "last": 33
  },
  {
    "name": "Jalen Williams",
    "espn": "4593803",
    "status": "OUT",
    "team_abbr": "OKC",
    "pos": "PF, SF",
    "fpts": 655,
    "avg": 29,
    "last": 0
  },
  {
    "name": "Duncan Robinson",
    "espn": "3157465",
    "status": null,
    "team_abbr": "DET",
    "pos": "SF, SG",
    "fpts": 1701.5,
    "avg": 29.27,
    "last": 21.25
  },
  {
    "name": "Myles Turner",
    "espn": "3133628",
    "status": "OUT",
    "team_abbr": "MIL",
    "pos": "C",
    "fpts": 1529.5,
    "avg": 27.38,
    "last": 0
  },
  {
    "name": "Jimmy Butler III",
    "espn": "6430",
    "status": "OUT",
    "team_abbr": "GS",
    "pos": "SF, SG",
    "fpts": 1731.5,
    "avg": null,
    "last": 0
  },
  {
    "name": "Dillon Brooks",
    "espn": "3155526",
    "status": "OUT",
    "team_abbr": "PHX",
    "pos": "SF, SG",
    "fpts": 2014.25,
    "avg": 30.64,
    "last": 0
  },
  {
    "name": "Kristaps Porzingis",
    "espn": "3102531",
    "status": "OUT",
    "team_abbr": "WSH",
    "pos": "C, PF",
    "fpts": 1265.75,
    "avg": null,
    "last": 0
  },
  {
    "name": "Tari Eason",
    "espn": "4433192",
    "status": "DTD",
    "team_abbr": "HOU",
    "pos": "SF, PF",
    "fpts": 1337.75,
    "avg": 29.92,
    "last": 0
  },
  {
    "name": "Paul Reed",
    "espn": "4278562",
    "status": null,
    "team_abbr": "DET",
    "pos": "C, PF",
    "fpts": 1204.25,
    "avg": 33.01,
    "last": 54
  },
  {
    "name": "Keegan Murray",
    "espn": "4594327",
    "status": "OUT",
    "team_abbr": "SAC",
    "pos": "PF, SF",
    "fpts": 1820,
    "avg": 23.97,
    "last": 0
  },
  {
    "name": "Jusuf Nurkic",
    "espn": "3102530",
    "status": "OUT",
    "team_abbr": "UTAH",
    "pos": "C",
    "fpts": 1499,
    "avg": 31.15,
    "last": 0
  },
  {
    "name": "Egor Demin",
    "espn": "5175643",
    "status": null,
    "team_abbr": "BKN",
    "pos": "PG, SG",
    "fpts": 2130,
    "avg": 20.28,
    "last": 13
  },
  {
    "name": "Ajay Mitchell",
    "espn": "4900671",
    "status": "OUT",
    "team_abbr": "OKC",
    "pos": "PG, SG",
    "fpts": 2463.5,
    "avg": 36.4,
    "last": 0
  },
  {
    "name": "P.J. Washington",
    "espn": "4278078",
    "status": "OUT",
    "team_abbr": "DAL",
    "pos": "PF, SF",
    "fpts": 1583.25,
    "avg": 30.73,
    "last": 0
  },
  {
    "name": "Brayden Burries",
    "espn": "5082206",
    "status": null,
    "team_abbr": "MIL",
    "pos": "SG",
    "fpts": 1766.5,
    "avg": 29.91,
    "last": 58.25
  },
  {
    "name": "Rui Hachimura",
    "espn": "4066648",
    "status": "OUT",
    "team_abbr": "DEN",
    "pos": "PF, SF",
    "fpts": 1743.75,
    "avg": 29.48,
    "last": 0
  },
  {
    "name": "Isaiah Joe",
    "espn": "4395702",
    "status": null,
    "team_abbr": "DET",
    "pos": "SG",
    "fpts": 1486.25,
    "avg": 31.18,
    "last": 35.5
  },
  {
    "name": "Mikel Brown Jr.",
    "espn": "5101761",
    "status": null,
    "team_abbr": "BKN",
    "pos": "PG",
    "fpts": 2079.75,
    "avg": 27.03,
    "last": 12.5
  },
  {
    "name": "Grayson Allen",
    "espn": "3135045",
    "status": null,
    "team_abbr": "CHA",
    "pos": "SG, PG",
    "fpts": 1748.75,
    "avg": 29.98,
    "last": 27
  },
  {
    "name": "Kelly Oubre Jr.",
    "espn": "3133603",
    "status": null,
    "team_abbr": "IND",
    "pos": "SF, SG",
    "fpts": 1541.25,
    "avg": 29.31,
    "last": 44.5
  },
  {
    "name": "Draymond Green",
    "espn": "6589",
    "status": "DTD",
    "team_abbr": "WSH",
    "pos": "PF, C",
    "fpts": 1604.25,
    "avg": 21.1,
    "last": 0
  },
  {
    "name": "Tre Jones",
    "espn": "4395626",
    "status": null,
    "team_abbr": "CHI",
    "pos": "PG",
    "fpts": 1877.75,
    "avg": 30.8,
    "last": 26.75
  },
  {
    "name": "Kingston Flemings",
    "espn": "5149077",
    "status": null,
    "team_abbr": "ATL",
    "pos": "SG, PG",
    "fpts": 1761.75,
    "avg": 25.46,
    "last": 51.5
  },
  {
    "name": "Collin Sexton",
    "espn": "4277811",
    "status": null,
    "team_abbr": "LAL",
    "pos": "SG, PG",
    "fpts": 2272.75,
    "avg": 19.13,
    "last": 21.5
  },
  {
    "name": "Kris Dunn",
    "espn": "2991139",
    "status": null,
    "team_abbr": "DEN",
    "pos": "PG, SG",
    "fpts": 1249.5,
    "avg": 25.06,
    "last": 27.75
  },
  {
    "name": "Aaron Nesmith",
    "espn": "4396909",
    "status": null,
    "team_abbr": "IND",
    "pos": "SF, SG",
    "fpts": 1582.25,
    "avg": 27.12,
    "last": 42.75
  },
  {
    "name": "Donte DiVincenzo",
    "espn": "3934673",
    "status": null,
    "team_abbr": "MIN",
    "pos": "SG, PG",
    "fpts": 89.75,
    "avg": 27.63,
    "last": 27.75
  },
  {
    "name": "Bones Hyland",
    "espn": "4592492",
    "status": "OUT",
    "team_abbr": "MIN",
    "pos": "PG",
    "fpts": 1109.5,
    "avg": 28.55,
    "last": 0
  },
  {
    "name": "Alex Caruso",
    "espn": "2991350",
    "status": null,
    "team_abbr": "OKC",
    "pos": "SG, PG",
    "fpts": 1585.25,
    "avg": 26.32,
    "last": 49.5
  },
  {
    "name": "Tristan da Silva",
    "espn": "4702382",
    "status": null,
    "team_abbr": "ORL",
    "pos": "SF, PF",
    "fpts": 1272.25,
    "avg": 27.16,
    "last": 16.75
  },
  {
    "name": "De'Andre Hunter",
    "espn": "4065732",
    "status": null,
    "team_abbr": "SAC",
    "pos": "SF, PF",
    "fpts": 1624.25,
    "avg": 26.27,
    "last": -1.75
  },
  {
    "name": "Cameron Johnson",
    "espn": "3138196",
    "status": null,
    "team_abbr": "DEN",
    "pos": "SF, PF",
    "fpts": 1796,
    "avg": 26.15,
    "last": -11.25
  },
  {
    "name": "Jordan Poole",
    "espn": "4277956",
    "status": null,
    "team_abbr": "BKN",
    "pos": "SG, PG",
    "fpts": 1579.75,
    "avg": 19.72,
    "last": 28.5
  },
  {
    "name": "Oso Ighodaro",
    "espn": "4601023",
    "status": null,
    "team_abbr": "PHX",
    "pos": "PF",
    "fpts": 1777.75,
    "avg": 19.98,
    "last": 8.75
  },
  {
    "name": "Precious Achiuwa",
    "espn": "4431679",
    "status": null,
    "team_abbr": "SAC",
    "pos": "PF, C",
    "fpts": 1499.75,
    "avg": 25.88,
    "last": 20.25
  },
  {
    "name": "Jaxson Hayes",
    "espn": "4397077",
    "status": null,
    "team_abbr": "UTAH",
    "pos": "C",
    "fpts": 994.25,
    "avg": 29.16,
    "last": 42
  },
  {
    "name": "Anfernee Simons",
    "espn": "4351851",
    "status": null,
    "team_abbr": "PHI",
    "pos": "SG, PG",
    "fpts": 1680.5,
    "avg": 17.2,
    "last": 16.75
  },
  {
    "name": "Mitchell Robinson",
    "espn": "4351852",
    "status": null,
    "team_abbr": "BOS",
    "pos": "C",
    "fpts": 1375.25,
    "avg": 21.43,
    "last": 23.75
  },
  {
    "name": "Kyle Kuzma",
    "espn": "3134907",
    "status": "DTD",
    "team_abbr": "MIL",
    "pos": "PF, SF",
    "fpts": 1580.5,
    "avg": 27.76,
    "last": 0
  },
  {
    "name": "Kevin Huerter",
    "espn": "4066372",
    "status": null,
    "team_abbr": "DET",
    "pos": "SG, SF",
    "fpts": 1551.75,
    "avg": 25.99,
    "last": 54.5
  },
  {
    "name": "Derrick Jones Jr.",
    "espn": "3936099",
    "status": "DTD",
    "team_abbr": "DEN",
    "pos": "SF, PF",
    "fpts": 1299.25,
    "avg": 27.48,
    "last": 7
  },
  {
    "name": "Malik Monk",
    "espn": "4066262",
    "status": null,
    "team_abbr": "SAC",
    "pos": "SG, PG",
    "fpts": 2013.75,
    "avg": 16.43,
    "last": 29.25
  },
  {
    "name": "Dennis Schroder",
    "espn": "3032979",
    "status": null,
    "team_abbr": "CHA",
    "pos": "PG",
    "fpts": 1732.25,
    "avg": 20.98,
    "last": 30.5
  },
  {
    "name": "Scoot Henderson",
    "espn": "4683678",
    "status": null,
    "team_abbr": "POR",
    "pos": "PG, SG",
    "fpts": 1784,
    "avg": 18.38,
    "last": 0.5
  }
];
