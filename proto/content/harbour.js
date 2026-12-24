export default {
  "name": "Harbour Crew",
  "members": [
    {
      "id": "nell",
      "name": "Captain Nell",
      "cls": "Brandisher",
      "role": "Tank",
      "hp": 106,
      "power": 9,
      "speed": 9,
      "status": "weaken",
      "skill": "shieldup",
      "ult": "ballad",
      "attack": "Keelhaul",
      "talent": "Tide tables",
      "bio": "She captains a ferry that has left port only twice. Both times by accident.",
      "events": [
        {
          "title": "The Inland Ferry",
          "text": "Nell's ferry is stranded in the market. The tide chart swears this is a harbour.",
          "choices": [
            {
              "label": "Dig a channel",
              "reward": "lesson",
              "result": "Fish now swim between the stalls. The grocers charge them admission."
            },
            {
              "label": "Put wheels on the ferry",
              "reward": "drill",
              "result": "Six cheese carts surrender their axles. Nell learns to steer on cobbles."
            }
          ]
        },
        {
          "title": "The First Crossing",
          "text": "A wedding party needs a crossing before the bells ring. Nell has room for the guests or the cake.",
          "choices": [
            {
              "label": "Take the guests",
              "reward": "rally",
              "result": "The cake arrives by catapult, slightly ahead of the vows."
            },
            {
              "label": "Take the cake",
              "reward": "supper",
              "result": "Everyone swims. The bride calls it her first sensible decision."
            }
          ]
        }
      ]
    },
    {
      "id": "red",
      "name": "Red Barlow",
      "cls": "Flailer",
      "role": "Damage",
      "hp": 97,
      "power": 13,
      "speed": 7,
      "status": "slow",
      "skill": "claim",
      "ult": "pleasedont",
      "attack": "Anchor Drop",
      "talent": "Salvage",
      "bio": "He can lift an anchor with one arm. The other holds his union card.",
      "events": [
        {
          "title": "Chain of Custody",
          "text": "Red pulls up an anchor chained to the courthouse floor. The judge is still sitting.",
          "choices": [
            {
              "label": "Cut the chain",
              "reward": "drill",
              "result": "The court drifts into international waters."
            },
            {
              "label": "Tow the bench",
              "reward": "lesson",
              "result": "The judge hears three cases on the way to the docks."
            }
          ]
        },
        {
          "title": "Admiralty Court",
          "text": "A sailor claims the courthouse as salvage. Red is summoned as the only witness with wet boots.",
          "choices": [
            {
              "label": "Back the sailor",
              "reward": "permit",
              "result": "Mudwick gets its first floating court and the sailor gets a desk."
            },
            {
              "label": "Demand a hearing at low tide",
              "reward": "lantern",
              "result": "A brass plaque surfaces. The courthouse was a ship all along."
            }
          ]
        }
      ]
    },
    {
      "id": "tom",
      "name": "Tom Tackle",
      "cls": "Poker",
      "role": "Control",
      "hp": 81,
      "power": 10,
      "speed": 11,
      "status": "root",
      "skill": "tangle",
      "ult": "pebbles",
      "attack": "Barbed Hook",
      "talent": "Angling",
      "bio": "He fishes for promises. The river is full of them.",
      "events": [
        {
          "title": "The One That Signed",
          "text": "Tom reels in a trout bearing the mayor's signature. Its licence expires at noon.",
          "choices": [
            {
              "label": "Keep it in a bucket",
              "reward": "supper",
              "result": "The trout dictates a formal complaint between mouthfuls of bread."
            },
            {
              "label": "Let it swim upstream",
              "reward": "lantern",
              "result": "A silver wake leads to a submerged ballot box."
            }
          ]
        },
        {
          "title": "A School of Voters",
          "text": "Forty trout demand a polling station. Tom can translate exactly one motion before the nets close.",
          "choices": [
            {
              "label": "Ban hooks on polling day",
              "reward": "drill",
              "result": "The motion passes. Tom takes up butterfly collecting."
            },
            {
              "label": "Elect the trout",
              "reward": "permit",
              "result": "The new mayor signs the first law with a flick of its tail."
            }
          ]
        }
      ]
    },
    {
      "id": "finn",
      "name": "Finn Pearl",
      "cls": "Muddler",
      "role": "Support",
      "hp": 71,
      "power": 10,
      "speed": 11,
      "status": "dazzle",
      "skill": "chorus",
      "ult": "typo",
      "attack": "Pearl Tide",
      "talent": "Shell songs",
      "bio": "She sells the sound of the ocean to people who live beside it.",
      "events": [
        {
          "title": "A Shell on Credit",
          "text": "Finn sold the sea breeze twice. The laundry and the mill both want delivery today.",
          "choices": [
            {
              "label": "Blow it through the laundry",
              "reward": "lesson",
              "result": "Every sheet rises at once. The miller catches one on a sail."
            },
            {
              "label": "Send it to the mill",
              "reward": "rally",
              "result": "The sails spin so hard that the washing dries on the line in seconds."
            }
          ]
        },
        {
          "title": "The Wind Collector",
          "text": "An inspector weighs the breeze and finds an extra gust. Finn whispers that it smells of home.",
          "choices": [
            {
              "label": "Return it to the shore",
              "reward": "lantern",
              "result": "A tiny fishing boat slips through the fog and lands beside Finn."
            },
            {
              "label": "Bottle it for winter",
              "reward": "supper",
              "result": "Each family gets a mouthful of summer with the evening stew."
            }
          ]
        }
      ]
    },
    {
      "id": "brine",
      "name": "Brine",
      "cls": "Plinker",
      "role": "Debuff",
      "hp": 74,
      "power": 11,
      "speed": 12,
      "status": "mark",
      "skill": "duck",
      "ult": "personhood",
      "attack": "Long Lens",
      "talent": "Pilotage",
      "bio": "An otter with charts for every sandbank except the one he lives on.",
      "events": [
        {
          "title": "An island mislaid",
          "text": "Brine's island is missing from the latest map. His house is still receiving mail.",
          "choices": [
            {
              "label": "Follow the post boat",
              "reward": "lantern",
              "result": "The boat vanishes behind a mapmaker's enormous ink stain."
            },
            {
              "label": "Read the old charts",
              "reward": "drill",
              "result": "A pencilled note calls the island a seasonal inconvenience."
            }
          ]
        },
        {
          "title": "The Moving Address",
          "text": "A whale surfaces beneath Brine's cottage. A mortgage clerk steps out onto its back.",
          "choices": [
            {
              "label": "Rent the garden to barnacles",
              "reward": "permit",
              "result": "The rent covers the loan. Brine keeps the whale's Sundays free."
            },
            {
              "label": "Move the cottage ashore",
              "reward": "lesson",
              "result": "The whale visits every spring to borrow the chimney brush."
            }
          ]
        }
      ]
    },
    {
      "id": "lumen",
      "name": "Lumen Grey",
      "cls": "Muddler",
      "role": "Control",
      "hp": 76,
      "power": 12,
      "speed": 9,
      "status": "weaken",
      "skill": "duck",
      "ult": "ballad",
      "attack": "Lamp Flare",
      "talent": "Beacon",
      "bio": "She knows every lighthouse code and three that get you fined.",
      "events": [
        {
          "title": "Light Work",
          "text": "Lumen's beacon shines inland. Sleepless cows have begun following the beam into town.",
          "choices": [
            {
              "label": "Cover the lens",
              "reward": "supper",
              "result": "In the sudden dark the herd settles on the steps of the opera."
            },
            {
              "label": "Turn the tower",
              "reward": "lesson",
              "result": "The beam sweeps the square and reveals a fleet of milk carts."
            }
          ]
        },
        {
          "title": "Milk Fleet",
          "text": "The dairy wants a permanent night route. Lumen has one spare lamp and a roll of red silk.",
          "choices": [
            {
              "label": "Fit a red signal",
              "reward": "lantern",
              "result": "The cows learn starboard before the harbour master does."
            },
            {
              "label": "Light the opera door",
              "reward": "rally",
              "result": "A chorus of lowing sells out opening night."
            }
          ]
        }
      ]
    },
    {
      "id": "pouch",
      "name": "Pouch",
      "cls": "Galloper",
      "role": "Support",
      "hp": 83,
      "power": 9,
      "speed": 13,
      "status": "mark",
      "skill": "chorus",
      "ult": "pebbles",
      "attack": "Express Delivery",
      "talent": "Airmail",
      "bio": "His bill holds six parcels and one formal apology.",
      "events": [
        {
          "title": "Undeliverable",
          "text": "Pouch has a letter addressed to Whoever Found My Other Boot. He is wearing it.",
          "choices": [
            {
              "label": "Admit the discovery",
              "reward": "drill",
              "result": "The letter contains a map drawn on a sock."
            },
            {
              "label": "Trace the muddy prints",
              "reward": "lantern",
              "result": "Two sets of prints meet outside a shoe repair shop."
            }
          ]
        },
        {
          "title": "Matching Pair",
          "text": "A cobbler offers Pouch a second boot. A one-legged sailor offers the original owner a dance.",
          "choices": [
            {
              "label": "Arrange the dance",
              "reward": "rally",
              "result": "The sailor and the cobbler invent a remarkably economical waltz."
            },
            {
              "label": "Pay the repair bill",
              "reward": "permit",
              "result": "Pouch leaves in matched boots for the first time in seven winters."
            }
          ]
        }
      ]
    },
    {
      "id": "pincers",
      "name": "Sir Pincers",
      "cls": "Brandisher",
      "role": "Tank",
      "hp": 115,
      "power": 8,
      "speed": 8,
      "status": "root",
      "skill": "shieldup",
      "ult": "dragon",
      "attack": "Claw Lock",
      "talent": "Side door",
      "bio": "The only guard who can advance sideways without breaking ranks.",
      "events": [
        {
          "title": "Sideways Entrance",
          "text": "Pincers cannot pass the new one-way turnstile without violating his oath never to retreat.",
          "choices": [
            {
              "label": "Rotate the turnstile",
              "reward": "lesson",
              "result": "Half the queue enters the canal. The other half applauds."
            },
            {
              "label": "File a sideways exemption",
              "reward": "permit",
              "result": "The clerk returns a form printed across the long edge."
            }
          ]
        },
        {
          "title": "The Narrow Parade",
          "text": "Pincers must escort the guild banner through an alley exactly one crab wide.",
          "choices": [
            {
              "label": "Fold the banner",
              "reward": "drill",
              "result": "Only the word PAY remains visible. The crowd cheers."
            },
            {
              "label": "March up the wall",
              "reward": "rally",
              "result": "The banner flies straight and a dozen apprentice crabs follow."
            }
          ]
        }
      ]
    },
    {
      "id": "viola",
      "name": "Viola Vane",
      "cls": "Plinker",
      "role": "Damage",
      "hp": 70,
      "power": 14,
      "speed": 10,
      "status": "silence",
      "skill": "mimic",
      "ult": "pebbles",
      "attack": "Blank Receipt",
      "talent": "Smuggling",
      "bio": "She stole a customs cutter and kept the paperwork immaculate.",
      "events": [
        {
          "title": "A Lawful Piracy",
          "text": "Viola boards her own ship to collect a bounty. Both copies of the warrant bear her seal.",
          "choices": [
            {
              "label": "Read the fine print",
              "reward": "permit",
              "result": "The warrant pays double if the prisoner comes quietly."
            },
            {
              "label": "Stage a chase",
              "reward": "lesson",
              "result": "Viola circles the pier until both crews call for tea."
            }
          ]
        },
        {
          "title": "The Prize Purse",
          "text": "The treasury offers a chest of counterfeit silver. Viola spots the mint mark of an old friend.",
          "choices": [
            {
              "label": "Return it to the mint",
              "reward": "drill",
              "result": "The apprentice engraver keeps her job and finally learns left from right."
            },
            {
              "label": "Pay the actors",
              "reward": "supper",
              "result": "The theatre buys a feast with its first convincing stage money."
            }
          ]
        }
      ]
    },
    {
      "id": "fen",
      "name": "Fen Reed",
      "cls": "Skulker",
      "role": "Debuff",
      "hp": 78,
      "power": 12,
      "speed": 12,
      "status": "slow",
      "skill": "tangle",
      "ult": "personhood",
      "attack": "Reed Sting",
      "talent": "Camouflage",
      "bio": "The marsh hired a ranger. Nobody has seen them since.",
      "events": [
        {
          "title": "Rustle in the Reeds",
          "text": "Fen has been mistaken for a protected shrub. Surveyors are building a fence around them.",
          "choices": [
            {
              "label": "Distract the surveyors",
              "reward": "rally",
              "result": "Fen slips away, leaving a thoughtfully labelled twig."
            },
            {
              "label": "Ask for a second opinion",
              "reward": "lantern",
              "result": "A botanist identifies Fen as the last walking hedge in Mudwick."
            }
          ]
        },
        {
          "title": "The Hedge Treaty",
          "text": "A village needs a living boundary between the goat pasture and the cabbage beds. Fen knows a shortcut.",
          "choices": [
            {
              "label": "Plant thorn cuttings",
              "reward": "drill",
              "result": "The goats respect the thorns. The cabbages flourish in peace."
            },
            {
              "label": "Hire the goats",
              "reward": "supper",
              "result": "They trim the hedge for a daily ration of outer leaves."
            }
          ]
        }
      ]
    }
  ]
};
