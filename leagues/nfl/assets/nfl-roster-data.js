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
        "fpts": 136.61,
        "avg": 24.67,
        "last": 19.14
      },
      {
        "name": "Jahmyr Gibbs",
        "espn": "4429795",
        "status": null,
        "team_abbr": "DET",
        "pos": "RB",
        "fpts": 147.52,
        "avg": 27.67,
        "last": 45.7
      },
      {
        "name": "Blake Corum",
        "espn": "4429096",
        "status": null,
        "team_abbr": "LAR",
        "pos": "RB",
        "fpts": 81.56,
        "avg": 12.41,
        "last": 27.5
      },
      {
        "name": "CeeDee Lamb",
        "espn": "4241389",
        "status": null,
        "team_abbr": "DAL",
        "pos": "WR",
        "fpts": 84.89,
        "avg": 18.76,
        "last": 16.9
      },
      {
        "name": "Justin Jefferson",
        "espn": "4262921",
        "status": null,
        "team_abbr": "MIN",
        "pos": "WR",
        "fpts": 88.41,
        "avg": 11.32,
        "last": 11.4
      },
      {
        "name": "Parker Washington",
        "espn": "4432620",
        "status": "OUT",
        "team_abbr": "JAX",
        "pos": "WR",
        "fpts": 68.36,
        "avg": 13.41,
        "last": 0
      },
      {
        "name": "Trey McBride",
        "espn": "4361307",
        "status": null,
        "team_abbr": "ARI",
        "pos": "TE",
        "fpts": 61.69,
        "avg": 13.21,
        "last": 15.7
      },
      {
        "name": "James Cook III",
        "espn": "4379399",
        "status": null,
        "team_abbr": "BUF",
        "pos": "RB",
        "fpts": 104.1,
        "avg": 18.12,
        "last": 19
      },
      {
        "name": "D'Andre Swift",
        "espn": "4259545",
        "status": null,
        "team_abbr": "CHI",
        "pos": "RB",
        "fpts": 80.15,
        "avg": 16.22,
        "last": 25.7
      },
      {
        "name": "Trevor Lawrence",
        "espn": "4360310",
        "status": null,
        "team_abbr": "JAX",
        "pos": "QB",
        "fpts": 115.03,
        "avg": 18.47,
        "last": 16.42
      },
      {
        "name": "Rams",
        "status": null,
        "team_abbr": "LAR",
        "pos": "D/ST",
        "fpts": 42.96,
        "avg": 6.91,
        "last": 12
      },
      {
        "name": "Brandon Aubrey",
        "espn": "3953687",
        "status": null,
        "team_abbr": "DAL",
        "pos": "K",
        "fpts": 49.81,
        "avg": 9.25,
        "last": 9
      }
    ],
    "bench": [
      {
        "name": "Aaron Jones Sr.",
        "espn": "3042519",
        "status": null,
        "team_abbr": "MIN",
        "pos": "RB",
        "fpts": 57.72,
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
        "fpts": 35.54,
        "avg": 5.92,
        "last": 6.3
      },
      {
        "name": "Jordan Love",
        "espn": "4036378",
        "status": null,
        "team_abbr": "GB",
        "pos": "QB",
        "fpts": 99.21,
        "avg": 18.59,
        "last": 8.62
      },
      {
        "name": "DJ Moore",
        "espn": "3915416",
        "status": null,
        "team_abbr": "BUF",
        "pos": "WR",
        "fpts": 65.95,
        "avg": 9.89,
        "last": 2.5
      },
      {
        "name": "Chiefs",
        "status": null,
        "team_abbr": "KC",
        "pos": "D/ST",
        "fpts": 40.85,
        "avg": 7.09,
        "last": 11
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
        "fpts": 104.77,
        "avg": 18.54,
        "last": 15.82
      },
      {
        "name": "Derrick Henry",
        "espn": "3043078",
        "status": null,
        "team_abbr": "BAL",
        "pos": "RB",
        "fpts": 64.6,
        "avg": 14.92,
        "last": 9.1
      },
      {
        "name": "Tony Pollard",
        "espn": "3916148",
        "status": null,
        "team_abbr": "TEN",
        "pos": "RB",
        "fpts": 96.89,
        "avg": 13.83,
        "last": 11.7
      },
      {
        "name": "Ja'Marr Chase",
        "espn": "4362628",
        "status": null,
        "team_abbr": "CIN",
        "pos": "WR",
        "fpts": 112.89,
        "avg": 15.4,
        "last": 2
      },
      {
        "name": "Rashee Rice",
        "espn": "4428331",
        "status": null,
        "team_abbr": "KC",
        "pos": "WR",
        "fpts": 53.56,
        "avg": 8.4,
        "last": 2.9
      },
      {
        "name": "DK Metcalf",
        "espn": "4047650",
        "status": null,
        "team_abbr": "PIT",
        "pos": "WR",
        "fpts": 55.76,
        "avg": 7.96,
        "last": 11.1
      },
      {
        "name": "George Kittle",
        "espn": "3040151",
        "status": null,
        "team_abbr": "SF",
        "pos": "TE",
        "fpts": 69.34,
        "avg": 12.28,
        "last": 12.5
      },
      {
        "name": "Breece Hall",
        "espn": "4427366",
        "status": null,
        "team_abbr": "NYJ",
        "pos": "RB",
        "fpts": 58.59,
        "avg": 11.47,
        "last": 2.3
      },
      {
        "name": "Bucky Irving",
        "espn": "4596448",
        "status": null,
        "team_abbr": "TB",
        "pos": "RB",
        "fpts": 112.26,
        "avg": 16.56,
        "last": 17.5
      },
      {
        "name": "Patrick Mahomes",
        "espn": "3139477",
        "status": null,
        "team_abbr": "KC",
        "pos": "QB",
        "fpts": 109.36,
        "avg": 19.05,
        "last": 7.16
      },
      {
        "name": "Ravens",
        "status": null,
        "team_abbr": "BAL",
        "pos": "D/ST",
        "fpts": 29.84,
        "avg": 4.42,
        "last": 7
      },
      {
        "name": "Jason Myers",
        "espn": "2473037",
        "status": null,
        "team_abbr": "SEA",
        "pos": "K",
        "fpts": 43.7,
        "avg": 7.55,
        "last": 6
      }
    ],
    "bench": [
      {
        "name": "Seahawks",
        "status": null,
        "team_abbr": "SEA",
        "pos": "D/ST",
        "fpts": 43.91,
        "avg": 8.36,
        "last": 3
      },
      {
        "name": "Kenneth Walker III",
        "espn": "4567048",
        "status": "OUT",
        "team_abbr": "KC",
        "pos": "RB",
        "fpts": 126.13,
        "avg": 22.92,
        "last": 0
      },
      {
        "name": "Dak Prescott",
        "espn": "2577417",
        "status": null,
        "team_abbr": "DAL",
        "pos": "QB",
        "fpts": 87.31,
        "avg": 21.94,
        "last": 25.54
      },
      {
        "name": "Harold Fannin Jr.",
        "espn": "5083076",
        "status": null,
        "team_abbr": "CLE",
        "pos": "TE",
        "fpts": 47.79,
        "avg": 9.48,
        "last": 7.9
      },
      {
        "name": "Mike Evans",
        "espn": "16737",
        "status": null,
        "team_abbr": "SF",
        "pos": "WR",
        "fpts": 74.12,
        "avg": 12.54,
        "last": 4.9
      },
      {
        "name": "Denzel Boston",
        "espn": "4832800",
        "status": "OUT",
        "team_abbr": "CLE",
        "pos": "WR",
        "fpts": 57,
        "avg": 8.88,
        "last": 0
      }
    ],
    "ir": []
  },
  "sierra": {
    "starters": [
      {
        "name": "C.J. Stroud",
        "espn": "4432577",
        "status": null,
        "team_abbr": "HOU",
        "pos": "QB",
        "fpts": 117.76,
        "avg": 20.86,
        "last": 24.54
      },
      {
        "name": "Chase Brown",
        "espn": "4362238",
        "status": null,
        "team_abbr": "CIN",
        "pos": "RB",
        "fpts": 69.71,
        "avg": 10.53,
        "last": 3.5
      },
      {
        "name": "Jonah Coleman",
        "espn": "4702555",
        "status": null,
        "team_abbr": "DEN",
        "pos": "RB",
        "fpts": 89.74,
        "avg": 14.36,
        "last": 11.2
      },
      {
        "name": "Malik Nabers",
        "espn": "4595348",
        "status": null,
        "team_abbr": "NYG",
        "pos": "WR",
        "fpts": 78.02,
        "avg": 12.08,
        "last": 9.7
      },
      {
        "name": "Tee Higgins",
        "espn": "4239993",
        "status": "OUT",
        "team_abbr": "CIN",
        "pos": "WR",
        "fpts": 72.82,
        "avg": 15.62,
        "last": 0
      },
      {
        "name": "Jalen Coker",
        "espn": "4695883",
        "status": null,
        "team_abbr": "CAR",
        "pos": "WR",
        "fpts": 47.19,
        "avg": 8.61,
        "last": 6.7
      },
      {
        "name": "T.J. Hockenson",
        "espn": "4036133",
        "status": null,
        "team_abbr": "MIN",
        "pos": "TE",
        "fpts": 55.94,
        "avg": 9.26,
        "last": 15.8
      },
      {
        "name": "Chuba Hubbard",
        "espn": "4241416",
        "status": null,
        "team_abbr": "CAR",
        "pos": "RB",
        "fpts": 105.49,
        "avg": 19.13,
        "last": 26
      },
      {
        "name": "Jaylen Warren",
        "espn": "4569987",
        "status": null,
        "team_abbr": "PIT",
        "pos": "RB",
        "fpts": 79.14,
        "avg": 13.08,
        "last": 5.1
      },
      {
        "name": "Fernando Mendoza",
        "espn": "4837248",
        "status": null,
        "team_abbr": "LV",
        "pos": "QB",
        "fpts": 87.96,
        "avg": 8.5,
        "last": 11.96
      },
      {
        "name": "49ers",
        "status": null,
        "team_abbr": "SF",
        "pos": "D/ST",
        "fpts": 44.14,
        "avg": 8.82,
        "last": 16
      },
      {
        "name": "Ka'imi Fairbairn",
        "espn": "2971573",
        "status": null,
        "team_abbr": "HOU",
        "pos": "K",
        "fpts": 63.65,
        "avg": 11.09,
        "last": 17
      }
    ],
    "bench": [
      {
        "name": "Bo Nix",
        "espn": "4426338",
        "status": null,
        "team_abbr": "DEN",
        "pos": "QB",
        "fpts": 96.46,
        "avg": 13.07,
        "last": 1.46
      },
      {
        "name": "Jaxon Smith-Njigba",
        "espn": "4430878",
        "status": null,
        "team_abbr": "SEA",
        "pos": "WR",
        "fpts": 106.06,
        "avg": 22.45,
        "last": 23.3
      },
      {
        "name": "Drake London",
        "espn": "4426502",
        "status": null,
        "team_abbr": "ATL",
        "pos": "WR",
        "fpts": 71.35,
        "avg": 11.57,
        "last": 13.8
      },
      {
        "name": "Vikings",
        "status": null,
        "team_abbr": "MIN",
        "pos": "D/ST",
        "fpts": 39.12,
        "avg": 11.18,
        "last": 17
      },
      {
        "name": "Ashton Jeanty",
        "espn": "4890973",
        "status": null,
        "team_abbr": "LV",
        "pos": "RB",
        "fpts": 70.2,
        "avg": 13.7,
        "last": 12.3
      },
      {
        "name": "Isaiah Likely",
        "espn": "4361050",
        "status": null,
        "team_abbr": "NYG",
        "pos": "TE",
        "fpts": 50.89,
        "avg": 12.41,
        "last": 3.5
      }
    ],
    "ir": []
  },
  "puntos": {
    "starters": [
      {
        "name": "Caleb Williams",
        "espn": "4431611",
        "status": "Q",
        "team_abbr": "CHI",
        "pos": "QB",
        "fpts": 93.56,
        "avg": 18.75,
        "last": 25.3
      },
      {
        "name": "Bijan Robinson",
        "espn": "4430807",
        "status": null,
        "team_abbr": "ATL",
        "pos": "RB",
        "fpts": 111.89,
        "avg": 18.68,
        "last": 25.3
      },
      {
        "name": "Kyren Williams",
        "espn": "4430737",
        "status": null,
        "team_abbr": "LAR",
        "pos": "RB",
        "fpts": 83.34,
        "avg": 14.53,
        "last": 14.5
      },
      {
        "name": "Christian Watson",
        "espn": "4248528",
        "status": "Q",
        "team_abbr": "GB",
        "pos": "WR",
        "fpts": 69.5,
        "avg": 15.65,
        "last": 14.5
      },
      {
        "name": "Stefon Diggs",
        "espn": "2976212",
        "status": null,
        "team_abbr": "WSH",
        "pos": "WR",
        "fpts": 59.3,
        "avg": 10.92,
        "last": 10.1
      },
      {
        "name": "Jameson Williams",
        "espn": "4426388",
        "status": null,
        "team_abbr": "DET",
        "pos": "WR",
        "fpts": 62.54,
        "avg": 11.55,
        "last": 11
      },
      {
        "name": "Travis Kelce",
        "espn": "15847",
        "status": null,
        "team_abbr": "KC",
        "pos": "TE",
        "fpts": 58.25,
        "avg": 10.75,
        "last": 9.1
      },
      {
        "name": "Deebo Samuel Sr.",
        "espn": "3126486",
        "status": "Q",
        "team_abbr": "SF",
        "pos": "WR",
        "fpts": 64.47,
        "avg": 12.11,
        "last": 13.9
      },
      {
        "name": "Cam Skattebo",
        "espn": "4696981",
        "status": "Q",
        "team_abbr": "NYG",
        "pos": "RB",
        "fpts": 67.65,
        "avg": 10.17,
        "last": 6.8
      },
      {
        "name": "Kirk Cousins",
        "espn": "14880",
        "status": null,
        "team_abbr": "MIN",
        "pos": "QB",
        "fpts": 90.1,
        "avg": 17.03,
        "last": 9.24
      },
      {
        "name": "Jaguars",
        "status": null,
        "team_abbr": "JAX",
        "pos": "D/ST",
        "fpts": 38.47,
        "avg": 7,
        "last": 2
      },
      {
        "name": "Cam Little",
        "espn": "4686361",
        "status": null,
        "team_abbr": "JAX",
        "pos": "K",
        "fpts": 70.76,
        "avg": 11.45,
        "last": 15
      }
    ],
    "bench": [
      {
        "name": "Brock Purdy",
        "espn": "4361741",
        "status": "OUT",
        "team_abbr": "SF",
        "pos": "QB",
        "fpts": 125.09,
        "avg": 22.52,
        "last": 0
      },
      {
        "name": "Sam LaPorta",
        "espn": "4430027",
        "status": null,
        "team_abbr": "DET",
        "pos": "TE",
        "fpts": 51.96,
        "avg": 8.89,
        "last": 12.4
      },
      {
        "name": "Matthew Golden",
        "espn": "4701936",
        "status": null,
        "team_abbr": "GB",
        "pos": "WR",
        "fpts": 85.21,
        "avg": 13.75,
        "last": 4.4
      },
      {
        "name": "Luther Burden III",
        "espn": "4685278",
        "status": null,
        "team_abbr": "CHI",
        "pos": "WR",
        "fpts": 58.29,
        "avg": 10.92,
        "last": 6
      },
      {
        "name": "Zay Flowers",
        "espn": "4429615",
        "status": null,
        "team_abbr": "BAL",
        "pos": "WR",
        "fpts": 58.74,
        "avg": 13.3,
        "last": 19.5
      },
      {
        "name": "Bhayshul Tuten",
        "espn": "4882093",
        "status": "OUT",
        "team_abbr": "JAX",
        "pos": "RB",
        "fpts": 92.31,
        "avg": 14.53,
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
        "fpts": 62.88,
        "avg": 14.5,
        "last": 0
      }
    ]
  },
  "hobbit": {
    "starters": [
      {
        "name": "Josh Allen",
        "espn": "3918298",
        "status": null,
        "team_abbr": "BUF",
        "pos": "QB",
        "fpts": 116.57,
        "avg": 21.66,
        "last": 3.54
      },
      {
        "name": "Saquon Barkley",
        "espn": "3929630",
        "status": "Q",
        "team_abbr": "PHI",
        "pos": "RB",
        "fpts": 63.55,
        "avg": 7.71,
        "last": 0.7
      },
      {
        "name": "Javonte Williams",
        "espn": "4361579",
        "status": null,
        "team_abbr": "DAL",
        "pos": "RB",
        "fpts": 71.02,
        "avg": 17.43,
        "last": 31.8
      },
      {
        "name": "Amon-Ra St. Brown",
        "espn": "4374302",
        "status": null,
        "team_abbr": "DET",
        "pos": "WR",
        "fpts": 88.92,
        "avg": 16.47,
        "last": 18.1
      },
      {
        "name": "George Pickens",
        "espn": "4426354",
        "status": null,
        "team_abbr": "DAL",
        "pos": "WR",
        "fpts": 62,
        "avg": 13.85,
        "last": 9.2
      },
      {
        "name": "Nico Collins",
        "espn": "4258173",
        "status": null,
        "team_abbr": "HOU",
        "pos": "WR",
        "fpts": 73.21,
        "avg": 13.78,
        "last": 13.2
      },
      {
        "name": "Brock Bowers",
        "espn": "4432665",
        "status": "OUT",
        "team_abbr": "LV",
        "pos": "TE",
        "fpts": 64.61,
        "avg": 15.6,
        "last": 0
      },
      {
        "name": "Christian McCaffrey",
        "espn": "3117251",
        "status": null,
        "team_abbr": "SF",
        "pos": "RB",
        "fpts": 104.66,
        "avg": 20.25,
        "last": 16.6
      },
      {
        "name": "Jonathan Taylor",
        "espn": "4242335",
        "status": null,
        "team_abbr": "IND",
        "pos": "RB",
        "fpts": 72.96,
        "avg": 15.67,
        "last": 31.4
      },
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
        "name": "Commanders",
        "status": null,
        "team_abbr": "WSH",
        "pos": "D/ST",
        "fpts": 23.78,
        "avg": 6.27,
        "last": 20
      },
      {
        "name": "Will Reichard",
        "espn": "4567104",
        "status": null,
        "team_abbr": "MIN",
        "pos": "K",
        "fpts": 63.27,
        "avg": 9.82,
        "last": 4
      }
    ],
    "bench": [
      {
        "name": "Chris Olave",
        "espn": "4361370",
        "status": null,
        "team_abbr": "NO",
        "pos": "WR",
        "fpts": 72.26,
        "avg": 13.55,
        "last": 16.4
      },
      {
        "name": "Kyle Pitts Sr.",
        "espn": "4360248",
        "status": null,
        "team_abbr": "ATL",
        "pos": "TE",
        "fpts": 38.12,
        "avg": 6.08,
        "last": 3.4
      },
      {
        "name": "Tetairoa McMillan",
        "espn": "4685472",
        "status": null,
        "team_abbr": "CAR",
        "pos": "WR",
        "fpts": 69.67,
        "avg": 12.26,
        "last": 16.1
      },
      {
        "name": "Garrett Wilson",
        "espn": "4569618",
        "status": null,
        "team_abbr": "NYJ",
        "pos": "WR",
        "fpts": 54.85,
        "avg": 10.83,
        "last": 9.4
      },
      {
        "name": "Bryce Young",
        "espn": "4685720",
        "status": null,
        "team_abbr": "CAR",
        "pos": "QB",
        "fpts": 93.9,
        "avg": 17.06,
        "last": 15.96
      },
      {
        "name": "Tyler Bass",
        "espn": "3917232",
        "status": null,
        "team_abbr": "BUF",
        "pos": "K",
        "fpts": 66.63,
        "avg": 11.45,
        "last": 11
      }
    ],
    "ir": [
      {
        "name": "Jeremiyah Love",
        "espn": "4870808",
        "status": "IR",
        "team_abbr": "ARI",
        "pos": "RB",
        "fpts": 41.33,
        "avg": 7.98,
        "last": 0
      }
    ]
  }
};

window.FREE_AGENTS = [
  {
    "name": "Colston Loveland",
    "espn": "4723086",
    "status": "D",
    "team_abbr": "CHI",
    "pos": "TE",
    "fpts": 30.63,
    "avg": 6.75,
    "last": -1
  },
  {
    "name": "DeVonta Smith",
    "espn": "4241478",
    "status": "Q",
    "team_abbr": "PHI",
    "pos": "WR",
    "fpts": 78.07,
    "avg": 16.68,
    "last": 37.5
  },
  {
    "name": "Quinshon Judkins",
    "espn": "4685702",
    "status": null,
    "team_abbr": "CLE",
    "pos": "RB",
    "fpts": 64.59,
    "avg": 10.33,
    "last": 7.6
  },
  {
    "name": "Emmett Johnson",
    "espn": "4832955",
    "status": null,
    "team_abbr": "KC",
    "pos": "RB",
    "fpts": 41.3,
    "avg": 11.44,
    "last": 17.6
  },
  {
    "name": "Omarion Hampton",
    "espn": "4685382",
    "status": null,
    "team_abbr": "LAC",
    "pos": "RB",
    "fpts": 70.23,
    "avg": 9.85,
    "last": 18.9
  },
  {
    "name": "Tyler Warren",
    "espn": "4431459",
    "status": null,
    "team_abbr": "IND",
    "pos": "TE",
    "fpts": 33.17,
    "avg": 7.85,
    "last": 9.3
  },
  {
    "name": "Texans",
    "status": null,
    "team_abbr": "HOU",
    "pos": "D/ST",
    "fpts": 33.97,
    "avg": 5.64,
    "last": 1
  },
  {
    "name": "Emeka Egbuka",
    "espn": "4567750",
    "status": null,
    "team_abbr": "TB",
    "pos": "WR",
    "fpts": 51.25,
    "avg": 8.16,
    "last": 2.8
  },
  {
    "name": "Josh Jacobs",
    "espn": "4047365",
    "status": "OUT",
    "team_abbr": "GB",
    "pos": "RB",
    "fpts": 84.82,
    "avg": 12.77,
    "last": 0
  },
  {
    "name": "Ollie Gordon II",
    "espn": "4711533",
    "status": null,
    "team_abbr": "MIA",
    "pos": "RB",
    "fpts": 76.99,
    "avg": 10.19,
    "last": 14.8
  },
  {
    "name": "Rhamondre Stevenson",
    "espn": "4569173",
    "status": null,
    "team_abbr": "NE",
    "pos": "RB",
    "fpts": 74.83,
    "avg": 12.88,
    "last": 40
  },
  {
    "name": "Rome Odunze",
    "espn": "4431299",
    "status": null,
    "team_abbr": "CHI",
    "pos": "WR",
    "fpts": 57.55,
    "avg": 9.36,
    "last": 23.7
  },
  {
    "name": "Tucker Kraft",
    "espn": "4572680",
    "status": null,
    "team_abbr": "GB",
    "pos": "TE",
    "fpts": 45.08,
    "avg": 6.97,
    "last": 1.9
  },
  {
    "name": "David Montgomery",
    "espn": "4035538",
    "status": null,
    "team_abbr": "HOU",
    "pos": "RB",
    "fpts": 59.01,
    "avg": 8.83,
    "last": 5.9
  },
  {
    "name": "Carnell Tate",
    "espn": "4871023",
    "status": null,
    "team_abbr": "TEN",
    "pos": "WR",
    "fpts": 65.22,
    "avg": 10.13,
    "last": 18.1
  },
  {
    "name": "Ladd McConkey",
    "espn": "4612826",
    "status": null,
    "team_abbr": "LAC",
    "pos": "WR",
    "fpts": 54.05,
    "avg": 8.26,
    "last": 4.8
  },
  {
    "name": "Steelers",
    "status": null,
    "team_abbr": "PIT",
    "pos": "D/ST",
    "fpts": 41.62,
    "avg": 9,
    "last": 26
  },
  {
    "name": "Travis Etienne Jr.",
    "espn": "4239996",
    "status": null,
    "team_abbr": "NO",
    "pos": "RB",
    "fpts": 71.04,
    "avg": 7.88,
    "last": 9.4
  },
  {
    "name": "Jaylen Waddle",
    "espn": "4372016",
    "status": null,
    "team_abbr": "DEN",
    "pos": "WR",
    "fpts": 47.59,
    "avg": 7.49,
    "last": 7.8
  },
  {
    "name": "Broncos",
    "status": null,
    "team_abbr": "DEN",
    "pos": "D/ST",
    "fpts": 38.88,
    "avg": 6.91,
    "last": 8
  },
  {
    "name": "Matthew Stafford",
    "espn": "12483",
    "status": null,
    "team_abbr": "LAR",
    "pos": "QB",
    "fpts": 79.44,
    "avg": 15.11,
    "last": 3.6
  },
  {
    "name": "Jakobi Meyers",
    "espn": "3916433",
    "status": null,
    "team_abbr": "JAX",
    "pos": "WR",
    "fpts": 57.98,
    "avg": 7.91,
    "last": 9
  },
  {
    "name": "Zach Charbonnet",
    "espn": "4426385",
    "status": null,
    "team_abbr": "SEA",
    "pos": "RB",
    "fpts": 69.88,
    "avg": 7.85,
    "last": 8.5
  },
  {
    "name": "Josh Downs",
    "espn": "4688813",
    "status": null,
    "team_abbr": "KC",
    "pos": "WR",
    "fpts": 39.18,
    "avg": 6.8,
    "last": 1.8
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
    "name": "Dalton Kincaid",
    "espn": "4385690",
    "status": null,
    "team_abbr": "BUF",
    "pos": "TE",
    "fpts": 37.45,
    "avg": 7.9,
    "last": 2.3
  },
  {
    "name": "Kyle Monangai",
    "espn": "4608686",
    "status": null,
    "team_abbr": "CHI",
    "pos": "RB",
    "fpts": 50.43,
    "avg": 12.33,
    "last": 15.4
  },
  {
    "name": "Dallas Goedert",
    "espn": "3121023",
    "status": "Q",
    "team_abbr": "PHI",
    "pos": "TE",
    "fpts": 32.2,
    "avg": 7.13,
    "last": 1.4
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
    "name": "Jadarian Price",
    "espn": "4685512",
    "status": null,
    "team_abbr": "SEA",
    "pos": "RB",
    "fpts": 45.17,
    "avg": 5.16,
    "last": 3.9
  },
  {
    "name": "KC Concepcion",
    "espn": "4870653",
    "status": null,
    "team_abbr": "CLE",
    "pos": "WR",
    "fpts": 50.12,
    "avg": 8.08,
    "last": 8.8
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
    "name": "Spencer Shrader",
    "espn": "4571557",
    "status": null,
    "team_abbr": "IND",
    "pos": "K",
    "fpts": 49.23,
    "avg": 10.58,
    "last": 14
  },
  {
    "name": "Rico Dowdle",
    "espn": "4038815",
    "status": null,
    "team_abbr": "PIT",
    "pos": "RB",
    "fpts": 43.11,
    "avg": 6.73,
    "last": 5.9
  },
  {
    "name": "Jordyn Tyson",
    "espn": "4880281",
    "status": null,
    "team_abbr": "NO",
    "pos": "WR",
    "fpts": 43.13,
    "avg": 5.83,
    "last": 5.3
  },
  {
    "name": "Braelon Allen",
    "espn": "4685247",
    "status": null,
    "team_abbr": "NYJ",
    "pos": "RB",
    "fpts": 44.65,
    "avg": 9.78,
    "last": 7.9
  },
  {
    "name": "Jacory Croskey-Merritt",
    "espn": "4575131",
    "status": null,
    "team_abbr": "WSH",
    "pos": "RB",
    "fpts": 59.22,
    "avg": 10.26,
    "last": 14.7
  },
  {
    "name": "Chig Okonkwo",
    "espn": "4360635",
    "status": null,
    "team_abbr": "WSH",
    "pos": "TE",
    "fpts": 39.6,
    "avg": 5.69,
    "last": 4.8
  },
  {
    "name": "Khalil Shakir",
    "espn": "4373678",
    "status": null,
    "team_abbr": "BUF",
    "pos": "WR",
    "fpts": 49.68,
    "avg": 7.71,
    "last": 4.8
  },
  {
    "name": "Woody Marks",
    "espn": "4429059",
    "status": null,
    "team_abbr": "HOU",
    "pos": "RB",
    "fpts": 43.34,
    "avg": 7.72,
    "last": 6.8
  },
  {
    "name": "Courtland Sutton",
    "espn": "3128429",
    "status": null,
    "team_abbr": "DEN",
    "pos": "WR",
    "fpts": 41.2,
    "avg": 4.73,
    "last": 0.9
  },
  {
    "name": "Chris Boswell",
    "espn": "17372",
    "status": null,
    "team_abbr": "PIT",
    "pos": "K",
    "fpts": 59.38,
    "avg": 9.55,
    "last": 10
  },
  {
    "name": "Jordan Addison",
    "espn": "4429205",
    "status": "OUT",
    "team_abbr": "MIN",
    "pos": "WR",
    "fpts": 51.63,
    "avg": 6.41,
    "last": 0
  },
  {
    "name": "Tyler Shough",
    "espn": "4360689",
    "status": null,
    "team_abbr": "NO",
    "pos": "QB",
    "fpts": 87.91,
    "avg": 16.65,
    "last": 13.22
  },
  {
    "name": "Jordan Mason",
    "espn": "4360569",
    "status": null,
    "team_abbr": "MIN",
    "pos": "RB",
    "fpts": 60.42,
    "avg": 7,
    "last": 13
  },
  {
    "name": "Kenny Gainwell",
    "espn": "4371733",
    "status": null,
    "team_abbr": "TB",
    "pos": "RB",
    "fpts": 47.23,
    "avg": 6.4,
    "last": 7.9
  },
  {
    "name": "Cameron Dicker",
    "espn": "4362081",
    "status": null,
    "team_abbr": "LAC",
    "pos": "K",
    "fpts": 48.38,
    "avg": 7.55,
    "last": 4
  },
  {
    "name": "Antonio Williams",
    "espn": "5081432",
    "status": "Q",
    "team_abbr": "WSH",
    "pos": "WR",
    "fpts": 48.06,
    "avg": 7.32,
    "last": 5.2
  },
  {
    "name": "Mark Andrews",
    "espn": "3116365",
    "status": null,
    "team_abbr": "BAL",
    "pos": "TE",
    "fpts": 21.92,
    "avg": 5.07,
    "last": 3
  },
  {
    "name": "Xavier Worthy",
    "espn": "4683062",
    "status": null,
    "team_abbr": "KC",
    "pos": "WR",
    "fpts": 33,
    "avg": 5.55,
    "last": 0
  },
  {
    "name": "Bills",
    "status": null,
    "team_abbr": "BUF",
    "pos": "D/ST",
    "fpts": 38.29,
    "avg": 6.09,
    "last": 6
  },
  {
    "name": "Alvin Kamara",
    "espn": "3054850",
    "status": null,
    "team_abbr": "NO",
    "pos": "RB",
    "fpts": 20.04,
    "avg": 8.46,
    "last": 1.8
  },
  {
    "name": "Bears",
    "status": null,
    "team_abbr": "CHI",
    "pos": "D/ST",
    "fpts": 28.53,
    "avg": 7.27,
    "last": -4
  },
  {
    "name": "Brenton Strange",
    "espn": "4430539",
    "status": "Q",
    "team_abbr": "JAX",
    "pos": "TE",
    "fpts": 36.97,
    "avg": 6.9,
    "last": 8.3
  },
  {
    "name": "Tank Dell",
    "espn": "4366031",
    "status": null,
    "team_abbr": "HOU",
    "pos": "WR",
    "fpts": 41.49,
    "avg": 7.94,
    "last": 8.4
  },
  {
    "name": "Rachaad White",
    "espn": "4697815",
    "status": null,
    "team_abbr": "WSH",
    "pos": "RB",
    "fpts": 22.11,
    "avg": 6.85,
    "last": 2.1
  },
  {
    "name": "J.K. Dobbins",
    "espn": "4241985",
    "status": null,
    "team_abbr": "DEN",
    "pos": "RB",
    "fpts": 15,
    "avg": 5.8,
    "last": 0
  },
  {
    "name": "Chris Rodriguez Jr.",
    "espn": "4362619",
    "status": null,
    "team_abbr": "JAX",
    "pos": "RB",
    "fpts": 35.51,
    "avg": 7.21,
    "last": 21.8
  },
  {
    "name": "Jake Bates",
    "espn": "4689936",
    "status": null,
    "team_abbr": "DET",
    "pos": "K",
    "fpts": 58.14,
    "avg": 9.27,
    "last": 10
  },
  {
    "name": "Deshaun Watson",
    "espn": "3122840",
    "status": "D",
    "team_abbr": "CLE",
    "pos": "QB",
    "fpts": 0,
    "avg": 15.67,
    "last": 17.4
  },
  {
    "name": "Harrison Butker",
    "espn": "3055899",
    "status": null,
    "team_abbr": "KC",
    "pos": "K",
    "fpts": 0,
    "avg": 7.18,
    "last": 3
  },
  {
    "name": "Tyler Allgeier",
    "espn": "4373626",
    "status": null,
    "team_abbr": "ARI",
    "pos": "RB",
    "fpts": 29.56,
    "avg": 8.25,
    "last": 16.1
  },
  {
    "name": "DeMario Douglas",
    "espn": "4427095",
    "status": null,
    "team_abbr": "NE",
    "pos": "WR",
    "fpts": 37.74,
    "avg": 7.71,
    "last": 3
  },
  {
    "name": "RJ Harvey",
    "espn": "4568490",
    "status": "IR",
    "team_abbr": "DEN",
    "pos": "RB",
    "fpts": 39.68,
    "avg": 9.15,
    "last": 0
  },
  {
    "name": "Tre Tucker",
    "espn": "4428718",
    "status": null,
    "team_abbr": "LV",
    "pos": "WR",
    "fpts": 34.78,
    "avg": 8.59,
    "last": 2.9
  },
  {
    "name": "Lions",
    "status": null,
    "team_abbr": "DET",
    "pos": "D/ST",
    "fpts": 32.21,
    "avg": 5.18,
    "last": 0
  },
  {
    "name": "Keenan Allen",
    "espn": "15818",
    "status": null,
    "team_abbr": "SF",
    "pos": "WR",
    "fpts": 33.07,
    "avg": 7.03,
    "last": 2.3
  },
  {
    "name": "Marvin Harrison Jr.",
    "espn": "4432708",
    "status": null,
    "team_abbr": "HOU",
    "pos": "WR",
    "fpts": 40.75,
    "avg": 5.79,
    "last": 14.3
  },
  {
    "name": "Hunter Henry",
    "espn": "3046439",
    "status": null,
    "team_abbr": "NE",
    "pos": "TE",
    "fpts": 34.82,
    "avg": 6.69,
    "last": 6.3
  },
  {
    "name": "Pat Freiermuth",
    "espn": "4361411",
    "status": null,
    "team_abbr": "PIT",
    "pos": "TE",
    "fpts": 30.57,
    "avg": 7.65,
    "last": 0.6
  },
  {
    "name": "Adonai Mitchell",
    "espn": "4597500",
    "status": null,
    "team_abbr": "NYJ",
    "pos": "WR",
    "fpts": 43.31,
    "avg": 8.24,
    "last": 14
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
    "name": "Brian Thomas Jr.",
    "espn": "4432773",
    "status": null,
    "team_abbr": "JAX",
    "pos": "WR",
    "fpts": 26.85,
    "avg": 3.87,
    "last": 1.2
  },
  {
    "name": "Giants",
    "status": null,
    "team_abbr": "NYG",
    "pos": "D/ST",
    "fpts": 30.63,
    "avg": 6.09,
    "last": 6
  },
  {
    "name": "Buccaneers",
    "status": null,
    "team_abbr": "TB",
    "pos": "D/ST",
    "fpts": 40.97,
    "avg": 9.2,
    "last": -1
  },
  {
    "name": "Makai Lemon",
    "espn": "4870795",
    "status": null,
    "team_abbr": "PHI",
    "pos": "WR",
    "fpts": 33.85,
    "avg": 6.33,
    "last": 13.6
  },
  {
    "name": "Ryan Flournoy",
    "espn": "5083754",
    "status": null,
    "team_abbr": "DAL",
    "pos": "WR",
    "fpts": 26.12,
    "avg": 7.13,
    "last": 0
  },
  {
    "name": "Caleb Douglas",
    "espn": "4869645",
    "status": null,
    "team_abbr": "MIA",
    "pos": "WR",
    "fpts": 51.44,
    "avg": 8.76,
    "last": 6.4
  },
  {
    "name": "Mike Gesicki",
    "espn": "3116164",
    "status": null,
    "team_abbr": "CIN",
    "pos": "TE",
    "fpts": 35.78,
    "avg": 7.63,
    "last": 1.6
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
    "name": "Dominic Zvada",
    "espn": "5082424",
    "status": null,
    "team_abbr": "NYG",
    "pos": "K",
    "fpts": 60.79,
    "avg": 9.18,
    "last": 10
  },
  {
    "name": "Romeo Doubs",
    "espn": "4361432",
    "status": "IR",
    "team_abbr": "NE",
    "pos": "WR",
    "fpts": 0,
    "avg": 8.52,
    "last": 0
  },
  {
    "name": "Bengals",
    "status": null,
    "team_abbr": "CIN",
    "pos": "D/ST",
    "fpts": 36.39,
    "avg": 5.91,
    "last": 7
  },
  {
    "name": "Michael Pittman Jr.",
    "espn": "4035687",
    "status": null,
    "team_abbr": "PIT",
    "pos": "WR",
    "fpts": 29.05,
    "avg": 3.4,
    "last": 1.2
  },
  {
    "name": "Xavier Hutchinson",
    "espn": "4686422",
    "status": null,
    "team_abbr": "HOU",
    "pos": "WR",
    "fpts": 37.1,
    "avg": 6.55,
    "last": 1.6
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
    "name": "Chris Godwin Jr.",
    "espn": "3116165",
    "status": null,
    "team_abbr": "TB",
    "pos": "WR",
    "fpts": 27.92,
    "avg": 4.62,
    "last": 2.8
  },
  {
    "name": "J.J. McCarthy",
    "espn": "4433970",
    "status": null,
    "team_abbr": "NYG",
    "pos": "QB",
    "fpts": 95.55,
    "avg": 11.13,
    "last": 12.62
  },
  {
    "name": "Kaelon Black",
    "espn": "4696044",
    "status": null,
    "team_abbr": "SF",
    "pos": "RB",
    "fpts": 38.22,
    "avg": 4.76,
    "last": 0.6
  },
  {
    "name": "Devaughn Vele",
    "espn": "4569559",
    "status": null,
    "team_abbr": "NO",
    "pos": "WR",
    "fpts": 41.98,
    "avg": 8.7,
    "last": 10.2
  },
  {
    "name": "Browns",
    "status": null,
    "team_abbr": "CLE",
    "pos": "D/ST",
    "fpts": 30.34,
    "avg": 6,
    "last": 9
  },
  {
    "name": "Omar Cooper Jr.",
    "espn": "4723820",
    "status": "OUT",
    "team_abbr": "NYJ",
    "pos": "WR",
    "fpts": 33.28,
    "avg": 8.77,
    "last": 0
  },
  {
    "name": "Justice Hill",
    "espn": "4038441",
    "status": null,
    "team_abbr": "BAL",
    "pos": "RB",
    "fpts": 41.18,
    "avg": 7.21,
    "last": 13.5
  },
  {
    "name": "Chase McLaughlin",
    "espn": "3150744",
    "status": null,
    "team_abbr": "TB",
    "pos": "K",
    "fpts": 53.44,
    "avg": 10.2,
    "last": 3
  },
  {
    "name": "Justin Herbert",
    "espn": "4038941",
    "status": "OUT",
    "team_abbr": "LAC",
    "pos": "QB",
    "fpts": 78.24,
    "avg": 11.93,
    "last": 0
  },
  {
    "name": "Dylan Sampson",
    "espn": "5081397",
    "status": null,
    "team_abbr": "CLE",
    "pos": "RB",
    "fpts": 49.51,
    "avg": 5.95,
    "last": 4.6
  },
  {
    "name": "Jets",
    "status": null,
    "team_abbr": "NYJ",
    "pos": "D/ST",
    "fpts": 32.44,
    "avg": 5.42,
    "last": 14
  },
  {
    "name": "Patriots",
    "status": null,
    "team_abbr": "NE",
    "pos": "D/ST",
    "fpts": 22.27,
    "avg": 5,
    "last": 11
  },
  {
    "name": "Jason Sanders",
    "espn": "3124679",
    "status": null,
    "team_abbr": "NYJ",
    "pos": "K",
    "fpts": 54.55,
    "avg": 10.17,
    "last": 11
  },
  {
    "name": "Matt Gay",
    "espn": "4249087",
    "status": null,
    "team_abbr": "LV",
    "pos": "K",
    "fpts": 44.08,
    "avg": 9.58,
    "last": 13
  }
];
