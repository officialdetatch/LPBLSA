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
        "fpts": 58.72,
        "avg": 22.32,
        "last": 16.18
      },
      {
        "name": "James Cook III",
        "espn": "4379399",
        "status": null,
        "team_abbr": "BUF",
        "pos": "RB",
        "fpts": 49.6,
        "avg": 17.81,
        "last": 11.5
      },
      {
        "name": "D'Andre Swift",
        "espn": "4259545",
        "status": null,
        "team_abbr": "CHI",
        "pos": "RB",
        "fpts": 38.32,
        "avg": 15.11,
        "last": 14.5
      },
      {
        "name": "CeeDee Lamb",
        "espn": "4241389",
        "status": null,
        "team_abbr": "DAL",
        "pos": "WR",
        "fpts": 50.11,
        "avg": 17.61,
        "last": 3.1
      },
      {
        "name": "Justin Jefferson",
        "espn": "4262921",
        "status": null,
        "team_abbr": "MIN",
        "pos": "WR",
        "fpts": 48.55,
        "avg": 13.45,
        "last": 15.4
      },
      {
        "name": "Carnell Tate",
        "espn": "4871023",
        "status": "Q",
        "team_abbr": "TEN",
        "pos": "WR",
        "fpts": 26.19,
        "avg": 11.89,
        "last": 3.6
      },
      {
        "name": "Trey McBride",
        "espn": "4361307",
        "status": null,
        "team_abbr": "ARI",
        "pos": "TE",
        "fpts": 35.68,
        "avg": 12.89,
        "last": 10.1
      },
      {
        "name": "Jahmyr Gibbs",
        "espn": "4429795",
        "status": null,
        "team_abbr": "DET",
        "pos": "RB",
        "fpts": 70.32,
        "avg": 27.24,
        "last": 28.7
      },
      {
        "name": "Blake Corum",
        "espn": "4429096",
        "status": null,
        "team_abbr": "LAR",
        "pos": "RB",
        "fpts": 49.4,
        "avg": 13.04,
        "last": 22.4
      },
      {
        "name": "Jordan Love",
        "espn": "4036378",
        "status": null,
        "team_abbr": "GB",
        "pos": "QB",
        "fpts": 54.78,
        "avg": 20.34,
        "last": 27.3
      },
      {
        "name": "Chiefs",
        "status": null,
        "team_abbr": "KC",
        "pos": "D/ST",
        "fpts": 22.97,
        "avg": 6.86,
        "last": 6
      },
      {
        "name": "Brandon Aubrey",
        "espn": "3953687",
        "status": null,
        "team_abbr": "DAL",
        "pos": "K",
        "fpts": 26.34,
        "avg": 8.64,
        "last": 6
      }
    ],
    "bench": [
      {
        "name": "Trevor Lawrence",
        "espn": "4360310",
        "status": "OUT",
        "team_abbr": "JAX",
        "pos": "QB",
        "fpts": 51.04,
        "avg": 16.99,
        "last": 0
      },
      {
        "name": "Parker Washington",
        "espn": "4432620",
        "status": null,
        "team_abbr": "JAX",
        "pos": "WR",
        "fpts": 39.43,
        "avg": 12.72,
        "last": 5.8
      },
      {
        "name": "Aaron Jones Sr.",
        "espn": "3042519",
        "status": null,
        "team_abbr": "MIN",
        "pos": "RB",
        "fpts": 29.18,
        "avg": 10.11,
        "last": 7.3
      },
      {
        "name": "DJ Moore",
        "espn": "3915416",
        "status": null,
        "team_abbr": "BUF",
        "pos": "WR",
        "fpts": 35.83,
        "avg": 11.44,
        "last": 26.3
      },
      {
        "name": "Jake Bates",
        "espn": "4689936",
        "status": null,
        "team_abbr": "DET",
        "pos": "K",
        "fpts": 27.89,
        "avg": 9.21,
        "last": 11
      },
      {
        "name": "AJ Barner",
        "espn": "4576297",
        "status": null,
        "team_abbr": "SEA",
        "pos": "TE",
        "fpts": 18.26,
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
        "fpts": 50.44,
        "avg": 17.98,
        "last": 6.58
      },
      {
        "name": "Kenneth Walker III",
        "espn": "4567048",
        "status": null,
        "team_abbr": "KC",
        "pos": "RB",
        "fpts": 62.59,
        "avg": 21.29,
        "last": 24.3
      },
      {
        "name": "Bucky Irving",
        "espn": "4596448",
        "status": "OUT",
        "team_abbr": "TB",
        "pos": "RB",
        "fpts": 34.57,
        "avg": 17.03,
        "last": 0
      },
      {
        "name": "Ja'Marr Chase",
        "espn": "4362628",
        "status": null,
        "team_abbr": "CIN",
        "pos": "WR",
        "fpts": 50.77,
        "avg": 16.19,
        "last": 22.6
      },
      {
        "name": "Mike Evans",
        "espn": "16737",
        "status": "Q",
        "team_abbr": "SF",
        "pos": "WR",
        "fpts": 33.96,
        "avg": 11.19,
        "last": 13.1
      },
      {
        "name": "DK Metcalf",
        "espn": "4047650",
        "status": null,
        "team_abbr": "PIT",
        "pos": "WR",
        "fpts": 26.86,
        "avg": 8.27,
        "last": 9.7
      },
      {
        "name": "George Kittle",
        "espn": "3040151",
        "status": null,
        "team_abbr": "SF",
        "pos": "TE",
        "fpts": 32.99,
        "avg": 12.12,
        "last": 11.8
      },
      {
        "name": "Harold Fannin Jr.",
        "espn": "5083076",
        "status": null,
        "team_abbr": "CLE",
        "pos": "TE",
        "fpts": 27.23,
        "avg": 10.09,
        "last": 14.9
      },
      {
        "name": "Tony Pollard",
        "espn": "3916148",
        "status": null,
        "team_abbr": "TEN",
        "pos": "RB",
        "fpts": 50.28,
        "avg": 14.46,
        "last": 16.8
      },
      {
        "name": "Dak Prescott",
        "espn": "2577417",
        "status": null,
        "team_abbr": "DAL",
        "pos": "QB",
        "fpts": 58.65,
        "avg": 21.37,
        "last": 28.04
      },
      {
        "name": "Seahawks",
        "status": null,
        "team_abbr": "SEA",
        "pos": "D/ST",
        "fpts": 20.58,
        "avg": 9.14,
        "last": 6
      },
      {
        "name": "Jason Myers",
        "espn": "2473037",
        "status": null,
        "team_abbr": "SEA",
        "pos": "K",
        "fpts": 27.64,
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
        "fpts": 55.79,
        "avg": 17.36,
        "last": 6.46
      },
      {
        "name": "Derrick Henry",
        "espn": "3043078",
        "status": null,
        "team_abbr": "BAL",
        "pos": "RB",
        "fpts": 40.68,
        "avg": 14.25,
        "last": 11.9
      },
      {
        "name": "Rashee Rice",
        "espn": "4428331",
        "status": null,
        "team_abbr": "KC",
        "pos": "WR",
        "fpts": 23.77,
        "avg": 7.38,
        "last": 1.7
      },
      {
        "name": "Ravens",
        "status": null,
        "team_abbr": "BAL",
        "pos": "D/ST",
        "fpts": 18.45,
        "avg": 5.36,
        "last": 10
      },
      {
        "name": "Breece Hall",
        "espn": "4427366",
        "status": null,
        "team_abbr": "NYJ",
        "pos": "RB",
        "fpts": 33.64,
        "avg": 10.31,
        "last": 5.4
      },
      {
        "name": "Denzel Boston",
        "espn": "4832800",
        "status": null,
        "team_abbr": "CLE",
        "pos": "WR",
        "fpts": 29.36,
        "avg": 7.35,
        "last": 2.1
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
        "fpts": 56.13,
        "avg": 18.82,
        "last": 8.9
      },
      {
        "name": "Chuba Hubbard",
        "espn": "4241416",
        "status": null,
        "team_abbr": "CAR",
        "pos": "RB",
        "fpts": 59.07,
        "avg": 21.96,
        "last": 24.5
      },
      {
        "name": "Jaylen Warren",
        "espn": "4569987",
        "status": null,
        "team_abbr": "PIT",
        "pos": "RB",
        "fpts": 36.99,
        "avg": 11.85,
        "last": 3.9
      },
      {
        "name": "Jaxon Smith-Njigba",
        "espn": "4430878",
        "status": null,
        "team_abbr": "SEA",
        "pos": "WR",
        "fpts": 51.56,
        "avg": 21.77,
        "last": 15
      },
      {
        "name": "Drake London",
        "espn": "4426502",
        "status": "Q",
        "team_abbr": "ATL",
        "pos": "WR",
        "fpts": 39.9,
        "avg": 12.05,
        "last": 0
      },
      {
        "name": "Tee Higgins",
        "espn": "4239993",
        "status": null,
        "team_abbr": "CIN",
        "pos": "WR",
        "fpts": 33.92,
        "avg": 15.08,
        "last": 18.6
      },
      {
        "name": "Isaiah Likely",
        "espn": "4361050",
        "status": null,
        "team_abbr": "NYG",
        "pos": "TE",
        "fpts": 35.58,
        "avg": 12.2,
        "last": 3
      },
      {
        "name": "Jonah Coleman",
        "espn": "4702555",
        "status": null,
        "team_abbr": "DEN",
        "pos": "RB",
        "fpts": 42.3,
        "avg": 14.29,
        "last": 16.2
      },
      {
        "name": "Ashton Jeanty",
        "espn": "4890973",
        "status": null,
        "team_abbr": "LV",
        "pos": "RB",
        "fpts": 45.03,
        "avg": 13.96,
        "last": 20.5
      },
      {
        "name": "Bo Nix",
        "espn": "4426338",
        "status": null,
        "team_abbr": "DEN",
        "pos": "QB",
        "fpts": 52.97,
        "avg": 14.6,
        "last": 21.04
      },
      {
        "name": "49ers",
        "status": null,
        "team_abbr": "SF",
        "pos": "D/ST",
        "fpts": 23.82,
        "avg": 8.79,
        "last": 8
      },
      {
        "name": "Ka'imi Fairbairn",
        "espn": "2971573",
        "status": null,
        "team_abbr": "HOU",
        "pos": "K",
        "fpts": 31.19,
        "avg": 10.43,
        "last": 6
      }
    ],
    "bench": [
      {
        "name": "Chase Brown",
        "espn": "4362238",
        "status": "Q",
        "team_abbr": "CIN",
        "pos": "RB",
        "fpts": 37.54,
        "avg": 10.94,
        "last": 10.1
      },
      {
        "name": "Malik Nabers",
        "espn": "4595348",
        "status": null,
        "team_abbr": "NYG",
        "pos": "WR",
        "fpts": 38.68,
        "avg": 11.79,
        "last": 18.4
      },
      {
        "name": "Vikings",
        "status": null,
        "team_abbr": "MIN",
        "pos": "D/ST",
        "fpts": 19.28,
        "avg": 10.36,
        "last": 3
      },
      {
        "name": "Jalen Coker",
        "espn": "4695883",
        "status": null,
        "team_abbr": "CAR",
        "pos": "WR",
        "fpts": 29.71,
        "avg": 9.27,
        "last": 3.3
      },
      {
        "name": "Fernando Mendoza",
        "espn": "4837248",
        "status": null,
        "team_abbr": "LV",
        "pos": "QB",
        "fpts": 54.19,
        "avg": 11.16,
        "last": 27.96
      },
      {
        "name": "T.J. Hockenson",
        "espn": "4036133",
        "status": null,
        "team_abbr": "MIN",
        "pos": "TE",
        "fpts": 27.15,
        "avg": 9.3,
        "last": 12.2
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
        "fpts": 67.28,
        "avg": 22.81,
        "last": 22.58
      },
      {
        "name": "Bijan Robinson",
        "espn": "4430807",
        "status": "Q",
        "team_abbr": "ATL",
        "pos": "RB",
        "fpts": 53.57,
        "avg": 17.19,
        "last": 10
      },
      {
        "name": "Bhayshul Tuten",
        "espn": "4882093",
        "status": null,
        "team_abbr": "JAX",
        "pos": "RB",
        "fpts": 45.68,
        "avg": 14.38,
        "last": 13.4
      },
      {
        "name": "Christian Watson",
        "espn": "4248528",
        "status": null,
        "team_abbr": "GB",
        "pos": "WR",
        "fpts": 40.79,
        "avg": 15.63,
        "last": 14.6
      },
      {
        "name": "Matthew Golden",
        "espn": "4701936",
        "status": null,
        "team_abbr": "GB",
        "pos": "WR",
        "fpts": 42.21,
        "avg": 14.55,
        "last": 6.4
      },
      {
        "name": "DeVonta Smith",
        "espn": "4241478",
        "status": "Q",
        "team_abbr": "PHI",
        "pos": "WR",
        "fpts": 37.27,
        "avg": 14.67,
        "last": 17.9
      },
      {
        "name": "Travis Kelce",
        "espn": "15847",
        "status": null,
        "team_abbr": "KC",
        "pos": "TE",
        "fpts": 29.35,
        "avg": 10.81,
        "last": 8.7
      },
      {
        "name": "Kyren Williams",
        "espn": "4430737",
        "status": null,
        "team_abbr": "LAR",
        "pos": "RB",
        "fpts": 24.78,
        "avg": 12.69,
        "last": 12.4
      },
      {
        "name": "Rhamondre Stevenson",
        "espn": "4569173",
        "status": null,
        "team_abbr": "NE",
        "pos": "RB",
        "fpts": 40.46,
        "avg": 12.51,
        "last": 14.4
      },
      {
        "name": "Caleb Williams",
        "espn": "4431611",
        "status": null,
        "team_abbr": "CHI",
        "pos": "QB",
        "fpts": 54.59,
        "avg": 20.01,
        "last": 32.04
      },
      {
        "name": "Bears",
        "status": null,
        "team_abbr": "CHI",
        "pos": "D/ST",
        "fpts": 14.08,
        "avg": 6.79,
        "last": 1
      },
      {
        "name": "Cam Little",
        "espn": "4686361",
        "status": null,
        "team_abbr": "JAX",
        "pos": "K",
        "fpts": 32.71,
        "avg": 10.71,
        "last": 12
      }
    ],
    "bench": [
      {
        "name": "Sam LaPorta",
        "espn": "4430027",
        "status": null,
        "team_abbr": "DET",
        "pos": "TE",
        "fpts": 23.68,
        "avg": 7.84,
        "last": 3.8
      },
      {
        "name": "Zay Flowers",
        "espn": "4429615",
        "status": null,
        "team_abbr": "BAL",
        "pos": "WR",
        "fpts": 34.06,
        "avg": 13.12,
        "last": 7.4
      },
      {
        "name": "Jameson Williams",
        "espn": "4426388",
        "status": null,
        "team_abbr": "DET",
        "pos": "WR",
        "fpts": 32.81,
        "avg": 12.09,
        "last": 10.8
      },
      {
        "name": "Chris Rodriguez Jr.",
        "espn": "4362619",
        "status": null,
        "team_abbr": "JAX",
        "pos": "RB",
        "fpts": 4.44,
        "avg": 6.42,
        "last": 1.5
      },
      {
        "name": "Rome Odunze",
        "espn": "4431299",
        "status": null,
        "team_abbr": "CHI",
        "pos": "WR",
        "fpts": 32.09,
        "avg": 10.81,
        "last": 12.7
      },
      {
        "name": "Tommy DeVito",
        "espn": "4240391",
        "status": null,
        "team_abbr": "NE",
        "pos": "QB",
        "fpts": 49.7,
        "avg": 8.13,
        "last": 16.4
      }
    ],
    "ir": [
      {
        "name": "Davante Adams",
        "espn": "16800",
        "status": "IR",
        "team_abbr": "LAR",
        "pos": "WR",
        "fpts": 30.23,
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
        "fpts": 68.68,
        "avg": 23.4,
        "last": 32.54
      },
      {
        "name": "Christian McCaffrey",
        "espn": "3117251",
        "status": null,
        "team_abbr": "SF",
        "pos": "RB",
        "fpts": 58.49,
        "avg": 20.14,
        "last": 24.7
      },
      {
        "name": "Jonathan Taylor",
        "espn": "4242335",
        "status": null,
        "team_abbr": "IND",
        "pos": "RB",
        "fpts": 42.1,
        "avg": 15.47,
        "last": 7.1
      },
      {
        "name": "George Pickens",
        "espn": "4426354",
        "status": null,
        "team_abbr": "DAL",
        "pos": "WR",
        "fpts": 37.26,
        "avg": 12.89,
        "last": 11.5
      },
      {
        "name": "Chris Olave",
        "espn": "4361370",
        "status": null,
        "team_abbr": "NO",
        "pos": "WR",
        "fpts": 38.13,
        "avg": 13.74,
        "last": 17.9
      },
      {
        "name": "Tetairoa McMillan",
        "espn": "4685472",
        "status": null,
        "team_abbr": "CAR",
        "pos": "WR",
        "fpts": 36.17,
        "avg": 14.31,
        "last": 31.6
      },
      {
        "name": "Brock Bowers",
        "espn": "4432665",
        "status": null,
        "team_abbr": "LV",
        "pos": "TE",
        "fpts": 37.8,
        "avg": 14.73,
        "last": 15.5
      },
      {
        "name": "Amon-Ra St. Brown",
        "espn": "4374302",
        "status": "Q",
        "team_abbr": "DET",
        "pos": "WR",
        "fpts": 44.65,
        "avg": 15.39,
        "last": 4.9
      },
      {
        "name": "Javonte Williams",
        "espn": "4361579",
        "status": null,
        "team_abbr": "DAL",
        "pos": "RB",
        "fpts": 49.78,
        "avg": 16.01,
        "last": 8.8
      },
      {
        "name": "Jayden Daniels",
        "espn": "4426348",
        "status": null,
        "team_abbr": "WSH",
        "pos": "QB",
        "fpts": 47.97,
        "avg": 15.75,
        "last": 13.78
      },
      {
        "name": "Commanders",
        "status": null,
        "team_abbr": "WSH",
        "pos": "D/ST",
        "fpts": 16.73,
        "avg": 5.79,
        "last": 9
      },
      {
        "name": "Will Reichard",
        "espn": "4567104",
        "status": null,
        "team_abbr": "MIN",
        "pos": "K",
        "fpts": 27.55,
        "avg": 9.57,
        "last": 7
      }
    ],
    "bench": [
      {
        "name": "Saquon Barkley",
        "espn": "3929630",
        "status": "Q",
        "team_abbr": "PHI",
        "pos": "RB",
        "fpts": 33.56,
        "avg": 8.74,
        "last": 6.6
      },
      {
        "name": "Nico Collins",
        "espn": "4258173",
        "status": null,
        "team_abbr": "HOU",
        "pos": "WR",
        "fpts": 32.83,
        "avg": 12.08,
        "last": 6.2
      },
      {
        "name": "Kyle Pitts Sr.",
        "espn": "4360248",
        "status": null,
        "team_abbr": "ATL",
        "pos": "TE",
        "fpts": 19.84,
        "avg": 6.59,
        "last": 14.7
      },
      {
        "name": "Garrett Wilson",
        "espn": "4569618",
        "status": null,
        "team_abbr": "NYJ",
        "pos": "WR",
        "fpts": 31.98,
        "avg": 10.92,
        "last": 15.7
      },
      {
        "name": "Bryce Young",
        "espn": "4685720",
        "status": null,
        "team_abbr": "CAR",
        "pos": "QB",
        "fpts": 50.81,
        "avg": 19.26,
        "last": 30.5
      },
      {
        "name": "Tyler Bass",
        "espn": "3917232",
        "status": null,
        "team_abbr": "BUF",
        "pos": "K",
        "fpts": 28.66,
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
        "fpts": 26.46,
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
    "status": "Q",
    "team_abbr": "GB",
    "pos": "RB",
    "fpts": 43,
    "avg": 13.52,
    "last": 17
  },
  {
    "name": "Zach Charbonnet",
    "espn": "4426385",
    "status": "Q",
    "team_abbr": "SEA",
    "pos": "RB",
    "fpts": 45.91,
    "avg": 11.43,
    "last": 7.2
  },
  {
    "name": "Luther Burden III",
    "espn": "4685278",
    "status": null,
    "team_abbr": "CHI",
    "pos": "WR",
    "fpts": 32.93,
    "avg": 11.24,
    "last": 18.2
  },
  {
    "name": "Omarion Hampton",
    "espn": "4685382",
    "status": null,
    "team_abbr": "LAC",
    "pos": "RB",
    "fpts": 34.65,
    "avg": 9.45,
    "last": 6.6
  },
  {
    "name": "Tyler Warren",
    "espn": "4431459",
    "status": null,
    "team_abbr": "IND",
    "pos": "TE",
    "fpts": 21.97,
    "avg": 7.66,
    "last": 8.5
  },
  {
    "name": "Emeka Egbuka",
    "espn": "4567750",
    "status": null,
    "team_abbr": "TB",
    "pos": "WR",
    "fpts": 23.46,
    "avg": 8.33,
    "last": 3.1
  },
  {
    "name": "Cam Skattebo",
    "espn": "4696981",
    "status": null,
    "team_abbr": "NYG",
    "pos": "RB",
    "fpts": 32.88,
    "avg": 10.51,
    "last": 18.7
  },
  {
    "name": "Quinshon Judkins",
    "espn": "4685702",
    "status": "OUT",
    "team_abbr": "CLE",
    "pos": "RB",
    "fpts": 37.63,
    "avg": 10.25,
    "last": 0
  },
  {
    "name": "Broncos",
    "status": null,
    "team_abbr": "DEN",
    "pos": "D/ST",
    "fpts": 20.11,
    "avg": 6.71,
    "last": 5
  },
  {
    "name": "Ladd McConkey",
    "espn": "4612826",
    "status": null,
    "team_abbr": "LAC",
    "pos": "WR",
    "fpts": 30.66,
    "avg": 8.92,
    "last": 2.8
  },
  {
    "name": "Travis Etienne Jr.",
    "espn": "4239996",
    "status": null,
    "team_abbr": "NO",
    "pos": "RB",
    "fpts": 38.91,
    "avg": 9.61,
    "last": 12.9
  },
  {
    "name": "Stefon Diggs",
    "espn": "2976212",
    "status": null,
    "team_abbr": "WSH",
    "pos": "WR",
    "fpts": 26.61,
    "avg": 10.03,
    "last": 9.9
  },
  {
    "name": "Steelers",
    "status": null,
    "team_abbr": "PIT",
    "pos": "D/ST",
    "fpts": 22.59,
    "avg": 8.64,
    "last": 10
  },
  {
    "name": "Deebo Samuel Sr.",
    "espn": "3126486",
    "status": "Q",
    "team_abbr": "SF",
    "pos": "WR",
    "fpts": 35.04,
    "avg": 11.56,
    "last": 7.5
  },
  {
    "name": "Ollie Gordon II",
    "espn": "4711533",
    "status": "OUT",
    "team_abbr": "MIA",
    "pos": "RB",
    "fpts": 35.44,
    "avg": 9.73,
    "last": 0
  },
  {
    "name": "Colston Loveland",
    "espn": "4723086",
    "status": "OUT",
    "team_abbr": "CHI",
    "pos": "TE",
    "fpts": 15.21,
    "avg": 6.75,
    "last": 0
  },
  {
    "name": "Jakobi Meyers",
    "espn": "3916433",
    "status": null,
    "team_abbr": "JAX",
    "pos": "WR",
    "fpts": 25.7,
    "avg": 8.51,
    "last": 0
  },
  {
    "name": "Kyle Monangai",
    "espn": "4608686",
    "status": null,
    "team_abbr": "CHI",
    "pos": "RB",
    "fpts": 28.75,
    "avg": 12.16,
    "last": 12.4
  },
  {
    "name": "KC Concepcion",
    "espn": "4870653",
    "status": null,
    "team_abbr": "CLE",
    "pos": "WR",
    "fpts": 26.63,
    "avg": 8.7,
    "last": 4.6
  },
  {
    "name": "Jaylen Waddle",
    "espn": "4372016",
    "status": null,
    "team_abbr": "DEN",
    "pos": "WR",
    "fpts": 24.64,
    "avg": 7.65,
    "last": 8.9
  },
  {
    "name": "Jacory Croskey-Merritt",
    "espn": "4575131",
    "status": null,
    "team_abbr": "WSH",
    "pos": "RB",
    "fpts": 31.5,
    "avg": 9.85,
    "last": 1.4
  },
  {
    "name": "Josh Downs",
    "espn": "4688813",
    "status": null,
    "team_abbr": "KC",
    "pos": "WR",
    "fpts": 24.85,
    "avg": 6.53,
    "last": 1.1
  },
  {
    "name": "Dalton Kincaid",
    "espn": "4385690",
    "status": null,
    "team_abbr": "BUF",
    "pos": "TE",
    "fpts": 19.55,
    "avg": 7.54,
    "last": 1.1
  },
  {
    "name": "Khalil Shakir",
    "espn": "4373678",
    "status": null,
    "team_abbr": "BUF",
    "pos": "WR",
    "fpts": 30.63,
    "avg": 10.11,
    "last": 22.5
  },
  {
    "name": "Spencer Shrader",
    "espn": "4571557",
    "status": null,
    "team_abbr": "IND",
    "pos": "K",
    "fpts": 27.86,
    "avg": 9.71,
    "last": 2
  },
  {
    "name": "RJ Harvey",
    "espn": "4568490",
    "status": null,
    "team_abbr": "DEN",
    "pos": "RB",
    "fpts": 30.78,
    "avg": 10.03,
    "last": 8.7
  },
  {
    "name": "Sean Tucker",
    "espn": "4430871",
    "status": null,
    "team_abbr": "TB",
    "pos": "RB",
    "fpts": 23.19,
    "avg": 3.76,
    "last": 21.3
  },
  {
    "name": "Texans",
    "status": null,
    "team_abbr": "HOU",
    "pos": "D/ST",
    "fpts": 18.05,
    "avg": 5.5,
    "last": 6
  },
  {
    "name": "Matthew Stafford",
    "espn": "12483",
    "status": null,
    "team_abbr": "LAR",
    "pos": "QB",
    "fpts": 34.3,
    "avg": 14.04,
    "last": 15
  },
  {
    "name": "Jason Sanders",
    "espn": "3124679",
    "status": null,
    "team_abbr": "NYJ",
    "pos": "K",
    "fpts": 36.7,
    "avg": 10.64,
    "last": 9
  },
  {
    "name": "Buccaneers",
    "status": null,
    "team_abbr": "TB",
    "pos": "D/ST",
    "fpts": 14.99,
    "avg": 8.07,
    "last": 5
  },
  {
    "name": "Emmett Johnson",
    "espn": "4832955",
    "status": null,
    "team_abbr": "KC",
    "pos": "RB",
    "fpts": 15.59,
    "avg": 9.47,
    "last": 1.9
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
    "fpts": 23.18,
    "avg": 9.01,
    "last": 5.9
  },
  {
    "name": "Kirk Cousins",
    "espn": "14880",
    "status": null,
    "team_abbr": "MIN",
    "pos": "QB",
    "fpts": 43.62,
    "avg": 16.62,
    "last": 18.78
  },
  {
    "name": "Jaguars",
    "status": null,
    "team_abbr": "JAX",
    "pos": "D/ST",
    "fpts": 22.08,
    "avg": 7.21,
    "last": 13
  },
  {
    "name": "Jordan Addison",
    "espn": "4429205",
    "status": null,
    "team_abbr": "MIN",
    "pos": "WR",
    "fpts": 28.07,
    "avg": 7.71,
    "last": 20.1
  },
  {
    "name": "Braelon Allen",
    "espn": "4685247",
    "status": null,
    "team_abbr": "NYJ",
    "pos": "RB",
    "fpts": 29.91,
    "avg": 10.31,
    "last": 19.1
  },
  {
    "name": "Browns",
    "status": null,
    "team_abbr": "CLE",
    "pos": "D/ST",
    "fpts": 18.38,
    "avg": 6.43,
    "last": 5
  },
  {
    "name": "Woody Marks",
    "espn": "4429059",
    "status": null,
    "team_abbr": "HOU",
    "pos": "RB",
    "fpts": 27.6,
    "avg": 7.25,
    "last": 3.1
  },
  {
    "name": "Jordan Mason",
    "espn": "4360569",
    "status": null,
    "team_abbr": "MIN",
    "pos": "RB",
    "fpts": 23.83,
    "avg": 7.43,
    "last": 3.3
  },
  {
    "name": "Cam Ward",
    "espn": "4688380",
    "status": null,
    "team_abbr": "TEN",
    "pos": "QB",
    "fpts": 50.85,
    "avg": 16.62,
    "last": 18.76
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
    "fpts": 23.82,
    "avg": 6.21,
    "last": 7
  },
  {
    "name": "Pat Bryant",
    "espn": "4600981",
    "status": null,
    "team_abbr": "DEN",
    "pos": "WR",
    "fpts": 31.35,
    "avg": 11.32,
    "last": 17.9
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
    "fpts": 17.12,
    "avg": 4.79,
    "last": 1.4
  },
  {
    "name": "Cameron Dicker",
    "espn": "4362081",
    "status": null,
    "team_abbr": "LAC",
    "pos": "K",
    "fpts": 23.66,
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
    "last": 0
  },
  {
    "name": "Rico Dowdle",
    "espn": "4038815",
    "status": null,
    "team_abbr": "PIT",
    "pos": "RB",
    "fpts": 24.97,
    "avg": 5.63,
    "last": 5.3
  },
  {
    "name": "Dallas Goedert",
    "espn": "3121023",
    "status": "OUT",
    "team_abbr": "PHI",
    "pos": "TE",
    "fpts": 17.23,
    "avg": 7.13,
    "last": 0
  },
  {
    "name": "Anthony Richardson Sr.",
    "espn": "4429084",
    "status": null,
    "team_abbr": "IND",
    "pos": "QB",
    "fpts": 44.92,
    "avg": 10.12,
    "last": 16.4
  },
  {
    "name": "Marvin Harrison Jr.",
    "espn": "4432708",
    "status": null,
    "team_abbr": "HOU",
    "pos": "WR",
    "fpts": 23.42,
    "avg": 6.65,
    "last": 13.8
  },
  {
    "name": "Courtland Sutton",
    "espn": "3128429",
    "status": null,
    "team_abbr": "DEN",
    "pos": "WR",
    "fpts": 16.51,
    "avg": 4.26,
    "last": 3.1
  },
  {
    "name": "Bills",
    "status": null,
    "team_abbr": "BUF",
    "pos": "D/ST",
    "fpts": 17.27,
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
    "fpts": 11.69,
    "avg": 6.64,
    "last": 10
  },
  {
    "name": "Cade Otton",
    "espn": "4243331",
    "status": null,
    "team_abbr": "TB",
    "pos": "TE",
    "fpts": 19.08,
    "avg": 5.1,
    "last": 4.2
  },
  {
    "name": "Chris Boswell",
    "espn": "17372",
    "status": "OUT",
    "team_abbr": "PIT",
    "pos": "K",
    "fpts": 28.82,
    "avg": 9.46,
    "last": 0
  },
  {
    "name": "Dylan Sampson",
    "espn": "5081397",
    "status": null,
    "team_abbr": "CLE",
    "pos": "RB",
    "fpts": 22.1,
    "avg": 7.29,
    "last": 7.2
  },
  {
    "name": "Keenan Allen",
    "espn": "15818",
    "status": null,
    "team_abbr": "SF",
    "pos": "WR",
    "fpts": 16.49,
    "avg": 7.39,
    "last": 2.3
  },
  {
    "name": "Xavier Worthy",
    "espn": "4683062",
    "status": null,
    "team_abbr": "KC",
    "pos": "WR",
    "fpts": 13.76,
    "avg": 4.99,
    "last": 1.7
  },
  {
    "name": "Drew Stevens",
    "espn": "5081335",
    "status": "IR",
    "team_abbr": "WSH",
    "pos": "K",
    "fpts": 18.79,
    "avg": 9.14,
    "last": 2
  },
  {
    "name": "Hunter Henry",
    "espn": "3046439",
    "status": null,
    "team_abbr": "NE",
    "pos": "TE",
    "fpts": 18.38,
    "avg": 7.3,
    "last": 12.5
  },
  {
    "name": "Jordyn Tyson",
    "espn": "4880281",
    "status": null,
    "team_abbr": "NO",
    "pos": "WR",
    "fpts": 19.34,
    "avg": 6.29,
    "last": 5.8
  },
  {
    "name": "J.K. Dobbins",
    "espn": "4241985",
    "status": null,
    "team_abbr": "JAX",
    "pos": "RB",
    "fpts": 17.41,
    "avg": 6.23,
    "last": 6.1
  },
  {
    "name": "Mark Andrews",
    "espn": "3116365",
    "status": null,
    "team_abbr": "BAL",
    "pos": "TE",
    "fpts": 9.5,
    "avg": 4.68,
    "last": 3.8
  },
  {
    "name": "Lions",
    "status": null,
    "team_abbr": "DET",
    "pos": "D/ST",
    "fpts": 17.05,
    "avg": 6.43,
    "last": 19
  },
  {
    "name": "Justice Hill",
    "espn": "4038441",
    "status": null,
    "team_abbr": "BAL",
    "pos": "RB",
    "fpts": 25.19,
    "avg": 7.71,
    "last": 10
  },
  {
    "name": "Pat Freiermuth",
    "espn": "4361411",
    "status": null,
    "team_abbr": "PIT",
    "pos": "TE",
    "fpts": 17.6,
    "avg": 7.79,
    "last": 6.9
  },
  {
    "name": "Makai Lemon",
    "espn": "4870795",
    "status": null,
    "team_abbr": "PHI",
    "pos": "WR",
    "fpts": 17.01,
    "avg": 6.31,
    "last": 8.4
  },
  {
    "name": "Caleb Douglas",
    "espn": "4869645",
    "status": null,
    "team_abbr": "MIA",
    "pos": "WR",
    "fpts": 25.21,
    "avg": 8.46,
    "last": 3.1
  },
  {
    "name": "Sam Darnold",
    "espn": "3912547",
    "status": null,
    "team_abbr": "SEA",
    "pos": "QB",
    "fpts": 40.47,
    "avg": 14.52,
    "last": 16.74
  },
  {
    "name": "Brenton Strange",
    "espn": "4430539",
    "status": null,
    "team_abbr": "JAX",
    "pos": "TE",
    "fpts": 15.39,
    "avg": 6.07,
    "last": 3
  },
  {
    "name": "Baker Mayfield",
    "espn": "3052587",
    "status": null,
    "team_abbr": "TB",
    "pos": "QB",
    "fpts": 44.72,
    "avg": 12.4,
    "last": 3.88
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
    "name": "TreVeyon Henderson",
    "espn": "4432710",
    "status": "IR",
    "team_abbr": "NE",
    "pos": "RB",
    "fpts": 8.5,
    "avg": 5.22,
    "last": 0
  },
  {
    "name": "Tank Dell",
    "espn": "4366031",
    "status": "Q",
    "team_abbr": "HOU",
    "pos": "WR",
    "fpts": 22.17,
    "avg": 7.25,
    "last": 9.3
  },
  {
    "name": "Rachaad White",
    "espn": "4697815",
    "status": null,
    "team_abbr": "WSH",
    "pos": "RB",
    "fpts": 7.19,
    "avg": 5.84,
    "last": 4.4
  },
  {
    "name": "Adonai Mitchell",
    "espn": "4597500",
    "status": null,
    "team_abbr": "NYJ",
    "pos": "WR",
    "fpts": 20.12,
    "avg": 7.84,
    "last": 5.9
  },
  {
    "name": "Raheim Sanders",
    "espn": "4601080",
    "status": null,
    "team_abbr": "CLE",
    "pos": "RB",
    "fpts": 1.53,
    "avg": 5.82,
    "last": 11.2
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
    "fpts": 20.67,
    "avg": 9.2,
    "last": 8.5
  },
  {
    "name": "Romeo Doubs",
    "espn": "4361432",
    "status": null,
    "team_abbr": "NE",
    "pos": "WR",
    "fpts": 27.45,
    "avg": 7.34,
    "last": 4.2
  },
  {
    "name": "Alvin Kamara",
    "espn": "3054850",
    "status": null,
    "team_abbr": "NO",
    "pos": "RB",
    "fpts": 10.86,
    "avg": 6.77,
    "last": 1.4
  },
  {
    "name": "Eagles",
    "status": null,
    "team_abbr": "PHI",
    "pos": "D/ST",
    "fpts": 9.81,
    "avg": 3.43,
    "last": 2
  },
  {
    "name": "Devaughn Vele",
    "espn": "4569559",
    "status": null,
    "team_abbr": "NO",
    "pos": "WR",
    "fpts": 17.73,
    "avg": 7.91,
    "last": 0
  },
  {
    "name": "DeMario Douglas",
    "espn": "4427095",
    "status": null,
    "team_abbr": "NE",
    "pos": "WR",
    "fpts": 20.64,
    "avg": 7.5,
    "last": 3.5
  },
  {
    "name": "Cairo Santos",
    "espn": "17427",
    "status": null,
    "team_abbr": "CHI",
    "pos": "K",
    "fpts": 27.56,
    "avg": 8.64,
    "last": 3
  },
  {
    "name": "Jets",
    "status": null,
    "team_abbr": "NYJ",
    "pos": "D/ST",
    "fpts": 16.39,
    "avg": 5.64,
    "last": 10
  },
  {
    "name": "Justin Herbert",
    "espn": "4038941",
    "status": null,
    "team_abbr": "LAC",
    "pos": "QB",
    "fpts": 44.78,
    "avg": 13.79,
    "last": 22.44
  },
  {
    "name": "Malachi Fields",
    "espn": "4682648",
    "status": null,
    "team_abbr": "NYG",
    "pos": "WR",
    "fpts": 20.49,
    "avg": 5.85,
    "last": 1
  },
  {
    "name": "Chris Godwin Jr.",
    "espn": "3116165",
    "status": null,
    "team_abbr": "TB",
    "pos": "WR",
    "fpts": 10.94,
    "avg": 4.31,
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
    "name": "Kaelon Black",
    "espn": "4696044",
    "status": null,
    "team_abbr": "SF",
    "pos": "RB",
    "fpts": 17.11,
    "avg": 5.54,
    "last": 9.1
  },
  {
    "name": "Bengals",
    "status": null,
    "team_abbr": "CIN",
    "pos": "D/ST",
    "fpts": 16.67,
    "avg": 5.29,
    "last": -8
  },
  {
    "name": "Mike Gesicki",
    "espn": "3116164",
    "status": null,
    "team_abbr": "CIN",
    "pos": "TE",
    "fpts": 16.45,
    "avg": 6.46,
    "last": 0
  },
  {
    "name": "Tyler Shough",
    "espn": "4360689",
    "status": "OUT",
    "team_abbr": "NO",
    "pos": "QB",
    "fpts": 32.37,
    "avg": 16.65,
    "last": 0
  },
  {
    "name": "Brian Thomas Jr.",
    "espn": "4432773",
    "status": null,
    "team_abbr": "JAX",
    "pos": "WR",
    "fpts": 12.16,
    "avg": 3.15,
    "last": 0
  }
];
