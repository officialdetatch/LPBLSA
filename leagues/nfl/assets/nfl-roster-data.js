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
        "fpts": 156.91,
        "avg": 24.67,
        "last": 19.14
      },
      {
        "name": "Jahmyr Gibbs",
        "espn": "4429795",
        "status": null,
        "team_abbr": "DET",
        "pos": "RB",
        "fpts": 165.63,
        "avg": 27.67,
        "last": 45.7
      },
      {
        "name": "Blake Corum",
        "espn": "4429096",
        "status": null,
        "team_abbr": "LAR",
        "pos": "RB",
        "fpts": 87.03,
        "avg": 12.41,
        "last": 27.5
      },
      {
        "name": "CeeDee Lamb",
        "espn": "4241389",
        "status": null,
        "team_abbr": "DAL",
        "pos": "WR",
        "fpts": 101.08,
        "avg": 18.76,
        "last": 16.9
      },
      {
        "name": "Justin Jefferson",
        "espn": "4262921",
        "status": null,
        "team_abbr": "MIN",
        "pos": "WR",
        "fpts": 112.51,
        "avg": 11.32,
        "last": 11.4
      },
      {
        "name": "Parker Washington",
        "espn": "4432620",
        "status": "OUT",
        "team_abbr": "JAX",
        "pos": "WR",
        "fpts": 82.68,
        "avg": 13.41,
        "last": 0
      },
      {
        "name": "Trey McBride",
        "espn": "4361307",
        "status": null,
        "team_abbr": "ARI",
        "pos": "TE",
        "fpts": 69.19,
        "avg": 13.21,
        "last": 15.7
      },
      {
        "name": "James Cook III",
        "espn": "4379399",
        "status": null,
        "team_abbr": "BUF",
        "pos": "RB",
        "fpts": 112.86,
        "avg": 18.12,
        "last": 19
      },
      {
        "name": "D'Andre Swift",
        "espn": "4259545",
        "status": null,
        "team_abbr": "CHI",
        "pos": "RB",
        "fpts": 90.27,
        "avg": 16.22,
        "last": 25.7
      },
      {
        "name": "Trevor Lawrence",
        "espn": "4360310",
        "status": null,
        "team_abbr": "JAX",
        "pos": "QB",
        "fpts": 137.5,
        "avg": 18.47,
        "last": 16.42
      },
      {
        "name": "Rams",
        "status": null,
        "team_abbr": "LAR",
        "pos": "D/ST",
        "fpts": 47.65,
        "avg": 6.91,
        "last": 12
      },
      {
        "name": "Brandon Aubrey",
        "espn": "3953687",
        "status": null,
        "team_abbr": "DAL",
        "pos": "K",
        "fpts": 60.5,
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
        "fpts": 59.15,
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
        "fpts": 39.68,
        "avg": 5.92,
        "last": 6.3
      },
      {
        "name": "Jordan Love",
        "espn": "4036378",
        "status": null,
        "team_abbr": "GB",
        "pos": "QB",
        "fpts": 110.5,
        "avg": 18.59,
        "last": 8.62
      },
      {
        "name": "DJ Moore",
        "espn": "3915416",
        "status": null,
        "team_abbr": "BUF",
        "pos": "WR",
        "fpts": 80.44,
        "avg": 9.89,
        "last": 2.5
      },
      {
        "name": "Chiefs",
        "status": null,
        "team_abbr": "KC",
        "pos": "D/ST",
        "fpts": 47.82,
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
        "fpts": 121.23,
        "avg": 18.54,
        "last": 15.82
      },
      {
        "name": "Derrick Henry",
        "espn": "3043078",
        "status": null,
        "team_abbr": "BAL",
        "pos": "RB",
        "fpts": 80.55,
        "avg": 14.92,
        "last": 9.1
      },
      {
        "name": "Tony Pollard",
        "espn": "3916148",
        "status": null,
        "team_abbr": "TEN",
        "pos": "RB",
        "fpts": 108.54,
        "avg": 13.83,
        "last": 11.7
      },
      {
        "name": "Ja'Marr Chase",
        "espn": "4362628",
        "status": null,
        "team_abbr": "CIN",
        "pos": "WR",
        "fpts": 140.1,
        "avg": 15.4,
        "last": 2
      },
      {
        "name": "Rashee Rice",
        "espn": "4428331",
        "status": null,
        "team_abbr": "KC",
        "pos": "WR",
        "fpts": 60.68,
        "avg": 8.4,
        "last": 2.9
      },
      {
        "name": "DK Metcalf",
        "espn": "4047650",
        "status": null,
        "team_abbr": "PIT",
        "pos": "WR",
        "fpts": 65.16,
        "avg": 7.96,
        "last": 11.1
      },
      {
        "name": "George Kittle",
        "espn": "3040151",
        "status": null,
        "team_abbr": "SF",
        "pos": "TE",
        "fpts": 77.06,
        "avg": 12.28,
        "last": 12.5
      },
      {
        "name": "Breece Hall",
        "espn": "4427366",
        "status": null,
        "team_abbr": "NYJ",
        "pos": "RB",
        "fpts": 73.56,
        "avg": 11.47,
        "last": 2.3
      },
      {
        "name": "Bucky Irving",
        "espn": "4596448",
        "status": null,
        "team_abbr": "TB",
        "pos": "RB",
        "fpts": 131.41,
        "avg": 16.56,
        "last": 17.5
      },
      {
        "name": "Patrick Mahomes",
        "espn": "3139477",
        "status": null,
        "team_abbr": "KC",
        "pos": "QB",
        "fpts": 127.27,
        "avg": 19.05,
        "last": 7.16
      },
      {
        "name": "Ravens",
        "status": null,
        "team_abbr": "BAL",
        "pos": "D/ST",
        "fpts": 35.47,
        "avg": 4.42,
        "last": 7
      },
      {
        "name": "Jason Myers",
        "espn": "2473037",
        "status": null,
        "team_abbr": "SEA",
        "pos": "K",
        "fpts": 53.43,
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
        "fpts": 53.49,
        "avg": 8.36,
        "last": 3
      },
      {
        "name": "Kenneth Walker III",
        "espn": "4567048",
        "status": "OUT",
        "team_abbr": "KC",
        "pos": "RB",
        "fpts": 126.8,
        "avg": 22.92,
        "last": 0
      },
      {
        "name": "Dak Prescott",
        "espn": "2577417",
        "status": null,
        "team_abbr": "DAL",
        "pos": "QB",
        "fpts": 106.16,
        "avg": 21.94,
        "last": 25.54
      },
      {
        "name": "Harold Fannin Jr.",
        "espn": "5083076",
        "status": null,
        "team_abbr": "CLE",
        "pos": "TE",
        "fpts": 57.31,
        "avg": 9.64,
        "last": 12.6
      },
      {
        "name": "Mike Evans",
        "espn": "16737",
        "status": null,
        "team_abbr": "SF",
        "pos": "WR",
        "fpts": 89,
        "avg": 12.54,
        "last": 4.9
      },
      {
        "name": "Denzel Boston",
        "espn": "4832800",
        "status": "OUT",
        "team_abbr": "CLE",
        "pos": "WR",
        "fpts": 59.29,
        "avg": 8.88,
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
        "fpts": 139.37,
        "avg": 20.86,
        "last": 24.54
      },
      {
        "name": "Chase Brown",
        "espn": "4362238",
        "status": null,
        "team_abbr": "CIN",
        "pos": "RB",
        "fpts": 92.02,
        "avg": 10.53,
        "last": 3.5
      },
      {
        "name": "Jonah Coleman",
        "espn": "4702555",
        "status": null,
        "team_abbr": "DEN",
        "pos": "RB",
        "fpts": 106.63,
        "avg": 14.36,
        "last": 11.2
      },
      {
        "name": "Malik Nabers",
        "espn": "4595348",
        "status": null,
        "team_abbr": "NYG",
        "pos": "WR",
        "fpts": 92.9,
        "avg": 12.08,
        "last": 9.7
      },
      {
        "name": "Tee Higgins",
        "espn": "4239993",
        "status": "OUT",
        "team_abbr": "CIN",
        "pos": "WR",
        "fpts": 75.25,
        "avg": 15.62,
        "last": 0
      },
      {
        "name": "Jalen Coker",
        "espn": "4695883",
        "status": null,
        "team_abbr": "CAR",
        "pos": "WR",
        "fpts": 54.83,
        "avg": 8.61,
        "last": 6.7
      },
      {
        "name": "T.J. Hockenson",
        "espn": "4036133",
        "status": null,
        "team_abbr": "MIN",
        "pos": "TE",
        "fpts": 57.91,
        "avg": 9.26,
        "last": 15.8
      },
      {
        "name": "Chuba Hubbard",
        "espn": "4241416",
        "status": null,
        "team_abbr": "CAR",
        "pos": "RB",
        "fpts": 121.41,
        "avg": 19.13,
        "last": 26
      },
      {
        "name": "Jaylen Warren",
        "espn": "4569987",
        "status": null,
        "team_abbr": "PIT",
        "pos": "RB",
        "fpts": 92.01,
        "avg": 13.08,
        "last": 5.1
      },
      {
        "name": "Fernando Mendoza",
        "espn": "4837248",
        "status": null,
        "team_abbr": "LV",
        "pos": "QB",
        "fpts": 106.28,
        "avg": 7.8,
        "last": 22.88
      },
      {
        "name": "49ers",
        "status": null,
        "team_abbr": "SF",
        "pos": "D/ST",
        "fpts": 54.02,
        "avg": 8.82,
        "last": 16
      },
      {
        "name": "Ka'imi Fairbairn",
        "espn": "2971573",
        "status": null,
        "team_abbr": "HOU",
        "pos": "K",
        "fpts": 65.3,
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
        "fpts": 112.09,
        "avg": 13.07,
        "last": 1.46
      },
      {
        "name": "Jaxon Smith-Njigba",
        "espn": "4430878",
        "status": null,
        "team_abbr": "SEA",
        "pos": "WR",
        "fpts": 121.9,
        "avg": 22.45,
        "last": 23.3
      },
      {
        "name": "Drake London",
        "espn": "4426502",
        "status": null,
        "team_abbr": "ATL",
        "pos": "WR",
        "fpts": 85.69,
        "avg": 11.57,
        "last": 13.8
      },
      {
        "name": "Vikings",
        "status": null,
        "team_abbr": "MIN",
        "pos": "D/ST",
        "fpts": 46.06,
        "avg": 11.18,
        "last": 17
      },
      {
        "name": "Ashton Jeanty",
        "espn": "4890973",
        "status": null,
        "team_abbr": "LV",
        "pos": "RB",
        "fpts": 84.38,
        "avg": 13.83,
        "last": 25.4
      },
      {
        "name": "Isaiah Likely",
        "espn": "4361050",
        "status": null,
        "team_abbr": "NYG",
        "pos": "TE",
        "fpts": 67.78,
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
        "fpts": 108.07,
        "avg": 18.75,
        "last": 25.3
      },
      {
        "name": "Bijan Robinson",
        "espn": "4430807",
        "status": null,
        "team_abbr": "ATL",
        "pos": "RB",
        "fpts": 127.08,
        "avg": 18.68,
        "last": 25.3
      },
      {
        "name": "Kyren Williams",
        "espn": "4430737",
        "status": null,
        "team_abbr": "LAR",
        "pos": "RB",
        "fpts": 95.36,
        "avg": 14.53,
        "last": 14.5
      },
      {
        "name": "Christian Watson",
        "espn": "4248528",
        "status": "Q",
        "team_abbr": "GB",
        "pos": "WR",
        "fpts": 78.86,
        "avg": 15.65,
        "last": 14.5
      },
      {
        "name": "Stefon Diggs",
        "espn": "2976212",
        "status": null,
        "team_abbr": "WSH",
        "pos": "WR",
        "fpts": 70.72,
        "avg": 10.92,
        "last": 10.1
      },
      {
        "name": "Jameson Williams",
        "espn": "4426388",
        "status": null,
        "team_abbr": "DET",
        "pos": "WR",
        "fpts": 73.86,
        "avg": 11.55,
        "last": 11
      },
      {
        "name": "Travis Kelce",
        "espn": "15847",
        "status": null,
        "team_abbr": "KC",
        "pos": "TE",
        "fpts": 68.08,
        "avg": 10.75,
        "last": 9.1
      },
      {
        "name": "Deebo Samuel Sr.",
        "espn": "3126486",
        "status": null,
        "team_abbr": "SF",
        "pos": "WR",
        "fpts": 68.19,
        "avg": 12.11,
        "last": 13.9
      },
      {
        "name": "Cam Skattebo",
        "espn": "4696981",
        "status": "Q",
        "team_abbr": "NYG",
        "pos": "RB",
        "fpts": 101.99,
        "avg": 10.17,
        "last": 6.8
      },
      {
        "name": "Kirk Cousins",
        "espn": "14880",
        "status": null,
        "team_abbr": "MIN",
        "pos": "QB",
        "fpts": 113.02,
        "avg": 17.03,
        "last": 9.24
      },
      {
        "name": "Jaguars",
        "status": null,
        "team_abbr": "JAX",
        "pos": "D/ST",
        "fpts": 46.06,
        "avg": 7,
        "last": 2
      },
      {
        "name": "Cam Little",
        "espn": "4686361",
        "status": null,
        "team_abbr": "JAX",
        "pos": "K",
        "fpts": 80.9,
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
        "fpts": 123.81,
        "avg": 22.52,
        "last": 0
      },
      {
        "name": "Sam LaPorta",
        "espn": "4430027",
        "status": null,
        "team_abbr": "DET",
        "pos": "TE",
        "fpts": 60.28,
        "avg": 8.89,
        "last": 12.4
      },
      {
        "name": "Matthew Golden",
        "espn": "4701936",
        "status": null,
        "team_abbr": "GB",
        "pos": "WR",
        "fpts": 95.63,
        "avg": 13.75,
        "last": 4.4
      },
      {
        "name": "Luther Burden III",
        "espn": "4685278",
        "status": null,
        "team_abbr": "CHI",
        "pos": "WR",
        "fpts": 68.72,
        "avg": 10.92,
        "last": 6
      },
      {
        "name": "Zay Flowers",
        "espn": "4429615",
        "status": null,
        "team_abbr": "BAL",
        "pos": "WR",
        "fpts": 68.44,
        "avg": 13.3,
        "last": 19.5
      },
      {
        "name": "Bhayshul Tuten",
        "espn": "4882093",
        "status": "OUT",
        "team_abbr": "JAX",
        "pos": "RB",
        "fpts": 88.56,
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
        "fpts": 65.32,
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
        "fpts": 136.76,
        "avg": 21.66,
        "last": 3.54
      },
      {
        "name": "Saquon Barkley",
        "espn": "3929630",
        "status": "Q",
        "team_abbr": "PHI",
        "pos": "RB",
        "fpts": 72.7,
        "avg": 7.71,
        "last": 0.7
      },
      {
        "name": "Javonte Williams",
        "espn": "4361579",
        "status": null,
        "team_abbr": "DAL",
        "pos": "RB",
        "fpts": 85.46,
        "avg": 17.43,
        "last": 31.8
      },
      {
        "name": "Amon-Ra St. Brown",
        "espn": "4374302",
        "status": null,
        "team_abbr": "DET",
        "pos": "WR",
        "fpts": 103.26,
        "avg": 16.47,
        "last": 18.1
      },
      {
        "name": "George Pickens",
        "espn": "4426354",
        "status": null,
        "team_abbr": "DAL",
        "pos": "WR",
        "fpts": 75.65,
        "avg": 13.85,
        "last": 9.2
      },
      {
        "name": "Nico Collins",
        "espn": "4258173",
        "status": null,
        "team_abbr": "HOU",
        "pos": "WR",
        "fpts": 86.3,
        "avg": 13.78,
        "last": 13.2
      },
      {
        "name": "Brock Bowers",
        "espn": "4432665",
        "status": "OUT",
        "team_abbr": "LV",
        "pos": "TE",
        "fpts": 66.94,
        "avg": 15.6,
        "last": 0
      },
      {
        "name": "Christian McCaffrey",
        "espn": "3117251",
        "status": null,
        "team_abbr": "SF",
        "pos": "RB",
        "fpts": 124.08,
        "avg": 20.25,
        "last": 16.6
      },
      {
        "name": "Jonathan Taylor",
        "espn": "4242335",
        "status": null,
        "team_abbr": "IND",
        "pos": "RB",
        "fpts": 76.83,
        "avg": 15.67,
        "last": 31.4
      },
      {
        "name": "Jayden Daniels",
        "espn": "4426348",
        "status": null,
        "team_abbr": "WSH",
        "pos": "QB",
        "fpts": 141.06,
        "avg": 17.79,
        "last": 7.1
      },
      {
        "name": "Commanders",
        "status": null,
        "team_abbr": "WSH",
        "pos": "D/ST",
        "fpts": 32.47,
        "avg": 6.27,
        "last": 20
      },
      {
        "name": "Will Reichard",
        "espn": "4567104",
        "status": null,
        "team_abbr": "MIN",
        "pos": "K",
        "fpts": 74.57,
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
        "fpts": 83.08,
        "avg": 13.55,
        "last": 16.4
      },
      {
        "name": "Kyle Pitts Sr.",
        "espn": "4360248",
        "status": null,
        "team_abbr": "ATL",
        "pos": "TE",
        "fpts": 48.86,
        "avg": 6.08,
        "last": 3.4
      },
      {
        "name": "Tetairoa McMillan",
        "espn": "4685472",
        "status": null,
        "team_abbr": "CAR",
        "pos": "WR",
        "fpts": 80.99,
        "avg": 12.26,
        "last": 16.1
      },
      {
        "name": "Garrett Wilson",
        "espn": "4569618",
        "status": null,
        "team_abbr": "NYJ",
        "pos": "WR",
        "fpts": 68.84,
        "avg": 10.83,
        "last": 9.4
      },
      {
        "name": "Bryce Young",
        "espn": "4685720",
        "status": null,
        "team_abbr": "CAR",
        "pos": "QB",
        "fpts": 108.16,
        "avg": 17.06,
        "last": 15.96
      },
      {
        "name": "Tyler Bass",
        "espn": "3917232",
        "status": null,
        "team_abbr": "BUF",
        "pos": "K",
        "fpts": 69.32,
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
        "fpts": 41.26,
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
    "fpts": 38.67,
    "avg": 6.75,
    "last": -1
  },
  {
    "name": "DeVonta Smith",
    "espn": "4241478",
    "status": "Q",
    "team_abbr": "PHI",
    "pos": "WR",
    "fpts": 81.58,
    "avg": 16.68,
    "last": 37.5
  },
  {
    "name": "Quinshon Judkins",
    "espn": "4685702",
    "status": null,
    "team_abbr": "CLE",
    "pos": "RB",
    "fpts": 80.26,
    "avg": 10.63,
    "last": 14.6
  },
  {
    "name": "Emmett Johnson",
    "espn": "4832955",
    "status": null,
    "team_abbr": "KC",
    "pos": "RB",
    "fpts": 58.05,
    "avg": 11.44,
    "last": 17.6
  },
  {
    "name": "Omarion Hampton",
    "espn": "4685382",
    "status": null,
    "team_abbr": "LAC",
    "pos": "RB",
    "fpts": 70.81,
    "avg": 9.85,
    "last": 18.9
  },
  {
    "name": "Tyler Warren",
    "espn": "4431459",
    "status": null,
    "team_abbr": "IND",
    "pos": "TE",
    "fpts": 36.04,
    "avg": 7.85,
    "last": 9.3
  },
  {
    "name": "Texans",
    "status": null,
    "team_abbr": "HOU",
    "pos": "D/ST",
    "fpts": 42.81,
    "avg": 5.64,
    "last": 1
  },
  {
    "name": "Emeka Egbuka",
    "espn": "4567750",
    "status": null,
    "team_abbr": "TB",
    "pos": "WR",
    "fpts": 59.88,
    "avg": 8.16,
    "last": 2.8
  },
  {
    "name": "Josh Jacobs",
    "espn": "4047365",
    "status": "OUT",
    "team_abbr": "GB",
    "pos": "RB",
    "fpts": 84.89,
    "avg": 12.77,
    "last": 0
  },
  {
    "name": "Ollie Gordon II",
    "espn": "4711533",
    "status": null,
    "team_abbr": "MIA",
    "pos": "RB",
    "fpts": 78,
    "avg": 10.19,
    "last": 14.8
  },
  {
    "name": "Rhamondre Stevenson",
    "espn": "4569173",
    "status": null,
    "team_abbr": "NE",
    "pos": "RB",
    "fpts": 75.36,
    "avg": 12.88,
    "last": 40
  },
  {
    "name": "Rome Odunze",
    "espn": "4431299",
    "status": null,
    "team_abbr": "CHI",
    "pos": "WR",
    "fpts": 64.42,
    "avg": 9.36,
    "last": 23.7
  },
  {
    "name": "Tucker Kraft",
    "espn": "4572680",
    "status": null,
    "team_abbr": "GB",
    "pos": "TE",
    "fpts": 51.89,
    "avg": 6.97,
    "last": 1.9
  },
  {
    "name": "David Montgomery",
    "espn": "4035538",
    "status": null,
    "team_abbr": "HOU",
    "pos": "RB",
    "fpts": 70.25,
    "avg": 8.83,
    "last": 5.9
  },
  {
    "name": "Carnell Tate",
    "espn": "4871023",
    "status": null,
    "team_abbr": "TEN",
    "pos": "WR",
    "fpts": 72.39,
    "avg": 10.13,
    "last": 18.1
  },
  {
    "name": "Ladd McConkey",
    "espn": "4612826",
    "status": null,
    "team_abbr": "LAC",
    "pos": "WR",
    "fpts": 62.03,
    "avg": 8.26,
    "last": 4.8
  },
  {
    "name": "Steelers",
    "status": null,
    "team_abbr": "PIT",
    "pos": "D/ST",
    "fpts": 47.94,
    "avg": 9,
    "last": 26
  },
  {
    "name": "Travis Etienne Jr.",
    "espn": "4239996",
    "status": null,
    "team_abbr": "NO",
    "pos": "RB",
    "fpts": 77.3,
    "avg": 7.88,
    "last": 9.4
  },
  {
    "name": "Jaylen Waddle",
    "espn": "4372016",
    "status": null,
    "team_abbr": "DEN",
    "pos": "WR",
    "fpts": 56.69,
    "avg": 7.49,
    "last": 7.8
  },
  {
    "name": "Broncos",
    "status": null,
    "team_abbr": "DEN",
    "pos": "D/ST",
    "fpts": 44.17,
    "avg": 6.91,
    "last": 8
  },
  {
    "name": "Matthew Stafford",
    "espn": "12483",
    "status": null,
    "team_abbr": "LAR",
    "pos": "QB",
    "fpts": 97.03,
    "avg": 15.11,
    "last": 3.6
  },
  {
    "name": "Jakobi Meyers",
    "espn": "3916433",
    "status": null,
    "team_abbr": "JAX",
    "pos": "WR",
    "fpts": 67.84,
    "avg": 7.91,
    "last": 9
  },
  {
    "name": "Zach Charbonnet",
    "espn": "4426385",
    "status": null,
    "team_abbr": "SEA",
    "pos": "RB",
    "fpts": 85.8,
    "avg": 7.85,
    "last": 8.5
  },
  {
    "name": "Josh Downs",
    "espn": "4688813",
    "status": null,
    "team_abbr": "KC",
    "pos": "WR",
    "fpts": 46.89,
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
    "fpts": 45.88,
    "avg": 7.9,
    "last": 2.3
  },
  {
    "name": "Kyle Monangai",
    "espn": "4608686",
    "status": null,
    "team_abbr": "CHI",
    "pos": "RB",
    "fpts": 56.18,
    "avg": 12.33,
    "last": 15.4
  },
  {
    "name": "Dallas Goedert",
    "espn": "3121023",
    "status": "Q",
    "team_abbr": "PHI",
    "pos": "TE",
    "fpts": 37.45,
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
    "fpts": 53.65,
    "avg": 5.16,
    "last": 3.9
  },
  {
    "name": "KC Concepcion",
    "espn": "4870653",
    "status": null,
    "team_abbr": "CLE",
    "pos": "WR",
    "fpts": 59.93,
    "avg": 8.01,
    "last": 10.2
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
    "fpts": 56.34,
    "avg": 10.58,
    "last": 14
  },
  {
    "name": "Rico Dowdle",
    "espn": "4038815",
    "status": null,
    "team_abbr": "PIT",
    "pos": "RB",
    "fpts": 49.52,
    "avg": 6.73,
    "last": 5.9
  },
  {
    "name": "Jordyn Tyson",
    "espn": "4880281",
    "status": null,
    "team_abbr": "NO",
    "pos": "WR",
    "fpts": 55.92,
    "avg": 5.83,
    "last": 5.3
  },
  {
    "name": "Braelon Allen",
    "espn": "4685247",
    "status": null,
    "team_abbr": "NYJ",
    "pos": "RB",
    "fpts": 45.95,
    "avg": 9.78,
    "last": 7.9
  },
  {
    "name": "Jacory Croskey-Merritt",
    "espn": "4575131",
    "status": null,
    "team_abbr": "WSH",
    "pos": "RB",
    "fpts": 68.2,
    "avg": 10.26,
    "last": 14.7
  },
  {
    "name": "Chig Okonkwo",
    "espn": "4360635",
    "status": null,
    "team_abbr": "WSH",
    "pos": "TE",
    "fpts": 50.32,
    "avg": 5.69,
    "last": 4.8
  },
  {
    "name": "Khalil Shakir",
    "espn": "4373678",
    "status": null,
    "team_abbr": "BUF",
    "pos": "WR",
    "fpts": 59.75,
    "avg": 7.71,
    "last": 4.8
  },
  {
    "name": "Woody Marks",
    "espn": "4429059",
    "status": null,
    "team_abbr": "HOU",
    "pos": "RB",
    "fpts": 51.26,
    "avg": 7.72,
    "last": 6.8
  },
  {
    "name": "Courtland Sutton",
    "espn": "3128429",
    "status": null,
    "team_abbr": "DEN",
    "pos": "WR",
    "fpts": 47.57,
    "avg": 4.73,
    "last": 0.9
  },
  {
    "name": "Chris Boswell",
    "espn": "17372",
    "status": null,
    "team_abbr": "PIT",
    "pos": "K",
    "fpts": 61.07,
    "avg": 9.55,
    "last": 10
  },
  {
    "name": "Jordan Addison",
    "espn": "4429205",
    "status": "OUT",
    "team_abbr": "MIN",
    "pos": "WR",
    "fpts": 57.46,
    "avg": 6.41,
    "last": 0
  },
  {
    "name": "Tyler Shough",
    "espn": "4360689",
    "status": null,
    "team_abbr": "NO",
    "pos": "QB",
    "fpts": 106.26,
    "avg": 16.65,
    "last": 13.22
  },
  {
    "name": "Jordan Mason",
    "espn": "4360569",
    "status": null,
    "team_abbr": "MIN",
    "pos": "RB",
    "fpts": 67.92,
    "avg": 7,
    "last": 13
  },
  {
    "name": "Kenny Gainwell",
    "espn": "4371733",
    "status": null,
    "team_abbr": "TB",
    "pos": "RB",
    "fpts": 55.22,
    "avg": 6.4,
    "last": 7.9
  },
  {
    "name": "Cameron Dicker",
    "espn": "4362081",
    "status": null,
    "team_abbr": "LAC",
    "pos": "K",
    "fpts": 58.41,
    "avg": 7.55,
    "last": 4
  },
  {
    "name": "Antonio Williams",
    "espn": "5081432",
    "status": "Q",
    "team_abbr": "WSH",
    "pos": "WR",
    "fpts": 63.64,
    "avg": 7.32,
    "last": 5.2
  },
  {
    "name": "Mark Andrews",
    "espn": "3116365",
    "status": null,
    "team_abbr": "BAL",
    "pos": "TE",
    "fpts": 30.23,
    "avg": 5.07,
    "last": 3
  },
  {
    "name": "Xavier Worthy",
    "espn": "4683062",
    "status": null,
    "team_abbr": "KC",
    "pos": "WR",
    "fpts": 39.74,
    "avg": 5.55,
    "last": 0
  },
  {
    "name": "Bills",
    "status": null,
    "team_abbr": "BUF",
    "pos": "D/ST",
    "fpts": 42.76,
    "avg": 6.09,
    "last": 6
  },
  {
    "name": "Alvin Kamara",
    "espn": "3054850",
    "status": null,
    "team_abbr": "NO",
    "pos": "RB",
    "fpts": 30.7,
    "avg": 8.46,
    "last": 1.8
  },
  {
    "name": "Bears",
    "status": null,
    "team_abbr": "CHI",
    "pos": "D/ST",
    "fpts": 35.55,
    "avg": 7.27,
    "last": -4
  },
  {
    "name": "Brenton Strange",
    "espn": "4430539",
    "status": "Q",
    "team_abbr": "JAX",
    "pos": "TE",
    "fpts": 43.59,
    "avg": 6.9,
    "last": 8.3
  },
  {
    "name": "Tank Dell",
    "espn": "4366031",
    "status": null,
    "team_abbr": "HOU",
    "pos": "WR",
    "fpts": 52.12,
    "avg": 7.94,
    "last": 8.4
  },
  {
    "name": "Rachaad White",
    "espn": "4697815",
    "status": null,
    "team_abbr": "WSH",
    "pos": "RB",
    "fpts": 9.71,
    "avg": 6.85,
    "last": 2.1
  },
  {
    "name": "J.K. Dobbins",
    "espn": "4241985",
    "status": null,
    "team_abbr": "DEN",
    "pos": "RB",
    "fpts": 14.84,
    "avg": 5.8,
    "last": 0
  },
  {
    "name": "Chris Rodriguez Jr.",
    "espn": "4362619",
    "status": null,
    "team_abbr": "JAX",
    "pos": "RB",
    "fpts": 46.86,
    "avg": 7.21,
    "last": 21.8
  },
  {
    "name": "Jake Bates",
    "espn": "4689936",
    "status": null,
    "team_abbr": "DET",
    "pos": "K",
    "fpts": 61.26,
    "avg": 9.27,
    "last": 10
  },
  {
    "name": "Deshaun Watson",
    "espn": "3122840",
    "status": null,
    "team_abbr": "CLE",
    "pos": "QB",
    "fpts": 114.09,
    "avg": 15.48,
    "last": 21.38
  },
  {
    "name": "Harrison Butker",
    "espn": "3055899",
    "status": null,
    "team_abbr": "KC",
    "pos": "K",
    "fpts": 7.34,
    "avg": 7.18,
    "last": 3
  },
  {
    "name": "Tyler Allgeier",
    "espn": "4373626",
    "status": null,
    "team_abbr": "ARI",
    "pos": "RB",
    "fpts": 37.33,
    "avg": 8.25,
    "last": 16.1
  },
  {
    "name": "DeMario Douglas",
    "espn": "4427095",
    "status": null,
    "team_abbr": "NE",
    "pos": "WR",
    "fpts": 46.42,
    "avg": 7.71,
    "last": 3
  },
  {
    "name": "Tre Tucker",
    "espn": "4428718",
    "status": null,
    "team_abbr": "LV",
    "pos": "WR",
    "fpts": 42.96,
    "avg": 9.11,
    "last": 6
  },
  {
    "name": "RJ Harvey",
    "espn": "4568490",
    "status": "IR",
    "team_abbr": "DEN",
    "pos": "RB",
    "fpts": 39.49,
    "avg": 9.15,
    "last": 0
  },
  {
    "name": "Lions",
    "status": null,
    "team_abbr": "DET",
    "pos": "D/ST",
    "fpts": 37.86,
    "avg": 5.18,
    "last": 0
  },
  {
    "name": "Keenan Allen",
    "espn": "15818",
    "status": null,
    "team_abbr": "SF",
    "pos": "WR",
    "fpts": 39.95,
    "avg": 7.03,
    "last": 2.3
  },
  {
    "name": "Marvin Harrison Jr.",
    "espn": "4432708",
    "status": null,
    "team_abbr": "HOU",
    "pos": "WR",
    "fpts": 41.01,
    "avg": 5.79,
    "last": 14.3
  },
  {
    "name": "Hunter Henry",
    "espn": "3046439",
    "status": null,
    "team_abbr": "NE",
    "pos": "TE",
    "fpts": 36.16,
    "avg": 6.69,
    "last": 6.3
  },
  {
    "name": "Pat Freiermuth",
    "espn": "4361411",
    "status": null,
    "team_abbr": "PIT",
    "pos": "TE",
    "fpts": 37.29,
    "avg": 7.65,
    "last": 0.6
  },
  {
    "name": "Adonai Mitchell",
    "espn": "4597500",
    "status": null,
    "team_abbr": "NYJ",
    "pos": "WR",
    "fpts": 52.7,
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
    "fpts": 37.59,
    "avg": 3.87,
    "last": 1.2
  },
  {
    "name": "Giants",
    "status": null,
    "team_abbr": "NYG",
    "pos": "D/ST",
    "fpts": 39.94,
    "avg": 6.09,
    "last": 6
  },
  {
    "name": "Buccaneers",
    "status": null,
    "team_abbr": "TB",
    "pos": "D/ST",
    "fpts": 46.69,
    "avg": 9.2,
    "last": -1
  },
  {
    "name": "Makai Lemon",
    "espn": "4870795",
    "status": null,
    "team_abbr": "PHI",
    "pos": "WR",
    "fpts": 34.6,
    "avg": 6.33,
    "last": 13.6
  },
  {
    "name": "Ryan Flournoy",
    "espn": "5083754",
    "status": null,
    "team_abbr": "DAL",
    "pos": "WR",
    "fpts": 32.82,
    "avg": 7.13,
    "last": 0
  },
  {
    "name": "Caleb Douglas",
    "espn": "4869645",
    "status": null,
    "team_abbr": "MIA",
    "pos": "WR",
    "fpts": 58.72,
    "avg": 8.76,
    "last": 6.4
  },
  {
    "name": "Mike Gesicki",
    "espn": "3116164",
    "status": null,
    "team_abbr": "CIN",
    "pos": "TE",
    "fpts": 44.49,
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
    "fpts": 73.18,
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
    "fpts": 39.01,
    "avg": 5.91,
    "last": 7
  },
  {
    "name": "Michael Pittman Jr.",
    "espn": "4035687",
    "status": null,
    "team_abbr": "PIT",
    "pos": "WR",
    "fpts": 33.56,
    "avg": 3.4,
    "last": 1.2
  },
  {
    "name": "Xavier Hutchinson",
    "espn": "4686422",
    "status": null,
    "team_abbr": "HOU",
    "pos": "WR",
    "fpts": 51.61,
    "avg": 6.55,
    "last": 1.6
  },
  {
    "name": "Chris Godwin Jr.",
    "espn": "3116165",
    "status": null,
    "team_abbr": "TB",
    "pos": "WR",
    "fpts": 32.6,
    "avg": 4.62,
    "last": 2.8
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
    "fpts": 108.91,
    "avg": 11.13,
    "last": 12.62
  },
  {
    "name": "Kaelon Black",
    "espn": "4696044",
    "status": null,
    "team_abbr": "SF",
    "pos": "RB",
    "fpts": 47.19,
    "avg": 4.76,
    "last": 0.6
  },
  {
    "name": "Devaughn Vele",
    "espn": "4569559",
    "status": null,
    "team_abbr": "NO",
    "pos": "WR",
    "fpts": 42.07,
    "avg": 8.7,
    "last": 10.2
  },
  {
    "name": "Browns",
    "status": null,
    "team_abbr": "CLE",
    "pos": "D/ST",
    "fpts": 36.12,
    "avg": 5.7,
    "last": 5
  },
  {
    "name": "Omar Cooper Jr.",
    "espn": "4723820",
    "status": "OUT",
    "team_abbr": "NYJ",
    "pos": "WR",
    "fpts": 36,
    "avg": 8.77,
    "last": 0
  },
  {
    "name": "Justice Hill",
    "espn": "4038441",
    "status": null,
    "team_abbr": "BAL",
    "pos": "RB",
    "fpts": 47.68,
    "avg": 7.21,
    "last": 13.5
  },
  {
    "name": "Chase McLaughlin",
    "espn": "3150744",
    "status": null,
    "team_abbr": "TB",
    "pos": "K",
    "fpts": 62.57,
    "avg": 10.2,
    "last": 3
  },
  {
    "name": "Justin Herbert",
    "espn": "4038941",
    "status": "OUT",
    "team_abbr": "LAC",
    "pos": "QB",
    "fpts": 71.51,
    "avg": 11.93,
    "last": 0
  },
  {
    "name": "Dylan Sampson",
    "espn": "5081397",
    "status": null,
    "team_abbr": "CLE",
    "pos": "RB",
    "fpts": 57.82,
    "avg": 6.22,
    "last": 5.7
  },
  {
    "name": "Jets",
    "status": null,
    "team_abbr": "NYJ",
    "pos": "D/ST",
    "fpts": 39.33,
    "avg": 5.42,
    "last": 14
  },
  {
    "name": "Patriots",
    "status": null,
    "team_abbr": "NE",
    "pos": "D/ST",
    "fpts": 24.43,
    "avg": 5,
    "last": 11
  },
  {
    "name": "Jason Sanders",
    "espn": "3124679",
    "status": null,
    "team_abbr": "NYJ",
    "pos": "K",
    "fpts": 61.87,
    "avg": 10.17,
    "last": 11
  },
  {
    "name": "Matt Gay",
    "espn": "4249087",
    "status": null,
    "team_abbr": "LV",
    "pos": "K",
    "fpts": 49.55,
    "avg": 9.27,
    "last": 6
  }
];
