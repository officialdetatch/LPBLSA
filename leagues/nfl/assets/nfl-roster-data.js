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
        "fpts": 39.68,
        "avg": 22.26,
        "last": 21.48
      },
      {
        "name": "D'Andre Swift",
        "espn": "4259545",
        "status": null,
        "team_abbr": "CHI",
        "pos": "RB",
        "fpts": 33.9,
        "avg": 15.53,
        "last": 21
      },
      {
        "name": "Blake Corum",
        "espn": "4429096",
        "status": null,
        "team_abbr": "LAR",
        "pos": "RB",
        "fpts": 31.37,
        "avg": 13.1,
        "last": 14
      },
      {
        "name": "CeeDee Lamb",
        "espn": "4241389",
        "status": "Q",
        "team_abbr": "DAL",
        "pos": "WR",
        "fpts": 34.24,
        "avg": 17.05,
        "last": 9.2
      },
      {
        "name": "Justin Jefferson",
        "espn": "4262921",
        "status": null,
        "team_abbr": "MIN",
        "pos": "WR",
        "fpts": 29.94,
        "avg": 13.12,
        "last": 8.9
      },
      {
        "name": "Parker Washington",
        "espn": "4432620",
        "status": null,
        "team_abbr": "JAX",
        "pos": "WR",
        "fpts": 25.38,
        "avg": 11.73,
        "last": 0.9
      },
      {
        "name": "Trey McBride",
        "espn": "4361307",
        "status": null,
        "team_abbr": "ARI",
        "pos": "TE",
        "fpts": 21.86,
        "avg": 12.25,
        "last": 3.2
      },
      {
        "name": "Jahmyr Gibbs",
        "espn": "4429795",
        "status": null,
        "team_abbr": "DET",
        "pos": "RB",
        "fpts": 45.24,
        "avg": 27.24,
        "last": 28.7
      },
      {
        "name": "James Cook III",
        "espn": "4379399",
        "status": null,
        "team_abbr": "BUF",
        "pos": "RB",
        "fpts": 32.43,
        "avg": 17.39,
        "last": 11.6
      },
      {
        "name": "Trevor Lawrence",
        "espn": "4360310",
        "status": null,
        "team_abbr": "JAX",
        "pos": "QB",
        "fpts": 32.12,
        "avg": 16.75,
        "last": 13.64
      },
      {
        "name": "Saints",
        "status": null,
        "team_abbr": "NO",
        "pos": "D/ST",
        "fpts": 11.65,
        "avg": 4.53,
        "last": 13
      },
      {
        "name": "Jake Bates",
        "espn": "4689936",
        "status": null,
        "team_abbr": "DET",
        "pos": "K",
        "fpts": 18.13,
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
        "fpts": 17.88,
        "avg": 8.6,
        "last": 8
      },
      {
        "name": "Aaron Jones Sr.",
        "espn": "3042519",
        "status": null,
        "team_abbr": "MIN",
        "pos": "RB",
        "fpts": 19.41,
        "avg": 10.17,
        "last": 11
      },
      {
        "name": "Jordan Love",
        "espn": "4036378",
        "status": null,
        "team_abbr": "GB",
        "pos": "QB",
        "fpts": 35.51,
        "avg": 20,
        "last": 15.2
      },
      {
        "name": "DJ Moore",
        "espn": "3915416",
        "status": "Q",
        "team_abbr": "BUF",
        "pos": "WR",
        "fpts": 24.74,
        "avg": 11.52,
        "last": 12.5
      },
      {
        "name": "Carnell Tate",
        "espn": "4871023",
        "status": "OUT",
        "team_abbr": "TEN",
        "pos": "WR",
        "fpts": 25.04,
        "avg": 11.89,
        "last": 0
      },
      {
        "name": "AJ Barner",
        "espn": "4576297",
        "status": null,
        "team_abbr": "SEA",
        "pos": "TE",
        "fpts": 12.27,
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
        "fpts": 32.63,
        "avg": 17.98,
        "last": 6.58
      },
      {
        "name": "Kenneth Walker III",
        "espn": "4567048",
        "status": null,
        "team_abbr": "KC",
        "pos": "RB",
        "fpts": 41.81,
        "avg": 20.82,
        "last": 15.6
      },
      {
        "name": "Bucky Irving",
        "espn": "4596448",
        "status": "OUT",
        "team_abbr": "TB",
        "pos": "RB",
        "fpts": 0,
        "avg": 17.03,
        "last": 0
      },
      {
        "name": "Ja'Marr Chase",
        "espn": "4362628",
        "status": null,
        "team_abbr": "CIN",
        "pos": "WR",
        "fpts": 33.74,
        "avg": 15.88,
        "last": 11.5
      },
      {
        "name": "Mike Evans",
        "espn": "16737",
        "status": "OUT",
        "team_abbr": "SF",
        "pos": "WR",
        "fpts": 22.88,
        "avg": 11.19,
        "last": 0
      },
      {
        "name": "DK Metcalf",
        "espn": "4047650",
        "status": null,
        "team_abbr": "PIT",
        "pos": "WR",
        "fpts": 18.68,
        "avg": 8.17,
        "last": 6.7
      },
      {
        "name": "George Kittle",
        "espn": "3040151",
        "status": null,
        "team_abbr": "SF",
        "pos": "TE",
        "fpts": 21.3,
        "avg": 11.56,
        "last": 3.7
      },
      {
        "name": "Harold Fannin Jr.",
        "espn": "5083076",
        "status": null,
        "team_abbr": "CLE",
        "pos": "TE",
        "fpts": 19.12,
        "avg": 9.98,
        "last": 8.4
      },
      {
        "name": "Tony Pollard",
        "espn": "3916148",
        "status": null,
        "team_abbr": "TEN",
        "pos": "RB",
        "fpts": 29.93,
        "avg": 14.69,
        "last": 18
      },
      {
        "name": "Dak Prescott",
        "espn": "2577417",
        "status": null,
        "team_abbr": "DAL",
        "pos": "QB",
        "fpts": 40.63,
        "avg": 21.27,
        "last": 19.88
      },
      {
        "name": "Seahawks",
        "status": null,
        "team_abbr": "SEA",
        "pos": "D/ST",
        "fpts": 13.89,
        "avg": 9.13,
        "last": 9
      },
      {
        "name": "Jason Myers",
        "espn": "2473037",
        "status": null,
        "team_abbr": "SEA",
        "pos": "K",
        "fpts": 18.26,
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
        "fpts": 35.66,
        "avg": 17.13,
        "last": 13.84
      },
      {
        "name": "Derrick Henry",
        "espn": "3043078",
        "status": null,
        "team_abbr": "BAL",
        "pos": "RB",
        "fpts": 21.97,
        "avg": 13.33,
        "last": 0.4
      },
      {
        "name": "Rashee Rice",
        "espn": "4428331",
        "status": null,
        "team_abbr": "KC",
        "pos": "WR",
        "fpts": 17.4,
        "avg": 8.01,
        "last": 15.6
      },
      {
        "name": "Ravens",
        "status": null,
        "team_abbr": "BAL",
        "pos": "D/ST",
        "fpts": 12.06,
        "avg": 5.67,
        "last": 10
      },
      {
        "name": "Breece Hall",
        "espn": "4427366",
        "status": null,
        "team_abbr": "NYJ",
        "pos": "RB",
        "fpts": 23.19,
        "avg": 9.98,
        "last": 7
      },
      {
        "name": "Denzel Boston",
        "espn": "4832800",
        "status": null,
        "team_abbr": "CLE",
        "pos": "WR",
        "fpts": 20.28,
        "avg": 7.99,
        "last": 16.4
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
        "fpts": 37.11,
        "avg": 18.5,
        "last": 14.06
      },
      {
        "name": "Chuba Hubbard",
        "espn": "4241416",
        "status": null,
        "team_abbr": "CAR",
        "pos": "RB",
        "fpts": 40.83,
        "avg": 21.61,
        "last": 16.7
      },
      {
        "name": "Jaylen Warren",
        "espn": "4569987",
        "status": null,
        "team_abbr": "PIT",
        "pos": "RB",
        "fpts": 22.88,
        "avg": 11.3,
        "last": 3.6
      },
      {
        "name": "Jaxon Smith-Njigba",
        "espn": "4430878",
        "status": null,
        "team_abbr": "SEA",
        "pos": "WR",
        "fpts": 34.65,
        "avg": 21.83,
        "last": 22.7
      },
      {
        "name": "Tee Higgins",
        "espn": "4239993",
        "status": null,
        "team_abbr": "CIN",
        "pos": "WR",
        "fpts": 22.75,
        "avg": 14.44,
        "last": 6.8
      },
      {
        "name": "Jalen Coker",
        "espn": "4695883",
        "status": null,
        "team_abbr": "CAR",
        "pos": "WR",
        "fpts": 20.11,
        "avg": 9.49,
        "last": 12.3
      },
      {
        "name": "Isaiah Likely",
        "espn": "4361050",
        "status": null,
        "team_abbr": "NYG",
        "pos": "TE",
        "fpts": 23.95,
        "avg": 12.2,
        "last": 3
      },
      {
        "name": "Jonah Coleman",
        "espn": "4702555",
        "status": null,
        "team_abbr": "DEN",
        "pos": "RB",
        "fpts": 23.96,
        "avg": 13.6,
        "last": 6.7
      },
      {
        "name": "Ashton Jeanty",
        "espn": "4890973",
        "status": null,
        "team_abbr": "LV",
        "pos": "RB",
        "fpts": 29.81,
        "avg": 14.54,
        "last": 22.7
      },
      {
        "name": "Bo Nix",
        "espn": "4426338",
        "status": null,
        "team_abbr": "DEN",
        "pos": "QB",
        "fpts": 35.21,
        "avg": 14.85,
        "last": 18.44
      },
      {
        "name": "49ers",
        "status": null,
        "team_abbr": "SF",
        "pos": "D/ST",
        "fpts": 16.49,
        "avg": 8.53,
        "last": 5
      },
      {
        "name": "Ka'imi Fairbairn",
        "espn": "2971573",
        "status": null,
        "team_abbr": "HOU",
        "pos": "K",
        "fpts": 21.16,
        "avg": 10,
        "last": 4
      }
    ],
    "bench": [
      {
        "name": "Drake London",
        "espn": "4426502",
        "status": "OUT",
        "team_abbr": "ATL",
        "pos": "WR",
        "fpts": 24.09,
        "avg": 12.05,
        "last": 0
      },
      {
        "name": "Chase Brown",
        "espn": "4362238",
        "status": "OUT",
        "team_abbr": "CIN",
        "pos": "RB",
        "fpts": 24.69,
        "avg": 10.94,
        "last": 0
      },
      {
        "name": "Malik Nabers",
        "espn": "4595348",
        "status": null,
        "team_abbr": "NYG",
        "pos": "WR",
        "fpts": 26.01,
        "avg": 11.79,
        "last": 18.4
      },
      {
        "name": "Vikings",
        "status": null,
        "team_abbr": "MIN",
        "pos": "D/ST",
        "fpts": 12.39,
        "avg": 10.13,
        "last": 7
      },
      {
        "name": "Fernando Mendoza",
        "espn": "4837248",
        "status": null,
        "team_abbr": "LV",
        "pos": "QB",
        "fpts": 31.19,
        "avg": 11.17,
        "last": 11.24
      },
      {
        "name": "T.J. Hockenson",
        "espn": "4036133",
        "status": null,
        "team_abbr": "MIN",
        "pos": "TE",
        "fpts": 18.45,
        "avg": 9.09,
        "last": 6.4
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
        "fpts": 45.33,
        "avg": 21.37,
        "last": 2.64
      },
      {
        "name": "Kyren Williams",
        "espn": "4430737",
        "status": null,
        "team_abbr": "LAR",
        "pos": "RB",
        "fpts": 16.56,
        "avg": 12.35,
        "last": 7.6
      },
      {
        "name": "Rhamondre Stevenson",
        "espn": "4569173",
        "status": null,
        "team_abbr": "NE",
        "pos": "RB",
        "fpts": 28.35,
        "avg": 12.11,
        "last": 6.4
      },
      {
        "name": "Matthew Golden",
        "espn": "4701936",
        "status": null,
        "team_abbr": "GB",
        "pos": "WR",
        "fpts": 26.36,
        "avg": 14.55,
        "last": 14.5
      },
      {
        "name": "Jameson Williams",
        "espn": "4426388",
        "status": null,
        "team_abbr": "DET",
        "pos": "WR",
        "fpts": 21.53,
        "avg": 12.09,
        "last": 10.8
      },
      {
        "name": "Rome Odunze",
        "espn": "4431299",
        "status": null,
        "team_abbr": "CHI",
        "pos": "WR",
        "fpts": 18.95,
        "avg": 10.67,
        "last": 8.6
      },
      {
        "name": "Travis Kelce",
        "espn": "15847",
        "status": null,
        "team_abbr": "KC",
        "pos": "TE",
        "fpts": 23.08,
        "avg": 10.69,
        "last": 9
      },
      {
        "name": "Bhayshul Tuten",
        "espn": "4882093",
        "status": null,
        "team_abbr": "JAX",
        "pos": "RB",
        "fpts": 29.28,
        "avg": 14.16,
        "last": 11.5
      },
      {
        "name": "Sean Tucker",
        "espn": "4430871",
        "status": null,
        "team_abbr": "TB",
        "pos": "RB",
        "fpts": 33.81,
        "avg": 5.04,
        "last": 20.4
      },
      {
        "name": "Caleb Williams",
        "espn": "4431611",
        "status": null,
        "team_abbr": "CHI",
        "pos": "QB",
        "fpts": 34.81,
        "avg": 18.96,
        "last": 7.4
      },
      {
        "name": "Steelers",
        "status": null,
        "team_abbr": "PIT",
        "pos": "D/ST",
        "fpts": 14.86,
        "avg": 8.73,
        "last": 10
      },
      {
        "name": "Cam Little",
        "espn": "4686361",
        "status": null,
        "team_abbr": "JAX",
        "pos": "K",
        "fpts": 21.48,
        "avg": 11.2,
        "last": 18
      }
    ],
    "bench": [
      {
        "name": "Bijan Robinson",
        "espn": "4430807",
        "status": "OUT",
        "team_abbr": "ATL",
        "pos": "RB",
        "fpts": 31.78,
        "avg": 17.19,
        "last": 0
      },
      {
        "name": "Christian Watson",
        "espn": "4248528",
        "status": null,
        "team_abbr": "GB",
        "pos": "WR",
        "fpts": 25.52,
        "avg": 15.12,
        "last": 8.06
      },
      {
        "name": "Zay Flowers",
        "espn": "4429615",
        "status": null,
        "team_abbr": "BAL",
        "pos": "WR",
        "fpts": 22.56,
        "avg": 12.78,
        "last": 8.4
      },
      {
        "name": "Drake Maye",
        "espn": "4431452",
        "status": "OUT",
        "team_abbr": "NE",
        "pos": "QB",
        "fpts": 17.97,
        "avg": 18.22,
        "last": 0
      },
      {
        "name": "Luther Burden III",
        "espn": "4685278",
        "status": null,
        "team_abbr": "CHI",
        "pos": "WR",
        "fpts": 20.19,
        "avg": 10.74,
        "last": 3.7
      },
      {
        "name": "Hunter Henry",
        "espn": "3046439",
        "status": null,
        "team_abbr": "NE",
        "pos": "TE",
        "fpts": 13.42,
        "avg": 6.99,
        "last": 2.7
      }
    ],
    "ir": []
  },
  "hobbit": {
    "starters": [
      {
        "name": "Josh Allen",
        "espn": "3918298",
        "status": null,
        "team_abbr": "BUF",
        "pos": "QB",
        "fpts": 46.37,
        "avg": 23.58,
        "last": 26.14
      },
      {
        "name": "Christian McCaffrey",
        "espn": "3117251",
        "status": null,
        "team_abbr": "SF",
        "pos": "RB",
        "fpts": 41.09,
        "avg": 19.27,
        "last": 7.2
      },
      {
        "name": "Jonathan Taylor",
        "espn": "4242335",
        "status": null,
        "team_abbr": "IND",
        "pos": "RB",
        "fpts": 25.46,
        "avg": 15.31,
        "last": 13
      },
      {
        "name": "Amon-Ra St. Brown",
        "espn": "4374302",
        "status": "Q",
        "team_abbr": "DET",
        "pos": "WR",
        "fpts": 29.35,
        "avg": 15.39,
        "last": 4.9
      },
      {
        "name": "George Pickens",
        "espn": "4426354",
        "status": null,
        "team_abbr": "DAL",
        "pos": "WR",
        "fpts": 25.47,
        "avg": 13.85,
        "last": 26.3
      },
      {
        "name": "Chris Olave",
        "espn": "4361370",
        "status": null,
        "team_abbr": "NO",
        "pos": "WR",
        "fpts": 23.85,
        "avg": 13.85,
        "last": 15.4
      },
      {
        "name": "Brock Bowers",
        "espn": "4432665",
        "status": null,
        "team_abbr": "LV",
        "pos": "TE",
        "fpts": 24.68,
        "avg": 14.71,
        "last": 14.5
      },
      {
        "name": "Javonte Williams",
        "espn": "4361579",
        "status": null,
        "team_abbr": "DAL",
        "pos": "RB",
        "fpts": 35.37,
        "avg": 15.3,
        "last": 5.4
      },
      {
        "name": "Tetairoa McMillan",
        "espn": "4685472",
        "status": null,
        "team_abbr": "CAR",
        "pos": "WR",
        "fpts": 26.36,
        "avg": 14.47,
        "last": 16.7
      },
      {
        "name": "Bryce Young",
        "espn": "4685720",
        "status": null,
        "team_abbr": "CAR",
        "pos": "QB",
        "fpts": 35.66,
        "avg": 18.86,
        "last": 13.28
      },
      {
        "name": "Commanders",
        "status": null,
        "team_abbr": "WSH",
        "pos": "D/ST",
        "fpts": 9.78,
        "avg": 6,
        "last": 9
      },
      {
        "name": "Will Reichard",
        "espn": "4567104",
        "status": null,
        "team_abbr": "MIN",
        "pos": "K",
        "fpts": 17.16,
        "avg": 9.33,
        "last": 6
      }
    ],
    "bench": [
      {
        "name": "Jayden Daniels",
        "espn": "4426348",
        "status": null,
        "team_abbr": "WSH",
        "pos": "QB",
        "fpts": 34.08,
        "avg": 15.57,
        "last": 13.42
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
        "fpts": 21.69,
        "avg": 11.37,
        "last": 2.8
      },
      {
        "name": "Kyle Pitts Sr.",
        "espn": "4360248",
        "status": null,
        "team_abbr": "ATL",
        "pos": "TE",
        "fpts": 12.65,
        "avg": 6.49,
        "last": 5.1
      },
      {
        "name": "Garrett Wilson",
        "espn": "4569618",
        "status": null,
        "team_abbr": "NYJ",
        "pos": "WR",
        "fpts": 22,
        "avg": 11.71,
        "last": 22.1
      },
      {
        "name": "Tyler Bass",
        "espn": "3917232",
        "status": null,
        "team_abbr": "BUF",
        "pos": "K",
        "fpts": 19.26,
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
        "fpts": 21.29,
        "avg": 8.6,
        "last": 12.3
      }
    ]
  }
};

window.FREE_AGENTS = [
  {
    "name": "DeVonta Smith",
    "espn": "4241478",
    "status": null,
    "team_abbr": "PHI",
    "pos": "WR",
    "fpts": 24.67,
    "avg": 13.79,
    "last": 5.9
  },
  {
    "name": "Sam LaPorta",
    "espn": "4430027",
    "status": null,
    "team_abbr": "DET",
    "pos": "TE",
    "fpts": 15.56,
    "avg": 7.84,
    "last": 3.8
  },
  {
    "name": "Josh Jacobs",
    "espn": "4047365",
    "status": null,
    "team_abbr": "GB",
    "pos": "RB",
    "fpts": 28.46,
    "avg": 12.24,
    "last": 4.6
  },
  {
    "name": "Omarion Hampton",
    "espn": "4685382",
    "status": null,
    "team_abbr": "LAC",
    "pos": "RB",
    "fpts": 22.96,
    "avg": 9.47,
    "last": 9.8
  },
  {
    "name": "Tyler Warren",
    "espn": "4431459",
    "status": null,
    "team_abbr": "IND",
    "pos": "TE",
    "fpts": 15.27,
    "avg": 8.44,
    "last": 17.8
  },
  {
    "name": "Cam Skattebo",
    "espn": "4696981",
    "status": null,
    "team_abbr": "NYG",
    "pos": "RB",
    "fpts": 22.7,
    "avg": 10.51,
    "last": 18.7
  },
  {
    "name": "Quinshon Judkins",
    "espn": "4685702",
    "status": null,
    "team_abbr": "CLE",
    "pos": "RB",
    "fpts": 21.59,
    "avg": 9.77,
    "last": 4.5
  },
  {
    "name": "Zach Charbonnet",
    "espn": "4426385",
    "status": "OUT",
    "team_abbr": "SEA",
    "pos": "RB",
    "fpts": 30.63,
    "avg": 11.43,
    "last": 0
  },
  {
    "name": "Travis Etienne Jr.",
    "espn": "4239996",
    "status": null,
    "team_abbr": "NO",
    "pos": "RB",
    "fpts": 22.98,
    "avg": 9.27,
    "last": 6.2
  },
  {
    "name": "Davante Adams",
    "espn": "16800",
    "status": "IR",
    "team_abbr": "LAR",
    "pos": "WR",
    "fpts": 19.4,
    "avg": 14.5,
    "last": 0
  },
  {
    "name": "Ladd McConkey",
    "espn": "4612826",
    "status": null,
    "team_abbr": "LAC",
    "pos": "WR",
    "fpts": 17.96,
    "avg": 8.82,
    "last": 7.7
  },
  {
    "name": "Emeka Egbuka",
    "espn": "4567750",
    "status": null,
    "team_abbr": "TB",
    "pos": "WR",
    "fpts": 16.67,
    "avg": 9.14,
    "last": 18.9
  },
  {
    "name": "Stefon Diggs",
    "espn": "2976212",
    "status": null,
    "team_abbr": "WSH",
    "pos": "WR",
    "fpts": 16.54,
    "avg": 9.4,
    "last": 1.2
  },
  {
    "name": "Colston Loveland",
    "espn": "4723086",
    "status": null,
    "team_abbr": "CHI",
    "pos": "TE",
    "fpts": 16.68,
    "avg": 6.49,
    "last": 3.7
  },
  {
    "name": "Texans",
    "status": null,
    "team_abbr": "HOU",
    "pos": "D/ST",
    "fpts": 11.44,
    "avg": 5.8,
    "last": 10
  },
  {
    "name": "Ollie Gordon II",
    "espn": "4711533",
    "status": null,
    "team_abbr": "MIA",
    "pos": "RB",
    "fpts": 21.83,
    "avg": 10.08,
    "last": 14.3
  },
  {
    "name": "Deebo Samuel Sr.",
    "espn": "3126486",
    "status": "OUT",
    "team_abbr": "SF",
    "pos": "WR",
    "fpts": 23.69,
    "avg": 11.56,
    "last": 0
  },
  {
    "name": "Kyle Monangai",
    "espn": "4608686",
    "status": "D",
    "team_abbr": "CHI",
    "pos": "RB",
    "fpts": 0,
    "avg": 11.67,
    "last": 7.3
  },
  {
    "name": "Broncos",
    "status": null,
    "team_abbr": "DEN",
    "pos": "D/ST",
    "fpts": 14.74,
    "avg": 6.73,
    "last": 7
  },
  {
    "name": "Jakobi Meyers",
    "espn": "3916433",
    "status": null,
    "team_abbr": "JAX",
    "pos": "WR",
    "fpts": 16.41,
    "avg": 8.85,
    "last": 13.6
  },
  {
    "name": "KC Concepcion",
    "espn": "4870653",
    "status": null,
    "team_abbr": "CLE",
    "pos": "WR",
    "fpts": 16.31,
    "avg": 8.39,
    "last": 4
  },
  {
    "name": "Jaylen Waddle",
    "espn": "4372016",
    "status": null,
    "team_abbr": "DEN",
    "pos": "WR",
    "fpts": 16.32,
    "avg": 7.63,
    "last": 7.4
  },
  {
    "name": "Jason Sanders",
    "espn": "3124679",
    "status": null,
    "team_abbr": "NYJ",
    "pos": "K",
    "fpts": 23.52,
    "avg": 10.6,
    "last": 10
  },
  {
    "name": "Khalil Shakir",
    "espn": "4373678",
    "status": null,
    "team_abbr": "BUF",
    "pos": "WR",
    "fpts": 22.48,
    "avg": 10.76,
    "last": 19.8
  },
  {
    "name": "Dalton Kincaid",
    "espn": "4385690",
    "status": "Q",
    "team_abbr": "BUF",
    "pos": "TE",
    "fpts": 14.8,
    "avg": 8.04,
    "last": 14.6
  },
  {
    "name": "RJ Harvey",
    "espn": "4568490",
    "status": null,
    "team_abbr": "DEN",
    "pos": "RB",
    "fpts": 23.61,
    "avg": 10.1,
    "last": 10.7
  },
  {
    "name": "Jacory Croskey-Merritt",
    "espn": "4575131",
    "status": null,
    "team_abbr": "WSH",
    "pos": "RB",
    "fpts": 24.57,
    "avg": 10.84,
    "last": 20.7
  },
  {
    "name": "Josh Downs",
    "espn": "4688813",
    "status": null,
    "team_abbr": "KC",
    "pos": "WR",
    "fpts": 12.81,
    "avg": 6.45,
    "last": 5.2
  },
  {
    "name": "Pat Bryant",
    "espn": "4600981",
    "status": null,
    "team_abbr": "DEN",
    "pos": "WR",
    "fpts": 22.84,
    "avg": 12.3,
    "last": 22.1
  },
  {
    "name": "Cam Ward",
    "espn": "4688380",
    "status": null,
    "team_abbr": "TEN",
    "pos": "QB",
    "fpts": 27.75,
    "avg": 16.08,
    "last": 8.5
  },
  {
    "name": "Jordan Addison",
    "espn": "4429205",
    "status": null,
    "team_abbr": "MIN",
    "pos": "WR",
    "fpts": 17.81,
    "avg": 7.44,
    "last": 4.7
  },
  {
    "name": "Buccaneers",
    "status": null,
    "team_abbr": "TB",
    "pos": "D/ST",
    "fpts": 12.04,
    "avg": 8.33,
    "last": 12
  },
  {
    "name": "Braelon Allen",
    "espn": "4685247",
    "status": null,
    "team_abbr": "NYJ",
    "pos": "RB",
    "fpts": 19.76,
    "avg": 10.92,
    "last": 19.5
  },
  {
    "name": "Spencer Shrader",
    "espn": "4571557",
    "status": null,
    "team_abbr": "IND",
    "pos": "K",
    "fpts": 17.18,
    "avg": 9.4,
    "last": 5
  },
  {
    "name": "Matthew Stafford",
    "espn": "12483",
    "status": null,
    "team_abbr": "LAR",
    "pos": "QB",
    "fpts": 22.28,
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
    "fpts": 12.97,
    "avg": 9.38,
    "last": 14.5
  },
  {
    "name": "Kirk Cousins",
    "espn": "14880",
    "status": null,
    "team_abbr": "MIN",
    "pos": "QB",
    "fpts": 26.8,
    "avg": 16.42,
    "last": 13.34
  },
  {
    "name": "Rams",
    "status": null,
    "team_abbr": "LAR",
    "pos": "D/ST",
    "fpts": 14.75,
    "avg": 5.87,
    "last": 1
  },
  {
    "name": "Woody Marks",
    "espn": "4429059",
    "status": null,
    "team_abbr": "HOU",
    "pos": "RB",
    "fpts": 19.56,
    "avg": 7.36,
    "last": 8.9
  },
  {
    "name": "Emmett Johnson",
    "espn": "4832955",
    "status": null,
    "team_abbr": "KC",
    "pos": "RB",
    "fpts": 9.2,
    "avg": 9.13,
    "last": 4.3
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
    "name": "Chiefs",
    "status": null,
    "team_abbr": "KC",
    "pos": "D/ST",
    "fpts": 15.56,
    "avg": 7.33,
    "last": 14
  },
  {
    "name": "Browns",
    "status": null,
    "team_abbr": "CLE",
    "pos": "D/ST",
    "fpts": 11.45,
    "avg": 7.13,
    "last": 17
  },
  {
    "name": "Lions",
    "status": null,
    "team_abbr": "DET",
    "pos": "D/ST",
    "fpts": 11.65,
    "avg": 6.43,
    "last": 19
  },
  {
    "name": "Jaguars",
    "status": null,
    "team_abbr": "JAX",
    "pos": "D/ST",
    "fpts": 16.46,
    "avg": 7.07,
    "last": 5
  },
  {
    "name": "Jordan Mason",
    "espn": "4360569",
    "status": null,
    "team_abbr": "MIN",
    "pos": "RB",
    "fpts": 15.96,
    "avg": 7.44,
    "last": 7.5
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
    "fpts": 13.73,
    "avg": 9.39,
    "last": 12.9
  },
  {
    "name": "Rico Dowdle",
    "espn": "4038815",
    "status": null,
    "team_abbr": "PIT",
    "pos": "RB",
    "fpts": 15.31,
    "avg": 5.46,
    "last": 3.6
  },
  {
    "name": "Cameron Dicker",
    "espn": "4362081",
    "status": null,
    "team_abbr": "LAC",
    "pos": "K",
    "fpts": 16.56,
    "avg": 7.47,
    "last": 9
  },
  {
    "name": "Dallas Goedert",
    "espn": "3121023",
    "status": null,
    "team_abbr": "PHI",
    "pos": "TE",
    "fpts": 9.86,
    "avg": 6.96,
    "last": 5.4
  },
  {
    "name": "Marvin Harrison Jr.",
    "espn": "4432708",
    "status": null,
    "team_abbr": "HOU",
    "pos": "WR",
    "fpts": 17.21,
    "avg": 7.4,
    "last": 15.6
  },
  {
    "name": "Matt Gay",
    "espn": "4249087",
    "status": null,
    "team_abbr": "LV",
    "pos": "K",
    "fpts": 20.09,
    "avg": 10.13,
    "last": 10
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
    "fpts": 8.06,
    "avg": 4.06,
    "last": 1.3
  },
  {
    "name": "Keenan Allen",
    "espn": "15818",
    "status": null,
    "team_abbr": "SF",
    "pos": "WR",
    "fpts": 11.22,
    "avg": 7.65,
    "last": 11.4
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
    "fpts": 9.58,
    "avg": 6.87,
    "last": 8
  },
  {
    "name": "Chris Boswell",
    "espn": "17372",
    "status": null,
    "team_abbr": "PIT",
    "pos": "K",
    "fpts": 17.76,
    "avg": 8.71,
    "last": -1
  },
  {
    "name": "Bills",
    "status": null,
    "team_abbr": "BUF",
    "pos": "D/ST",
    "fpts": 13.65,
    "avg": 4.4,
    "last": 1
  },
  {
    "name": "Chig Okonkwo",
    "espn": "4360635",
    "status": null,
    "team_abbr": "WSH",
    "pos": "TE",
    "fpts": 9.04,
    "avg": 4.7,
    "last": 3.6
  },
  {
    "name": "Elic Ayomanor",
    "espn": "4883647",
    "status": null,
    "team_abbr": "TEN",
    "pos": "WR",
    "fpts": 11.32,
    "avg": 6.33,
    "last": 5.7
  },
  {
    "name": "Xavier Worthy",
    "espn": "4683062",
    "status": null,
    "team_abbr": "KC",
    "pos": "WR",
    "fpts": 8.24,
    "avg": 4.67,
    "last": 0.2
  },
  {
    "name": "Anthony Richardson Sr.",
    "espn": "4429084",
    "status": null,
    "team_abbr": "IND",
    "pos": "QB",
    "fpts": 29.22,
    "avg": 11.02,
    "last": 16.42
  },
  {
    "name": "Dylan Sampson",
    "espn": "5081397",
    "status": null,
    "team_abbr": "CLE",
    "pos": "RB",
    "fpts": 18.38,
    "avg": 7.22,
    "last": 6.6
  },
  {
    "name": "J.K. Dobbins",
    "espn": "4241985",
    "status": null,
    "team_abbr": "JAX",
    "pos": "RB",
    "fpts": 11.17,
    "avg": 6.48,
    "last": 9.4
  },
  {
    "name": "Justice Hill",
    "espn": "4038441",
    "status": null,
    "team_abbr": "BAL",
    "pos": "RB",
    "fpts": 19.63,
    "avg": 8.31,
    "last": 16.8
  },
  {
    "name": "Mark Andrews",
    "espn": "3116365",
    "status": null,
    "team_abbr": "BAL",
    "pos": "TE",
    "fpts": 7.43,
    "avg": 4.79,
    "last": 6.4
  },
  {
    "name": "Brian Robinson Jr.",
    "espn": "4241474",
    "status": null,
    "team_abbr": "ATL",
    "pos": "RB",
    "fpts": 9.02,
    "avg": 7.58,
    "last": 4.2
  },
  {
    "name": "Justin Herbert",
    "espn": "4038941",
    "status": null,
    "team_abbr": "LAC",
    "pos": "QB",
    "fpts": 26.93,
    "avg": 14.23,
    "last": 19.92
  },
  {
    "name": "Jordyn Tyson",
    "espn": "4880281",
    "status": null,
    "team_abbr": "NO",
    "pos": "WR",
    "fpts": 15.3,
    "avg": 6.95,
    "last": 11.6
  },
  {
    "name": "Cade Otton",
    "espn": "4243331",
    "status": null,
    "team_abbr": "TB",
    "pos": "TE",
    "fpts": 11.09,
    "avg": 5,
    "last": 3.6
  },
  {
    "name": "Makai Lemon",
    "espn": "4870795",
    "status": null,
    "team_abbr": "PHI",
    "pos": "WR",
    "fpts": 11.44,
    "avg": 6.25,
    "last": 5.4
  },
  {
    "name": "Caleb Douglas",
    "espn": "4869645",
    "status": null,
    "team_abbr": "MIA",
    "pos": "WR",
    "fpts": 20.43,
    "avg": 9.59,
    "last": 22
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
    "name": "Tre Tucker",
    "espn": "4428718",
    "status": null,
    "team_abbr": "LV",
    "pos": "WR",
    "fpts": 11.8,
    "avg": 8.67,
    "last": 1.3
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
    "name": "Brenton Strange",
    "espn": "4430539",
    "status": null,
    "team_abbr": "JAX",
    "pos": "TE",
    "fpts": 9.83,
    "avg": 6.06,
    "last": 6
  },
  {
    "name": "Samaje Perine",
    "espn": "3116389",
    "status": null,
    "team_abbr": "CIN",
    "pos": "RB",
    "fpts": 13.76,
    "avg": 7.46,
    "last": 30.1
  },
  {
    "name": "Tank Dell",
    "espn": "4366031",
    "status": "OUT",
    "team_abbr": "HOU",
    "pos": "WR",
    "fpts": 13.58,
    "avg": 7.25,
    "last": 0
  },
  {
    "name": "Sam Darnold",
    "espn": "3912547",
    "status": null,
    "team_abbr": "SEA",
    "pos": "QB",
    "fpts": 26.69,
    "avg": 14.25,
    "last": 11.22
  },
  {
    "name": "Rachaad White",
    "espn": "4697815",
    "status": null,
    "team_abbr": "WSH",
    "pos": "RB",
    "fpts": 6.06,
    "avg": 5.61,
    "last": 2.7
  },
  {
    "name": "Pat Freiermuth",
    "espn": "4361411",
    "status": "OUT",
    "team_abbr": "PIT",
    "pos": "TE",
    "fpts": 11.47,
    "avg": 7.79,
    "last": 0
  },
  {
    "name": "Packers",
    "status": null,
    "team_abbr": "GB",
    "pos": "D/ST",
    "fpts": 8.16,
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
    "fpts": 16.17,
    "avg": 8.27,
    "last": 3
  },
  {
    "name": "Adonai Mitchell",
    "espn": "4597500",
    "status": null,
    "team_abbr": "NYJ",
    "pos": "WR",
    "fpts": 9.58,
    "avg": 7.13,
    "last": 0
  },
  {
    "name": "Romeo Doubs",
    "espn": "4361432",
    "status": null,
    "team_abbr": "NE",
    "pos": "WR",
    "fpts": 14.13,
    "avg": 6.73,
    "last": 1.2
  },
  {
    "name": "Baker Mayfield",
    "espn": "3052587",
    "status": null,
    "team_abbr": "TB",
    "pos": "QB",
    "fpts": 28.8,
    "avg": 12.54,
    "last": 14.08
  },
  {
    "name": "Juwan Johnson",
    "espn": "3929645",
    "status": null,
    "team_abbr": "NO",
    "pos": "TE",
    "fpts": 13.19,
    "avg": 7.05,
    "last": 10.7
  },
  {
    "name": "Alvin Kamara",
    "espn": "3054850",
    "status": null,
    "team_abbr": "NO",
    "pos": "RB",
    "fpts": 4.62,
    "avg": 6.99,
    "last": 9.8
  },
  {
    "name": "Eagles",
    "status": null,
    "team_abbr": "PHI",
    "pos": "D/ST",
    "fpts": 6.94,
    "avg": 3.4,
    "last": 3
  },
  {
    "name": "Devaughn Vele",
    "espn": "4569559",
    "status": null,
    "team_abbr": "NO",
    "pos": "WR",
    "fpts": 9.47,
    "avg": 7.56,
    "last": 2.6
  },
  {
    "name": "DeMario Douglas",
    "espn": "4427095",
    "status": null,
    "team_abbr": "NE",
    "pos": "WR",
    "fpts": 12.88,
    "avg": 7.05,
    "last": 0.8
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
    "fpts": 11.78,
    "avg": 4.52,
    "last": 7.3
  },
  {
    "name": "Kaelon Black",
    "espn": "4696044",
    "status": null,
    "team_abbr": "SF",
    "pos": "RB",
    "fpts": 11.42,
    "avg": 5.24,
    "last": 1
  },
  {
    "name": "Brian Thomas Jr.",
    "espn": "4432773",
    "status": "Q",
    "team_abbr": "JAX",
    "pos": "WR",
    "fpts": 7.79,
    "avg": 3.14,
    "last": 3
  },
  {
    "name": "Eddy Pineiro",
    "espn": "4034949",
    "status": null,
    "team_abbr": "SF",
    "pos": "K",
    "fpts": 18.22,
    "avg": 7.07,
    "last": 12
  }
];
