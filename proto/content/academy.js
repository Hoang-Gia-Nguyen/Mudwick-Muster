export default {
  "name": "Royal Academy",
  "members": [
    {
      "id": "quill",
      "name": "Dean Quill",
      "cls": "Muddler",
      "role": "Debuff",
      "hp": 77,
      "power": 11,
      "speed": 10,
      "status": "silence",
      "skill": "tangle",
      "ult": "typo",
      "attack": "Red Ink",
      "talent": "Footnotes",
      "bio": "He can turn a single hoot into a forty-page objection.",
      "events": [
        {
          "title": "The Missing Footnote",
          "text": "Quill’s footnote now runs to forty pages. It wants a seat on the faculty.",
          "choices": [
            {
              "label": "Appoint a reader",
              "reward": "drill",
              "result": "The reader reaches page two by lunch. Quill orders dinner."
            },
            {
              "label": "Give it a stool",
              "reward": "permit",
              "result": "The footnote climbs onto the stool and starts a lecture."
            }
          ]
        },
        {
          "title": "The Defence",
          "text": "Quill says he wrote the footnote. The footnote claims it wrote Quill. The examiners want a verdict.",
          "choices": [
            {
              "label": "Let the footnote speak",
              "reward": "lesson",
              "result": "Quill raises a wing to ask his own footnote a question."
            },
            {
              "label": "Ask for a show of wings",
              "reward": "rally",
              "result": "Both wings belong to Quill. He wins by two votes."
            }
          ]
        }
      ]
    },
    {
      "id": "page",
      "name": "Ada Page",
      "cls": "Poker",
      "role": "Control",
      "hp": 85,
      "power": 11,
      "speed": 10,
      "status": "mark",
      "skill": "duck",
      "ult": "pleasedont",
      "attack": "Spine Tap",
      "talent": "Indexing",
      "bio": "Ada keeps a library where books are allowed to borrow people.",
      "events": [
        {
          "title": "Borrowed Time",
          "text": "A boy is asleep on a map inside Ada’s geography book. The return date on his shoe was yesterday.",
          "choices": [
            {
              "label": "Wake him gently",
              "reward": "supper",
              "result": "The boy opens his eyes and asks what country he’s in."
            },
            {
              "label": "Mark the page",
              "reward": "lantern",
              "result": "Ada slips in a bookmark so the boy can find his way home."
            }
          ]
        },
        {
          "title": "The Return Slot",
          "text": "The book won’t let the boy out without another traveller. Ada has paper, a pencil and a plan.",
          "choices": [
            {
              "label": "Fold a tiny explorer",
              "reward": "drill",
              "result": "The explorer waves from the map as the boy climbs out."
            },
            {
              "label": "Draw a railway",
              "reward": "permit",
              "result": "The boy takes the first train home. The conductor stays in the book."
            }
          ]
        }
      ]
    },
    {
      "id": "orrin",
      "name": "Orrin North",
      "cls": "Muddler",
      "role": "Damage",
      "hp": 68,
      "power": 14,
      "speed": 9,
      "status": "slow",
      "skill": "claim",
      "ult": "pebbles",
      "attack": "Falling Star",
      "talent": "Astronomy",
      "bio": "He names stars after debtors so he can find them at night.",
      "events": [
        {
          "title": "A Star in Arrears",
          "text": "A star is falling straight at the greenhouse. Orrin can see the gardener asleep under the glass.",
          "choices": [
            {
              "label": "Ring the frost bell",
              "reward": "rally",
              "result": "The gardener wakes in time to duck. The tomatoes get a tan."
            },
            {
              "label": "Catch it in a watering can",
              "reward": "lesson",
              "result": "A little light spills from the spout onto the seedlings."
            }
          ]
        },
        {
          "title": "The Night Nursery",
          "text": "The little star needs darkness to grow. Every candle in Orrin’s cellar stays lit until he pays the bill.",
          "choices": [
            {
              "label": "Pay the candle maker",
              "reward": "lantern",
              "result": "The candles go out. A new star opens like a flower."
            },
            {
              "label": "Plant it under a pot",
              "reward": "supper",
              "result": "By morning light pours from the drainage hole."
            }
          ]
        }
      ]
    },
    {
      "id": "marrow",
      "name": "Marrow Gold",
      "cls": "Skulker",
      "role": "Debuff",
      "hp": 75,
      "power": 11,
      "speed": 12,
      "status": "silence",
      "skill": "tangle",
      "ult": "dragon",
      "attack": "Bone Quill",
      "talent": "Calligraphy",
      "bio": "He writes wills for the dead. They keep changing their minds.",
      "events": [
        {
          "title": "A Will of Its Own",
          "text": "Marrow signs a will. The witness signs too. The pen keeps adding heirs all by itself.",
          "choices": [
            {
              "label": "Question the ink",
              "reward": "drill",
              "result": "The ink admits it has a large family to support."
            },
            {
              "label": "Use a dry quill",
              "reward": "lesson",
              "result": "The pen scratches one final name into the paper."
            }
          ]
        },
        {
          "title": "The Last Beneficiary",
          "text": "The last name on the will belongs to a stray dog. It just inherited a butcher’s shop.",
          "choices": [
            {
              "label": "Appoint a trustee",
              "reward": "permit",
              "result": "The butcher keeps his job. The dog gets first pick of the bones."
            },
            {
              "label": "Open a soup kitchen",
              "reward": "supper",
              "result": "The dog guards the door until everyone has a bowl."
            }
          ]
        }
      ]
    },
    {
      "id": "fizz",
      "name": "Fizz Copper",
      "cls": "Plinker",
      "role": "Hybrid",
      "hp": 73,
      "power": 12,
      "speed": 11,
      "status": "dazzle",
      "skill": "duck",
      "ult": "ballad",
      "attack": "Bottle Rocket",
      "talent": "Distilling",
      "bio": "The last time she bottled luck the cork won the lottery.",
      "events": [
        {
          "title": "Luck Under Pressure",
          "text": "Fizz’s lucky flask wins every coin toss. Even the cork thinks it cheats and wants a rematch.",
          "choices": [
            {
              "label": "Accept with a double-headed coin",
              "reward": "rally",
              "result": "The coin lands on its edge. The cork demands a referee."
            },
            {
              "label": "Cool the flask",
              "reward": "drill",
              "result": "The cork pops back into place and calls off the duel."
            }
          ]
        },
        {
          "title": "The Losing Ticket",
          "text": "A gambler offers his last ticket for a drop of luck. Fizz notices a baby’s mitten in his coat.",
          "choices": [
            {
              "label": "Trade the flask for groceries",
              "reward": "supper",
              "result": "The gambler goes home with milk, bread and his last ticket."
            },
            {
              "label": "Give him the stopper",
              "reward": "lantern",
              "result": "The cork seals his purse. For once he goes home with money."
            }
          ]
        }
      ]
    },
    {
      "id": "rune",
      "name": "Rue Amethyst",
      "cls": "Muddler",
      "role": "Control",
      "hp": 74,
      "power": 12,
      "speed": 10,
      "status": "mark",
      "skill": "mimic",
      "ult": "pleasedont",
      "attack": "Glass Hex",
      "talent": "Divination",
      "bio": "She reads the future in chipped teacups. The future wants a new set.",
      "events": [
        {
          "title": "A Crack in Tomorrow",
          "text": "Rue sees a flood in her cracked teacup. It’s due tomorrow, yet there isn’t a cloud in sight.",
          "choices": [
            {
              "label": "Trace the crack",
              "reward": "lantern",
              "result": "The crack ends at a tiny painted house. Rue knows the roof."
            },
            {
              "label": "Warn the bathhouse",
              "reward": "rally",
              "result": "The bath attendant sends a plumber to check Rue’s taps."
            }
          ]
        },
        {
          "title": "The Smallest Flood",
          "text": "A plumber finds the source. A tap will burst at dawn, right above Rue’s dollhouse.",
          "choices": [
            {
              "label": "Replace the washer",
              "reward": "drill",
              "result": "At dawn one drop falls. A doll steps around it."
            },
            {
              "label": "Dig tiny canals",
              "reward": "lesson",
              "result": "The dolls wake up with waterfront homes."
            }
          ]
        }
      ]
    },
    {
      "id": "scale",
      "name": "Professor Scale",
      "cls": "Poker",
      "role": "Hybrid",
      "hp": 93,
      "power": 10,
      "speed": 10,
      "status": "weaken",
      "skill": "claim",
      "ult": "personhood",
      "attack": "Caliper Bite",
      "talent": "Measurement",
      "bio": "He measures dragons in feet. Four is the usual answer.",
      "events": [
        {
          "title": "The Fifth Foot",
          "text": "Scale counts five dragon tracks in the square. The first four form a neat set. Whose is the fifth?",
          "choices": [
            {
              "label": "Cast them in plaster",
              "reward": "drill",
              "result": "The plaster shows boot marks inside the fifth print."
            },
            {
              "label": "Measure the stride",
              "reward": "lantern",
              "result": "The last step is just long enough for a child."
            }
          ]
        },
        {
          "title": "An Extra Apprentice",
          "text": "A young hunter has been practising walking like a dragon. Now he wants Scale to test his other skills.",
          "choices": [
            {
              "label": "Test the roar",
              "reward": "rally",
              "result": "Three windows rattle. Scale gives full marks."
            },
            {
              "label": "Test the appetite",
              "reward": "supper",
              "result": "The boy eats the exam paper. Scale declares him a natural."
            }
          ]
        }
      ]
    },
    {
      "id": "mask",
      "name": "Doctor Sable",
      "cls": "Skulker",
      "role": "Support",
      "hp": 80,
      "power": 10,
      "speed": 12,
      "status": "weaken",
      "skill": "chorus",
      "ult": "typo",
      "attack": "Black Lancet",
      "talent": "Diagnosis",
      "bio": "He treats contagious gossip with a strict diet of silence.",
      "events": [
        {
          "title": "A Rash of Rumours",
          "text": "Sable knows the cure for the fever. Trouble is, saying it out loud makes the listener sick.",
          "choices": [
            {
              "label": "Write the cure down",
              "reward": "permit",
              "result": "Patients pass the note along in silence. The fever drops."
            },
            {
              "label": "Prescribe a quiet meal",
              "reward": "supper",
              "result": "For once the whole ward finishes soup without trading rumours."
            }
          ]
        },
        {
          "title": "A Patient Zero",
          "text": "The fever stops when the town crier loses his voice. He still needs a way to deliver the news.",
          "choices": [
            {
              "label": "Teach him semaphore",
              "reward": "drill",
              "result": "His flags announce rain. All the washing comes in on time."
            },
            {
              "label": "Give him a drum",
              "reward": "rally",
              "result": "Three beats mean bread is ready. The bakery has a queue again."
            }
          ]
        }
      ]
    },
    {
      "id": "cog",
      "name": "Cog Seven",
      "cls": "Brandisher",
      "role": "Tank",
      "hp": 112,
      "power": 9,
      "speed": 8,
      "status": "slow",
      "skill": "shieldup",
      "ult": "panic",
      "attack": "Ratchet",
      "talent": "Clockwork",
      "bio": "The seventh prototype. The other six are on the school board.",
      "events": [
        {
          "title": "Spare Minutes",
          "text": "Cog Seven’s clock is twelve minutes fast. Six other machines swear he’s late for work.",
          "choices": [
            {
              "label": "Check the tower clock",
              "reward": "lantern",
              "result": "The tower is thirteen minutes fast. Cog really is late."
            },
            {
              "label": "Wind him backwards",
              "reward": "lesson",
              "result": "Cog walks backwards into yesterday’s lesson."
            }
          ]
        },
        {
          "title": "The Seventh Chime",
          "text": "The school bell rings before anyone finishes breakfast. Cog can change the class schedule.",
          "choices": [
            {
              "label": "Move the first lesson",
              "reward": "supper",
              "result": "The children finish breakfast. The teacher gets a second cup of tea."
            },
            {
              "label": "Start a clock class",
              "reward": "drill",
              "result": "The pupils fix the bell before the lesson ends."
            }
          ]
        }
      ]
    },
    {
      "id": "sand",
      "name": "Lady Sand",
      "cls": "Muddler",
      "role": "Support",
      "hp": 79,
      "power": 10,
      "speed": 10,
      "status": "slow",
      "skill": "chorus",
      "ult": "personhood",
      "attack": "Grain Storm",
      "talent": "Delay",
      "bio": "She leases spare afternoons to people with unfinished business.",
      "events": [
        {
          "title": "Yesterday for Hire",
          "text": "A bride asks Lady Sand for another hour. She wants to hear the wedding vows one more time.",
          "choices": [
            {
              "label": "Turn the glass",
              "reward": "lesson",
              "result": "The couple repeat their vows. The groom gets the names right this time."
            },
            {
              "label": "Read the guest book",
              "reward": "permit",
              "result": "Every guest has written down a favourite line. The bride reads them all."
            }
          ]
        },
        {
          "title": "An Hour Unclaimed",
          "text": "The bride gives back one unused minute. Two people outside missed the whole ceremony.",
          "choices": [
            {
              "label": "Give it to the musician",
              "reward": "rally",
              "result": "The musician finally sits down and eats a slice of cake."
            },
            {
              "label": "Give it to the doorman",
              "reward": "lantern",
              "result": "The doorman steps inside for the family portrait."
            }
          ]
        }
      ]
    }
  ]
};
