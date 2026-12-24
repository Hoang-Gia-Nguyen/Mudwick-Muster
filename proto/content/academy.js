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
          "text": "Quill's footnote has grown longer than his thesis and applied for its own chair.",
          "choices": [
            {
              "label": "Appoint a reader",
              "reward": "drill",
              "result": "The reader reaches the third comma and requests a sabbatical."
            },
            {
              "label": "Give it a stool",
              "reward": "permit",
              "result": "The footnote sits at the bottom of the page where it belongs."
            }
          ]
        },
        {
          "title": "The Defence",
          "text": "The examiners demand a short answer to the question of who wrote whom.",
          "choices": [
            {
              "label": "Let the footnote speak",
              "reward": "lesson",
              "result": "It answers in one word. The dean spends a year explaining it."
            },
            {
              "label": "Ask for a show of wings",
              "reward": "rally",
              "result": "A flock of owls awards both authors a joint degree."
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
          "text": "Ada finds a boy asleep inside a geography book. A stamp on his shoe says he is overdue.",
          "choices": [
            {
              "label": "Wake him gently",
              "reward": "supper",
              "result": "He asks if the mountains have stopped moving yet."
            },
            {
              "label": "Mark the page",
              "reward": "lantern",
              "result": "A trail of bootprints crosses a map of the northern pass."
            }
          ]
        },
        {
          "title": "The Return Slot",
          "text": "The book wants another traveller in exchange. Ada offers a paper passenger.",
          "choices": [
            {
              "label": "Fold a tiny explorer",
              "reward": "drill",
              "result": "The paper traveller sends a postcard from the margin."
            },
            {
              "label": "Draw a railway",
              "reward": "permit",
              "result": "Children can now visit the atlas on a supervised day ticket."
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
          "text": "Orrin spots a debtor's star falling toward a greenhouse. The gardener is asleep inside.",
          "choices": [
            {
              "label": "Ring the frost bell",
              "reward": "rally",
              "result": "Every gardener in town arrives carrying blankets."
            },
            {
              "label": "Catch it in a watering can",
              "reward": "lesson",
              "result": "The water evaporates and a warm little star rattles inside."
            }
          ]
        },
        {
          "title": "The Night Nursery",
          "text": "The star needs a dark room to grow. Orrin's cellar is full of unpaid candles.",
          "choices": [
            {
              "label": "Pay the candle maker",
              "reward": "lantern",
              "result": "The candles go out in order of seniority. The star finds its glow."
            },
            {
              "label": "Plant it under a pot",
              "reward": "supper",
              "result": "At midnight the first crop of moonberries ripens."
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
          "text": "Marrow's latest will keeps adding names after the witness has signed.",
          "choices": [
            {
              "label": "Question the ink",
              "reward": "drill",
              "result": "The ink admits to remembering its former life as a census."
            },
            {
              "label": "Use a dry quill",
              "reward": "lesson",
              "result": "The paper whispers a name even without ink."
            }
          ]
        },
        {
          "title": "The Last Beneficiary",
          "text": "The final heir is a stray dog outside the courthouse. The estate consists of a butcher shop.",
          "choices": [
            {
              "label": "Appoint a trustee",
              "reward": "permit",
              "result": "The apprentice takes charge. The owner inspects every sausage."
            },
            {
              "label": "Open a soup kitchen",
              "reward": "supper",
              "result": "The dog guards a pot that feeds the whole street."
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
          "text": "Fizz has a flask that wins every coin toss. The stopper has challenged her to a duel.",
          "choices": [
            {
              "label": "Accept with a double-headed coin",
              "reward": "rally",
              "result": "The coin lands on its edge. The cork applauds."
            },
            {
              "label": "Cool the flask",
              "reward": "drill",
              "result": "Tiny horseshoes settle to the bottom."
            }
          ]
        },
        {
          "title": "The Losing Ticket",
          "text": "A gambler offers his last ticket for one drop of luck. Fizz sees a baby's mitten in his pocket.",
          "choices": [
            {
              "label": "Trade the flask for groceries",
              "reward": "supper",
              "result": "The gambler goes home with supper and discovers the ticket was a shopping list."
            },
            {
              "label": "Give him the stopper",
              "reward": "lantern",
              "result": "It points toward home each time he turns down the wrong alley."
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
          "text": "Rue sees tomorrow's flood at the bottom of a cracked cup. The street outside is dry.",
          "choices": [
            {
              "label": "Trace the crack",
              "reward": "lantern",
              "result": "It matches the route of the old aqueduct."
            },
            {
              "label": "Warn the bathhouse",
              "reward": "rally",
              "result": "Every bather runs out carrying a different bucket."
            }
          ]
        },
        {
          "title": "The Smallest Flood",
          "text": "A plumber finds a loose tap above Rue's dollhouse. It is due to burst at dawn.",
          "choices": [
            {
              "label": "Replace the washer",
              "reward": "drill",
              "result": "The miniature town declares a day of gratitude."
            },
            {
              "label": "Dig tiny canals",
              "reward": "lesson",
              "result": "Rue wakes to a thriving model port and an invoice for one thimble of water."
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
          "text": "Scale finds five dragon footprints in a square where only four should fit.",
          "choices": [
            {
              "label": "Cast them in plaster",
              "reward": "drill",
              "result": "One print has the unmistakable tread of a child's shoe."
            },
            {
              "label": "Measure the stride",
              "reward": "lantern",
              "result": "The fifth foot skips every other paving stone."
            }
          ]
        },
        {
          "title": "An Extra Apprentice",
          "text": "A young dragon hunter wants to become a dragon instead. Scale needs an entrance exam.",
          "choices": [
            {
              "label": "Test the roar",
              "reward": "rally",
              "result": "An entire window rattles. The child earns a place in the chorus."
            },
            {
              "label": "Test the appetite",
              "reward": "supper",
              "result": "A tower of pancakes disappears. Scale signs the certificate."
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
          "text": "Sable diagnoses a fever that spreads whenever someone repeats the cure.",
          "choices": [
            {
              "label": "Write the cure down",
              "reward": "permit",
              "result": "The paper develops a rash of red punctuation."
            },
            {
              "label": "Prescribe a quiet meal",
              "reward": "supper",
              "result": "The tavern serves its first silent lunch. Even the soup whispers."
            }
          ]
        },
        {
          "title": "A Patient Zero",
          "text": "The town crier has lost his voice and the fever has stopped. He needs a new trade.",
          "choices": [
            {
              "label": "Teach him semaphore",
              "reward": "drill",
              "result": "Flags carry the news without a single sneeze."
            },
            {
              "label": "Give him a drum",
              "reward": "rally",
              "result": "A healthy crowd learns the beat for fresh bread."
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
          "text": "Cog Seven is running twelve minutes fast. The other six machines insist he is late.",
          "choices": [
            {
              "label": "Check the tower clock",
              "reward": "lantern",
              "result": "A pigeon has been riding the minute hand downhill."
            },
            {
              "label": "Wind him backwards",
              "reward": "lesson",
              "result": "Cog remembers a conversation nobody has had yet."
            }
          ]
        },
        {
          "title": "The Seventh Chime",
          "text": "A school bell rings while the pupils are still at breakfast. Cog can change one timetable.",
          "choices": [
            {
              "label": "Move the first lesson",
              "reward": "supper",
              "result": "The pupils arrive fed and ready to explain fractions using toast."
            },
            {
              "label": "Start a clock class",
              "reward": "drill",
              "result": "Six former prototypes learn to agree on noon."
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
          "text": "Lady Sand rents a spare hour to a bride who wants to hear her vows again.",
          "choices": [
            {
              "label": "Turn the glass",
              "reward": "lesson",
              "result": "The bride hears her own voice shaking, then steadying."
            },
            {
              "label": "Read the guest book",
              "reward": "permit",
              "result": "Every guest remembers a different promise."
            }
          ]
        },
        {
          "title": "An Hour Unclaimed",
          "text": "The bride returns the last minute. Sand can give it to someone still waiting outside.",
          "choices": [
            {
              "label": "Give it to the musician",
              "reward": "rally",
              "result": "He finally lands the note that escaped him at the wedding."
            },
            {
              "label": "Give it to the doorman",
              "reward": "lantern",
              "result": "He spends sixty seconds watching his daughter dance."
            }
          ]
        }
      ]
    }
  ]
};
