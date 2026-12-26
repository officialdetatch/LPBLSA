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
        "fpts": 58.71,
        "avg": 22.32,
        "last": 16.18
      },
      {
        "name": "D'Andre Swift",
        "espn": "4259545",
        "status": null,
        "team_abbr": "CHI",
        "pos": "RB",
        "fpts": 39.56,
        "avg": 15.53,
        "last": 21
      },
      {
        "name": "Blake Corum",
        "espn": "4429096",
        "status": null,
        "team_abbr": "LAR",
        "pos": "RB",
        "fpts": 49.79,
        "avg": 13.1,
        "last": 14
      },
      {
        "name": "CeeDee Lamb",
        "espn": "4241389",
        "status": null,
        "team_abbr": "DAL",
        "pos": "WR",
        "fpts": 50.41,
        "avg": 17.61,
        "last": 3.1
      },
      {
        "name": "Justin Jefferson",
        "espn": "4262921",
        "status": null,
        "team_abbr": "MIN",
        "pos": "WR",
        "fpts": 48.56,
        "avg": 13.45,
        "last": 15.4
      },
      {
        "name": "Parker Washington",
        "espn": "4432620",
        "status": null,
        "team_abbr": "JAX",
        "pos": "WR",
        "fpts": 39.44,
        "avg": 12.72,
        "last": 5.8
      },
      {
        "name": "Trey McBride",
        "espn": "4361307",
        "status": null,
        "team_abbr": "ARI",
        "pos": "TE",
        "fpts": 35.52,
        "avg": 12.89,
        "last": 10.1
      },
      {
        "name": "Jahmyr Gibbs",
        "espn": "4429795",
        "status": null,
        "team_abbr": "DET",
        "pos": "RB",
        "fpts": 70.31,
        "avg": 27.24,
        "last": 28.7
      },
      {
        "name": "James Cook III",
        "espn": "4379399",
        "status": null,
        "team_abbr": "BUF",
        "pos": "RB",
        "fpts": 49.6,
        "avg": 17.39,
        "last": 11.6
      },
      {
        "name": "Trevor Lawrence",
        "espn": "4360310",
        "status": null,
        "team_abbr": "JAX",
        "pos": "QB",
        "fpts": 51.06,
        "avg": 16.99,
        "last": 0
      },
      {
        "name": "Saints",
        "status": null,
        "team_abbr": "NO",
        "pos": "D/ST",
        "fpts": 16.98,
        "avg": 3.93,
        "last": 15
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
      }
    ],
    "bench": [
      {
        "name": "Brandon Aubrey",
        "espn": "3953687",
        "status": null,
        "team_abbr": "DAL",
        "pos": "K",
        "fpts": 26.35,
        "avg": 8.64,
        "last": 6
      },
      {
        "name": "Aaron Jones Sr.",
        "espn": "3042519",
        "status": null,
        "team_abbr": "MIN",
        "pos": "RB",
        "fpts": 29.19,
        "avg": 10.11,
        "last": 7.3
      },
      {
        "name": "Jordan Love",
        "espn": "4036378",
        "status": null,
        "team_abbr": "GB",
        "pos": "QB",
        "fpts": 54.71,
        "avg": 20,
        "last": 15.2
      },
      {
        "name": "DJ Moore",
        "espn": "3915416",
        "status": "Q",
        "team_abbr": "BUF",
        "pos": "WR",
        "fpts": 35.84,
        "avg": 11.52,
        "last": 12.5
      },
      {
        "name": "Carnell Tate",
        "espn": "4871023",
        "status": "OUT",
        "team_abbr": "TEN",
        "pos": "WR",
        "fpts": 26.2,
        "avg": 11.89,
        "last": 3.6
      },
      {
        "name": "AJ Barner",
        "espn": "4576297",
        "status": null,
        "team_abbr": "SEA",
        "pos": "TE",
        "fpts": 18.31,
        "avg": 6.08,
        "last": 8.8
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
        "fpts": 50.45,
        "avg": 17.98,
        "last": 6.58
      },
      {
        "name": "Kenneth Walker III",
        "espn": "4567048",
        "status": null,
        "team_abbr": "KC",
        "pos": "RB",
        "fpts": 63.04,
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
        "fpts": 50.74,
        "avg": 16.19,
        "last": 22.6
      },
      {
        "name": "Mike Evans",
        "espn": "16737",
        "status": "OUT",
        "team_abbr": "SF",
        "pos": "WR",
        "fpts": 23.68,
        "avg": 11.19,
        "last": 13.1
      },
      {
        "name": "DK Metcalf",
        "espn": "4047650",
        "status": null,
        "team_abbr": "PIT",
        "pos": "WR",
        "fpts": 26.85,
        "avg": 8.27,
        "last": 9.7
      },
      {
        "name": "George Kittle",
        "espn": "3040151",
        "status": null,
        "team_abbr": "SF",
        "pos": "TE",
        "fpts": 33.71,
        "avg": 12.12,
        "last": 11.8
      },
      {
        "name": "Harold Fannin Jr.",
        "espn": "5083076",
        "status": null,
        "team_abbr": "CLE",
        "pos": "TE",
        "fpts": 27.24,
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
        "fpts": 58.75,
        "avg": 21.37,
        "last": 28.04
      },
      {
        "name": "Seahawks",
        "status": null,
        "team_abbr": "SEA",
        "pos": "D/ST",
        "fpts": 20.36,
        "avg": 9.13,
        "last": 9
      },
      {
        "name": "Jason Myers",
        "espn": "2473037",
        "status": null,
        "team_abbr": "SEA",
        "pos": "K",
        "fpts": 27.64,
        "avg": 8.6,
        "last": 10
      }
    ],
    "bench": [
      {
        "name": "Patrick Mahomes",
        "espn": "3139477",
        "status": null,
        "team_abbr": "KC",
        "pos": "QB",
        "fpts": 51.73,
        "avg": 17.36,
        "last": 6.46
      },
      {
        "name": "Derrick Henry",
        "espn": "3043078",
        "status": null,
        "team_abbr": "BAL",
        "pos": "RB",
        "fpts": 40.67,
        "avg": 14.25,
        "last": 11.9
      },
      {
        "name": "Rashee Rice",
        "espn": "4428331",
        "status": null,
        "team_abbr": "KC",
        "pos": "WR",
        "fpts": 22.14,
        "avg": 7.38,
        "last": 1.7
      },
      {
        "name": "Ravens",
        "status": null,
        "team_abbr": "BAL",
        "pos": "D/ST",
        "fpts": 18.71,
        "avg": 5.36,
        "last": 10
      },
      {
        "name": "Breece Hall",
        "espn": "4427366",
        "status": null,
        "team_abbr": "NYJ",
        "pos": "RB",
        "fpts": 33.63,
        "avg": 10.31,
        "last": 5.4
      },
      {
        "name": "Denzel Boston",
        "espn": "4832800",
        "status": null,
        "team_abbr": "CLE",
        "pos": "WR",
        "fpts": 29.39,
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
        "fpts": 55.32,
        "avg": 18.5,
        "last": 14.06
      },
      {
        "name": "Chuba Hubbard",
        "espn": "4241416",
        "status": null,
        "team_abbr": "CAR",
        "pos": "RB",
        "fpts": 59.54,
        "avg": 21.96,
        "last": 24.5
      },
      {
        "name": "Jaylen Warren",
        "espn": "4569987",
        "status": null,
        "team_abbr": "PIT",
        "pos": "RB",
        "fpts": 36.81,
        "avg": 11.85,
        "last": 3.9
      },
      {
        "name": "Jaxon Smith-Njigba",
        "espn": "4430878",
        "status": null,
        "team_abbr": "SEA",
        "pos": "WR",
        "fpts": 51.49,
        "avg": 21.83,
        "last": 22.7
      },
      {
        "name": "Drake London",
        "espn": "4426502",
        "status": "OUT",
        "team_abbr": "ATL",
        "pos": "WR",
        "fpts": 25.51,
        "avg": 12.05,
        "last": 0
      },
      {
        "name": "Tee Higgins",
        "espn": "4239993",
        "status": null,
        "team_abbr": "CIN",
        "pos": "WR",
        "fpts": 33.91,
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
        "fpts": 42.29,
        "avg": 13.6,
        "last": 6.7
      },
      {
        "name": "Ashton Jeanty",
        "espn": "4890973",
        "status": null,
        "team_abbr": "LV",
        "pos": "RB",
        "fpts": 45.2,
        "avg": 13.96,
        "last": 20.5
      },
      {
        "name": "Bo Nix",
        "espn": "4426338",
        "status": null,
        "team_abbr": "DEN",
        "pos": "QB",
        "fpts": 52.85,
        "avg": 14.85,
        "last": 18.44
      },
      {
        "name": "49ers",
        "status": null,
        "team_abbr": "SF",
        "pos": "D/ST",
        "fpts": 24.05,
        "avg": 8.79,
        "last": 8
      },
      {
        "name": "Ka'imi Fairbairn",
        "espn": "2971573",
        "status": null,
        "team_abbr": "HOU",
        "pos": "K",
        "fpts": 30.41,
        "avg": 10,
        "last": 4
      }
    ],
    "bench": [
      {
        "name": "Chase Brown",
        "espn": "4362238",
        "status": "Q",
        "team_abbr": "CIN",
        "pos": "RB",
        "fpts": 37.53,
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
        "fpts": 19.42,
        "avg": 10.36,
        "last": 3
      },
      {
        "name": "Jalen Coker",
        "espn": "4695883",
        "status": "Q",
        "team_abbr": "CAR",
        "pos": "WR",
        "fpts": 20.48,
        "avg": 9.27,
        "last": 3.3
      },
      {
        "name": "Fernando Mendoza",
        "espn": "4837248",
        "status": null,
        "team_abbr": "LV",
        "pos": "QB",
        "fpts": 54.55,
        "avg": 11.16,
        "last": 27.96
      },
      {
        "name": "T.J. Hockenson",
        "espn": "4036133",
        "status": null,
        "team_abbr": "MIN",
        "pos": "TE",
        "fpts": 27.16,
        "avg": 9.3,
        "last": 12.2
      }
    ],
    "ir": []
  },
  "puntos": {
    "starters": [
      {
        "name": "Caleb Williams",
        "espn": "4431611",
        "status": null,
        "team_abbr": "CHI",
        "pos": "QB",
        "fpts": 54.6,
        "avg": 18.96,
        "last": 7.4
      },
      {
        "name": "Kyren Williams",
        "espn": "4430737",
        "status": null,
        "team_abbr": "LAR",
        "pos": "RB",
        "fpts": 24.99,
        "avg": 12.35,
        "last": 7.6
      },
      {
        "name": "Rhamondre Stevenson",
        "espn": "4569173",
        "status": "Q",
        "team_abbr": "NE",
        "pos": "RB",
        "fpts": 43.52,
        "avg": 12.51,
        "last": 14.4
      },
      {
        "name": "Matthew Golden",
        "espn": "4701936",
        "status": null,
        "team_abbr": "GB",
        "pos": "WR",
        "fpts": 42.18,
        "avg": 14.55,
        "last": 14.5
      },
      {
        "name": "Zay Flowers",
        "espn": "4429615",
        "status": null,
        "team_abbr": "BAL",
        "pos": "WR",
        "fpts": 34.11,
        "avg": 13.12,
        "last": 7.4
      },
      {
        "name": "Rome Odunze",
        "espn": "4431299",
        "status": null,
        "team_abbr": "CHI",
        "pos": "WR",
        "fpts": 30.5,
        "avg": 10.67,
        "last": 8.6
      },
      {
        "name": "Travis Kelce",
        "espn": "15847",
        "status": null,
        "team_abbr": "KC",
        "pos": "TE",
        "fpts": 30.43,
        "avg": 10.81,
        "last": 8.7
      },
      {
        "name": "Christian Watson",
        "espn": "4248528",
        "status": null,
        "team_abbr": "GB",
        "pos": "WR",
        "fpts": 40.76,
        "avg": 15.12,
        "last": 8.06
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
        "name": "Brock Purdy",
        "espn": "4361741",
        "status": null,
        "team_abbr": "SF",
        "pos": "QB",
        "fpts": 67.55,
        "avg": 22.81,
        "last": 22.58
      },
      {
        "name": "Steelers",
        "status": null,
        "team_abbr": "PIT",
        "pos": "D/ST",
        "fpts": 22.45,
        "avg": 8.64,
        "last": 10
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
        "name": "Bijan Robinson",
        "espn": "4430807",
        "status": "OUT",
        "team_abbr": "ATL",
        "pos": "RB",
        "fpts": 35.44,
        "avg": 17.19,
        "last": 10
      },
      {
        "name": "Sam LaPorta",
        "espn": "4430027",
        "status": null,
        "team_abbr": "DET",
        "pos": "TE",
        "fpts": 23.69,
        "avg": 7.84,
        "last": 3.8
      },
      {
        "name": "Jameson Williams",
        "espn": "4426388",
        "status": null,
        "team_abbr": "DET",
        "pos": "WR",
        "fpts": 32.82,
        "avg": 12.09,
        "last": 10.8
      },
      {
        "name": "DeVonta Smith",
        "espn": "4241478",
        "status": null,
        "team_abbr": "PHI",
        "pos": "WR",
        "fpts": 37.6,
        "avg": 13.79,
        "last": 5.9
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
        "name": "Luther Burden III",
        "espn": "4685278",
        "status": null,
        "team_abbr": "CHI",
        "pos": "WR",
        "fpts": 31.47,
        "avg": 10.74,
        "last": 3.7
      }
    ],
    "ir": [
      {
        "name": "Davante Adams",
        "espn": "16800",
        "status": "IR",
        "team_abbr": "LAR",
        "pos": "WR",
        "fpts": 20.44,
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
        "fpts": 68.7,
        "avg": 23.58,
        "last": 26.14
      },
      {
        "name": "Christian McCaffrey",
        "espn": "3117251",
        "status": null,
        "team_abbr": "SF",
        "pos": "RB",
        "fpts": 59.02,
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
        "name": "Amon-Ra St. Brown",
        "espn": "4374302",
        "status": "Q",
        "team_abbr": "DET",
        "pos": "WR",
        "fpts": 44.66,
        "avg": 15.39,
        "last": 4.9
      },
      {
        "name": "George Pickens",
        "espn": "4426354",
        "status": null,
        "team_abbr": "DAL",
        "pos": "WR",
        "fpts": 37.44,
        "avg": 12.89,
        "last": 11.5
      },
      {
        "name": "Chris Olave",
        "espn": "4361370",
        "status": null,
        "team_abbr": "NO",
        "pos": "WR",
        "fpts": 38.15,
        "avg": 13.74,
        "last": 17.9
      },
      {
        "name": "Brock Bowers",
        "espn": "4432665",
        "status": null,
        "team_abbr": "LV",
        "pos": "TE",
        "fpts": 38.45,
        "avg": 14.73,
        "last": 15.5
      },
      {
        "name": "Javonte Williams",
        "espn": "4361579",
        "status": null,
        "team_abbr": "DAL",
        "pos": "RB",
        "fpts": 50.1,
        "avg": 16.01,
        "last": 8.8
      },
      {
        "name": "Tetairoa McMillan",
        "espn": "4685472",
        "status": null,
        "team_abbr": "CAR",
        "pos": "WR",
        "fpts": 36.94,
        "avg": 14.31,
        "last": 31.6
      },
      {
        "name": "Bryce Young",
        "espn": "4685720",
        "status": null,
        "team_abbr": "CAR",
        "pos": "QB",
        "fpts": 50.83,
        "avg": 19.26,
        "last": 30.5
      },
      {
        "name": "Commanders",
        "status": null,
        "team_abbr": "WSH",
        "pos": "D/ST",
        "fpts": 16.72,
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
        "name": "Jayden Daniels",
        "espn": "4426348",
        "status": null,
        "team_abbr": "WSH",
        "pos": "QB",
        "fpts": 48,
        "avg": 15.75,
        "last": 13.78
      },
      {
        "name": "Saquon Barkley",
        "espn": "3929630",
        "status": "IR",
        "team_abbr": "PHI",
        "pos": "RB",
        "fpts": 0,
        "avg": 8.74,
        "last": 0
      },
      {
        "name": "Nico Collins",
        "espn": "4258173",
        "status": null,
        "team_abbr": "HOU",
        "pos": "WR",
        "fpts": 32.81,
        "avg": 11.37,
        "last": 2.8
      },
      {
        "name": "Kyle Pitts Sr.",
        "espn": "4360248",
        "status": null,
        "team_abbr": "ATL",
        "pos": "TE",
        "fpts": 20.33,
        "avg": 6.59,
        "last": 14.7
      },
      {
        "name": "Garrett Wilson",
        "espn": "4569618",
        "status": null,
        "team_abbr": "NYJ",
        "pos": "WR",
        "fpts": 31.88,
        "avg": 10.92,
        "last": 15.7
      },
      {
        "name": "Tyler Bass",
        "espn": "3917232",
        "status": null,
        "team_abbr": "BUF",
        "pos": "K",
        "fpts": 28.67,
        "avg": 10.13,
        "last": 6
      }
    ],
    "ir": [
      {
        "name": "Jeremiyah Love",
        "espn": "4870808",
        "status": null,
        "team_abbr": "ARI",
        "pos": "RB",
        "fpts": 25.26,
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
    "fpts": 42.98,
    "avg": 12.24,
    "last": 4.6
  },
  {
    "name": "Omarion Hampton",
    "espn": "4685382",
    "status": null,
    "team_abbr": "LAC",
    "pos": "RB",
    "fpts": 35.91,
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
    "name": "Cam Skattebo",
    "espn": "4696981",
    "status": null,
    "team_abbr": "NYG",
    "pos": "RB",
    "fpts": 32.87,
    "avg": 10.51,
    "last": 18.7
  },
  {
    "name": "Quinshon Judkins",
    "espn": "4685702",
    "status": null,
    "team_abbr": "CLE",
    "pos": "RB",
    "fpts": 37.62,
    "avg": 10.25,
    "last": 0
  },
  {
    "name": "Zach Charbonnet",
    "espn": "4426385",
    "status": "OUT",
    "team_abbr": "SEA",
    "pos": "RB",
    "fpts": 31.26,
    "avg": 11.43,
    "last": 0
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
    "name": "Emeka Egbuka",
    "espn": "4567750",
    "status": null,
    "team_abbr": "TB",
    "pos": "WR",
    "fpts": 23.47,
    "avg": 8.33,
    "last": 3.1
  },
  {
    "name": "Ladd McConkey",
    "espn": "4612826",
    "status": null,
    "team_abbr": "LAC",
    "pos": "WR",
    "fpts": 30.54,
    "avg": 8.92,
    "last": 2.8
  },
  {
    "name": "Stefon Diggs",
    "espn": "2976212",
    "status": null,
    "team_abbr": "WSH",
    "pos": "WR",
    "fpts": 26.64,
    "avg": 10.03,
    "last": 9.9
  },
  {
    "name": "Sean Tucker",
    "espn": "4430871",
    "status": null,
    "team_abbr": "TB",
    "pos": "RB",
    "fpts": 23.21,
    "avg": 3.76,
    "last": 21.3
  },
  {
    "name": "Colston Loveland",
    "espn": "4723086",
    "status": null,
    "team_abbr": "CHI",
    "pos": "TE",
    "fpts": 23.3,
    "avg": 6.49,
    "last": 3.7
  },
  {
    "name": "Texans",
    "status": null,
    "team_abbr": "HOU",
    "pos": "D/ST",
    "fpts": 18.12,
    "avg": 5.8,
    "last": 10
  },
  {
    "name": "Ollie Gordon II",
    "espn": "4711533",
    "status": null,
    "team_abbr": "MIA",
    "pos": "RB",
    "fpts": 35.44,
    "avg": 9.73,
    "last": 0
  },
  {
    "name": "Deebo Samuel Sr.",
    "espn": "3126486",
    "status": "OUT",
    "team_abbr": "SF",
    "pos": "WR",
    "fpts": 24.61,
    "avg": 11.56,
    "last": 7.5
  },
  {
    "name": "Kyle Monangai",
    "espn": "4608686",
    "status": "Q",
    "team_abbr": "CHI",
    "pos": "RB",
    "fpts": 28.77,
    "avg": 11.67,
    "last": 7.3
  },
  {
    "name": "Broncos",
    "status": null,
    "team_abbr": "DEN",
    "pos": "D/ST",
    "fpts": 19.95,
    "avg": 6.73,
    "last": 7
  },
  {
    "name": "Jakobi Meyers",
    "espn": "3916433",
    "status": null,
    "team_abbr": "JAX",
    "pos": "WR",
    "fpts": 25.71,
    "avg": 8.51,
    "last": 0
  },
  {
    "name": "KC Concepcion",
    "espn": "4870653",
    "status": null,
    "team_abbr": "CLE",
    "pos": "WR",
    "fpts": 26.65,
    "avg": 8.7,
    "last": 4.6
  },
  {
    "name": "Jaylen Waddle",
    "espn": "4372016",
    "status": null,
    "team_abbr": "DEN",
    "pos": "WR",
    "fpts": 24.55,
    "avg": 7.63,
    "last": 7.4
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
    "name": "Khalil Shakir",
    "espn": "4373678",
    "status": null,
    "team_abbr": "BUF",
    "pos": "WR",
    "fpts": 30.64,
    "avg": 10.76,
    "last": 19.8
  },
  {
    "name": "Dalton Kincaid",
    "espn": "4385690",
    "status": "Q",
    "team_abbr": "BUF",
    "pos": "TE",
    "fpts": 19.55,
    "avg": 8.04,
    "last": 14.6
  },
  {
    "name": "Jacory Croskey-Merritt",
    "espn": "4575131",
    "status": null,
    "team_abbr": "WSH",
    "pos": "RB",
    "fpts": 31.49,
    "avg": 9.85,
    "last": 1.4
  },
  {
    "name": "RJ Harvey",
    "espn": "4568490",
    "status": null,
    "team_abbr": "DEN",
    "pos": "RB",
    "fpts": 30.7,
    "avg": 10.1,
    "last": 10.7
  },
  {
    "name": "Josh Downs",
    "espn": "4688813",
    "status": null,
    "team_abbr": "KC",
    "pos": "WR",
    "fpts": 21.87,
    "avg": 6.53,
    "last": 1.1
  },
  {
    "name": "Pat Bryant",
    "espn": "4600981",
    "status": null,
    "team_abbr": "DEN",
    "pos": "WR",
    "fpts": 31.24,
    "avg": 12.3,
    "last": 22.1
  },
  {
    "name": "Cam Ward",
    "espn": "4688380",
    "status": null,
    "team_abbr": "TEN",
    "pos": "QB",
    "fpts": 50.81,
    "avg": 16.62,
    "last": 18.76
  },
  {
    "name": "Jordan Addison",
    "espn": "4429205",
    "status": null,
    "team_abbr": "MIN",
    "pos": "WR",
    "fpts": 28.08,
    "avg": 7.71,
    "last": 20.1
  },
  {
    "name": "Buccaneers",
    "status": null,
    "team_abbr": "TB",
    "pos": "D/ST",
    "fpts": 16.14,
    "avg": 8.07,
    "last": 5
  },
  {
    "name": "Braelon Allen",
    "espn": "4685247",
    "status": null,
    "team_abbr": "NYJ",
    "pos": "RB",
    "fpts": 29.9,
    "avg": 10.31,
    "last": 19.1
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
    "name": "Matthew Stafford",
    "espn": "12483",
    "status": null,
    "team_abbr": "LAR",
    "pos": "QB",
    "fpts": 34.28,
    "avg": 13.34,
    "last": 3.64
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
    "fpts": 23.7,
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
    "name": "Rams",
    "status": null,
    "team_abbr": "LAR",
    "pos": "D/ST",
    "fpts": 24.25,
    "avg": 5.87,
    "last": 1
  },
  {
    "name": "Emmett Johnson",
    "espn": "4832955",
    "status": null,
    "team_abbr": "KC",
    "pos": "RB",
    "fpts": 14.12,
    "avg": 9.47,
    "last": 1.9
  },
  {
    "name": "Woody Marks",
    "espn": "4429059",
    "status": null,
    "team_abbr": "HOU",
    "pos": "RB",
    "fpts": 32.85,
    "avg": 7.36,
    "last": 8.9
  },
  {
    "name": "Chiefs",
    "status": null,
    "team_abbr": "KC",
    "pos": "D/ST",
    "fpts": 21.33,
    "avg": 6.86,
    "last": 6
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
    "name": "Browns",
    "status": null,
    "team_abbr": "CLE",
    "pos": "D/ST",
    "fpts": 18.36,
    "avg": 6.43,
    "last": 5
  },
  {
    "name": "Jaguars",
    "status": null,
    "team_abbr": "JAX",
    "pos": "D/ST",
    "fpts": 22.26,
    "avg": 7.21,
    "last": 13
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
    "name": "Lions",
    "status": null,
    "team_abbr": "DET",
    "pos": "D/ST",
    "fpts": 17.45,
    "avg": 6.43,
    "last": 19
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
    "name": "Emanuel Wilson",
    "espn": "4887558",
    "status": null,
    "team_abbr": "SEA",
    "pos": "RB",
    "fpts": 26.54,
    "avg": 9.39,
    "last": 12.9
  },
  {
    "name": "Rico Dowdle",
    "espn": "4038815",
    "status": null,
    "team_abbr": "PIT",
    "pos": "RB",
    "fpts": 24.84,
    "avg": 5.63,
    "last": 5.3
  },
  {
    "name": "Cameron Dicker",
    "espn": "4362081",
    "status": null,
    "team_abbr": "LAC",
    "pos": "K",
    "fpts": 23.75,
    "avg": 7.36,
    "last": 0
  },
  {
    "name": "Dallas Goedert",
    "espn": "3121023",
    "status": null,
    "team_abbr": "PHI",
    "pos": "TE",
    "fpts": 17.03,
    "avg": 6.96,
    "last": 5.4
  },
  {
    "name": "Marvin Harrison Jr.",
    "espn": "4432708",
    "status": null,
    "team_abbr": "HOU",
    "pos": "WR",
    "fpts": 23.51,
    "avg": 7.4,
    "last": 15.6
  },
  {
    "name": "Matt Gay",
    "espn": "4249087",
    "status": null,
    "team_abbr": "LV",
    "pos": "K",
    "fpts": 30.15,
    "avg": 10.14,
    "last": 14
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
    "name": "Courtland Sutton",
    "espn": "3128429",
    "status": null,
    "team_abbr": "DEN",
    "pos": "WR",
    "fpts": 16.44,
    "avg": 4.06,
    "last": 1.3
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
    "name": "Bears",
    "status": null,
    "team_abbr": "CHI",
    "pos": "D/ST",
    "fpts": 14.3,
    "avg": 6.87,
    "last": 8
  },
  {
    "name": "Keenan Allen",
    "espn": "15818",
    "status": null,
    "team_abbr": "SF",
    "pos": "WR",
    "fpts": 20.96,
    "avg": 7.39,
    "last": 2.3
  },
  {
    "name": "Chris Boswell",
    "espn": "17372",
    "status": null,
    "team_abbr": "PIT",
    "pos": "K",
    "fpts": 28.82,
    "avg": 9.46,
    "last": 0
  },
  {
    "name": "Hunter Henry",
    "espn": "3046439",
    "status": null,
    "team_abbr": "NE",
    "pos": "TE",
    "fpts": 19.15,
    "avg": 7.3,
    "last": 12.5
  },
  {
    "name": "Chig Okonkwo",
    "espn": "4360635",
    "status": null,
    "team_abbr": "WSH",
    "pos": "TE",
    "fpts": 17.14,
    "avg": 4.79,
    "last": 1.4
  },
  {
    "name": "Bills",
    "status": null,
    "team_abbr": "BUF",
    "pos": "D/ST",
    "fpts": 17.22,
    "avg": 4.4,
    "last": 1
  },
  {
    "name": "Xavier Worthy",
    "espn": "4683062",
    "status": null,
    "team_abbr": "KC",
    "pos": "WR",
    "fpts": 13.03,
    "avg": 4.99,
    "last": 1.7
  },
  {
    "name": "Anthony Richardson Sr.",
    "espn": "4429084",
    "status": null,
    "team_abbr": "IND",
    "pos": "QB",
    "fpts": 44.93,
    "avg": 10.12,
    "last": 16.4
  },
  {
    "name": "Dylan Sampson",
    "espn": "5081397",
    "status": null,
    "team_abbr": "CLE",
    "pos": "RB",
    "fpts": 22.12,
    "avg": 7.29,
    "last": 7.2
  },
  {
    "name": "J.K. Dobbins",
    "espn": "4241985",
    "status": null,
    "team_abbr": "JAX",
    "pos": "RB",
    "fpts": 18.06,
    "avg": 6.23,
    "last": 6.1
  },
  {
    "name": "Elic Ayomanor",
    "espn": "4883647",
    "status": null,
    "team_abbr": "TEN",
    "pos": "WR",
    "fpts": 22.51,
    "avg": 6.38,
    "last": 16
  },
  {
    "name": "Justice Hill",
    "espn": "4038441",
    "status": null,
    "team_abbr": "BAL",
    "pos": "RB",
    "fpts": 25.2,
    "avg": 7.71,
    "last": 10
  },
  {
    "name": "Mark Andrews",
    "espn": "3116365",
    "status": null,
    "team_abbr": "BAL",
    "pos": "TE",
    "fpts": 10.48,
    "avg": 4.68,
    "last": 3.8
  },
  {
    "name": "Justin Herbert",
    "espn": "4038941",
    "status": null,
    "team_abbr": "LAC",
    "pos": "QB",
    "fpts": 45.11,
    "avg": 13.79,
    "last": 22.44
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
    "name": "Jordyn Tyson",
    "espn": "4880281",
    "status": null,
    "team_abbr": "NO",
    "pos": "WR",
    "fpts": 19.35,
    "avg": 6.29,
    "last": 5.8
  },
  {
    "name": "Makai Lemon",
    "espn": "4870795",
    "status": null,
    "team_abbr": "PHI",
    "pos": "WR",
    "fpts": 17,
    "avg": 6.25,
    "last": 5.4
  },
  {
    "name": "Caleb Douglas",
    "espn": "4869645",
    "status": null,
    "team_abbr": "MIA",
    "pos": "WR",
    "fpts": 25.12,
    "avg": 8.46,
    "last": 3.1
  },
  {
    "name": "TreVeyon Henderson",
    "espn": "4432710",
    "status": "IR",
    "team_abbr": "NE",
    "pos": "RB",
    "fpts": 5.63,
    "avg": 5.22,
    "last": 0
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
    "name": "Pat Freiermuth",
    "espn": "4361411",
    "status": "OUT",
    "team_abbr": "PIT",
    "pos": "TE",
    "fpts": 17.58,
    "avg": 7.79,
    "last": 6.9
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
    "name": "Tre Tucker",
    "espn": "4428718",
    "status": null,
    "team_abbr": "LV",
    "pos": "WR",
    "fpts": 21.77,
    "avg": 9.2,
    "last": 8.5
  },
  {
    "name": "Tank Dell",
    "espn": "4366031",
    "status": "OUT",
    "team_abbr": "HOU",
    "pos": "WR",
    "fpts": 14.99,
    "avg": 7.25,
    "last": 0
  },
  {
    "name": "Sam Darnold",
    "espn": "3912547",
    "status": null,
    "team_abbr": "SEA",
    "pos": "QB",
    "fpts": 40.5,
    "avg": 14.25,
    "last": 11.22
  },
  {
    "name": "Rachaad White",
    "espn": "4697815",
    "status": null,
    "team_abbr": "WSH",
    "pos": "RB",
    "fpts": 7.2,
    "avg": 5.84,
    "last": 4.4
  },
  {
    "name": "Packers",
    "status": null,
    "team_abbr": "GB",
    "pos": "D/ST",
    "fpts": 11.69,
    "avg": 6.67,
    "last": 7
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
    "name": "Cairo Santos",
    "espn": "17427",
    "status": null,
    "team_abbr": "CHI",
    "pos": "K",
    "fpts": 27.56,
    "avg": 8.27,
    "last": 3
  },
  {
    "name": "Brian Robinson Jr.",
    "espn": "4241474",
    "status": null,
    "team_abbr": "ATL",
    "pos": "RB",
    "fpts": 23.13,
    "avg": 8.06,
    "last": 5.8
  },
  {
    "name": "Adonai Mitchell",
    "espn": "4597500",
    "status": null,
    "team_abbr": "NYJ",
    "pos": "WR",
    "fpts": 20.05,
    "avg": 7.84,
    "last": 5.9
  },
  {
    "name": "Romeo Doubs",
    "espn": "4361432",
    "status": null,
    "team_abbr": "NE",
    "pos": "WR",
    "fpts": 21.29,
    "avg": 7.34,
    "last": 4.2
  },
  {
    "name": "Baker Mayfield",
    "espn": "3052587",
    "status": null,
    "team_abbr": "TB",
    "pos": "QB",
    "fpts": 44.74,
    "avg": 12.4,
    "last": 3.88
  },
  {
    "name": "Samaje Perine",
    "espn": "3116389",
    "status": null,
    "team_abbr": "CIN",
    "pos": "RB",
    "fpts": 18.5,
    "avg": 5.84,
    "last": 2.6
  },
  {
    "name": "Alvin Kamara",
    "espn": "3054850",
    "status": null,
    "team_abbr": "NO",
    "pos": "RB",
    "fpts": 10.87,
    "avg": 6.77,
    "last": 1.4
  },
  {
    "name": "Juwan Johnson",
    "espn": "3929645",
    "status": null,
    "team_abbr": "NO",
    "pos": "TE",
    "fpts": 23.19,
    "avg": 6.77,
    "last": 8.5
  },
  {
    "name": "Eagles",
    "status": null,
    "team_abbr": "PHI",
    "pos": "D/ST",
    "fpts": 9.54,
    "avg": 3.4,
    "last": 3
  },
  {
    "name": "Devaughn Vele",
    "espn": "4569559",
    "status": null,
    "team_abbr": "NO",
    "pos": "WR",
    "fpts": 17.74,
    "avg": 7.91,
    "last": 0
  },
  {
    "name": "DeMario Douglas",
    "espn": "4427095",
    "status": null,
    "team_abbr": "NE",
    "pos": "WR",
    "fpts": 18,
    "avg": 7.5,
    "last": 3.5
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
    "fpts": 17.78,
    "avg": 5.54,
    "last": 9.1
  },
  {
    "name": "Brian Thomas Jr.",
    "espn": "4432773",
    "status": null,
    "team_abbr": "JAX",
    "pos": "WR",
    "fpts": 12.17,
    "avg": 3.15,
    "last": 0
  },
  {
    "name": "Eddy Pineiro",
    "espn": "4034949",
    "status": null,
    "team_abbr": "SF",
    "pos": "K",
    "fpts": 25.4,
    "avg": 6.71,
    "last": 5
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
  }
];
