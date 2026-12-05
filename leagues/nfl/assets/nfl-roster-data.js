/* ============================================================
   NFL ROSTERS & FREE AGENTS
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
window.LEAGUE_TEAMS = [
  {
    "slug": "mugiwaras",
    "name": "Mugiwaras De Caimito",
    "crest": "images/mugiwaras.png",
    "initials": "MDC"
  },
  {
    "slug": "peters",
    "name": "Peter's Perfect Team",
    "crest": "images/peters.png",
    "initials": "PPT"
  },
  {
    "slug": "sierra",
    "name": "Sierra Linda Cameltoes",
    "crest": "images/sierra.png",
    "initials": "SLC"
  },
  {
    "slug": "puntos",
    "name": "Los Puntos de Piña",
    "crest": "images/puntos.png",
    "initials": "LPP",
    "shape": "circle"
  },
  {
    "slug": "hobbit",
    "name": "Hobbit",
    "crest": "images/hobbit.png",
    "initials": "HOB"
  }
];

window.STARTER_SLOTS = ["QB","RB","RB","WR","WR","WR","TE","FLEX","FLEX","OP","D/ST","K"];

window.LEAGUE_ROSTERS = {
  "mugiwaras": {
    "starters": [
      {
        "name": "Joe Burrow",
        "espn": "3915511",
        "status": "Q",
        "team_abbr": "CIN",
        "pos": "QB",
        "fpts": 128.67,
        "avg": 24.67,
        "last": 19.14
      },
      {
        "name": "Jahmyr Gibbs",
        "espn": "4429795",
        "status": null,
        "team_abbr": "DET",
        "pos": "RB",
        "fpts": 147.99,
        "avg": 27.67,
        "last": 45.7
      },
      {
        "name": "Blake Corum",
        "espn": "4429096",
        "status": null,
        "team_abbr": "LAR",
        "pos": "RB",
        "fpts": 84.3,
        "avg": 12.38,
        "last": 12
      },
      {
        "name": "CeeDee Lamb",
        "espn": "4241389",
        "status": null,
        "team_abbr": "DAL",
        "pos": "WR",
        "fpts": 87.81,
        "avg": 18.76,
        "last": 16.9
      },
      {
        "name": "Justin Jefferson",
        "espn": "4262921",
        "status": null,
        "team_abbr": "MIN",
        "pos": "WR",
        "fpts": 88.95,
        "avg": 11.32,
        "last": 11.4
      },
      {
        "name": "DJ Moore",
        "espn": "3915416",
        "status": null,
        "team_abbr": "BUF",
        "pos": "WR",
        "fpts": 66.02,
        "avg": 9.89,
        "last": 2.5
      },
      {
        "name": "Trey McBride",
        "espn": "4361307",
        "status": null,
        "team_abbr": "ARI",
        "pos": "TE",
        "fpts": 60.33,
        "avg": 13.21,
        "last": 15.7
      },
      {
        "name": "James Cook III",
        "espn": "4379399",
        "status": null,
        "team_abbr": "BUF",
        "pos": "RB",
        "fpts": 102.45,
        "avg": 18.12,
        "last": 19
      },
      {
        "name": "D'Andre Swift",
        "espn": "4259545",
        "status": null,
        "team_abbr": "CHI",
        "pos": "RB",
        "fpts": 83.25,
        "avg": 16.22,
        "last": 25.7
      },
      {
        "name": "Trevor Lawrence",
        "espn": "4360310",
        "status": null,
        "team_abbr": "JAX",
        "pos": "QB",
        "fpts": 113.81,
        "avg": 18.47,
        "last": 16.42
      },
      {
        "name": "Rams",
        "status": null,
        "team_abbr": "LAR",
        "pos": "D/ST",
        "fpts": 43.58,
        "avg": 6.67,
        "last": 4
      },
      {
        "name": "Brandon Aubrey",
        "espn": "3953687",
        "status": null,
        "team_abbr": "DAL",
        "pos": "K",
        "fpts": 51.36,
        "avg": 9.25,
        "last": 9
      }
    ],
    "bench": [
      {
        "name": "Parker Washington",
        "espn": "4432620",
        "status": "OUT",
        "team_abbr": "JAX",
        "pos": "WR",
        "fpts": 67.96,
        "avg": 13.41,
        "last": 0
      },
      {
        "name": "Aaron Jones Sr.",
        "espn": "3042519",
        "status": null,
        "team_abbr": "MIN",
        "pos": "RB",
        "fpts": 56.89,
        "avg": 10.02,
        "last": 12.5
      },
      {
        "name": "Michael Wilson",
        "espn": "4360761",
        "status": "IR",
        "team_abbr": "ARI",
        "pos": "WR",
        "fpts": 0,
        "avg": 10.58,
        "last": 0
      },
      {
        "name": "Germie Bernard",
        "espn": "4685261",
        "status": null,
        "team_abbr": "PIT",
        "pos": "WR",
        "fpts": 35.46,
        "avg": 5.92,
        "last": 6.3
      },
      {
        "name": "Jordan Love",
        "espn": "4036378",
        "status": null,
        "team_abbr": "GB",
        "pos": "QB",
        "fpts": 96.68,
        "avg": 18.59,
        "last": 8.62
      },
      {
        "name": "Chiefs",
        "status": null,
        "team_abbr": "KC",
        "pos": "D/ST",
        "fpts": 41.68,
        "avg": 7.17,
        "last": 8
      }
    ],
    "ir": [
      {
        "name": "Puka Nacua",
        "espn": "4426515",
        "status": "IR",
        "team_abbr": "LAR",
        "pos": "WR",
        "fpts": 0,
        "avg": 19.8,
        "last": 0
      }
    ]
  },
  "peters": {
    "starters": [
      {
        "name": "Jared Goff",
        "espn": "3046779",
        "status": null,
        "team_abbr": "DET",
        "pos": "QB",
        "fpts": 105.92,
        "avg": 18.54,
        "last": 15.82
      },
      {
        "name": "Kenneth Walker III",
        "espn": "4567048",
        "status": null,
        "team_abbr": "KC",
        "pos": "RB",
        "fpts": 126.38,
        "avg": 22.32,
        "last": 17.5
      },
      {
        "name": "Bucky Irving",
        "espn": "4596448",
        "status": null,
        "team_abbr": "TB",
        "pos": "RB",
        "fpts": 109.92,
        "avg": 17.66,
        "last": 28.7
      },
      {
        "name": "Ja'Marr Chase",
        "espn": "4362628",
        "status": null,
        "team_abbr": "CIN",
        "pos": "WR",
        "fpts": 108.8,
        "avg": 15.4,
        "last": 2
      },
      {
        "name": "Mike Evans",
        "espn": "16737",
        "status": "Q",
        "team_abbr": "SF",
        "pos": "WR",
        "fpts": 74.27,
        "avg": 12.54,
        "last": 4.9
      },
      {
        "name": "DK Metcalf",
        "espn": "4047650",
        "status": null,
        "team_abbr": "PIT",
        "pos": "WR",
        "fpts": 55.66,
        "avg": 7.96,
        "last": 11.1
      },
      {
        "name": "George Kittle",
        "espn": "3040151",
        "status": null,
        "team_abbr": "SF",
        "pos": "TE",
        "fpts": 69.5,
        "avg": 12.28,
        "last": 12.5
      },
      {
        "name": "Harold Fannin Jr.",
        "espn": "5083076",
        "status": null,
        "team_abbr": "CLE",
        "pos": "TE",
        "fpts": 48.83,
        "avg": 9.48,
        "last": 7.9
      },
      {
        "name": "Tony Pollard",
        "espn": "3916148",
        "status": null,
        "team_abbr": "TEN",
        "pos": "RB",
        "fpts": 94.3,
        "avg": 13.83,
        "last": 11.7
      },
      {
        "name": "Dak Prescott",
        "espn": "2577417",
        "status": null,
        "team_abbr": "DAL",
        "pos": "QB",
        "fpts": 93.16,
        "avg": 21.94,
        "last": 25.54
      },
      {
        "name": "Seahawks",
        "status": null,
        "team_abbr": "SEA",
        "pos": "D/ST",
        "fpts": 42.75,
        "avg": 8.36,
        "last": 3
      },
      {
        "name": "Jason Myers",
        "espn": "2473037",
        "status": null,
        "team_abbr": "SEA",
        "pos": "K",
        "fpts": 43.95,
        "avg": 7.55,
        "last": 6
      }
    ],
    "bench": [
      {
        "name": "Patrick Mahomes",
        "espn": "3139477",
        "status": null,
        "team_abbr": "KC",
        "pos": "QB",
        "fpts": 109.49,
        "avg": 18.56,
        "last": 13.2
      },
      {
        "name": "Derrick Henry",
        "espn": "3043078",
        "status": "BYE",
        "team_abbr": "BAL",
        "pos": "RB",
        "fpts": 67.13,
        "avg": 14.92,
        "last": 9.1
      },
      {
        "name": "Rashee Rice",
        "espn": "4428331",
        "status": null,
        "team_abbr": "KC",
        "pos": "WR",
        "fpts": 53.49,
        "avg": 8.28,
        "last": 7.2
      },
      {
        "name": "Ravens",
        "status": "BYE",
        "team_abbr": "BAL",
        "pos": "D/ST",
        "fpts": 30.17,
        "avg": 4.42,
        "last": 7
      },
      {
        "name": "Breece Hall",
        "espn": "4427366",
        "status": "BYE",
        "team_abbr": "NYJ",
        "pos": "RB",
        "fpts": 57.81,
        "avg": 11.47,
        "last": 2.3
      },
      {
        "name": "Denzel Boston",
        "espn": "4832800",
        "status": "Q",
        "team_abbr": "CLE",
        "pos": "WR",
        "fpts": 47.46,
        "avg": 8.88,
        "last": 0
      }
    ],
    "ir": []
  },
  "sierra": {
    "starters": [
      {
        "name": "Bo Nix",
        "espn": "4426338",
        "status": null,
        "team_abbr": "DEN",
        "pos": "QB",
        "fpts": 94.37,
        "avg": 13.07,
        "last": 1.46
      },
      {
        "name": "Chase Brown",
        "espn": "4362238",
        "status": null,
        "team_abbr": "CIN",
        "pos": "RB",
        "fpts": 68.11,
        "avg": 10.53,
        "last": 3.5
      },
      {
        "name": "Jonah Coleman",
        "espn": "4702555",
        "status": null,
        "team_abbr": "DEN",
        "pos": "RB",
        "fpts": 90.39,
        "avg": 14.36,
        "last": 11.2
      },
      {
        "name": "Jaxon Smith-Njigba",
        "espn": "4430878",
        "status": null,
        "team_abbr": "SEA",
        "pos": "WR",
        "fpts": 107.07,
        "avg": 22.45,
        "last": 23.3
      },
      {
        "name": "Drake London",
        "espn": "4426502",
        "status": null,
        "team_abbr": "ATL",
        "pos": "WR",
        "fpts": 71.6,
        "avg": 11.57,
        "last": 13.8
      },
      {
        "name": "Malik Nabers",
        "espn": "4595348",
        "status": "Q",
        "team_abbr": "NYG",
        "pos": "WR",
        "fpts": 65.41,
        "avg": 12.08,
        "last": 9.7
      },
      {
        "name": "T.J. Hockenson",
        "espn": "4036133",
        "status": null,
        "team_abbr": "MIN",
        "pos": "TE",
        "fpts": 56.31,
        "avg": 9.26,
        "last": 15.8
      },
      {
        "name": "Chuba Hubbard",
        "espn": "4241416",
        "status": null,
        "team_abbr": "CAR",
        "pos": "RB",
        "fpts": 112.92,
        "avg": 21.21,
        "last": 42
      },
      {
        "name": "Jaylen Warren",
        "espn": "4569987",
        "status": null,
        "team_abbr": "PIT",
        "pos": "RB",
        "fpts": 80.39,
        "avg": 13.08,
        "last": 5.1
      },
      {
        "name": "C.J. Stroud",
        "espn": "4432577",
        "status": null,
        "team_abbr": "HOU",
        "pos": "QB",
        "fpts": 117.03,
        "avg": 20.86,
        "last": 24.54
      },
      {
        "name": "49ers",
        "status": null,
        "team_abbr": "SF",
        "pos": "D/ST",
        "fpts": 43.4,
        "avg": 8.82,
        "last": 16
      },
      {
        "name": "Ka'imi Fairbairn",
        "espn": "2971573",
        "status": null,
        "team_abbr": "HOU",
        "pos": "K",
        "fpts": 63.52,
        "avg": 11.09,
        "last": 17
      }
    ],
    "bench": [
      {
        "name": "Vikings",
        "status": null,
        "team_abbr": "MIN",
        "pos": "D/ST",
        "fpts": 36.32,
        "avg": 11.18,
        "last": 17
      },
      {
        "name": "Tee Higgins",
        "espn": "4239993",
        "status": "Q",
        "team_abbr": "CIN",
        "pos": "WR",
        "fpts": 70.06,
        "avg": 15.62,
        "last": 0
      },
      {
        "name": "Jalen Coker",
        "espn": "4695883",
        "status": null,
        "team_abbr": "CAR",
        "pos": "WR",
        "fpts": 59.11,
        "avg": 10.27,
        "last": 25.2
      },
      {
        "name": "Ashton Jeanty",
        "espn": "4890973",
        "status": "BYE",
        "team_abbr": "LV",
        "pos": "RB",
        "fpts": 71,
        "avg": 13.7,
        "last": 12.3
      },
      {
        "name": "Fernando Mendoza",
        "espn": "4837248",
        "status": "BYE",
        "team_abbr": "LV",
        "pos": "QB",
        "fpts": 87.46,
        "avg": 8.5,
        "last": 11.96
      },
      {
        "name": "Isaiah Likely",
        "espn": "4361050",
        "status": null,
        "team_abbr": "NYG",
        "pos": "TE",
        "fpts": 51.83,
        "avg": 12.41,
        "last": 3.5
      }
    ],
    "ir": []
  },
  "puntos": {
    "starters": [
      {
        "name": "Brock Purdy",
        "espn": "4361741",
        "status": "Q",
        "team_abbr": "SF",
        "pos": "QB",
        "fpts": 125.24,
        "avg": 22.52,
        "last": 0
      },
      {
        "name": "Bijan Robinson",
        "espn": "4430807",
        "status": null,
        "team_abbr": "ATL",
        "pos": "RB",
        "fpts": 113.75,
        "avg": 18.68,
        "last": 25.3
      },
      {
        "name": "Rhamondre Stevenson",
        "espn": "4569173",
        "status": null,
        "team_abbr": "NE",
        "pos": "RB",
        "fpts": 81,
        "avg": 12.88,
        "last": 40
      },
      {
        "name": "Christian Watson",
        "espn": "4248528",
        "status": "Q",
        "team_abbr": "GB",
        "pos": "WR",
        "fpts": 71.91,
        "avg": 15.65,
        "last": 14.5
      },
      {
        "name": "Matthew Golden",
        "espn": "4701936",
        "status": "Q",
        "team_abbr": "GB",
        "pos": "WR",
        "fpts": 80.62,
        "avg": 13.75,
        "last": 4.4
      },
      {
        "name": "Stefon Diggs",
        "espn": "2976212",
        "status": null,
        "team_abbr": "WSH",
        "pos": "WR",
        "fpts": 58.15,
        "avg": 10.92,
        "last": 10.1
      },
      {
        "name": "Sam LaPorta",
        "espn": "4430027",
        "status": null,
        "team_abbr": "DET",
        "pos": "TE",
        "fpts": 52.23,
        "avg": 8.89,
        "last": 12.4
      },
      {
        "name": "Jameson Williams",
        "espn": "4426388",
        "status": null,
        "team_abbr": "DET",
        "pos": "WR",
        "fpts": 62.93,
        "avg": 11.55,
        "last": 11
      },
      {
        "name": "DeVonta Smith",
        "espn": "4241478",
        "status": "Q",
        "team_abbr": "PHI",
        "pos": "WR",
        "fpts": 78.06,
        "avg": 16.68,
        "last": 37.5
      },
      {
        "name": "Caleb Williams",
        "espn": "4431611",
        "status": null,
        "team_abbr": "CHI",
        "pos": "QB",
        "fpts": 97.5,
        "avg": 18.75,
        "last": 25.3
      },
      {
        "name": "Steelers",
        "status": null,
        "team_abbr": "PIT",
        "pos": "D/ST",
        "fpts": 42.44,
        "avg": 9,
        "last": 26
      },
      {
        "name": "Cam Little",
        "espn": "4686361",
        "status": null,
        "team_abbr": "JAX",
        "pos": "K",
        "fpts": 70.35,
        "avg": 11.45,
        "last": 15
      }
    ],
    "bench": [
      {
        "name": "Kyren Williams",
        "espn": "4430737",
        "status": null,
        "team_abbr": "LAR",
        "pos": "RB",
        "fpts": 85.38,
        "avg": 13.48,
        "last": 2
      },
      {
        "name": "Travis Kelce",
        "espn": "15847",
        "status": null,
        "team_abbr": "KC",
        "pos": "TE",
        "fpts": 58.16,
        "avg": 10.27,
        "last": 4.9
      },
      {
        "name": "Zay Flowers",
        "espn": "4429615",
        "status": "BYE",
        "team_abbr": "BAL",
        "pos": "WR",
        "fpts": 54.87,
        "avg": 13.3,
        "last": 19.5
      },
      {
        "name": "Bhayshul Tuten",
        "espn": "4882093",
        "status": "OUT",
        "team_abbr": "JAX",
        "pos": "RB",
        "fpts": 75.46,
        "avg": 14.53,
        "last": 0
      },
      {
        "name": "Kirk Cousins",
        "espn": "14880",
        "status": null,
        "team_abbr": "MIN",
        "pos": "QB",
        "fpts": 89.87,
        "avg": 17.03,
        "last": 9.24
      },
      {
        "name": "Isiah Pacheco",
        "espn": "4361529",
        "status": "IR",
        "team_abbr": "DET",
        "pos": "RB",
        "fpts": 25.95,
        "avg": null,
        "last": 0
      }
    ],
    "ir": [
      {
        "name": "Davante Adams",
        "espn": "16800",
        "status": "IR",
        "team_abbr": "LAR",
        "pos": "WR",
        "fpts": 62.21,
        "avg": 14.5,
        "last": 0
      }
    ]
  },
  "hobbit": {
    "starters": [
      {
        "name": "Jayden Daniels",
        "espn": "4426348",
        "status": null,
        "team_abbr": "WSH",
        "pos": "QB",
        "fpts": 114.91,
        "avg": 17.79,
        "last": 7.1
      },
      {
        "name": "Christian McCaffrey",
        "espn": "3117251",
        "status": null,
        "team_abbr": "SF",
        "pos": "RB",
        "fpts": 105.56,
        "avg": 20.25,
        "last": 16.6
      },
      {
        "name": "Saquon Barkley",
        "espn": "3929630",
        "status": null,
        "team_abbr": "PHI",
        "pos": "RB",
        "fpts": 61.77,
        "avg": 7.71,
        "last": 0.7
      },
      {
        "name": "Amon-Ra St. Brown",
        "espn": "4374302",
        "status": null,
        "team_abbr": "DET",
        "pos": "WR",
        "fpts": 89.54,
        "avg": 16.47,
        "last": 18.1
      },
      {
        "name": "Chris Olave",
        "espn": "4361370",
        "status": null,
        "team_abbr": "NO",
        "pos": "WR",
        "fpts": 69.01,
        "avg": 13.55,
        "last": 16.4
      },
      {
        "name": "Tetairoa McMillan",
        "espn": "4685472",
        "status": null,
        "team_abbr": "CAR",
        "pos": "WR",
        "fpts": 68.93,
        "avg": 12.12,
        "last": 10.7
      },
      {
        "name": "Kyle Pitts Sr.",
        "espn": "4360248",
        "status": null,
        "team_abbr": "ATL",
        "pos": "TE",
        "fpts": 38.43,
        "avg": 6.08,
        "last": 3.4
      },
      {
        "name": "George Pickens",
        "espn": "4426354",
        "status": null,
        "team_abbr": "DAL",
        "pos": "WR",
        "fpts": 64.23,
        "avg": 13.85,
        "last": 9.2
      },
      {
        "name": "Javonte Williams",
        "espn": "4361579",
        "status": null,
        "team_abbr": "DAL",
        "pos": "RB",
        "fpts": 75.16,
        "avg": 17.43,
        "last": 31.8
      },
      {
        "name": "Josh Allen",
        "espn": "3918298",
        "status": null,
        "team_abbr": "BUF",
        "pos": "QB",
        "fpts": 115.71,
        "avg": 21.66,
        "last": 3.54
      },
      {
        "name": "Commanders",
        "status": null,
        "team_abbr": "WSH",
        "pos": "D/ST",
        "fpts": 25.95,
        "avg": 6.27,
        "last": 20
      },
      {
        "name": "Tyler Bass",
        "espn": "3917232",
        "status": null,
        "team_abbr": "BUF",
        "pos": "K",
        "fpts": 65.3,
        "avg": 11.45,
        "last": 11
      }
    ],
    "bench": [
      {
        "name": "Jonathan Taylor",
        "espn": "4242335",
        "status": "BYE",
        "team_abbr": "IND",
        "pos": "RB",
        "fpts": 73.88,
        "avg": 15.67,
        "last": 31.4
      },
      {
        "name": "Brock Bowers",
        "espn": "4432665",
        "status": "OUT",
        "team_abbr": "LV",
        "pos": "TE",
        "fpts": 64.34,
        "avg": 15.6,
        "last": 0
      },
      {
        "name": "Nico Collins",
        "espn": "4258173",
        "status": null,
        "team_abbr": "HOU",
        "pos": "WR",
        "fpts": 72.78,
        "avg": 13.78,
        "last": 13.2
      },
      {
        "name": "Garrett Wilson",
        "espn": "4569618",
        "status": "BYE",
        "team_abbr": "NYJ",
        "pos": "WR",
        "fpts": 54.05,
        "avg": 10.83,
        "last": 9.4
      },
      {
        "name": "Bryce Young",
        "espn": "4685720",
        "status": null,
        "team_abbr": "CAR",
        "pos": "QB",
        "fpts": 94.66,
        "avg": 17.35,
        "last": 20.16
      },
      {
        "name": "Will Reichard",
        "espn": "4567104",
        "status": null,
        "team_abbr": "MIN",
        "pos": "K",
        "fpts": 56.94,
        "avg": 9.82,
        "last": 4
      }
    ],
    "ir": [
      {
        "name": "Jeremiyah Love",
        "espn": "4870808",
        "status": "IR",
        "team_abbr": "ARI",
        "pos": "RB",
        "fpts": 41.11,
        "avg": 7.98,
        "last": 0
      }
    ]
  }
};

window.FREE_AGENTS = [
  {
    "name": "Luther Burden III",
    "espn": "4685278",
    "status": null,
    "team_abbr": "CHI",
    "pos": "WR",
    "fpts": 59.55,
    "avg": 10.92,
    "last": 6
  },
  {
    "name": "Cam Skattebo",
    "espn": "4696981",
    "status": "OUT",
    "team_abbr": "NYG",
    "pos": "RB",
    "fpts": 49.88,
    "avg": 10.17,
    "last": 6.8
  },
  {
    "name": "Broncos",
    "status": null,
    "team_abbr": "DEN",
    "pos": "D/ST",
    "fpts": 39.89,
    "avg": 6.91,
    "last": 8
  },
  {
    "name": "Omarion Hampton",
    "espn": "4685382",
    "status": null,
    "team_abbr": "LAC",
    "pos": "RB",
    "fpts": 72.29,
    "avg": 9.85,
    "last": 18.9
  },
  {
    "name": "Quinshon Judkins",
    "espn": "4685702",
    "status": null,
    "team_abbr": "CLE",
    "pos": "RB",
    "fpts": 67.38,
    "avg": 10.33,
    "last": 7.6
  },
  {
    "name": "Josh Jacobs",
    "espn": "4047365",
    "status": "Q",
    "team_abbr": "GB",
    "pos": "RB",
    "fpts": 81.56,
    "avg": 12.77,
    "last": 0
  },
  {
    "name": "Emeka Egbuka",
    "espn": "4567750",
    "status": null,
    "team_abbr": "TB",
    "pos": "WR",
    "fpts": 55.23,
    "avg": 9.13,
    "last": 16.9
  },
  {
    "name": "Rome Odunze",
    "espn": "4431299",
    "status": null,
    "team_abbr": "CHI",
    "pos": "WR",
    "fpts": 58.72,
    "avg": 9.36,
    "last": 23.7
  },
  {
    "name": "Tyler Warren",
    "espn": "4431459",
    "status": "BYE",
    "team_abbr": "IND",
    "pos": "TE",
    "fpts": 33.23,
    "avg": 7.85,
    "last": 9.3
  },
  {
    "name": "Ollie Gordon II",
    "espn": "4711533",
    "status": null,
    "team_abbr": "MIA",
    "pos": "RB",
    "fpts": 77.43,
    "avg": 10.19,
    "last": 14.8
  },
  {
    "name": "Emmett Johnson",
    "espn": "4832955",
    "status": null,
    "team_abbr": "KC",
    "pos": "RB",
    "fpts": 41.43,
    "avg": 10.86,
    "last": 4.5
  },
  {
    "name": "Colston Loveland",
    "espn": "4723086",
    "status": "OUT",
    "team_abbr": "CHI",
    "pos": "TE",
    "fpts": 31.23,
    "avg": 6.75,
    "last": -1
  },
  {
    "name": "Tucker Kraft",
    "espn": "4572680",
    "status": null,
    "team_abbr": "GB",
    "pos": "TE",
    "fpts": 44.48,
    "avg": 6.97,
    "last": 1.9
  },
  {
    "name": "Carnell Tate",
    "espn": "4871023",
    "status": "Q",
    "team_abbr": "TEN",
    "pos": "WR",
    "fpts": 64.06,
    "avg": 10.13,
    "last": 18.1
  },
  {
    "name": "Travis Etienne Jr.",
    "espn": "4239996",
    "status": null,
    "team_abbr": "NO",
    "pos": "RB",
    "fpts": 72.97,
    "avg": 7.88,
    "last": 9.4
  },
  {
    "name": "Zach Charbonnet",
    "espn": "4426385",
    "status": null,
    "team_abbr": "SEA",
    "pos": "RB",
    "fpts": 70.69,
    "avg": 7.85,
    "last": 8.5
  },
  {
    "name": "Ladd McConkey",
    "espn": "4612826",
    "status": null,
    "team_abbr": "LAC",
    "pos": "WR",
    "fpts": 53.9,
    "avg": 8.26,
    "last": 4.8
  },
  {
    "name": "Deebo Samuel Sr.",
    "espn": "3126486",
    "status": "OUT",
    "team_abbr": "SF",
    "pos": "WR",
    "fpts": 53.9,
    "avg": 12.11,
    "last": 13.9
  },
  {
    "name": "Jaylen Waddle",
    "espn": "4372016",
    "status": null,
    "team_abbr": "DEN",
    "pos": "WR",
    "fpts": 46.93,
    "avg": 7.49,
    "last": 7.8
  },
  {
    "name": "David Montgomery",
    "espn": "4035538",
    "status": null,
    "team_abbr": "HOU",
    "pos": "RB",
    "fpts": 59.02,
    "avg": 8.83,
    "last": 5.9
  },
  {
    "name": "Jakobi Meyers",
    "espn": "3916433",
    "status": null,
    "team_abbr": "JAX",
    "pos": "WR",
    "fpts": 57.24,
    "avg": 7.91,
    "last": 9
  },
  {
    "name": "Texans",
    "status": null,
    "team_abbr": "HOU",
    "pos": "D/ST",
    "fpts": 35.15,
    "avg": 5.64,
    "last": 1
  },
  {
    "name": "Matthew Stafford",
    "espn": "12483",
    "status": "Q",
    "team_abbr": "LAR",
    "pos": "QB",
    "fpts": 79.75,
    "avg": 14.71,
    "last": 10.24
  },
  {
    "name": "Dalton Kincaid",
    "espn": "4385690",
    "status": null,
    "team_abbr": "BUF",
    "pos": "TE",
    "fpts": 37.55,
    "avg": 7.9,
    "last": 2.3
  },
  {
    "name": "Kyle Monangai",
    "espn": "4608686",
    "status": null,
    "team_abbr": "CHI",
    "pos": "RB",
    "fpts": 52.5,
    "avg": 12.33,
    "last": 15.4
  },
  {
    "name": "Bills",
    "status": null,
    "team_abbr": "BUF",
    "pos": "D/ST",
    "fpts": 42.01,
    "avg": 6.09,
    "last": 6
  },
  {
    "name": "Jadarian Price",
    "espn": "4685512",
    "status": "Q",
    "team_abbr": "SEA",
    "pos": "RB",
    "fpts": 45.64,
    "avg": 5.16,
    "last": 3.9
  },
  {
    "name": "Jacory Croskey-Merritt",
    "espn": "4575131",
    "status": null,
    "team_abbr": "WSH",
    "pos": "RB",
    "fpts": 60.13,
    "avg": 10.26,
    "last": 14.7
  },
  {
    "name": "Josh Downs",
    "espn": "4688813",
    "status": null,
    "team_abbr": "KC",
    "pos": "WR",
    "fpts": 39.16,
    "avg": 7.25,
    "last": 12.6
  },
  {
    "name": "KC Concepcion",
    "espn": "4870653",
    "status": null,
    "team_abbr": "CLE",
    "pos": "WR",
    "fpts": 49.81,
    "avg": 8.08,
    "last": 8.8
  },
  {
    "name": "Lamar Jackson",
    "espn": "3916387",
    "status": "IR",
    "team_abbr": "BAL",
    "pos": "QB",
    "fpts": 0,
    "avg": 15.82,
    "last": 0
  },
  {
    "name": "Chig Okonkwo",
    "espn": "4360635",
    "status": null,
    "team_abbr": "WSH",
    "pos": "TE",
    "fpts": 39.02,
    "avg": 5.69,
    "last": 4.8
  },
  {
    "name": "A.J. Brown",
    "espn": "4047646",
    "status": "IR",
    "team_abbr": "NE",
    "pos": "WR",
    "fpts": 0,
    "avg": 4.58,
    "last": 0
  },
  {
    "name": "Jaguars",
    "status": null,
    "team_abbr": "JAX",
    "pos": "D/ST",
    "fpts": 38.9,
    "avg": 7,
    "last": 2
  },
  {
    "name": "Buccaneers",
    "status": null,
    "team_abbr": "TB",
    "pos": "D/ST",
    "fpts": 34.39,
    "avg": 8,
    "last": -4
  },
  {
    "name": "Khalil Shakir",
    "espn": "4373678",
    "status": null,
    "team_abbr": "BUF",
    "pos": "WR",
    "fpts": 49.72,
    "avg": 7.71,
    "last": 4.8
  },
  {
    "name": "Tyler Allgeier",
    "espn": "4373626",
    "status": null,
    "team_abbr": "ARI",
    "pos": "RB",
    "fpts": 33.49,
    "avg": 8.25,
    "last": 16.1
  },
  {
    "name": "Chris Rodriguez Jr.",
    "espn": "4362619",
    "status": null,
    "team_abbr": "JAX",
    "pos": "RB",
    "fpts": 41.17,
    "avg": 7.21,
    "last": 21.8
  },
  {
    "name": "Drake Maye",
    "espn": "4431452",
    "status": "OUT",
    "team_abbr": "NE",
    "pos": "QB",
    "fpts": 0,
    "avg": 18.22,
    "last": 0
  },
  {
    "name": "Chris Boswell",
    "espn": "17372",
    "status": null,
    "team_abbr": "PIT",
    "pos": "K",
    "fpts": 59.49,
    "avg": 9.55,
    "last": 10
  },
  {
    "name": "Jordan Addison",
    "espn": "4429205",
    "status": "Q",
    "team_abbr": "MIN",
    "pos": "WR",
    "fpts": 51.88,
    "avg": 6.41,
    "last": 0
  },
  {
    "name": "Rico Dowdle",
    "espn": "4038815",
    "status": null,
    "team_abbr": "PIT",
    "pos": "RB",
    "fpts": 43.83,
    "avg": 6.73,
    "last": 5.9
  },
  {
    "name": "Dallas Goedert",
    "espn": "3121023",
    "status": "OUT",
    "team_abbr": "PHI",
    "pos": "TE",
    "fpts": 26.55,
    "avg": 7.13,
    "last": 1.4
  },
  {
    "name": "Jordan Mason",
    "espn": "4360569",
    "status": null,
    "team_abbr": "MIN",
    "pos": "RB",
    "fpts": 59.1,
    "avg": 7,
    "last": 13
  },
  {
    "name": "Jake Bates",
    "espn": "4689936",
    "status": null,
    "team_abbr": "DET",
    "pos": "K",
    "fpts": 58.48,
    "avg": 9.27,
    "last": 10
  },
  {
    "name": "Braelon Allen",
    "espn": "4685247",
    "status": "BYE",
    "team_abbr": "NYJ",
    "pos": "RB",
    "fpts": 44.04,
    "avg": 9.78,
    "last": 7.9
  },
  {
    "name": "Woody Marks",
    "espn": "4429059",
    "status": null,
    "team_abbr": "HOU",
    "pos": "RB",
    "fpts": 43.31,
    "avg": 7.72,
    "last": 6.8
  },
  {
    "name": "Jordyn Tyson",
    "espn": "4880281",
    "status": null,
    "team_abbr": "NO",
    "pos": "WR",
    "fpts": 41.1,
    "avg": 5.83,
    "last": 5.3
  },
  {
    "name": "Courtland Sutton",
    "espn": "3128429",
    "status": null,
    "team_abbr": "DEN",
    "pos": "WR",
    "fpts": 40.63,
    "avg": 4.73,
    "last": 0.9
  },
  {
    "name": "Eagles",
    "status": null,
    "team_abbr": "PHI",
    "pos": "D/ST",
    "fpts": 25.5,
    "avg": 3.18,
    "last": 7
  },
  {
    "name": "Drew Stevens",
    "espn": "5081335",
    "status": null,
    "team_abbr": "WSH",
    "pos": "K",
    "fpts": 57.84,
    "avg": 9.64,
    "last": 12
  },
  {
    "name": "Cameron Dicker",
    "espn": "4362081",
    "status": null,
    "team_abbr": "LAC",
    "pos": "K",
    "fpts": 47.87,
    "avg": 7.55,
    "last": 4
  },
  {
    "name": "Spencer Shrader",
    "espn": "4571557",
    "status": "BYE",
    "team_abbr": "IND",
    "pos": "K",
    "fpts": 49.42,
    "avg": 10.58,
    "last": 14
  },
  {
    "name": "Sam Darnold",
    "espn": "3912547",
    "status": null,
    "team_abbr": "SEA",
    "pos": "QB",
    "fpts": 80.44,
    "avg": 13.42,
    "last": 15.04
  },
  {
    "name": "Xavier Worthy",
    "espn": "4683062",
    "status": null,
    "team_abbr": "KC",
    "pos": "WR",
    "fpts": 32.96,
    "avg": 5.68,
    "last": 7
  },
  {
    "name": "RJ Harvey",
    "espn": "4568490",
    "status": "IR",
    "team_abbr": "DEN",
    "pos": "RB",
    "fpts": 45.63,
    "avg": 9.15,
    "last": 0
  },
  {
    "name": "Bengals",
    "status": null,
    "team_abbr": "CIN",
    "pos": "D/ST",
    "fpts": 38.02,
    "avg": 5.91,
    "last": 7
  },
  {
    "name": "Mark Andrews",
    "espn": "3116365",
    "status": "BYE",
    "team_abbr": "BAL",
    "pos": "TE",
    "fpts": 20.37,
    "avg": 5.07,
    "last": 3
  },
  {
    "name": "Packers",
    "status": null,
    "team_abbr": "GB",
    "pos": "D/ST",
    "fpts": 30.24,
    "avg": 6.64,
    "last": 2
  },
  {
    "name": "Tank Dell",
    "espn": "4366031",
    "status": "Q",
    "team_abbr": "HOU",
    "pos": "WR",
    "fpts": 41.83,
    "avg": 7.94,
    "last": 8.4
  },
  {
    "name": "Alvin Kamara",
    "espn": "3054850",
    "status": null,
    "team_abbr": "NO",
    "pos": "RB",
    "fpts": 20.06,
    "avg": 8.46,
    "last": 1.8
  },
  {
    "name": "Marvin Harrison Jr.",
    "espn": "4432708",
    "status": "Q",
    "team_abbr": "HOU",
    "pos": "WR",
    "fpts": 40.51,
    "avg": 5.79,
    "last": 14.3
  },
  {
    "name": "Brenton Strange",
    "espn": "4430539",
    "status": "OUT",
    "team_abbr": "JAX",
    "pos": "TE",
    "fpts": 30.05,
    "avg": 6.9,
    "last": 8.3
  },
  {
    "name": "Hunter Henry",
    "espn": "3046439",
    "status": null,
    "team_abbr": "NE",
    "pos": "TE",
    "fpts": 33.25,
    "avg": 6.69,
    "last": 6.3
  },
  {
    "name": "Kenny Gainwell",
    "espn": "4371733",
    "status": "IR",
    "team_abbr": "TB",
    "pos": "RB",
    "fpts": 0,
    "avg": 6.21,
    "last": 4.3
  },
  {
    "name": "Rachaad White",
    "espn": "4697815",
    "status": null,
    "team_abbr": "WSH",
    "pos": "RB",
    "fpts": 22.31,
    "avg": 6.85,
    "last": 2.1
  },
  {
    "name": "Makai Lemon",
    "espn": "4870795",
    "status": null,
    "team_abbr": "PHI",
    "pos": "WR",
    "fpts": 33.86,
    "avg": 6.33,
    "last": 13.6
  },
  {
    "name": "Malachi Fields",
    "espn": "4682648",
    "status": null,
    "team_abbr": "NYG",
    "pos": "WR",
    "fpts": 52.95,
    "avg": 7.05,
    "last": 22
  },
  {
    "name": "Lions",
    "status": null,
    "team_abbr": "DET",
    "pos": "D/ST",
    "fpts": 32.8,
    "avg": 5.18,
    "last": 0
  },
  {
    "name": "Bears",
    "status": null,
    "team_abbr": "CHI",
    "pos": "D/ST",
    "fpts": 27.31,
    "avg": 7.27,
    "last": -4
  },
  {
    "name": "Dominic Zvada",
    "espn": "5082424",
    "status": null,
    "team_abbr": "NYG",
    "pos": "K",
    "fpts": 61,
    "avg": 9.18,
    "last": 10
  },
  {
    "name": "Josh Cameron",
    "espn": "4879194",
    "status": null,
    "team_abbr": "JAX",
    "pos": "WR",
    "fpts": 34.92,
    "avg": 5.2,
    "last": 8.3
  },
  {
    "name": "Joe Milton III",
    "espn": "4360698",
    "status": null,
    "team_abbr": "PHI",
    "pos": "QB",
    "fpts": 82.91,
    "avg": 16.75,
    "last": 30.74
  },
  {
    "name": "J.K. Dobbins",
    "espn": "4241985",
    "status": null,
    "team_abbr": "FA",
    "pos": "RB",
    "fpts": 0,
    "avg": 5.8,
    "last": 0
  },
  {
    "name": "Keenan Allen",
    "espn": "15818",
    "status": null,
    "team_abbr": "SF",
    "pos": "WR",
    "fpts": 35.56,
    "avg": 7.03,
    "last": 2.3
  },
  {
    "name": "AJ Barner",
    "espn": "4576297",
    "status": null,
    "team_abbr": "SEA",
    "pos": "TE",
    "fpts": 39.47,
    "avg": 5.3,
    "last": 3.6
  },
  {
    "name": "Tre Tucker",
    "espn": "4428718",
    "status": "BYE",
    "team_abbr": "LV",
    "pos": "WR",
    "fpts": 34.64,
    "avg": 8.59,
    "last": 2.9
  },
  {
    "name": "DeMario Douglas",
    "espn": "4427095",
    "status": null,
    "team_abbr": "NE",
    "pos": "WR",
    "fpts": 33.86,
    "avg": 7.71,
    "last": 3
  },
  {
    "name": "Mike Gesicki",
    "espn": "3116164",
    "status": null,
    "team_abbr": "CIN",
    "pos": "TE",
    "fpts": 34.69,
    "avg": 7.63,
    "last": 1.6
  },
  {
    "name": "Tyler Shough",
    "espn": "4360689",
    "status": "OUT",
    "team_abbr": "NO",
    "pos": "QB",
    "fpts": 0,
    "avg": 16.65,
    "last": 13.22
  },
  {
    "name": "TreVeyon Henderson",
    "espn": "4432710",
    "status": "IR",
    "team_abbr": "NE",
    "pos": "RB",
    "fpts": 0,
    "avg": 5.22,
    "last": 0
  },
  {
    "name": "Cam Ward",
    "espn": "4688380",
    "status": null,
    "team_abbr": "TEN",
    "pos": "QB",
    "fpts": 95.19,
    "avg": 15.12,
    "last": 24.42
  },
  {
    "name": "Adonai Mitchell",
    "espn": "4597500",
    "status": "BYE",
    "team_abbr": "NYJ",
    "pos": "WR",
    "fpts": 42.69,
    "avg": 8.24,
    "last": 14
  },
  {
    "name": "Harrison Butker",
    "espn": "3055899",
    "status": "OUT",
    "team_abbr": "KC",
    "pos": "K",
    "fpts": 0,
    "avg": 7.18,
    "last": 0
  },
  {
    "name": "Pat Freiermuth",
    "espn": "4361411",
    "status": "Q",
    "team_abbr": "PIT",
    "pos": "TE",
    "fpts": 30.54,
    "avg": 7.65,
    "last": 0.6
  },
  {
    "name": "Devaughn Vele",
    "espn": "4569559",
    "status": null,
    "team_abbr": "NO",
    "pos": "WR",
    "fpts": 40.11,
    "avg": 8.7,
    "last": 10.2
  },
  {
    "name": "Caleb Douglas",
    "espn": "4869645",
    "status": null,
    "team_abbr": "MIA",
    "pos": "WR",
    "fpts": 51.3,
    "avg": 8.76,
    "last": 6.4
  },
  {
    "name": "Brian Thomas Jr.",
    "espn": "4432773",
    "status": null,
    "team_abbr": "JAX",
    "pos": "WR",
    "fpts": 26.78,
    "avg": 3.87,
    "last": 1.2
  },
  {
    "name": "Romeo Doubs",
    "espn": "4361432",
    "status": "IR",
    "team_abbr": "NE",
    "pos": "WR",
    "fpts": 42.58,
    "avg": 8.52,
    "last": 0
  },
  {
    "name": "Alec Pierce",
    "espn": "4360078",
    "status": "IR",
    "team_abbr": "IND",
    "pos": "WR",
    "fpts": 0,
    "avg": 4.85,
    "last": 0
  },
  {
    "name": "Chris Godwin Jr.",
    "espn": "3116165",
    "status": null,
    "team_abbr": "TB",
    "pos": "WR",
    "fpts": 31.65,
    "avg": 4.78,
    "last": 6.4
  },
  {
    "name": "Michael Pittman Jr.",
    "espn": "4035687",
    "status": "Q",
    "team_abbr": "PIT",
    "pos": "WR",
    "fpts": 28.99,
    "avg": 3.4,
    "last": 1.2
  },
  {
    "name": "Kaelon Black",
    "espn": "4696044",
    "status": null,
    "team_abbr": "SF",
    "pos": "RB",
    "fpts": 39.09,
    "avg": 4.76,
    "last": 0.6
  },
  {
    "name": "Justice Hill",
    "espn": "4038441",
    "status": "BYE",
    "team_abbr": "BAL",
    "pos": "RB",
    "fpts": 41.08,
    "avg": 7.21,
    "last": 13.5
  },
  {
    "name": "Chase McLaughlin",
    "espn": "3150744",
    "status": null,
    "team_abbr": "TB",
    "pos": "K",
    "fpts": 50.2,
    "avg": 9.27,
    "last": 0
  },
  {
    "name": "Wan'Dale Robinson",
    "espn": "4569587",
    "status": "IR",
    "team_abbr": "TEN",
    "pos": "WR",
    "fpts": 0,
    "avg": 6.92,
    "last": 0
  },
  {
    "name": "Dylan Sampson",
    "espn": "5081397",
    "status": null,
    "team_abbr": "CLE",
    "pos": "RB",
    "fpts": 46.24,
    "avg": 5.95,
    "last": 4.6
  },
  {
    "name": "Antonio Williams",
    "espn": "5081432",
    "status": "OUT",
    "team_abbr": "WSH",
    "pos": "WR",
    "fpts": 31.22,
    "avg": 7.32,
    "last": 5.2
  },
  {
    "name": "J.J. McCarthy",
    "espn": "4433970",
    "status": null,
    "team_abbr": "NYG",
    "pos": "QB",
    "fpts": 96.53,
    "avg": 11.13,
    "last": 12.62
  },
  {
    "name": "Samaje Perine",
    "espn": "3116389",
    "status": null,
    "team_abbr": "CIN",
    "pos": "RB",
    "fpts": 50.91,
    "avg": 6.45,
    "last": 6.4
  }
];
