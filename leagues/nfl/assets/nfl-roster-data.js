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
        "status": null,
        "team_abbr": "CIN",
        "pos": "QB",
        "fpts": 106.33,
        "avg": 23.47,
        "last": 10.24
      },
      {
        "name": "Jahmyr Gibbs",
        "espn": "4429795",
        "status": "Q",
        "team_abbr": "DET",
        "pos": "RB",
        "fpts": 119.4,
        "avg": 27.12,
        "last": 21
      },
      {
        "name": "Blake Corum",
        "espn": "4429096",
        "status": null,
        "team_abbr": "LAR",
        "pos": "RB",
        "fpts": 82.35,
        "avg": 12.38,
        "last": 12
      },
      {
        "name": "CeeDee Lamb",
        "espn": "4241389",
        "status": null,
        "team_abbr": "DAL",
        "pos": "WR",
        "fpts": 71.67,
        "avg": 18.76,
        "last": 16.9
      },
      {
        "name": "Justin Jefferson",
        "espn": "4262921",
        "status": null,
        "team_abbr": "MIN",
        "pos": "WR",
        "fpts": 80.92,
        "avg": 13.42,
        "last": 34.4
      },
      {
        "name": "DJ Moore",
        "espn": "3915416",
        "status": null,
        "team_abbr": "BUF",
        "pos": "WR",
        "fpts": 51.97,
        "avg": 9.45,
        "last": 5.5
      },
      {
        "name": "Trey McBride",
        "espn": "4361307",
        "status": null,
        "team_abbr": "ARI",
        "pos": "TE",
        "fpts": 45.02,
        "avg": 13.11,
        "last": 11.9
      },
      {
        "name": "James Cook III",
        "espn": "4379399",
        "status": null,
        "team_abbr": "BUF",
        "pos": "RB",
        "fpts": 84.57,
        "avg": 17.72,
        "last": 13.3
      },
      {
        "name": "D'Andre Swift",
        "espn": "4259545",
        "status": null,
        "team_abbr": "CHI",
        "pos": "RB",
        "fpts": 65.27,
        "avg": 15.16,
        "last": 3.5
      },
      {
        "name": "Trevor Lawrence",
        "espn": "4360310",
        "status": null,
        "team_abbr": "JAX",
        "pos": "QB",
        "fpts": 90.91,
        "avg": 17.81,
        "last": 10.56
      },
      {
        "name": "Rams",
        "status": null,
        "team_abbr": "LAR",
        "pos": "D/ST",
        "fpts": 37.8,
        "avg": 6.67,
        "last": 4
      },
      {
        "name": "Brandon Aubrey",
        "espn": "3953687",
        "status": null,
        "team_abbr": "DAL",
        "pos": "K",
        "fpts": 41.65,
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
        "fpts": 67.32,
        "avg": 13.41,
        "last": 0
      },
      {
        "name": "Aaron Jones Sr.",
        "espn": "3042519",
        "status": null,
        "team_abbr": "MIN",
        "pos": "RB",
        "fpts": 47.17,
        "avg": 10.5,
        "last": 15.8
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
        "fpts": 27.59,
        "avg": 5.49,
        "last": 0.8
      },
      {
        "name": "Jordan Love",
        "espn": "4036378",
        "status": null,
        "team_abbr": "GB",
        "pos": "QB",
        "fpts": 83.58,
        "avg": 19.02,
        "last": 23.76
      },
      {
        "name": "Chiefs",
        "status": null,
        "team_abbr": "KC",
        "pos": "D/ST",
        "fpts": 37.53,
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
        "fpts": 85.29,
        "avg": 18.27,
        "last": 15.32
      },
      {
        "name": "Kenneth Walker III",
        "espn": "4567048",
        "status": null,
        "team_abbr": "KC",
        "pos": "RB",
        "fpts": 108.03,
        "avg": 22.32,
        "last": 17.5
      },
      {
        "name": "Bucky Irving",
        "espn": "4596448",
        "status": null,
        "team_abbr": "TB",
        "pos": "RB",
        "fpts": 94.95,
        "avg": 17.8,
        "last": 19.3
      },
      {
        "name": "Ja'Marr Chase",
        "espn": "4362628",
        "status": null,
        "team_abbr": "CIN",
        "pos": "WR",
        "fpts": 90.12,
        "avg": 16.05,
        "last": 23.2
      },
      {
        "name": "Mike Evans",
        "espn": "16737",
        "status": null,
        "team_abbr": "SF",
        "pos": "WR",
        "fpts": 63.82,
        "avg": 11.97,
        "last": 7.4
      },
      {
        "name": "DK Metcalf",
        "espn": "4047650",
        "status": null,
        "team_abbr": "PIT",
        "pos": "WR",
        "fpts": 47.42,
        "avg": 7.96,
        "last": 7.9
      },
      {
        "name": "George Kittle",
        "espn": "3040151",
        "status": null,
        "team_abbr": "SF",
        "pos": "TE",
        "fpts": 58.43,
        "avg": 12.37,
        "last": 13.3
      },
      {
        "name": "Harold Fannin Jr.",
        "espn": "5083076",
        "status": null,
        "team_abbr": "CLE",
        "pos": "TE",
        "fpts": 41.89,
        "avg": 9.41,
        "last": 8.6
      },
      {
        "name": "Tony Pollard",
        "espn": "3916148",
        "status": null,
        "team_abbr": "TEN",
        "pos": "RB",
        "fpts": 83.78,
        "avg": 13.61,
        "last": 11.2
      },
      {
        "name": "Dak Prescott",
        "espn": "2577417",
        "status": null,
        "team_abbr": "DAL",
        "pos": "QB",
        "fpts": 77.18,
        "avg": 21.94,
        "last": 25.54
      },
      {
        "name": "Seahawks",
        "status": null,
        "team_abbr": "SEA",
        "pos": "D/ST",
        "fpts": 40.46,
        "avg": 8.36,
        "last": 3
      },
      {
        "name": "Jason Myers",
        "espn": "2473037",
        "status": null,
        "team_abbr": "SEA",
        "pos": "K",
        "fpts": 36.13,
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
        "fpts": 94.83,
        "avg": 18.56,
        "last": 13.2
      },
      {
        "name": "Derrick Henry",
        "espn": "3043078",
        "status": "BYE",
        "team_abbr": "BAL",
        "pos": "RB",
        "fpts": 70.66,
        "avg": 14.92,
        "last": 9.1
      },
      {
        "name": "Rashee Rice",
        "espn": "4428331",
        "status": null,
        "team_abbr": "KC",
        "pos": "WR",
        "fpts": 43.46,
        "avg": 8.28,
        "last": 7.2
      },
      {
        "name": "Ravens",
        "status": "BYE",
        "team_abbr": "BAL",
        "pos": "D/ST",
        "fpts": 25.42,
        "avg": 4.42,
        "last": 7
      },
      {
        "name": "Breece Hall",
        "espn": "4427366",
        "status": "BYE",
        "team_abbr": "NYJ",
        "pos": "RB",
        "fpts": 58.52,
        "avg": 11.47,
        "last": 2.3
      },
      {
        "name": "Denzel Boston",
        "espn": "4832800",
        "status": null,
        "team_abbr": "CLE",
        "pos": "WR",
        "fpts": 45.53,
        "avg": 8.29,
        "last": 2.4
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
        "fpts": 85.74,
        "avg": 13.85,
        "last": 22.42
      },
      {
        "name": "Chase Brown",
        "espn": "4362238",
        "status": null,
        "team_abbr": "CIN",
        "pos": "RB",
        "fpts": 56.33,
        "avg": 10.34,
        "last": 8.3
      },
      {
        "name": "Jonah Coleman",
        "espn": "4702555",
        "status": null,
        "team_abbr": "DEN",
        "pos": "RB",
        "fpts": 78.22,
        "avg": 14.54,
        "last": 15.8
      },
      {
        "name": "Jaxon Smith-Njigba",
        "espn": "4430878",
        "status": null,
        "team_abbr": "SEA",
        "pos": "WR",
        "fpts": 88.38,
        "avg": 22.45,
        "last": 23.3
      },
      {
        "name": "Drake London",
        "espn": "4426502",
        "status": null,
        "team_abbr": "ATL",
        "pos": "WR",
        "fpts": 59.93,
        "avg": 12.18,
        "last": 18.8
      },
      {
        "name": "Malik Nabers",
        "espn": "4595348",
        "status": null,
        "team_abbr": "NYG",
        "pos": "WR",
        "fpts": 61.96,
        "avg": 11.38,
        "last": 3.7
      },
      {
        "name": "T.J. Hockenson",
        "espn": "4036133",
        "status": null,
        "team_abbr": "MIN",
        "pos": "TE",
        "fpts": 44.82,
        "avg": 9.22,
        "last": 8.8
      },
      {
        "name": "Chuba Hubbard",
        "espn": "4241416",
        "status": null,
        "team_abbr": "CAR",
        "pos": "RB",
        "fpts": 97.36,
        "avg": 20.38,
        "last": 11.2
      },
      {
        "name": "Jaylen Warren",
        "espn": "4569987",
        "status": null,
        "team_abbr": "PIT",
        "pos": "RB",
        "fpts": 67.37,
        "avg": 12.84,
        "last": 10.2
      },
      {
        "name": "C.J. Stroud",
        "espn": "4432577",
        "status": null,
        "team_abbr": "HOU",
        "pos": "QB",
        "fpts": 97.36,
        "avg": 20.11,
        "last": 11.82
      },
      {
        "name": "49ers",
        "status": null,
        "team_abbr": "SF",
        "pos": "D/ST",
        "fpts": 36.57,
        "avg": 8.67,
        "last": 7
      },
      {
        "name": "Ka'imi Fairbairn",
        "espn": "2971573",
        "status": null,
        "team_abbr": "HOU",
        "pos": "K",
        "fpts": 51.45,
        "avg": 10.42,
        "last": 3
      }
    ],
    "bench": [
      {
        "name": "Vikings",
        "status": null,
        "team_abbr": "MIN",
        "pos": "D/ST",
        "fpts": 31.11,
        "avg": 10.75,
        "last": 6
      },
      {
        "name": "Tee Higgins",
        "espn": "4239993",
        "status": "OUT",
        "team_abbr": "CIN",
        "pos": "WR",
        "fpts": 57.91,
        "avg": 15.62,
        "last": 0
      },
      {
        "name": "Jalen Coker",
        "espn": "4695883",
        "status": null,
        "team_abbr": "CAR",
        "pos": "WR",
        "fpts": 45.17,
        "avg": 9.47,
        "last": 1.5
      },
      {
        "name": "Ashton Jeanty",
        "espn": "4890973",
        "status": "BYE",
        "team_abbr": "LV",
        "pos": "RB",
        "fpts": 68.39,
        "avg": 13.7,
        "last": 12.3
      },
      {
        "name": "Fernando Mendoza",
        "espn": "4837248",
        "status": "BYE",
        "team_abbr": "LV",
        "pos": "QB",
        "fpts": 81.59,
        "avg": 8.5,
        "last": 11.96
      },
      {
        "name": "Isaiah Likely",
        "espn": "4361050",
        "status": null,
        "team_abbr": "NYG",
        "pos": "TE",
        "fpts": 49.46,
        "avg": 12.64,
        "last": 15.2
      }
    ],
    "ir": []
  },
  "puntos": {
    "starters": [
      {
        "name": "Brock Purdy",
        "espn": "4361741",
        "status": null,
        "team_abbr": "SF",
        "pos": "QB",
        "fpts": 112.39,
        "avg": 23.13,
        "last": 29.32
      },
      {
        "name": "Rhamondre Stevenson",
        "espn": "4569173",
        "status": null,
        "team_abbr": "NE",
        "pos": "RB",
        "fpts": 74.29,
        "avg": 12.94,
        "last": 13.6
      },
      {
        "name": "Chris Rodriguez Jr.",
        "espn": "4362619",
        "status": null,
        "team_abbr": "JAX",
        "pos": "RB",
        "fpts": 24.24,
        "avg": 6.83,
        "last": 2.7
      },
      {
        "name": "Christian Watson",
        "espn": "4248528",
        "status": null,
        "team_abbr": "GB",
        "pos": "WR",
        "fpts": 61.19,
        "avg": 15.87,
        "last": 18.3
      },
      {
        "name": "Matthew Golden",
        "espn": "4701936",
        "status": null,
        "team_abbr": "GB",
        "pos": "WR",
        "fpts": 72.66,
        "avg": 14.49,
        "last": 22.6
      },
      {
        "name": "DeVonta Smith",
        "espn": "4241478",
        "status": null,
        "team_abbr": "PHI",
        "pos": "WR",
        "fpts": 70.58,
        "avg": 16.3,
        "last": 14
      },
      {
        "name": "Sam LaPorta",
        "espn": "4430027",
        "status": null,
        "team_abbr": "DET",
        "pos": "TE",
        "fpts": 41.44,
        "avg": 8.47,
        "last": 3.8
      },
      {
        "name": "Bijan Robinson",
        "espn": "4430807",
        "status": null,
        "team_abbr": "ATL",
        "pos": "RB",
        "fpts": 89.14,
        "avg": 18.14,
        "last": 12.2
      },
      {
        "name": "Stefon Diggs",
        "espn": "2976212",
        "status": null,
        "team_abbr": "WSH",
        "pos": "WR",
        "fpts": 43.19,
        "avg": 10.34,
        "last": 4.5
      },
      {
        "name": "Caleb Williams",
        "espn": "4431611",
        "status": "Q",
        "team_abbr": "CHI",
        "pos": "QB",
        "fpts": 87.63,
        "avg": 19.02,
        "last": 21.16
      },
      {
        "name": "Steelers",
        "status": null,
        "team_abbr": "PIT",
        "pos": "D/ST",
        "fpts": 36.99,
        "avg": 8.92,
        "last": 8
      },
      {
        "name": "Cam Little",
        "espn": "4686361",
        "status": null,
        "team_abbr": "JAX",
        "pos": "K",
        "fpts": 54.51,
        "avg": 10.75,
        "last": 3
      }
    ],
    "bench": [
      {
        "name": "Kyren Williams",
        "espn": "4430737",
        "status": "Q",
        "team_abbr": "LAR",
        "pos": "RB",
        "fpts": 51.87,
        "avg": 13.48,
        "last": 2
      },
      {
        "name": "Travis Kelce",
        "espn": "15847",
        "status": null,
        "team_abbr": "KC",
        "pos": "TE",
        "fpts": 46,
        "avg": 10.27,
        "last": 4.9
      },
      {
        "name": "Zay Flowers",
        "espn": "4429615",
        "status": "BYE",
        "team_abbr": "BAL",
        "pos": "WR",
        "fpts": 54.56,
        "avg": 13.3,
        "last": 19.5
      },
      {
        "name": "Bhayshul Tuten",
        "espn": "4882093",
        "status": "OUT",
        "team_abbr": "JAX",
        "pos": "RB",
        "fpts": 72.36,
        "avg": 14.53,
        "last": 0
      },
      {
        "name": "Jameson Williams",
        "espn": "4426388",
        "status": null,
        "team_abbr": "DET",
        "pos": "WR",
        "fpts": 52.44,
        "avg": 10.83,
        "last": 2.9
      },
      {
        "name": "Kirk Cousins",
        "espn": "14880",
        "status": null,
        "team_abbr": "MIN",
        "pos": "QB",
        "fpts": 77.35,
        "avg": 17.38,
        "last": 21.68
      }
    ],
    "ir": [
      {
        "name": "Davante Adams",
        "espn": "16800",
        "status": "IR",
        "team_abbr": "LAR",
        "pos": "WR",
        "fpts": 46.15,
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
        "status": "Q",
        "team_abbr": "WSH",
        "pos": "QB",
        "fpts": 91.49,
        "avg": 16.05,
        "last": 0.4
      },
      {
        "name": "Christian McCaffrey",
        "espn": "3117251",
        "status": null,
        "team_abbr": "SF",
        "pos": "RB",
        "fpts": 92.27,
        "avg": 20.43,
        "last": 22.3
      },
      {
        "name": "Saquon Barkley",
        "espn": "3929630",
        "status": null,
        "team_abbr": "PHI",
        "pos": "RB",
        "fpts": 52.12,
        "avg": 9.27,
        "last": 23.3
      },
      {
        "name": "Amon-Ra St. Brown",
        "espn": "4374302",
        "status": null,
        "team_abbr": "DET",
        "pos": "WR",
        "fpts": 74.55,
        "avg": 15.86,
        "last": 9.1
      },
      {
        "name": "Chris Olave",
        "espn": "4361370",
        "status": null,
        "team_abbr": "NO",
        "pos": "WR",
        "fpts": 55.08,
        "avg": 12.53,
        "last": 1.4
      },
      {
        "name": "Tetairoa McMillan",
        "espn": "4685472",
        "status": null,
        "team_abbr": "CAR",
        "pos": "WR",
        "fpts": 59.58,
        "avg": 12.77,
        "last": 19.9
      },
      {
        "name": "Kyle Pitts Sr.",
        "espn": "4360248",
        "status": null,
        "team_abbr": "ATL",
        "pos": "TE",
        "fpts": 30.43,
        "avg": 6.07,
        "last": 5.9
      },
      {
        "name": "George Pickens",
        "espn": "4426354",
        "status": null,
        "team_abbr": "DAL",
        "pos": "WR",
        "fpts": 52.47,
        "avg": 13.85,
        "last": 9.2
      },
      {
        "name": "Javonte Williams",
        "espn": "4361579",
        "status": null,
        "team_abbr": "DAL",
        "pos": "RB",
        "fpts": 62.11,
        "avg": 17.43,
        "last": 31.8
      },
      {
        "name": "Josh Allen",
        "espn": "3918298",
        "status": null,
        "team_abbr": "BUF",
        "pos": "QB",
        "fpts": 98.77,
        "avg": 21.66,
        "last": 21.68
      },
      {
        "name": "Commanders",
        "status": null,
        "team_abbr": "WSH",
        "pos": "D/ST",
        "fpts": 23.64,
        "avg": 5.75,
        "last": 0
      },
      {
        "name": "Tyler Bass",
        "espn": "3917232",
        "status": null,
        "team_abbr": "BUF",
        "pos": "K",
        "fpts": 51.15,
        "avg": 11.08,
        "last": 7
      }
    ],
    "bench": [
      {
        "name": "Jonathan Taylor",
        "espn": "4242335",
        "status": "BYE",
        "team_abbr": "IND",
        "pos": "RB",
        "fpts": 75.11,
        "avg": 15.67,
        "last": 31.4
      },
      {
        "name": "Brock Bowers",
        "espn": "4432665",
        "status": "OUT",
        "team_abbr": "LV",
        "pos": "TE",
        "fpts": 61.74,
        "avg": 15.6,
        "last": 0
      },
      {
        "name": "Nico Collins",
        "espn": "4258173",
        "status": null,
        "team_abbr": "HOU",
        "pos": "WR",
        "fpts": 58.65,
        "avg": 12.7,
        "last": 3
      },
      {
        "name": "Garrett Wilson",
        "espn": "4569618",
        "status": "BYE",
        "team_abbr": "NYJ",
        "pos": "WR",
        "fpts": 54.63,
        "avg": 10.83,
        "last": 9.4
      },
      {
        "name": "Bryce Young",
        "espn": "4685720",
        "status": null,
        "team_abbr": "CAR",
        "pos": "QB",
        "fpts": 80.78,
        "avg": 17.58,
        "last": 20.2
      },
      {
        "name": "Will Reichard",
        "espn": "4567104",
        "status": null,
        "team_abbr": "MIN",
        "pos": "K",
        "fpts": 50.8,
        "avg": 10.08,
        "last": 13
      }
    ],
    "ir": [
      {
        "name": "Jeremiyah Love",
        "espn": "4870808",
        "status": "IR",
        "team_abbr": "ARI",
        "pos": "RB",
        "fpts": 44.23,
        "avg": 7.98,
        "last": 0
      }
    ]
  }
};

window.FREE_AGENTS = [
  {
    "name": "Broncos",
    "status": null,
    "team_abbr": "DEN",
    "pos": "D/ST",
    "fpts": 36.42,
    "avg": 7.17,
    "last": 10
  },
  {
    "name": "Luther Burden III",
    "espn": "4685278",
    "status": null,
    "team_abbr": "CHI",
    "pos": "WR",
    "fpts": 49.25,
    "avg": 10.51,
    "last": 6
  },
  {
    "name": "Cam Skattebo",
    "espn": "4696981",
    "status": "OUT",
    "team_abbr": "NYG",
    "pos": "RB",
    "fpts": 50.48,
    "avg": 10.17,
    "last": 0
  },
  {
    "name": "Omarion Hampton",
    "espn": "4685382",
    "status": null,
    "team_abbr": "LAC",
    "pos": "RB",
    "fpts": 55.69,
    "avg": 9.44,
    "last": 4.9
  },
  {
    "name": "Quinshon Judkins",
    "espn": "4685702",
    "status": null,
    "team_abbr": "CLE",
    "pos": "RB",
    "fpts": 61.34,
    "avg": 10.25,
    "last": 9.4
  },
  {
    "name": "Josh Jacobs",
    "espn": "4047365",
    "status": null,
    "team_abbr": "GB",
    "pos": "RB",
    "fpts": 71.23,
    "avg": 11.88,
    "last": 9.2
  },
  {
    "name": "Emeka Egbuka",
    "espn": "4567750",
    "status": null,
    "team_abbr": "TB",
    "pos": "WR",
    "fpts": 47.42,
    "avg": 9.04,
    "last": 8.2
  },
  {
    "name": "Rome Odunze",
    "espn": "4431299",
    "status": null,
    "team_abbr": "CHI",
    "pos": "WR",
    "fpts": 51.92,
    "avg": 10.87,
    "last": 27.4
  },
  {
    "name": "Ollie Gordon II",
    "espn": "4711533",
    "status": "Q",
    "team_abbr": "MIA",
    "pos": "RB",
    "fpts": 60.15,
    "avg": 9.73,
    "last": 4.6
  },
  {
    "name": "Tyler Warren",
    "espn": "4431459",
    "status": "BYE",
    "team_abbr": "IND",
    "pos": "TE",
    "fpts": 33.66,
    "avg": 7.85,
    "last": 9.3
  },
  {
    "name": "Emmett Johnson",
    "espn": "4832955",
    "status": null,
    "team_abbr": "KC",
    "pos": "RB",
    "fpts": 28.81,
    "avg": 10.86,
    "last": 4.5
  },
  {
    "name": "Tucker Kraft",
    "espn": "4572680",
    "status": null,
    "team_abbr": "GB",
    "pos": "TE",
    "fpts": 32.09,
    "avg": 6.62,
    "last": 2.7
  },
  {
    "name": "Zach Charbonnet",
    "espn": "4426385",
    "status": null,
    "team_abbr": "SEA",
    "pos": "RB",
    "fpts": 58.47,
    "avg": 7.85,
    "last": 8.5
  },
  {
    "name": "Carnell Tate",
    "espn": "4871023",
    "status": null,
    "team_abbr": "TEN",
    "pos": "WR",
    "fpts": 61.11,
    "avg": 11.89,
    "last": 27.7
  },
  {
    "name": "Colston Loveland",
    "espn": "4723086",
    "status": "OUT",
    "team_abbr": "CHI",
    "pos": "TE",
    "fpts": 23.35,
    "avg": 6.75,
    "last": 0
  },
  {
    "name": "Travis Etienne Jr.",
    "espn": "4239996",
    "status": null,
    "team_abbr": "NO",
    "pos": "RB",
    "fpts": 54.22,
    "avg": 8.6,
    "last": 12.9
  },
  {
    "name": "Ladd McConkey",
    "espn": "4612826",
    "status": null,
    "team_abbr": "LAC",
    "pos": "WR",
    "fpts": 45.68,
    "avg": 8.92,
    "last": 14.2
  },
  {
    "name": "Jaylen Waddle",
    "espn": "4372016",
    "status": null,
    "team_abbr": "DEN",
    "pos": "WR",
    "fpts": 39.35,
    "avg": 7.54,
    "last": 8.1
  },
  {
    "name": "David Montgomery",
    "espn": "4035538",
    "status": null,
    "team_abbr": "HOU",
    "pos": "RB",
    "fpts": 48.68,
    "avg": 8.46,
    "last": 5.9
  },
  {
    "name": "Deebo Samuel Sr.",
    "espn": "3126486",
    "status": "OUT",
    "team_abbr": "SF",
    "pos": "WR",
    "fpts": 56.13,
    "avg": 12.11,
    "last": 0
  },
  {
    "name": "Jakobi Meyers",
    "espn": "3916433",
    "status": null,
    "team_abbr": "JAX",
    "pos": "WR",
    "fpts": 43.22,
    "avg": 8.32,
    "last": 12.8
  },
  {
    "name": "Texans",
    "status": null,
    "team_abbr": "HOU",
    "pos": "D/ST",
    "fpts": 29.02,
    "avg": 5.5,
    "last": 4
  },
  {
    "name": "Matthew Stafford",
    "espn": "12483",
    "status": "Q",
    "team_abbr": "LAR",
    "pos": "QB",
    "fpts": 64.58,
    "avg": 14.71,
    "last": 10.24
  },
  {
    "name": "Bills",
    "status": null,
    "team_abbr": "BUF",
    "pos": "D/ST",
    "fpts": 32.02,
    "avg": 6,
    "last": 5
  },
  {
    "name": "Dalton Kincaid",
    "espn": "4385690",
    "status": null,
    "team_abbr": "BUF",
    "pos": "TE",
    "fpts": 30.97,
    "avg": 8.28,
    "last": 12.1
  },
  {
    "name": "Kyle Monangai",
    "espn": "4608686",
    "status": null,
    "team_abbr": "CHI",
    "pos": "RB",
    "fpts": 44.53,
    "avg": 11.61,
    "last": 7.3
  },
  {
    "name": "Jacory Croskey-Merritt",
    "espn": "4575131",
    "status": null,
    "team_abbr": "WSH",
    "pos": "RB",
    "fpts": 51.53,
    "avg": 10.4,
    "last": 11.4
  },
  {
    "name": "Josh Downs",
    "espn": "4688813",
    "status": null,
    "team_abbr": "KC",
    "pos": "WR",
    "fpts": 47.09,
    "avg": 7.25,
    "last": 12.6
  },
  {
    "name": "KC Concepcion",
    "espn": "4870653",
    "status": null,
    "team_abbr": "CLE",
    "pos": "WR",
    "fpts": 46.01,
    "avg": 8.73,
    "last": 15.9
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
    "fpts": 33.53,
    "avg": 5.34,
    "last": 2.2
  },
  {
    "name": "Buccaneers",
    "status": null,
    "team_abbr": "TB",
    "pos": "D/ST",
    "fpts": 29.41,
    "avg": 8.25,
    "last": 11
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
    "name": "Khalil Shakir",
    "espn": "4373678",
    "status": null,
    "team_abbr": "BUF",
    "pos": "WR",
    "fpts": 42.68,
    "avg": 8.53,
    "last": 17.5
  },
  {
    "name": "Tyler Allgeier",
    "espn": "4373626",
    "status": null,
    "team_abbr": "ARI",
    "pos": "RB",
    "fpts": 29.21,
    "avg": 9.25,
    "last": 21.3
  },
  {
    "name": "Jake Bates",
    "espn": "4689936",
    "status": null,
    "team_abbr": "DET",
    "pos": "K",
    "fpts": 49.51,
    "avg": 9.08,
    "last": 7
  },
  {
    "name": "Jaguars",
    "status": null,
    "team_abbr": "JAX",
    "pos": "D/ST",
    "fpts": 32.31,
    "avg": 6.5,
    "last": 1
  },
  {
    "name": "Jordan Addison",
    "espn": "4429205",
    "status": null,
    "team_abbr": "MIN",
    "pos": "WR",
    "fpts": 39.76,
    "avg": 6.13,
    "last": 4.1
  },
  {
    "name": "Chris Boswell",
    "espn": "17372",
    "status": null,
    "team_abbr": "PIT",
    "pos": "K",
    "fpts": 47.77,
    "avg": 9.33,
    "last": 7
  },
  {
    "name": "Jordan Mason",
    "espn": "4360569",
    "status": null,
    "team_abbr": "MIN",
    "pos": "RB",
    "fpts": 47.1,
    "avg": 7.56,
    "last": 11.5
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
    "name": "Rico Dowdle",
    "espn": "4038815",
    "status": "Q",
    "team_abbr": "PIT",
    "pos": "RB",
    "fpts": 36.15,
    "avg": 5.96,
    "last": -0.2
  },
  {
    "name": "Dallas Goedert",
    "espn": "3121023",
    "status": "OUT",
    "team_abbr": "PHI",
    "pos": "TE",
    "fpts": 28.16,
    "avg": 7.13,
    "last": 0
  },
  {
    "name": "Braelon Allen",
    "espn": "4685247",
    "status": "BYE",
    "team_abbr": "NYJ",
    "pos": "RB",
    "fpts": 44.58,
    "avg": 9.78,
    "last": 7.9
  },
  {
    "name": "Eagles",
    "status": null,
    "team_abbr": "PHI",
    "pos": "D/ST",
    "fpts": 19.29,
    "avg": 3.58,
    "last": 8
  },
  {
    "name": "Woody Marks",
    "espn": "4429059",
    "status": null,
    "team_abbr": "HOU",
    "pos": "RB",
    "fpts": 39.26,
    "avg": 7.65,
    "last": 6.9
  },
  {
    "name": "Jordyn Tyson",
    "espn": "4880281",
    "status": null,
    "team_abbr": "NO",
    "pos": "WR",
    "fpts": 29.86,
    "avg": 5.62,
    "last": 4.8
  },
  {
    "name": "Courtland Sutton",
    "espn": "3128429",
    "status": null,
    "team_abbr": "DEN",
    "pos": "WR",
    "fpts": 28.24,
    "avg": 4.33,
    "last": 0
  },
  {
    "name": "Sam Darnold",
    "espn": "3912547",
    "status": null,
    "team_abbr": "SEA",
    "pos": "QB",
    "fpts": 65.28,
    "avg": 13.42,
    "last": 15.04
  },
  {
    "name": "Drew Stevens",
    "espn": "5081335",
    "status": null,
    "team_abbr": "WSH",
    "pos": "K",
    "fpts": 49.07,
    "avg": 9.67,
    "last": 10
  },
  {
    "name": "Cameron Dicker",
    "espn": "4362081",
    "status": null,
    "team_abbr": "LAC",
    "pos": "K",
    "fpts": 46.86,
    "avg": 8.17,
    "last": 15
  },
  {
    "name": "Jadarian Price",
    "espn": "4685512",
    "status": "OUT",
    "team_abbr": "SEA",
    "pos": "RB",
    "fpts": 0,
    "avg": 5.16,
    "last": 3.9
  },
  {
    "name": "Packers",
    "status": null,
    "team_abbr": "GB",
    "pos": "D/ST",
    "fpts": 23.15,
    "avg": 6.92,
    "last": 10
  },
  {
    "name": "RJ Harvey",
    "espn": "4568490",
    "status": null,
    "team_abbr": "DEN",
    "pos": "RB",
    "fpts": 46.25,
    "avg": 10,
    "last": 15.1
  },
  {
    "name": "Bengals",
    "status": null,
    "team_abbr": "CIN",
    "pos": "D/ST",
    "fpts": 28.54,
    "avg": 5.67,
    "last": 3
  },
  {
    "name": "Xavier Worthy",
    "espn": "4683062",
    "status": null,
    "team_abbr": "KC",
    "pos": "WR",
    "fpts": 25.97,
    "avg": 5.68,
    "last": 7
  },
  {
    "name": "Malachi Fields",
    "espn": "4682648",
    "status": null,
    "team_abbr": "NYG",
    "pos": "WR",
    "fpts": 44.26,
    "avg": 6.74,
    "last": 3.4
  },
  {
    "name": "Spencer Shrader",
    "espn": "4571557",
    "status": "BYE",
    "team_abbr": "IND",
    "pos": "K",
    "fpts": 49.85,
    "avg": 10.58,
    "last": 14
  },
  {
    "name": "Dominic Zvada",
    "espn": "5082424",
    "status": null,
    "team_abbr": "NYG",
    "pos": "K",
    "fpts": 46.94,
    "avg": 8.83,
    "last": 5
  },
  {
    "name": "Mark Andrews",
    "espn": "3116365",
    "status": "BYE",
    "team_abbr": "BAL",
    "pos": "TE",
    "fpts": 20.25,
    "avg": 5.07,
    "last": 3
  },
  {
    "name": "Tank Dell",
    "espn": "4366031",
    "status": null,
    "team_abbr": "HOU",
    "pos": "WR",
    "fpts": 33.49,
    "avg": 7.37,
    "last": 4.5
  },
  {
    "name": "AJ Barner",
    "espn": "4576297",
    "status": null,
    "team_abbr": "SEA",
    "pos": "TE",
    "fpts": 32.41,
    "avg": 5.3,
    "last": 3.6
  },
  {
    "name": "Marvin Harrison Jr.",
    "espn": "4432708",
    "status": null,
    "team_abbr": "HOU",
    "pos": "WR",
    "fpts": 37.31,
    "avg": 5.9,
    "last": 6.8
  },
  {
    "name": "Makai Lemon",
    "espn": "4870795",
    "status": null,
    "team_abbr": "PHI",
    "pos": "WR",
    "fpts": 28.04,
    "avg": 6.1,
    "last": 3.6
  },
  {
    "name": "Alvin Kamara",
    "espn": "3054850",
    "status": null,
    "team_abbr": "NO",
    "pos": "RB",
    "fpts": 11.42,
    "avg": 7.78,
    "last": 1
  },
  {
    "name": "Hunter Henry",
    "espn": "3046439",
    "status": null,
    "team_abbr": "NE",
    "pos": "TE",
    "fpts": 27.35,
    "avg": 6.99,
    "last": 10.3
  },
  {
    "name": "Joe Milton III",
    "espn": "4360698",
    "status": null,
    "team_abbr": "PHI",
    "pos": "QB",
    "fpts": 75.07,
    "avg": 15.01,
    "last": 9.8
  },
  {
    "name": "Lions",
    "status": null,
    "team_abbr": "DET",
    "pos": "D/ST",
    "fpts": 29.48,
    "avg": 5.58,
    "last": 10
  },
  {
    "name": "Rachaad White",
    "espn": "4697815",
    "status": null,
    "team_abbr": "WSH",
    "pos": "RB",
    "fpts": 10.56,
    "avg": 6.23,
    "last": 0
  },
  {
    "name": "Josh Cameron",
    "espn": "4879194",
    "status": null,
    "team_abbr": "JAX",
    "pos": "WR",
    "fpts": 24.51,
    "avg": 4.98,
    "last": 2.5
  },
  {
    "name": "Kenny Gainwell",
    "espn": "4371733",
    "status": "IR",
    "team_abbr": "TB",
    "pos": "RB",
    "fpts": 0,
    "avg": 6.21,
    "last": 0
  },
  {
    "name": "Bears",
    "status": null,
    "team_abbr": "CHI",
    "pos": "D/ST",
    "fpts": 27.8,
    "avg": 7.92,
    "last": 15
  },
  {
    "name": "Keenan Allen",
    "espn": "15818",
    "status": null,
    "team_abbr": "SF",
    "pos": "WR",
    "fpts": 35.91,
    "avg": 8.06,
    "last": 19.4
  },
  {
    "name": "Brenton Strange",
    "espn": "4430539",
    "status": "OUT",
    "team_abbr": "JAX",
    "pos": "TE",
    "fpts": 29.89,
    "avg": 6.9,
    "last": 0
  },
  {
    "name": "J.K. Dobbins",
    "espn": "4241985",
    "status": null,
    "team_abbr": "JAX",
    "pos": "RB",
    "fpts": 0,
    "avg": 5.8,
    "last": 0
  },
  {
    "name": "Mike Gesicki",
    "espn": "3116164",
    "status": null,
    "team_abbr": "CIN",
    "pos": "TE",
    "fpts": 28.75,
    "avg": 7.13,
    "last": 1.7
  },
  {
    "name": "Devin Singletary",
    "espn": "4040761",
    "status": null,
    "team_abbr": "NYG",
    "pos": "RB",
    "fpts": 12.63,
    "avg": 5.48,
    "last": 10.2
  },
  {
    "name": "Tre Tucker",
    "espn": "4428718",
    "status": "BYE",
    "team_abbr": "LV",
    "pos": "WR",
    "fpts": 32.97,
    "avg": 8.59,
    "last": 2.9
  },
  {
    "name": "Cam Ward",
    "espn": "4688380",
    "status": null,
    "team_abbr": "TEN",
    "pos": "QB",
    "fpts": 85.01,
    "avg": 16.03,
    "last": 26.1
  },
  {
    "name": "DeMario Douglas",
    "espn": "4427095",
    "status": null,
    "team_abbr": "NE",
    "pos": "WR",
    "fpts": 33.84,
    "avg": 7.91,
    "last": 10.1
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
    "name": "Adonai Mitchell",
    "espn": "4597500",
    "status": "BYE",
    "team_abbr": "NYJ",
    "pos": "WR",
    "fpts": 43.13,
    "avg": 8.24,
    "last": 14
  },
  {
    "name": "Harrison Butker",
    "espn": "3055899",
    "status": null,
    "team_abbr": "KC",
    "pos": "K",
    "fpts": 0,
    "avg": 7.18,
    "last": 0
  },
  {
    "name": "Tyler Shough",
    "espn": "4360689",
    "status": "OUT",
    "team_abbr": "NO",
    "pos": "QB",
    "fpts": 0,
    "avg": 16.65,
    "last": 0
  },
  {
    "name": "Romeo Doubs",
    "espn": "4361432",
    "status": null,
    "team_abbr": "NE",
    "pos": "WR",
    "fpts": 39.21,
    "avg": 7.79,
    "last": 3.4
  },
  {
    "name": "Pat Freiermuth",
    "espn": "4361411",
    "status": null,
    "team_abbr": "PIT",
    "pos": "TE",
    "fpts": 29.9,
    "avg": 7.91,
    "last": 10.8
  },
  {
    "name": "Devaughn Vele",
    "espn": "4569559",
    "status": null,
    "team_abbr": "NO",
    "pos": "WR",
    "fpts": 33.43,
    "avg": 8.85,
    "last": 10.5
  },
  {
    "name": "Caleb Douglas",
    "espn": "4869645",
    "status": null,
    "team_abbr": "MIA",
    "pos": "WR",
    "fpts": 46.45,
    "avg": 8.79,
    "last": 9
  },
  {
    "name": "Brian Thomas Jr.",
    "espn": "4432773",
    "status": null,
    "team_abbr": "JAX",
    "pos": "WR",
    "fpts": 16.99,
    "avg": 3.55,
    "last": 0
  },
  {
    "name": "Chase McLaughlin",
    "espn": "3150744",
    "status": null,
    "team_abbr": "TB",
    "pos": "K",
    "fpts": 41.79,
    "avg": 9.33,
    "last": 10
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
    "fpts": 29.67,
    "avg": 4.67,
    "last": 3.4
  },
  {
    "name": "Kaelon Black",
    "espn": "4696044",
    "status": null,
    "team_abbr": "SF",
    "pos": "RB",
    "fpts": 28.39,
    "avg": 4.67,
    "last": 3.6
  },
  {
    "name": "Michael Pittman Jr.",
    "espn": "4035687",
    "status": null,
    "team_abbr": "PIT",
    "pos": "WR",
    "fpts": 19.78,
    "avg": 3.5,
    "last": 3.9
  },
  {
    "name": "Samaje Perine",
    "espn": "3116389",
    "status": null,
    "team_abbr": "CIN",
    "pos": "RB",
    "fpts": 42.33,
    "avg": 6.38,
    "last": 5.7
  },
  {
    "name": "Dylan Sampson",
    "espn": "5081397",
    "status": null,
    "team_abbr": "CLE",
    "pos": "RB",
    "fpts": 35.06,
    "avg": 6.47,
    "last": 9.6
  },
  {
    "name": "Justice Hill",
    "espn": "4038441",
    "status": "BYE",
    "team_abbr": "BAL",
    "pos": "RB",
    "fpts": 41.99,
    "avg": 7.21,
    "last": 13.5
  },
  {
    "name": "Dalton Schultz",
    "espn": "3117256",
    "status": null,
    "team_abbr": "HOU",
    "pos": "TE",
    "fpts": 21,
    "avg": 6.18,
    "last": 1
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
    "name": "J.J. McCarthy",
    "espn": "4433970",
    "status": null,
    "team_abbr": "NYG",
    "pos": "QB",
    "fpts": 80.5,
    "avg": 11.5,
    "last": 14.02
  }
];
