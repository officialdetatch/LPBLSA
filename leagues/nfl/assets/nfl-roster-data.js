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
        "fpts": 82.54,
        "avg": 22.79,
        "last": 14.68
      },
      {
        "name": "James Cook III",
        "espn": "4379399",
        "status": null,
        "team_abbr": "BUF",
        "pos": "RB",
        "fpts": 67.75,
        "avg": 17.81,
        "last": 11.5
      },
      {
        "name": "D'Andre Swift",
        "espn": "4259545",
        "status": null,
        "team_abbr": "CHI",
        "pos": "RB",
        "fpts": 52.17,
        "avg": 15.11,
        "last": 14.5
      },
      {
        "name": "CeeDee Lamb",
        "espn": "4241389",
        "status": null,
        "team_abbr": "DAL",
        "pos": "WR",
        "fpts": 70.63,
        "avg": 18.73,
        "last": 18.4
      },
      {
        "name": "Justin Jefferson",
        "espn": "4262921",
        "status": null,
        "team_abbr": "MIN",
        "pos": "WR",
        "fpts": 65.37,
        "avg": 13.28,
        "last": 11.8
      },
      {
        "name": "Carnell Tate",
        "espn": "4871023",
        "status": null,
        "team_abbr": "TEN",
        "pos": "WR",
        "fpts": 55.38,
        "avg": 12.65,
        "last": 20.2
      },
      {
        "name": "Trey McBride",
        "espn": "4361307",
        "status": null,
        "team_abbr": "ARI",
        "pos": "TE",
        "fpts": 47.36,
        "avg": 13.11,
        "last": 11.9
      },
      {
        "name": "Jahmyr Gibbs",
        "espn": "4429795",
        "status": null,
        "team_abbr": "DET",
        "pos": "RB",
        "fpts": 90.75,
        "avg": 27.12,
        "last": 0
      },
      {
        "name": "Blake Corum",
        "espn": "4429096",
        "status": null,
        "team_abbr": "LAR",
        "pos": "RB",
        "fpts": 55.33,
        "avg": 12.32,
        "last": 11.6
      },
      {
        "name": "Jordan Love",
        "espn": "4036378",
        "status": null,
        "team_abbr": "GB",
        "pos": "QB",
        "fpts": 73.69,
        "avg": 19.81,
        "last": 29.28
      },
      {
        "name": "Chiefs",
        "status": null,
        "team_abbr": "KC",
        "pos": "D/ST",
        "fpts": 31.54,
        "avg": 6.92,
        "last": 4
      },
      {
        "name": "Brandon Aubrey",
        "espn": "3953687",
        "status": null,
        "team_abbr": "DAL",
        "pos": "K",
        "fpts": 38.79,
        "avg": 8.85,
        "last": 4
      }
    ],
    "bench": [
      {
        "name": "Trevor Lawrence",
        "espn": "4360310",
        "status": "OUT",
        "team_abbr": "JAX",
        "pos": "QB",
        "fpts": 55.44,
        "avg": 16.99,
        "last": 7.2
      },
      {
        "name": "Parker Washington",
        "espn": "4432620",
        "status": null,
        "team_abbr": "JAX",
        "pos": "WR",
        "fpts": 52.18,
        "avg": 13.41,
        "last": 0
      },
      {
        "name": "Aaron Jones Sr.",
        "espn": "3042519",
        "status": null,
        "team_abbr": "MIN",
        "pos": "RB",
        "fpts": 38.02,
        "avg": 10.32,
        "last": 8.2
      },
      {
        "name": "DJ Moore",
        "espn": "3915416",
        "status": null,
        "team_abbr": "BUF",
        "pos": "WR",
        "fpts": 44.58,
        "avg": 11.44,
        "last": 26.3
      },
      {
        "name": "Jake Bates",
        "espn": "4689936",
        "status": null,
        "team_abbr": "DET",
        "pos": "K",
        "fpts": 37.1,
        "avg": 9.08,
        "last": 9
      },
      {
        "name": "AJ Barner",
        "espn": "4576297",
        "status": null,
        "team_abbr": "SEA",
        "pos": "TE",
        "fpts": 26.65,
        "avg": 5.89,
        "last": 6.5
      }
    ],
    "ir": []
  },
  "peters": {
    "starters": [
      {
        "name": "Jared Goff",
        "espn": "3046779",
        "status": null,
        "team_abbr": "DET",
        "pos": "QB",
        "fpts": 68.18,
        "avg": 18.86,
        "last": 25.84
      },
      {
        "name": "Kenneth Walker III",
        "espn": "4567048",
        "status": null,
        "team_abbr": "KC",
        "pos": "RB",
        "fpts": 83.77,
        "avg": 20.99,
        "last": 9
      },
      {
        "name": "Bucky Irving",
        "espn": "4596448",
        "status": "OUT",
        "team_abbr": "TB",
        "pos": "RB",
        "fpts": 55.06,
        "avg": 17.03,
        "last": 7.8
      },
      {
        "name": "Ja'Marr Chase",
        "espn": "4362628",
        "status": null,
        "team_abbr": "CIN",
        "pos": "WR",
        "fpts": 68.18,
        "avg": 15.7,
        "last": 11.5
      },
      {
        "name": "Mike Evans",
        "espn": "16737",
        "status": "Q",
        "team_abbr": "SF",
        "pos": "WR",
        "fpts": 47.97,
        "avg": 11.19,
        "last": 13.1
      },
      {
        "name": "DK Metcalf",
        "espn": "4047650",
        "status": null,
        "team_abbr": "PIT",
        "pos": "WR",
        "fpts": 40.21,
        "avg": 8.16,
        "last": 10.6
      },
      {
        "name": "George Kittle",
        "espn": "3040151",
        "status": null,
        "team_abbr": "SF",
        "pos": "TE",
        "fpts": 46.45,
        "avg": 12.12,
        "last": 11.8
      },
      {
        "name": "Harold Fannin Jr.",
        "espn": "5083076",
        "status": null,
        "team_abbr": "CLE",
        "pos": "TE",
        "fpts": 36.93,
        "avg": 9.72,
        "last": 13.5
      },
      {
        "name": "Tony Pollard",
        "espn": "3916148",
        "status": null,
        "team_abbr": "TEN",
        "pos": "RB",
        "fpts": 69.13,
        "avg": 14.28,
        "last": 22.3
      },
      {
        "name": "Dak Prescott",
        "espn": "2577417",
        "status": null,
        "team_abbr": "DAL",
        "pos": "QB",
        "fpts": 75.15,
        "avg": 20.86,
        "last": 7.82
      },
      {
        "name": "Seahawks",
        "status": null,
        "team_abbr": "SEA",
        "pos": "D/ST",
        "fpts": 31.97,
        "avg": 9.14,
        "last": 6
      },
      {
        "name": "Jason Myers",
        "espn": "2473037",
        "status": null,
        "team_abbr": "SEA",
        "pos": "K",
        "fpts": 33.35,
        "avg": 8.5,
        "last": 15
      }
    ],
    "bench": [
      {
        "name": "Patrick Mahomes",
        "espn": "3139477",
        "status": null,
        "team_abbr": "KC",
        "pos": "QB",
        "fpts": 73.92,
        "avg": 18.2,
        "last": 13.92
      },
      {
        "name": "Derrick Henry",
        "espn": "3043078",
        "status": null,
        "team_abbr": "BAL",
        "pos": "RB",
        "fpts": 55.38,
        "avg": 14.43,
        "last": 8.6
      },
      {
        "name": "Rashee Rice",
        "espn": "4428331",
        "status": null,
        "team_abbr": "KC",
        "pos": "WR",
        "fpts": 31.44,
        "avg": 7.89,
        "last": 4
      },
      {
        "name": "Ravens",
        "status": null,
        "team_abbr": "BAL",
        "pos": "D/ST",
        "fpts": 18.9,
        "avg": 5,
        "last": 12
      },
      {
        "name": "Breece Hall",
        "espn": "4427366",
        "status": null,
        "team_abbr": "NYJ",
        "pos": "RB",
        "fpts": 45.51,
        "avg": 10.93,
        "last": 7.1
      },
      {
        "name": "Denzel Boston",
        "espn": "4832800",
        "status": "Q",
        "team_abbr": "CLE",
        "pos": "WR",
        "fpts": 36.8,
        "avg": 7.78,
        "last": 2.2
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
        "fpts": 75.06,
        "avg": 19.58,
        "last": 13.26
      },
      {
        "name": "Chuba Hubbard",
        "espn": "4241416",
        "status": null,
        "team_abbr": "CAR",
        "pos": "RB",
        "fpts": 76.63,
        "avg": 21.77,
        "last": 38.5
      },
      {
        "name": "Jaylen Warren",
        "espn": "4569987",
        "status": null,
        "team_abbr": "PIT",
        "pos": "RB",
        "fpts": 59.5,
        "avg": 12.46,
        "last": 7.9
      },
      {
        "name": "Jaxon Smith-Njigba",
        "espn": "4430878",
        "status": null,
        "team_abbr": "SEA",
        "pos": "WR",
        "fpts": 69.61,
        "avg": 21.77,
        "last": 15
      },
      {
        "name": "Drake London",
        "espn": "4426502",
        "status": null,
        "team_abbr": "ATL",
        "pos": "WR",
        "fpts": 51.41,
        "avg": 12.98,
        "last": 22.6
      },
      {
        "name": "Tee Higgins",
        "espn": "4239993",
        "status": null,
        "team_abbr": "CIN",
        "pos": "WR",
        "fpts": 47,
        "avg": 14.75,
        "last": 6.1
      },
      {
        "name": "Isaiah Likely",
        "espn": "4361050",
        "status": null,
        "team_abbr": "NYG",
        "pos": "TE",
        "fpts": 44.22,
        "avg": 12.91,
        "last": 16.1
      },
      {
        "name": "Jonah Coleman",
        "espn": "4702555",
        "status": null,
        "team_abbr": "DEN",
        "pos": "RB",
        "fpts": 62.28,
        "avg": 14.08,
        "last": 10.4
      },
      {
        "name": "Ashton Jeanty",
        "espn": "4890973",
        "status": null,
        "team_abbr": "LV",
        "pos": "RB",
        "fpts": 57.1,
        "avg": 13.45,
        "last": 10.5
      },
      {
        "name": "Bo Nix",
        "espn": "4426338",
        "status": null,
        "team_abbr": "DEN",
        "pos": "QB",
        "fpts": 67.31,
        "avg": 14.1,
        "last": 17.16
      },
      {
        "name": "49ers",
        "status": null,
        "team_abbr": "SF",
        "pos": "D/ST",
        "fpts": 33.19,
        "avg": 8.79,
        "last": 8
      },
      {
        "name": "Ka'imi Fairbairn",
        "espn": "2971573",
        "status": null,
        "team_abbr": "HOU",
        "pos": "K",
        "fpts": 43.8,
        "avg": 10.77,
        "last": 15
      }
    ],
    "bench": [
      {
        "name": "Chase Brown",
        "espn": "4362238",
        "status": null,
        "team_abbr": "CIN",
        "pos": "RB",
        "fpts": 50.02,
        "avg": 11.01,
        "last": 19
      },
      {
        "name": "Malik Nabers",
        "espn": "4595348",
        "status": null,
        "team_abbr": "NYG",
        "pos": "WR",
        "fpts": 49.12,
        "avg": 11.28,
        "last": 10.1
      },
      {
        "name": "Vikings",
        "status": null,
        "team_abbr": "MIN",
        "pos": "D/ST",
        "fpts": 24.09,
        "avg": 10.92,
        "last": 13
      },
      {
        "name": "Jalen Coker",
        "espn": "4695883",
        "status": null,
        "team_abbr": "CAR",
        "pos": "WR",
        "fpts": 41.43,
        "avg": 9.77,
        "last": 13
      },
      {
        "name": "Fernando Mendoza",
        "espn": "4837248",
        "status": null,
        "team_abbr": "LV",
        "pos": "QB",
        "fpts": 66.63,
        "avg": 8.76,
        "last": 10.34
      },
      {
        "name": "T.J. Hockenson",
        "espn": "4036133",
        "status": "Q",
        "team_abbr": "MIN",
        "pos": "TE",
        "fpts": 35.66,
        "avg": 9.06,
        "last": 7.3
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
        "fpts": 90.01,
        "avg": 22.81,
        "last": 22.58
      },
      {
        "name": "Bijan Robinson",
        "espn": "4430807",
        "status": null,
        "team_abbr": "ATL",
        "pos": "RB",
        "fpts": 76.36,
        "avg": 17.74,
        "last": 12.9
      },
      {
        "name": "Bhayshul Tuten",
        "espn": "4882093",
        "status": null,
        "team_abbr": "JAX",
        "pos": "RB",
        "fpts": 60.57,
        "avg": 14.47,
        "last": 13.9
      },
      {
        "name": "Christian Watson",
        "espn": "4248528",
        "status": null,
        "team_abbr": "GB",
        "pos": "WR",
        "fpts": 53.28,
        "avg": 15.71,
        "last": 13.8
      },
      {
        "name": "Matthew Golden",
        "espn": "4701936",
        "status": null,
        "team_abbr": "GB",
        "pos": "WR",
        "fpts": 59.09,
        "avg": 15.18,
        "last": 23.4
      },
      {
        "name": "DeVonta Smith",
        "espn": "4241478",
        "status": null,
        "team_abbr": "PHI",
        "pos": "WR",
        "fpts": 49.47,
        "avg": 14.67,
        "last": 17.9
      },
      {
        "name": "Travis Kelce",
        "espn": "15847",
        "status": null,
        "team_abbr": "KC",
        "pos": "TE",
        "fpts": 38.86,
        "avg": 10.98,
        "last": 19.5
      },
      {
        "name": "Kyren Williams",
        "espn": "4430737",
        "status": null,
        "team_abbr": "LAR",
        "pos": "RB",
        "fpts": 39.37,
        "avg": 12.72,
        "last": 3.5
      },
      {
        "name": "Rhamondre Stevenson",
        "espn": "4569173",
        "status": null,
        "team_abbr": "NE",
        "pos": "RB",
        "fpts": 51.28,
        "avg": 12.37,
        "last": 5.5
      },
      {
        "name": "Caleb Williams",
        "espn": "4431611",
        "status": null,
        "team_abbr": "CHI",
        "pos": "QB",
        "fpts": 68.06,
        "avg": 20.01,
        "last": 32.04
      },
      {
        "name": "Bears",
        "status": null,
        "team_abbr": "CHI",
        "pos": "D/ST",
        "fpts": 19.7,
        "avg": 6.79,
        "last": 1
      },
      {
        "name": "Cam Little",
        "espn": "4686361",
        "status": null,
        "team_abbr": "JAX",
        "pos": "K",
        "fpts": 42.29,
        "avg": 10.62,
        "last": 9
      }
    ],
    "bench": [
      {
        "name": "Sam LaPorta",
        "espn": "4430027",
        "status": null,
        "team_abbr": "DET",
        "pos": "TE",
        "fpts": 32.62,
        "avg": 8.15,
        "last": 4.3
      },
      {
        "name": "Zay Flowers",
        "espn": "4429615",
        "status": null,
        "team_abbr": "BAL",
        "pos": "WR",
        "fpts": 46.12,
        "avg": 13.59,
        "last": 16.8
      },
      {
        "name": "Jameson Williams",
        "espn": "4426388",
        "status": null,
        "team_abbr": "DET",
        "pos": "WR",
        "fpts": 43.95,
        "avg": 12.18,
        "last": 28.5
      },
      {
        "name": "Chris Rodriguez Jr.",
        "espn": "4362619",
        "status": null,
        "team_abbr": "JAX",
        "pos": "RB",
        "fpts": 0,
        "avg": 6.83,
        "last": 0
      },
      {
        "name": "Rome Odunze",
        "espn": "4431299",
        "status": null,
        "team_abbr": "CHI",
        "pos": "WR",
        "fpts": 42.99,
        "avg": 10.81,
        "last": 12.7
      },
      {
        "name": "Tommy DeVito",
        "espn": "4240391",
        "status": "Q",
        "team_abbr": "NE",
        "pos": "QB",
        "fpts": 60.1,
        "avg": 6.95,
        "last": 2.82
      }
    ],
    "ir": [
      {
        "name": "Davante Adams",
        "espn": "16800",
        "status": "IR",
        "team_abbr": "LAR",
        "pos": "WR",
        "fpts": 20.14,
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
        "fpts": 87.11,
        "avg": 23.4,
        "last": 32.54
      },
      {
        "name": "Christian McCaffrey",
        "espn": "3117251",
        "status": null,
        "team_abbr": "SF",
        "pos": "RB",
        "fpts": 76.48,
        "avg": 20.14,
        "last": 24.7
      },
      {
        "name": "Jonathan Taylor",
        "espn": "4242335",
        "status": null,
        "team_abbr": "IND",
        "pos": "RB",
        "fpts": 61.82,
        "avg": 16.12,
        "last": 21.5
      },
      {
        "name": "George Pickens",
        "espn": "4426354",
        "status": null,
        "team_abbr": "DAL",
        "pos": "WR",
        "fpts": 48.53,
        "avg": 13.01,
        "last": 3.8
      },
      {
        "name": "Chris Olave",
        "espn": "4361370",
        "status": null,
        "team_abbr": "NO",
        "pos": "WR",
        "fpts": 51.1,
        "avg": 13.42,
        "last": 24.1
      },
      {
        "name": "Tetairoa McMillan",
        "espn": "4685472",
        "status": null,
        "team_abbr": "CAR",
        "pos": "WR",
        "fpts": 47.53,
        "avg": 12.98,
        "last": 15.6
      },
      {
        "name": "Brock Bowers",
        "espn": "4432665",
        "status": null,
        "team_abbr": "LV",
        "pos": "TE",
        "fpts": 47.96,
        "avg": 14.64,
        "last": 7
      },
      {
        "name": "Amon-Ra St. Brown",
        "espn": "4374302",
        "status": null,
        "team_abbr": "DET",
        "pos": "WR",
        "fpts": 59.63,
        "avg": 16.19,
        "last": 20.2
      },
      {
        "name": "Javonte Williams",
        "espn": "4361579",
        "status": null,
        "team_abbr": "DAL",
        "pos": "RB",
        "fpts": 63.16,
        "avg": 16.56,
        "last": 6.1
      },
      {
        "name": "Jayden Daniels",
        "espn": "4426348",
        "status": null,
        "team_abbr": "WSH",
        "pos": "QB",
        "fpts": 68.16,
        "avg": 15.93,
        "last": 14.66
      },
      {
        "name": "Commanders",
        "status": null,
        "team_abbr": "WSH",
        "pos": "D/ST",
        "fpts": 23.02,
        "avg": 5.54,
        "last": 3
      },
      {
        "name": "Will Reichard",
        "espn": "4567104",
        "status": null,
        "team_abbr": "MIN",
        "pos": "K",
        "fpts": 40.33,
        "avg": 9.77,
        "last": 6
      }
    ],
    "bench": [
      {
        "name": "Saquon Barkley",
        "espn": "3929630",
        "status": "Q",
        "team_abbr": "PHI",
        "pos": "RB",
        "fpts": 38.51,
        "avg": 8.74,
        "last": 6.6
      },
      {
        "name": "Nico Collins",
        "espn": "4258173",
        "status": null,
        "team_abbr": "HOU",
        "pos": "WR",
        "fpts": 43.61,
        "avg": 12.62,
        "last": 11.8
      },
      {
        "name": "Kyle Pitts Sr.",
        "espn": "4360248",
        "status": null,
        "team_abbr": "ATL",
        "pos": "TE",
        "fpts": 26.03,
        "avg": 5.97,
        "last": 4.8
      },
      {
        "name": "Garrett Wilson",
        "espn": "4569618",
        "status": null,
        "team_abbr": "NYJ",
        "pos": "WR",
        "fpts": 40.68,
        "avg": 10.52,
        "last": 7.1
      },
      {
        "name": "Bryce Young",
        "espn": "4685720",
        "status": null,
        "team_abbr": "CAR",
        "pos": "QB",
        "fpts": 64.81,
        "avg": 18.4,
        "last": 28.18
      },
      {
        "name": "Tyler Bass",
        "espn": "3917232",
        "status": null,
        "team_abbr": "BUF",
        "pos": "K",
        "fpts": 37.88,
        "avg": 10.43,
        "last": 9
      }
    ],
    "ir": [
      {
        "name": "Jeremiyah Love",
        "espn": "4870808",
        "status": "IR",
        "team_abbr": "ARI",
        "pos": "RB",
        "fpts": 33.66,
        "avg": 7.98,
        "last": 0
      }
    ]
  }
};

window.FREE_AGENTS = [
  {
    "name": "Josh Jacobs",
    "espn": "4047365",
    "status": null,
    "team_abbr": "GB",
    "pos": "RB",
    "fpts": 60.22,
    "avg": 12.82,
    "last": 16.6
  },
  {
    "name": "Zach Charbonnet",
    "espn": "4426385",
    "status": "Q",
    "team_abbr": "SEA",
    "pos": "RB",
    "fpts": 68.19,
    "avg": 11.43,
    "last": 7.2
  },
  {
    "name": "Luther Burden III",
    "espn": "4685278",
    "status": null,
    "team_abbr": "CHI",
    "pos": "WR",
    "fpts": 40.48,
    "avg": 11.24,
    "last": 18.2
  },
  {
    "name": "Omarion Hampton",
    "espn": "4685382",
    "status": null,
    "team_abbr": "LAC",
    "pos": "RB",
    "fpts": 43.09,
    "avg": 9.45,
    "last": 6.6
  },
  {
    "name": "Tyler Warren",
    "espn": "4431459",
    "status": null,
    "team_abbr": "IND",
    "pos": "TE",
    "fpts": 28.23,
    "avg": 7.58,
    "last": 4.9
  },
  {
    "name": "Emeka Egbuka",
    "espn": "4567750",
    "status": null,
    "team_abbr": "TB",
    "pos": "WR",
    "fpts": 37.73,
    "avg": 8.8,
    "last": 6.4
  },
  {
    "name": "Cam Skattebo",
    "espn": "4696981",
    "status": null,
    "team_abbr": "NYG",
    "pos": "RB",
    "fpts": 41.07,
    "avg": 9.76,
    "last": 5.7
  },
  {
    "name": "Quinshon Judkins",
    "espn": "4685702",
    "status": "OUT",
    "team_abbr": "CLE",
    "pos": "RB",
    "fpts": 37.43,
    "avg": 10.25,
    "last": 0
  },
  {
    "name": "Broncos",
    "status": null,
    "team_abbr": "DEN",
    "pos": "D/ST",
    "fpts": 31.13,
    "avg": 6.85,
    "last": 3
  },
  {
    "name": "Ladd McConkey",
    "espn": "4612826",
    "status": null,
    "team_abbr": "LAC",
    "pos": "WR",
    "fpts": 40.71,
    "avg": 8.92,
    "last": 2.8
  },
  {
    "name": "Travis Etienne Jr.",
    "espn": "4239996",
    "status": null,
    "team_abbr": "NO",
    "pos": "RB",
    "fpts": 51.17,
    "avg": 9.2,
    "last": 13.4
  },
  {
    "name": "Stefon Diggs",
    "espn": "2976212",
    "status": null,
    "team_abbr": "WSH",
    "pos": "WR",
    "fpts": 32.83,
    "avg": 10.04,
    "last": 6.8
  },
  {
    "name": "Steelers",
    "status": null,
    "team_abbr": "PIT",
    "pos": "D/ST",
    "fpts": 29.58,
    "avg": 8.54,
    "last": 4
  },
  {
    "name": "Deebo Samuel Sr.",
    "espn": "3126486",
    "status": "Q",
    "team_abbr": "SF",
    "pos": "WR",
    "fpts": 48.25,
    "avg": 11.56,
    "last": 7.5
  },
  {
    "name": "Ollie Gordon II",
    "espn": "4711533",
    "status": "Q",
    "team_abbr": "MIA",
    "pos": "RB",
    "fpts": 49.63,
    "avg": 9.73,
    "last": 0
  },
  {
    "name": "Colston Loveland",
    "espn": "4723086",
    "status": "OUT",
    "team_abbr": "CHI",
    "pos": "TE",
    "fpts": 15.06,
    "avg": 6.75,
    "last": 0
  },
  {
    "name": "Jakobi Meyers",
    "espn": "3916433",
    "status": null,
    "team_abbr": "JAX",
    "pos": "WR",
    "fpts": 34.43,
    "avg": 9.16,
    "last": 19.3
  },
  {
    "name": "Kyle Monangai",
    "espn": "4608686",
    "status": null,
    "team_abbr": "CHI",
    "pos": "RB",
    "fpts": 37.05,
    "avg": 12.16,
    "last": 12.4
  },
  {
    "name": "KC Concepcion",
    "espn": "4870653",
    "status": null,
    "team_abbr": "CLE",
    "pos": "WR",
    "fpts": 38.8,
    "avg": 9.02,
    "last": 12.4
  },
  {
    "name": "Jaylen Waddle",
    "espn": "4372016",
    "status": null,
    "team_abbr": "DEN",
    "pos": "WR",
    "fpts": 28.4,
    "avg": 7.55,
    "last": 7.7
  },
  {
    "name": "Jacory Croskey-Merritt",
    "espn": "4575131",
    "status": null,
    "team_abbr": "WSH",
    "pos": "RB",
    "fpts": 43.95,
    "avg": 10.79,
    "last": 13.9
  },
  {
    "name": "Josh Downs",
    "espn": "4688813",
    "status": null,
    "team_abbr": "KC",
    "pos": "WR",
    "fpts": 32.8,
    "avg": 6.92,
    "last": 2.7
  },
  {
    "name": "Dalton Kincaid",
    "espn": "4385690",
    "status": null,
    "team_abbr": "BUF",
    "pos": "TE",
    "fpts": 25.46,
    "avg": 7.54,
    "last": 1.1
  },
  {
    "name": "Khalil Shakir",
    "espn": "4373678",
    "status": null,
    "team_abbr": "BUF",
    "pos": "WR",
    "fpts": 38.26,
    "avg": 10.11,
    "last": 22.5
  },
  {
    "name": "Spencer Shrader",
    "espn": "4571557",
    "status": null,
    "team_abbr": "IND",
    "pos": "K",
    "fpts": 42.57,
    "avg": 10.31,
    "last": 7
  },
  {
    "name": "RJ Harvey",
    "espn": "4568490",
    "status": null,
    "team_abbr": "DEN",
    "pos": "RB",
    "fpts": 37.52,
    "avg": 10.2,
    "last": 11.6
  },
  {
    "name": "Texans",
    "status": null,
    "team_abbr": "HOU",
    "pos": "D/ST",
    "fpts": 24.8,
    "avg": 5.46,
    "last": 5
  },
  {
    "name": "Matthew Stafford",
    "espn": "12483",
    "status": null,
    "team_abbr": "LAR",
    "pos": "QB",
    "fpts": 45.63,
    "avg": 13.96,
    "last": 5.04
  },
  {
    "name": "Sean Tucker",
    "espn": "4430871",
    "status": null,
    "team_abbr": "TB",
    "pos": "RB",
    "fpts": 23.98,
    "avg": 2.16,
    "last": 2.4
  },
  {
    "name": "Emmett Johnson",
    "espn": "4832955",
    "status": null,
    "team_abbr": "KC",
    "pos": "RB",
    "fpts": 20.78,
    "avg": 10.05,
    "last": 0.4
  },
  {
    "name": "Buccaneers",
    "status": null,
    "team_abbr": "TB",
    "pos": "D/ST",
    "fpts": 23.96,
    "avg": 8.31,
    "last": 9
  },
  {
    "name": "Jason Sanders",
    "espn": "3124679",
    "status": null,
    "team_abbr": "NYJ",
    "pos": "K",
    "fpts": 50.79,
    "avg": 10.77,
    "last": 18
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
    "name": "Tyler Allgeier",
    "espn": "4373626",
    "status": null,
    "team_abbr": "ARI",
    "pos": "RB",
    "fpts": 32.8,
    "avg": 9.25,
    "last": 21.3
  },
  {
    "name": "Kirk Cousins",
    "espn": "14880",
    "status": null,
    "team_abbr": "MIN",
    "pos": "QB",
    "fpts": 56.96,
    "avg": 16.47,
    "last": 4.54
  },
  {
    "name": "Jaguars",
    "status": null,
    "team_abbr": "JAX",
    "pos": "D/ST",
    "fpts": 27.99,
    "avg": 6.77,
    "last": 10
  },
  {
    "name": "Jordan Addison",
    "espn": "4429205",
    "status": null,
    "team_abbr": "MIN",
    "pos": "WR",
    "fpts": 29.41,
    "avg": 6.33,
    "last": 8
  },
  {
    "name": "Braelon Allen",
    "espn": "4685247",
    "status": null,
    "team_abbr": "NYJ",
    "pos": "RB",
    "fpts": 37.48,
    "avg": 9.63,
    "last": 7.8
  },
  {
    "name": "Browns",
    "status": null,
    "team_abbr": "CLE",
    "pos": "D/ST",
    "fpts": 27.42,
    "avg": 6.54,
    "last": 8
  },
  {
    "name": "Woody Marks",
    "espn": "4429059",
    "status": null,
    "team_abbr": "HOU",
    "pos": "RB",
    "fpts": 37.79,
    "avg": 7.59,
    "last": 7
  },
  {
    "name": "Jordan Mason",
    "espn": "4360569",
    "status": null,
    "team_abbr": "MIN",
    "pos": "RB",
    "fpts": 35.01,
    "avg": 7.89,
    "last": 10.5
  },
  {
    "name": "Puka Nacua",
    "espn": "4426515",
    "status": "IR",
    "team_abbr": "LAR",
    "pos": "WR",
    "fpts": 0,
    "avg": 19.8,
    "last": 0
  },
  {
    "name": "Rams",
    "status": null,
    "team_abbr": "LAR",
    "pos": "D/ST",
    "fpts": 30.16,
    "avg": 6.15,
    "last": 0
  },
  {
    "name": "Cam Ward",
    "espn": "4688380",
    "status": null,
    "team_abbr": "TEN",
    "pos": "QB",
    "fpts": 70.3,
    "avg": 16.46,
    "last": 21.54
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
    "name": "Pat Bryant",
    "espn": "4600981",
    "status": null,
    "team_abbr": "DEN",
    "pos": "WR",
    "fpts": 36.34,
    "avg": 10.59,
    "last": 15.9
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
    "name": "Chig Okonkwo",
    "espn": "4360635",
    "status": null,
    "team_abbr": "WSH",
    "pos": "TE",
    "fpts": 27.55,
    "avg": 5.1,
    "last": 2.7
  },
  {
    "name": "Cameron Dicker",
    "espn": "4362081",
    "status": null,
    "team_abbr": "LAC",
    "pos": "K",
    "fpts": 33.47,
    "avg": 7.36,
    "last": 0
  },
  {
    "name": "Tucker Kraft",
    "espn": "4572680",
    "status": "IR",
    "team_abbr": "GB",
    "pos": "TE",
    "fpts": 0,
    "avg": 6.62,
    "last": 6.7
  },
  {
    "name": "Chris Boswell",
    "espn": "17372",
    "status": "Q",
    "team_abbr": "PIT",
    "pos": "K",
    "fpts": 29.72,
    "avg": 9.46,
    "last": 11
  },
  {
    "name": "Rico Dowdle",
    "espn": "4038815",
    "status": null,
    "team_abbr": "PIT",
    "pos": "RB",
    "fpts": 28.52,
    "avg": 5.66,
    "last": 3
  },
  {
    "name": "Dallas Goedert",
    "espn": "3121023",
    "status": "OUT",
    "team_abbr": "PHI",
    "pos": "TE",
    "fpts": 16.99,
    "avg": 7.13,
    "last": 0
  },
  {
    "name": "Anthony Richardson Sr.",
    "espn": "4429084",
    "status": null,
    "team_abbr": "IND",
    "pos": "QB",
    "fpts": 63.17,
    "avg": 8.87,
    "last": 26.5
  },
  {
    "name": "Marvin Harrison Jr.",
    "espn": "4432708",
    "status": null,
    "team_abbr": "HOU",
    "pos": "WR",
    "fpts": 32.88,
    "avg": 5.94,
    "last": 6.3
  },
  {
    "name": "Courtland Sutton",
    "espn": "3128429",
    "status": null,
    "team_abbr": "DEN",
    "pos": "WR",
    "fpts": 26.17,
    "avg": 4.35,
    "last": 4.5
  },
  {
    "name": "Bills",
    "status": null,
    "team_abbr": "BUF",
    "pos": "D/ST",
    "fpts": 23.21,
    "avg": 4.64,
    "last": -1
  },
  {
    "name": "David Montgomery",
    "espn": "4035538",
    "status": "IR",
    "team_abbr": "HOU",
    "pos": "RB",
    "fpts": 0,
    "avg": 8.46,
    "last": 0
  },
  {
    "name": "Packers",
    "status": null,
    "team_abbr": "GB",
    "pos": "D/ST",
    "fpts": 18.27,
    "avg": 6.38,
    "last": 0
  },
  {
    "name": "Cade Otton",
    "espn": "4243331",
    "status": null,
    "team_abbr": "TB",
    "pos": "TE",
    "fpts": 28.56,
    "avg": 5.17,
    "last": 17
  },
  {
    "name": "Dylan Sampson",
    "espn": "5081397",
    "status": null,
    "team_abbr": "CLE",
    "pos": "RB",
    "fpts": 30.82,
    "avg": 7.3,
    "last": 13.1
  },
  {
    "name": "Keenan Allen",
    "espn": "15818",
    "status": null,
    "team_abbr": "SF",
    "pos": "WR",
    "fpts": 24.01,
    "avg": 7.39,
    "last": 2.3
  },
  {
    "name": "Xavier Worthy",
    "espn": "4683062",
    "status": null,
    "team_abbr": "KC",
    "pos": "WR",
    "fpts": 18.21,
    "avg": 5.24,
    "last": 0
  },
  {
    "name": "Hunter Henry",
    "espn": "3046439",
    "status": null,
    "team_abbr": "NE",
    "pos": "TE",
    "fpts": 23.61,
    "avg": 6.9,
    "last": 5.8
  },
  {
    "name": "Drew Stevens",
    "espn": "5081335",
    "status": null,
    "team_abbr": "WSH",
    "pos": "K",
    "fpts": 40.66,
    "avg": 9.69,
    "last": 10
  },
  {
    "name": "Jordyn Tyson",
    "espn": "4880281",
    "status": null,
    "team_abbr": "NO",
    "pos": "WR",
    "fpts": 28.1,
    "avg": 6.37,
    "last": 10.1
  },
  {
    "name": "J.K. Dobbins",
    "espn": "4241985",
    "status": null,
    "team_abbr": "JAX",
    "pos": "RB",
    "fpts": 20.47,
    "avg": 6.25,
    "last": 10.7
  },
  {
    "name": "Mark Andrews",
    "espn": "3116365",
    "status": null,
    "team_abbr": "BAL",
    "pos": "TE",
    "fpts": 13.74,
    "avg": 4.75,
    "last": 0.9
  },
  {
    "name": "Lions",
    "status": null,
    "team_abbr": "DET",
    "pos": "D/ST",
    "fpts": 25.19,
    "avg": 5.46,
    "last": 4
  },
  {
    "name": "Justice Hill",
    "espn": "4038441",
    "status": null,
    "team_abbr": "BAL",
    "pos": "RB",
    "fpts": 28.64,
    "avg": 7.53,
    "last": 11.4
  },
  {
    "name": "Pat Freiermuth",
    "espn": "4361411",
    "status": null,
    "team_abbr": "PIT",
    "pos": "TE",
    "fpts": 25.47,
    "avg": 7.85,
    "last": 7.2
  },
  {
    "name": "Makai Lemon",
    "espn": "4870795",
    "status": null,
    "team_abbr": "PHI",
    "pos": "WR",
    "fpts": 23.41,
    "avg": 6.31,
    "last": 8.4
  },
  {
    "name": "Caleb Douglas",
    "espn": "4869645",
    "status": null,
    "team_abbr": "MIA",
    "pos": "WR",
    "fpts": 36.63,
    "avg": 9,
    "last": 10.9
  },
  {
    "name": "Brenton Strange",
    "espn": "4430539",
    "status": null,
    "team_abbr": "JAX",
    "pos": "TE",
    "fpts": 21.26,
    "avg": 6.33,
    "last": 0
  },
  {
    "name": "Sam Darnold",
    "espn": "3912547",
    "status": null,
    "team_abbr": "SEA",
    "pos": "QB",
    "fpts": 54.76,
    "avg": 14.52,
    "last": 16.74
  },
  {
    "name": "Baker Mayfield",
    "espn": "3052587",
    "status": null,
    "team_abbr": "TB",
    "pos": "QB",
    "fpts": 65.29,
    "avg": 13.25,
    "last": 28.24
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
    "name": "Tank Dell",
    "espn": "4366031",
    "status": null,
    "team_abbr": "HOU",
    "pos": "WR",
    "fpts": 22.46,
    "avg": 6.96,
    "last": 4.5
  },
  {
    "name": "TreVeyon Henderson",
    "espn": "4432710",
    "status": "IR",
    "team_abbr": "NE",
    "pos": "RB",
    "fpts": 10.74,
    "avg": 5.22,
    "last": 0
  },
  {
    "name": "Rachaad White",
    "espn": "4697815",
    "status": null,
    "team_abbr": "WSH",
    "pos": "RB",
    "fpts": 11.47,
    "avg": 5.96,
    "last": 3
  },
  {
    "name": "Adonai Mitchell",
    "espn": "4597500",
    "status": null,
    "team_abbr": "NYJ",
    "pos": "WR",
    "fpts": 32.21,
    "avg": 8.06,
    "last": 6.6
  },
  {
    "name": "Jadarian Price",
    "espn": "4685512",
    "status": "IR",
    "team_abbr": "SEA",
    "pos": "RB",
    "fpts": 0,
    "avg": 5.16,
    "last": 0
  },
  {
    "name": "Tre Tucker",
    "espn": "4428718",
    "status": null,
    "team_abbr": "LV",
    "pos": "WR",
    "fpts": 27.3,
    "avg": 9.25,
    "last": 17.2
  },
  {
    "name": "Romeo Doubs",
    "espn": "4361432",
    "status": null,
    "team_abbr": "NE",
    "pos": "WR",
    "fpts": 35.26,
    "avg": 7.74,
    "last": 7.4
  },
  {
    "name": "Alvin Kamara",
    "espn": "3054850",
    "status": null,
    "team_abbr": "NO",
    "pos": "RB",
    "fpts": 6.21,
    "avg": 7.22,
    "last": 1
  },
  {
    "name": "Eagles",
    "status": null,
    "team_abbr": "PHI",
    "pos": "D/ST",
    "fpts": 13.8,
    "avg": 3.43,
    "last": 2
  },
  {
    "name": "Devaughn Vele",
    "espn": "4569559",
    "status": null,
    "team_abbr": "NO",
    "pos": "WR",
    "fpts": 26.76,
    "avg": 8.52,
    "last": 4.6
  },
  {
    "name": "DeMario Douglas",
    "espn": "4427095",
    "status": "Q",
    "team_abbr": "NE",
    "pos": "WR",
    "fpts": 26.47,
    "avg": 7.81,
    "last": 6.6
  },
  {
    "name": "Raheim Sanders",
    "espn": "4601080",
    "status": null,
    "team_abbr": "CLE",
    "pos": "RB",
    "fpts": 14.96,
    "avg": 5.15,
    "last": 22.7
  },
  {
    "name": "Cairo Santos",
    "espn": "17427",
    "status": null,
    "team_abbr": "CHI",
    "pos": "K",
    "fpts": 38.7,
    "avg": 8.64,
    "last": 3
  },
  {
    "name": "Malachi Fields",
    "espn": "4682648",
    "status": null,
    "team_abbr": "NYG",
    "pos": "WR",
    "fpts": 31.79,
    "avg": 6.22,
    "last": 0
  },
  {
    "name": "Justin Herbert",
    "espn": "4038941",
    "status": null,
    "team_abbr": "LAC",
    "pos": "QB",
    "fpts": 55.91,
    "avg": 13.79,
    "last": 22.44
  },
  {
    "name": "Chris Godwin Jr.",
    "espn": "3116165",
    "status": null,
    "team_abbr": "TB",
    "pos": "WR",
    "fpts": 26.76,
    "avg": 4.67,
    "last": 0
  },
  {
    "name": "Jets",
    "status": null,
    "team_abbr": "NYJ",
    "pos": "D/ST",
    "fpts": 24.58,
    "avg": 5.31,
    "last": 4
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
    "name": "Kaelon Black",
    "espn": "4696044",
    "status": null,
    "team_abbr": "SF",
    "pos": "RB",
    "fpts": 22.44,
    "avg": 5.54,
    "last": 9.1
  },
  {
    "name": "Bengals",
    "status": null,
    "team_abbr": "CIN",
    "pos": "D/ST",
    "fpts": 24.17,
    "avg": 6.31,
    "last": 14
  },
  {
    "name": "Mike Gesicki",
    "espn": "3116164",
    "status": null,
    "team_abbr": "CIN",
    "pos": "TE",
    "fpts": 21.83,
    "avg": 6.96,
    "last": 4.9
  },
  {
    "name": "Tyler Shough",
    "espn": "4360689",
    "status": "OUT",
    "team_abbr": "NO",
    "pos": "QB",
    "fpts": 32.46,
    "avg": 16.65,
    "last": 0
  },
  {
    "name": "Brian Thomas Jr.",
    "espn": "4432773",
    "status": null,
    "team_abbr": "JAX",
    "pos": "WR",
    "fpts": 16.42,
    "avg": 3.39,
    "last": 1.5
  }
];
