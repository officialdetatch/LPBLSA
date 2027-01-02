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
        "fpts": 39.67,
        "avg": 22.91,
        "last": 32.6
      },
      {
        "name": "James Cook III",
        "espn": "4379399",
        "status": null,
        "team_abbr": "BUF",
        "pos": "RB",
        "fpts": 32.51,
        "avg": 17.39,
        "last": 11.6
      },
      {
        "name": "Blake Corum",
        "espn": "4429096",
        "status": null,
        "team_abbr": "LAR",
        "pos": "RB",
        "fpts": 32.18,
        "avg": 13.1,
        "last": 14
      },
      {
        "name": "Justin Jefferson",
        "espn": "4262921",
        "status": null,
        "team_abbr": "MIN",
        "pos": "WR",
        "fpts": 29.95,
        "avg": 13.12,
        "last": 8.9
      },
      {
        "name": "Parker Washington",
        "espn": "4432620",
        "status": null,
        "team_abbr": "JAX",
        "pos": "WR",
        "fpts": 26.09,
        "avg": 11.73,
        "last": 0.9
      },
      {
        "name": "Khalil Shakir",
        "espn": "4373678",
        "status": null,
        "team_abbr": "BUF",
        "pos": "WR",
        "fpts": 23.38,
        "avg": 10.76,
        "last": 19.8
      },
      {
        "name": "Trey McBride",
        "espn": "4361307",
        "status": null,
        "team_abbr": "ARI",
        "pos": "TE",
        "fpts": 21.96,
        "avg": 12.25,
        "last": 3.2
      },
      {
        "name": "Jahmyr Gibbs",
        "espn": "4429795",
        "status": "Q",
        "team_abbr": "DET",
        "pos": "RB",
        "fpts": 45.04,
        "avg": 26.89,
        "last": 22.4
      },
      {
        "name": "D'Andre Swift",
        "espn": "4259545",
        "status": null,
        "team_abbr": "CHI",
        "pos": "RB",
        "fpts": 33.58,
        "avg": 15.53,
        "last": 21
      },
      {
        "name": "Jordan Love",
        "espn": "4036378",
        "status": null,
        "team_abbr": "GB",
        "pos": "QB",
        "fpts": 35.11,
        "avg": 20,
        "last": 15.2
      },
      {
        "name": "Bills",
        "status": null,
        "team_abbr": "BUF",
        "pos": "D/ST",
        "fpts": 12.42,
        "avg": 4.4,
        "last": 1
      },
      {
        "name": "Matt Gay",
        "espn": "4249087",
        "status": null,
        "team_abbr": "LV",
        "pos": "K",
        "fpts": 18.35,
        "avg": 9.6,
        "last": 8
      }
    ],
    "bench": [
      {
        "name": "CeeDee Lamb",
        "espn": "4241389",
        "status": "D",
        "team_abbr": "DAL",
        "pos": "WR",
        "fpts": 15.87,
        "avg": 17.05,
        "last": 9.2
      },
      {
        "name": "Trevor Lawrence",
        "espn": "4360310",
        "status": null,
        "team_abbr": "JAX",
        "pos": "QB",
        "fpts": 32.71,
        "avg": 16.75,
        "last": 13.64
      },
      {
        "name": "Aaron Jones Sr.",
        "espn": "3042519",
        "status": null,
        "team_abbr": "MIN",
        "pos": "RB",
        "fpts": 19.42,
        "avg": 10.17,
        "last": 11
      },
      {
        "name": "DJ Moore",
        "espn": "3915416",
        "status": "OUT",
        "team_abbr": "BUF",
        "pos": "WR",
        "fpts": 12.38,
        "avg": 11.52,
        "last": 12.5
      },
      {
        "name": "Jake Bates",
        "espn": "4689936",
        "status": null,
        "team_abbr": "DET",
        "pos": "K",
        "fpts": 16.32,
        "avg": 8.27,
        "last": 2
      },
      {
        "name": "AJ Barner",
        "espn": "4576297",
        "status": null,
        "team_abbr": "SEA",
        "pos": "TE",
        "fpts": 12.3,
        "avg": 6.08,
        "last": 8.8
      }
    ],
    "ir": []
  },
  "peters": {
    "starters": [
      {
        "name": "Patrick Mahomes",
        "espn": "3139477",
        "status": null,
        "team_abbr": "KC",
        "pos": "QB",
        "fpts": 35.7,
        "avg": 17.13,
        "last": 13.84
      },
      {
        "name": "Derrick Henry",
        "espn": "3043078",
        "status": null,
        "team_abbr": "BAL",
        "pos": "RB",
        "fpts": 20.83,
        "avg": 14.01,
        "last": 24.2
      },
      {
        "name": "Kenneth Walker III",
        "espn": "4567048",
        "status": null,
        "team_abbr": "KC",
        "pos": "RB",
        "fpts": 41.85,
        "avg": 20.82,
        "last": 15.6
      },
      {
        "name": "Ja'Marr Chase",
        "espn": "4362628",
        "status": null,
        "team_abbr": "CIN",
        "pos": "WR",
        "fpts": 33.71,
        "avg": 17.54,
        "last": 42.5
      },
      {
        "name": "Mike Evans",
        "espn": "16737",
        "status": "OUT",
        "team_abbr": "SF",
        "pos": "WR",
        "fpts": 11.73,
        "avg": 11.19,
        "last": 0
      },
      {
        "name": "Denzel Boston",
        "espn": "4832800",
        "status": null,
        "team_abbr": "CLE",
        "pos": "WR",
        "fpts": 20.29,
        "avg": 7.99,
        "last": 16.4
      },
      {
        "name": "George Kittle",
        "espn": "3040151",
        "status": null,
        "team_abbr": "SF",
        "pos": "TE",
        "fpts": 22.8,
        "avg": 11.56,
        "last": 3.7
      },
      {
        "name": "Breece Hall",
        "espn": "4427366",
        "status": null,
        "team_abbr": "NYJ",
        "pos": "RB",
        "fpts": 23.95,
        "avg": 9.98,
        "last": 7
      },
      {
        "name": "Tony Pollard",
        "espn": "3916148",
        "status": null,
        "team_abbr": "TEN",
        "pos": "RB",
        "fpts": 30.42,
        "avg": 14.69,
        "last": 18
      },
      {
        "name": "Dak Prescott",
        "espn": "2577417",
        "status": null,
        "team_abbr": "DAL",
        "pos": "QB",
        "fpts": 40.54,
        "avg": 21.27,
        "last": 19.88
      },
      {
        "name": "Seahawks",
        "status": null,
        "team_abbr": "SEA",
        "pos": "D/ST",
        "fpts": 13.85,
        "avg": 9.13,
        "last": 9
      },
      {
        "name": "Jason Myers",
        "espn": "2473037",
        "status": null,
        "team_abbr": "SEA",
        "pos": "K",
        "fpts": 17.13,
        "avg": 8,
        "last": 10
      }
    ],
    "bench": [
      {
        "name": "Rashee Rice",
        "espn": "4428331",
        "status": null,
        "team_abbr": "KC",
        "pos": "WR",
        "fpts": 17.41,
        "avg": 8.01,
        "last": 15.6
      },
      {
        "name": "Ravens",
        "status": null,
        "team_abbr": "BAL",
        "pos": "D/ST",
        "fpts": 12.16,
        "avg": 5.06,
        "last": -4
      },
      {
        "name": "Harold Fannin Jr.",
        "espn": "5083076",
        "status": null,
        "team_abbr": "CLE",
        "pos": "TE",
        "fpts": 19.13,
        "avg": 9.98,
        "last": 8.4
      },
      {
        "name": "Jared Goff",
        "espn": "3046779",
        "status": null,
        "team_abbr": "DET",
        "pos": "QB",
        "fpts": 31.8,
        "avg": 17.65,
        "last": 13
      },
      {
        "name": "DK Metcalf",
        "espn": "4047650",
        "status": null,
        "team_abbr": "PIT",
        "pos": "WR",
        "fpts": 18.7,
        "avg": 8.17,
        "last": 6.7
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
        "fpts": 37.15,
        "avg": 18.5,
        "last": 14.06
      },
      {
        "name": "Chuba Hubbard",
        "espn": "4241416",
        "status": null,
        "team_abbr": "CAR",
        "pos": "RB",
        "fpts": 40.9,
        "avg": 21.61,
        "last": 16.7
      },
      {
        "name": "Jaylen Warren",
        "espn": "4569987",
        "status": null,
        "team_abbr": "PIT",
        "pos": "RB",
        "fpts": 22.8,
        "avg": 11.3,
        "last": 3.6
      },
      {
        "name": "Jaxon Smith-Njigba",
        "espn": "4430878",
        "status": null,
        "team_abbr": "SEA",
        "pos": "WR",
        "fpts": 34.66,
        "avg": 21.83,
        "last": 22.7
      },
      {
        "name": "Tee Higgins",
        "espn": "4239993",
        "status": null,
        "team_abbr": "CIN",
        "pos": "WR",
        "fpts": 22.72,
        "avg": 14.41,
        "last": 14.1
      },
      {
        "name": "Jalen Coker",
        "espn": "4695883",
        "status": null,
        "team_abbr": "CAR",
        "pos": "WR",
        "fpts": 20.14,
        "avg": 9.49,
        "last": 12.3
      },
      {
        "name": "Isaiah Likely",
        "espn": "4361050",
        "status": null,
        "team_abbr": "NYG",
        "pos": "TE",
        "fpts": 24.32,
        "avg": 12.66,
        "last": 19.1
      },
      {
        "name": "Jonah Coleman",
        "espn": "4702555",
        "status": null,
        "team_abbr": "DEN",
        "pos": "RB",
        "fpts": 23.98,
        "avg": 13.6,
        "last": 6.7
      },
      {
        "name": "Ashton Jeanty",
        "espn": "4890973",
        "status": null,
        "team_abbr": "LV",
        "pos": "RB",
        "fpts": 32.71,
        "avg": 14.54,
        "last": 22.7
      },
      {
        "name": "Bo Nix",
        "espn": "4426338",
        "status": null,
        "team_abbr": "DEN",
        "pos": "QB",
        "fpts": 35.24,
        "avg": 14.85,
        "last": 18.44
      },
      {
        "name": "49ers",
        "status": null,
        "team_abbr": "SF",
        "pos": "D/ST",
        "fpts": 16.74,
        "avg": 8.53,
        "last": 5
      },
      {
        "name": "Ka'imi Fairbairn",
        "espn": "2971573",
        "status": null,
        "team_abbr": "HOU",
        "pos": "K",
        "fpts": 19.95,
        "avg": 9.33,
        "last": 0
      }
    ],
    "bench": [
      {
        "name": "Drake London",
        "espn": "4426502",
        "status": null,
        "team_abbr": "ATL",
        "pos": "WR",
        "fpts": 24.16,
        "avg": 12.05,
        "last": 0
      },
      {
        "name": "Chase Brown",
        "espn": "4362238",
        "status": null,
        "team_abbr": "CIN",
        "pos": "RB",
        "fpts": 22.6,
        "avg": 10.66,
        "last": 6.7
      },
      {
        "name": "Malik Nabers",
        "espn": "4595348",
        "status": null,
        "team_abbr": "NYG",
        "pos": "WR",
        "fpts": 24.6,
        "avg": 11.35,
        "last": 5.1
      },
      {
        "name": "Vikings",
        "status": null,
        "team_abbr": "MIN",
        "pos": "D/ST",
        "fpts": 10.72,
        "avg": 10.13,
        "last": 7
      },
      {
        "name": "Fernando Mendoza",
        "espn": "4837248",
        "status": null,
        "team_abbr": "LV",
        "pos": "QB",
        "fpts": 31.3,
        "avg": 11.17,
        "last": 11.24
      },
      {
        "name": "T.J. Hockenson",
        "espn": "4036133",
        "status": null,
        "team_abbr": "MIN",
        "pos": "TE",
        "fpts": 18.46,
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
        "fpts": 45.63,
        "avg": 21.37,
        "last": 2.64
      },
      {
        "name": "Bhayshul Tuten",
        "espn": "4882093",
        "status": null,
        "team_abbr": "JAX",
        "pos": "RB",
        "fpts": 25.37,
        "avg": 14.16,
        "last": 11.5
      },
      {
        "name": "Sean Tucker",
        "espn": "4430871",
        "status": null,
        "team_abbr": "TB",
        "pos": "RB",
        "fpts": 33.79,
        "avg": 5.04,
        "last": 20.4
      },
      {
        "name": "Christian Watson",
        "espn": "4248528",
        "status": null,
        "team_abbr": "GB",
        "pos": "WR",
        "fpts": 25.33,
        "avg": 15.12,
        "last": 8.06
      },
      {
        "name": "Matthew Golden",
        "espn": "4701936",
        "status": null,
        "team_abbr": "GB",
        "pos": "WR",
        "fpts": 26.18,
        "avg": 14.55,
        "last": 14.5
      },
      {
        "name": "Zay Flowers",
        "espn": "4429615",
        "status": null,
        "team_abbr": "BAL",
        "pos": "WR",
        "fpts": 22.57,
        "avg": 13.22,
        "last": 19.4
      },
      {
        "name": "Travis Kelce",
        "espn": "15847",
        "status": null,
        "team_abbr": "KC",
        "pos": "TE",
        "fpts": 23.1,
        "avg": 10.69,
        "last": 9
      },
      {
        "name": "Bijan Robinson",
        "espn": "4430807",
        "status": null,
        "team_abbr": "ATL",
        "pos": "RB",
        "fpts": 31.76,
        "avg": 17.19,
        "last": 0
      },
      {
        "name": "Rhamondre Stevenson",
        "espn": "4569173",
        "status": "Q",
        "team_abbr": "NE",
        "pos": "RB",
        "fpts": 28.37,
        "avg": 12.11,
        "last": 6.4
      },
      {
        "name": "Caleb Williams",
        "espn": "4431611",
        "status": null,
        "team_abbr": "CHI",
        "pos": "QB",
        "fpts": 34.52,
        "avg": 18.96,
        "last": 7.4
      },
      {
        "name": "Steelers",
        "status": null,
        "team_abbr": "PIT",
        "pos": "D/ST",
        "fpts": 14.85,
        "avg": 8.73,
        "last": 10
      },
      {
        "name": "Cam Little",
        "espn": "4686361",
        "status": null,
        "team_abbr": "JAX",
        "pos": "K",
        "fpts": 20.89,
        "avg": 10.8,
        "last": 18
      }
    ],
    "bench": [
      {
        "name": "Kyren Williams",
        "espn": "4430737",
        "status": null,
        "team_abbr": "LAR",
        "pos": "RB",
        "fpts": 17.7,
        "avg": 12.35,
        "last": 7.6
      },
      {
        "name": "Jameson Williams",
        "espn": "4426388",
        "status": null,
        "team_abbr": "DET",
        "pos": "WR",
        "fpts": 21.29,
        "avg": 12.15,
        "last": 13
      },
      {
        "name": "Rome Odunze",
        "espn": "4431299",
        "status": null,
        "team_abbr": "CHI",
        "pos": "WR",
        "fpts": 18.76,
        "avg": 10.67,
        "last": 8.6
      },
      {
        "name": "Drake Maye",
        "espn": "4431452",
        "status": "OUT",
        "team_abbr": "NE",
        "pos": "QB",
        "fpts": 17.99,
        "avg": 18.22,
        "last": 0
      },
      {
        "name": "Luther Burden III",
        "espn": "4685278",
        "status": null,
        "team_abbr": "CHI",
        "pos": "WR",
        "fpts": 20.03,
        "avg": 10.74,
        "last": 3.7
      },
      {
        "name": "Hunter Henry",
        "espn": "3046439",
        "status": null,
        "team_abbr": "NE",
        "pos": "TE",
        "fpts": 13.43,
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
        "name": "Jonathan Taylor",
        "espn": "4242335",
        "status": null,
        "team_abbr": "IND",
        "pos": "RB",
        "fpts": 25.48,
        "avg": 15.31,
        "last": 13
      },
      {
        "name": "Javonte Williams",
        "espn": "4361579",
        "status": null,
        "team_abbr": "DAL",
        "pos": "RB",
        "fpts": 30.24,
        "avg": 15.3,
        "last": 5.4
      },
      {
        "name": "Amon-Ra St. Brown",
        "espn": "4374302",
        "status": null,
        "team_abbr": "DET",
        "pos": "WR",
        "fpts": 29.29,
        "avg": 15.22,
        "last": 12.9
      },
      {
        "name": "George Pickens",
        "espn": "4426354",
        "status": null,
        "team_abbr": "DAL",
        "pos": "WR",
        "fpts": 30.05,
        "avg": 13.85,
        "last": 26.3
      },
      {
        "name": "Tetairoa McMillan",
        "espn": "4685472",
        "status": null,
        "team_abbr": "CAR",
        "pos": "WR",
        "fpts": 26.4,
        "avg": 14.47,
        "last": 16.7
      },
      {
        "name": "Brock Bowers",
        "espn": "4432665",
        "status": null,
        "team_abbr": "LV",
        "pos": "TE",
        "fpts": 26.28,
        "avg": 14.71,
        "last": 14.5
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
        "name": "Garrett Wilson",
        "espn": "4569618",
        "status": null,
        "team_abbr": "NYJ",
        "pos": "WR",
        "fpts": 23.93,
        "avg": 11.71,
        "last": 22.1
      },
      {
        "name": "Bryce Young",
        "espn": "4685720",
        "status": null,
        "team_abbr": "CAR",
        "pos": "QB",
        "fpts": 35.61,
        "avg": 18.86,
        "last": 13.28
      },
      {
        "name": "Chiefs",
        "status": null,
        "team_abbr": "KC",
        "pos": "D/ST",
        "fpts": 15.68,
        "avg": 7.33,
        "last": 14
      },
      {
        "name": "Jason Sanders",
        "espn": "3124679",
        "status": null,
        "team_abbr": "NYJ",
        "pos": "K",
        "fpts": 21.87,
        "avg": 9.87,
        "last": 10
      }
    ],
    "bench": [
      {
        "name": "Christian McCaffrey",
        "espn": "3117251",
        "status": "OUT",
        "team_abbr": "SF",
        "pos": "RB",
        "fpts": 20.39,
        "avg": 19.27,
        "last": 7.2
      },
      {
        "name": "Jayden Daniels",
        "espn": "4426348",
        "status": null,
        "team_abbr": "WSH",
        "pos": "QB",
        "fpts": 33.57,
        "avg": 15.57,
        "last": 13.42
      },
      {
        "name": "Nico Collins",
        "espn": "4258173",
        "status": null,
        "team_abbr": "HOU",
        "pos": "WR",
        "fpts": 21.71,
        "avg": 11.37,
        "last": 2.8
      },
      {
        "name": "Kyle Pitts Sr.",
        "espn": "4360248",
        "status": null,
        "team_abbr": "ATL",
        "pos": "TE",
        "fpts": 12.68,
        "avg": 6.49,
        "last": 5.1
      },
      {
        "name": "Tyler Bass",
        "espn": "3917232",
        "status": null,
        "team_abbr": "BUF",
        "pos": "K",
        "fpts": 18.2,
        "avg": 9.53,
        "last": 4
      },
      {
        "name": "Josh Jacobs",
        "espn": "4047365",
        "status": "Q",
        "team_abbr": "GB",
        "pos": "RB",
        "fpts": 28.24,
        "avg": 12.24,
        "last": 4.6
      }
    ],
    "ir": [
      {
        "name": "Saquon Barkley",
        "espn": "3929630",
        "status": "IR",
        "team_abbr": "PHI",
        "pos": "RB",
        "fpts": 0,
        "avg": 8.74,
        "last": 0
      }
    ]
  }
};

window.FREE_AGENTS = [
  {
    "name": "DeVonta Smith",
    "espn": "4241478",
    "status": "OUT",
    "team_abbr": "PHI",
    "pos": "WR",
    "fpts": 12.26,
    "avg": 13.79,
    "last": 5.9
  },
  {
    "name": "Sam LaPorta",
    "espn": "4430027",
    "status": null,
    "team_abbr": "DET",
    "pos": "TE",
    "fpts": 15.39,
    "avg": 7.58,
    "last": 4
  },
  {
    "name": "Tyler Warren",
    "espn": "4431459",
    "status": null,
    "team_abbr": "IND",
    "pos": "TE",
    "fpts": 15.31,
    "avg": 8.44,
    "last": 17.8
  },
  {
    "name": "Omarion Hampton",
    "espn": "4685382",
    "status": null,
    "team_abbr": "LAC",
    "pos": "RB",
    "fpts": 22.97,
    "avg": 9.47,
    "last": 9.8
  },
  {
    "name": "Zach Charbonnet",
    "espn": "4426385",
    "status": null,
    "team_abbr": "SEA",
    "pos": "RB",
    "fpts": 28.48,
    "avg": 11.43,
    "last": 0
  },
  {
    "name": "Carnell Tate",
    "espn": "4871023",
    "status": "OUT",
    "team_abbr": "TEN",
    "pos": "WR",
    "fpts": 12.77,
    "avg": 11.89,
    "last": 0
  },
  {
    "name": "Cam Skattebo",
    "espn": "4696981",
    "status": null,
    "team_abbr": "NYG",
    "pos": "RB",
    "fpts": 17.72,
    "avg": 9.95,
    "last": 3.3
  },
  {
    "name": "Quinshon Judkins",
    "espn": "4685702",
    "status": null,
    "team_abbr": "CLE",
    "pos": "RB",
    "fpts": 21.6,
    "avg": 9.77,
    "last": 4.5
  },
  {
    "name": "Travis Etienne Jr.",
    "espn": "4239996",
    "status": null,
    "team_abbr": "NO",
    "pos": "RB",
    "fpts": 23,
    "avg": 9.27,
    "last": 6.2
  },
  {
    "name": "Emeka Egbuka",
    "espn": "4567750",
    "status": null,
    "team_abbr": "TB",
    "pos": "WR",
    "fpts": 16.71,
    "avg": 9.14,
    "last": 18.9
  },
  {
    "name": "Colston Loveland",
    "espn": "4723086",
    "status": null,
    "team_abbr": "CHI",
    "pos": "TE",
    "fpts": 16.52,
    "avg": 6.49,
    "last": 3.7
  },
  {
    "name": "Ladd McConkey",
    "espn": "4612826",
    "status": null,
    "team_abbr": "LAC",
    "pos": "WR",
    "fpts": 17.97,
    "avg": 8.82,
    "last": 7.7
  },
  {
    "name": "Davante Adams",
    "espn": "16800",
    "status": "IR",
    "team_abbr": "LAR",
    "pos": "WR",
    "fpts": 0,
    "avg": 14.5,
    "last": 0
  },
  {
    "name": "Jeremiyah Love",
    "espn": "4870808",
    "status": null,
    "team_abbr": "ARI",
    "pos": "RB",
    "fpts": 21.33,
    "avg": 8.6,
    "last": 12.3
  },
  {
    "name": "Ollie Gordon II",
    "espn": "4711533",
    "status": null,
    "team_abbr": "MIA",
    "pos": "RB",
    "fpts": 23.44,
    "avg": 10.08,
    "last": 14.3
  },
  {
    "name": "Broncos",
    "status": null,
    "team_abbr": "DEN",
    "pos": "D/ST",
    "fpts": 15.14,
    "avg": 6.73,
    "last": 7
  },
  {
    "name": "Stefon Diggs",
    "espn": "2976212",
    "status": "Q",
    "team_abbr": "WSH",
    "pos": "WR",
    "fpts": 16.51,
    "avg": 9.4,
    "last": 1.2
  },
  {
    "name": "Deebo Samuel Sr.",
    "espn": "3126486",
    "status": "OUT",
    "team_abbr": "SF",
    "pos": "WR",
    "fpts": 12.13,
    "avg": 11.56,
    "last": 0
  },
  {
    "name": "Jakobi Meyers",
    "espn": "3916433",
    "status": null,
    "team_abbr": "JAX",
    "pos": "WR",
    "fpts": 17.15,
    "avg": 8.85,
    "last": 13.6
  },
  {
    "name": "Brandon Aubrey",
    "espn": "3953687",
    "status": null,
    "team_abbr": "DAL",
    "pos": "K",
    "fpts": 16.62,
    "avg": 7.6,
    "last": 8
  },
  {
    "name": "Will Reichard",
    "espn": "4567104",
    "status": null,
    "team_abbr": "MIN",
    "pos": "K",
    "fpts": 16.2,
    "avg": 8.67,
    "last": 6
  },
  {
    "name": "Pat Bryant",
    "espn": "4600981",
    "status": null,
    "team_abbr": "DEN",
    "pos": "WR",
    "fpts": 22.86,
    "avg": 12.3,
    "last": 22.1
  },
  {
    "name": "Jaylen Waddle",
    "espn": "4372016",
    "status": null,
    "team_abbr": "DEN",
    "pos": "WR",
    "fpts": 16.33,
    "avg": 7.63,
    "last": 7.4
  },
  {
    "name": "KC Concepcion",
    "espn": "4870653",
    "status": null,
    "team_abbr": "CLE",
    "pos": "WR",
    "fpts": 16.33,
    "avg": 8.39,
    "last": 4
  },
  {
    "name": "Dalton Kincaid",
    "espn": "4385690",
    "status": "Q",
    "team_abbr": "BUF",
    "pos": "TE",
    "fpts": 15.07,
    "avg": 8.04,
    "last": 14.6
  },
  {
    "name": "RJ Harvey",
    "espn": "4568490",
    "status": null,
    "team_abbr": "DEN",
    "pos": "RB",
    "fpts": 23.63,
    "avg": 10.1,
    "last": 10.7
  },
  {
    "name": "Kyle Monangai",
    "espn": "4608686",
    "status": "OUT",
    "team_abbr": "CHI",
    "pos": "RB",
    "fpts": 0,
    "avg": 11.67,
    "last": 7.3
  },
  {
    "name": "Jacory Croskey-Merritt",
    "espn": "4575131",
    "status": null,
    "team_abbr": "WSH",
    "pos": "RB",
    "fpts": 24.38,
    "avg": 10.84,
    "last": 20.7
  },
  {
    "name": "Texans",
    "status": null,
    "team_abbr": "HOU",
    "pos": "D/ST",
    "fpts": 11.89,
    "avg": 5.8,
    "last": 10
  },
  {
    "name": "Josh Downs",
    "espn": "4688813",
    "status": null,
    "team_abbr": "KC",
    "pos": "WR",
    "fpts": 13.28,
    "avg": 6.45,
    "last": 5.2
  },
  {
    "name": "Braelon Allen",
    "espn": "4685247",
    "status": null,
    "team_abbr": "NYJ",
    "pos": "RB",
    "fpts": 20.37,
    "avg": 10.92,
    "last": 19.5
  },
  {
    "name": "Jordan Addison",
    "espn": "4429205",
    "status": null,
    "team_abbr": "MIN",
    "pos": "WR",
    "fpts": 17.82,
    "avg": 7.44,
    "last": 4.7
  },
  {
    "name": "Rams",
    "status": null,
    "team_abbr": "LAR",
    "pos": "D/ST",
    "fpts": 14.65,
    "avg": 5.87,
    "last": 1
  },
  {
    "name": "Matthew Stafford",
    "espn": "12483",
    "status": null,
    "team_abbr": "LAR",
    "pos": "QB",
    "fpts": 22.37,
    "avg": 13.34,
    "last": 3.64
  },
  {
    "name": "Jaguars",
    "status": null,
    "team_abbr": "JAX",
    "pos": "D/ST",
    "fpts": 14.66,
    "avg": 7.07,
    "last": 5
  },
  {
    "name": "Kaelon Black",
    "espn": "4696044",
    "status": null,
    "team_abbr": "SF",
    "pos": "RB",
    "fpts": 21.63,
    "avg": 5.24,
    "last": 1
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
    "name": "Spencer Shrader",
    "espn": "4571557",
    "status": null,
    "team_abbr": "IND",
    "pos": "K",
    "fpts": 16.02,
    "avg": 8.47,
    "last": 4
  },
  {
    "name": "Tyler Allgeier",
    "espn": "4373626",
    "status": null,
    "team_abbr": "ARI",
    "pos": "RB",
    "fpts": 12.99,
    "avg": 9.38,
    "last": 14.5
  },
  {
    "name": "Browns",
    "status": null,
    "team_abbr": "CLE",
    "pos": "D/ST",
    "fpts": 11.5,
    "avg": 7.13,
    "last": 17
  },
  {
    "name": "Kirk Cousins",
    "espn": "14880",
    "status": null,
    "team_abbr": "MIN",
    "pos": "QB",
    "fpts": 26.83,
    "avg": 16.42,
    "last": 13.34
  },
  {
    "name": "Woody Marks",
    "espn": "4429059",
    "status": "Q",
    "team_abbr": "HOU",
    "pos": "RB",
    "fpts": 19.57,
    "avg": 7.36,
    "last": 8.9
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
    "name": "Cam Ward",
    "espn": "4688380",
    "status": null,
    "team_abbr": "TEN",
    "pos": "QB",
    "fpts": 27.78,
    "avg": 16.08,
    "last": 8.5
  },
  {
    "name": "Jordan Mason",
    "espn": "4360569",
    "status": null,
    "team_abbr": "MIN",
    "pos": "RB",
    "fpts": 15.97,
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
    "name": "Emmett Johnson",
    "espn": "4832955",
    "status": null,
    "team_abbr": "KC",
    "pos": "RB",
    "fpts": 9.21,
    "avg": 9.13,
    "last": 4.3
  },
  {
    "name": "Buccaneers",
    "status": null,
    "team_abbr": "TB",
    "pos": "D/ST",
    "fpts": 12.26,
    "avg": 8.33,
    "last": 12
  },
  {
    "name": "Rico Dowdle",
    "espn": "4038815",
    "status": null,
    "team_abbr": "PIT",
    "pos": "RB",
    "fpts": 15.39,
    "avg": 5.46,
    "last": 3.6
  },
  {
    "name": "Marvin Harrison Jr.",
    "espn": "4432708",
    "status": null,
    "team_abbr": "HOU",
    "pos": "WR",
    "fpts": 17.22,
    "avg": 7.4,
    "last": 15.6
  },
  {
    "name": "Cameron Dicker",
    "espn": "4362081",
    "status": null,
    "team_abbr": "LAC",
    "pos": "K",
    "fpts": 15.46,
    "avg": 6.93,
    "last": 7
  },
  {
    "name": "Emanuel Wilson",
    "espn": "4887558",
    "status": null,
    "team_abbr": "SEA",
    "pos": "RB",
    "fpts": 15.87,
    "avg": 9.39,
    "last": 12.9
  },
  {
    "name": "Dallas Goedert",
    "espn": "3121023",
    "status": null,
    "team_abbr": "PHI",
    "pos": "TE",
    "fpts": 10.02,
    "avg": 6.96,
    "last": 5.4
  },
  {
    "name": "Justice Hill",
    "espn": "4038441",
    "status": null,
    "team_abbr": "BAL",
    "pos": "RB",
    "fpts": 20.27,
    "avg": 8.54,
    "last": 12
  },
  {
    "name": "Keenan Allen",
    "espn": "15818",
    "status": null,
    "team_abbr": "SF",
    "pos": "WR",
    "fpts": 17.86,
    "avg": 7.65,
    "last": 11.4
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
    "name": "Lions",
    "status": null,
    "team_abbr": "DET",
    "pos": "D/ST",
    "fpts": 11.24,
    "avg": 6.47,
    "last": 7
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
    "name": "Caleb Douglas",
    "espn": "4869645",
    "status": null,
    "team_abbr": "MIA",
    "pos": "WR",
    "fpts": 20.41,
    "avg": 9.59,
    "last": 22
  },
  {
    "name": "Chris Boswell",
    "espn": "17372",
    "status": null,
    "team_abbr": "PIT",
    "pos": "K",
    "fpts": 16.5,
    "avg": 7.86,
    "last": -3
  },
  {
    "name": "Dylan Sampson",
    "espn": "5081397",
    "status": null,
    "team_abbr": "CLE",
    "pos": "RB",
    "fpts": 18.39,
    "avg": 7.22,
    "last": 6.6
  },
  {
    "name": "Bears",
    "status": null,
    "team_abbr": "CHI",
    "pos": "D/ST",
    "fpts": 9.74,
    "avg": 6.87,
    "last": 8
  },
  {
    "name": "Xavier Worthy",
    "espn": "4683062",
    "status": "OUT",
    "team_abbr": "KC",
    "pos": "WR",
    "fpts": 4.25,
    "avg": 4.67,
    "last": 0.2
  },
  {
    "name": "Chig Okonkwo",
    "espn": "4360635",
    "status": null,
    "team_abbr": "WSH",
    "pos": "TE",
    "fpts": 8.98,
    "avg": 4.7,
    "last": 3.6
  },
  {
    "name": "J.K. Dobbins",
    "espn": "4241985",
    "status": null,
    "team_abbr": "JAX",
    "pos": "RB",
    "fpts": 14.26,
    "avg": 6.48,
    "last": 9.4
  },
  {
    "name": "Mark Andrews",
    "espn": "3116365",
    "status": null,
    "team_abbr": "BAL",
    "pos": "TE",
    "fpts": 8.07,
    "avg": 4.63,
    "last": 2.2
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
    "name": "Anthony Richardson Sr.",
    "espn": "4429084",
    "status": null,
    "team_abbr": "IND",
    "pos": "QB",
    "fpts": 29.23,
    "avg": 11.02,
    "last": 16.42
  },
  {
    "name": "Makai Lemon",
    "espn": "4870795",
    "status": null,
    "team_abbr": "PHI",
    "pos": "WR",
    "fpts": 13.92,
    "avg": 6.25,
    "last": 5.4
  },
  {
    "name": "Saints",
    "status": null,
    "team_abbr": "NO",
    "pos": "D/ST",
    "fpts": 11.89,
    "avg": 4.53,
    "last": 13
  },
  {
    "name": "Justin Herbert",
    "espn": "4038941",
    "status": null,
    "team_abbr": "LAC",
    "pos": "QB",
    "fpts": 26.96,
    "avg": 14.23,
    "last": 19.92
  },
  {
    "name": "Samaje Perine",
    "espn": "3116389",
    "status": null,
    "team_abbr": "CIN",
    "pos": "RB",
    "fpts": 16.14,
    "avg": 7.31,
    "last": 5
  },
  {
    "name": "Antonio Williams",
    "espn": "5081432",
    "status": null,
    "team_abbr": "WSH",
    "pos": "WR",
    "fpts": 19.3,
    "avg": 8.61,
    "last": 18.8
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
    "name": "Sam Darnold",
    "espn": "3912547",
    "status": null,
    "team_abbr": "SEA",
    "pos": "QB",
    "fpts": 26.72,
    "avg": 14.25,
    "last": 11.22
  },
  {
    "name": "Brenton Strange",
    "espn": "4430539",
    "status": null,
    "team_abbr": "JAX",
    "pos": "TE",
    "fpts": 9.76,
    "avg": 6.06,
    "last": 6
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
    "name": "Cade Otton",
    "espn": "4243331",
    "status": null,
    "team_abbr": "TB",
    "pos": "TE",
    "fpts": 11.12,
    "avg": 5,
    "last": 3.6
  },
  {
    "name": "Tre Tucker",
    "espn": "4428718",
    "status": null,
    "team_abbr": "LV",
    "pos": "WR",
    "fpts": 12.71,
    "avg": 8.67,
    "last": 1.3
  },
  {
    "name": "Rachaad White",
    "espn": "4697815",
    "status": null,
    "team_abbr": "WSH",
    "pos": "RB",
    "fpts": 6.1,
    "avg": 5.61,
    "last": 2.7
  },
  {
    "name": "Tank Dell",
    "espn": "4366031",
    "status": "Q",
    "team_abbr": "HOU",
    "pos": "WR",
    "fpts": 13.66,
    "avg": 7.25,
    "last": 0
  },
  {
    "name": "Pat Freiermuth",
    "espn": "4361411",
    "status": null,
    "team_abbr": "PIT",
    "pos": "TE",
    "fpts": 11.48,
    "avg": 7.79,
    "last": 0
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
    "name": "Elic Ayomanor",
    "espn": "4883647",
    "status": null,
    "team_abbr": "TEN",
    "pos": "WR",
    "fpts": 13.54,
    "avg": 6.33,
    "last": 5.7
  },
  {
    "name": "Packers",
    "status": null,
    "team_abbr": "GB",
    "pos": "D/ST",
    "fpts": 8.31,
    "avg": 6.67,
    "last": 7
  },
  {
    "name": "Cairo Santos",
    "espn": "17427",
    "status": null,
    "team_abbr": "CHI",
    "pos": "K",
    "fpts": 14.64,
    "avg": 7.33,
    "last": 3
  },
  {
    "name": "Romeo Doubs",
    "espn": "4361432",
    "status": null,
    "team_abbr": "NE",
    "pos": "WR",
    "fpts": 14.14,
    "avg": 6.73,
    "last": 1.2
  },
  {
    "name": "Alvin Kamara",
    "espn": "3054850",
    "status": null,
    "team_abbr": "NO",
    "pos": "RB",
    "fpts": 4.63,
    "avg": 6.99,
    "last": 9.8
  },
  {
    "name": "Baker Mayfield",
    "espn": "3052587",
    "status": null,
    "team_abbr": "TB",
    "pos": "QB",
    "fpts": 28.85,
    "avg": 12.54,
    "last": 14.08
  },
  {
    "name": "Adonai Mitchell",
    "espn": "4597500",
    "status": null,
    "team_abbr": "NYJ",
    "pos": "WR",
    "fpts": 10.37,
    "avg": 7.13,
    "last": 0
  },
  {
    "name": "Eagles",
    "status": null,
    "team_abbr": "PHI",
    "pos": "D/ST",
    "fpts": 7.49,
    "avg": 3.4,
    "last": 3
  },
  {
    "name": "Audric Estime",
    "espn": "4569682",
    "status": "Q",
    "team_abbr": "NO",
    "pos": "RB",
    "fpts": 18.95,
    "avg": 9.96,
    "last": 22.2
  },
  {
    "name": "Brian Robinson Jr.",
    "espn": "4241474",
    "status": null,
    "team_abbr": "ATL",
    "pos": "RB",
    "fpts": 8.99,
    "avg": 7.58,
    "last": 4.2
  },
  {
    "name": "Chris Godwin Jr.",
    "espn": "3116165",
    "status": null,
    "team_abbr": "TB",
    "pos": "WR",
    "fpts": 11.81,
    "avg": 4.52,
    "last": 7.3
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
    "name": "DeMario Douglas",
    "espn": "4427095",
    "status": null,
    "team_abbr": "NE",
    "pos": "WR",
    "fpts": 12.89,
    "avg": 7.05,
    "last": 0.8
  },
  {
    "name": "Evan McPherson",
    "espn": "4360234",
    "status": null,
    "team_abbr": "CIN",
    "pos": "K",
    "fpts": 16.85,
    "avg": 9.88,
    "last": 15
  }
];
