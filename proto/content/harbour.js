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
          "text": "Nell planned to dock by the fish market. Her ferry is sitting on the fish stall instead.",
          "choices": [
            {
              "label": "Dig a channel",
              "reward": "lesson",
              "result": "Fish swim past the cabbage stall. Nell sells them tickets."
            },
            {
              "label": "Put wheels on the ferry",
              "reward": "drill",
              "result": "Six cheese carts lend their wheels. Nell steers around the fruit stalls."
            }
          ]
        },
        {
          "title": "The First Crossing",
          "text": "Nell’s first passengers are off to a wedding. If the cake goes aboard, all the guests will have to swim.",
          "choices": [
            {
              "label": "Take the guests",
              "reward": "rally",
              "result": "A catapult delivers the cake. The bride catches the top tier."
            },
            {
              "label": "Take the cake",
              "reward": "supper",
              "result": "The guests swim across. Nobody gets a second slice until they’re dry."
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
          "text": "Red hauls up the anchor. Up comes the courthouse floor, judge and all.",
          "choices": [
            {
              "label": "Cut the chain",
              "reward": "drill",
              "result": "The courthouse drifts out to sea. The judge declares a recess."
            },
            {
              "label": "Tow the bench",
              "reward": "lesson",
              "result": "The judge settles three cases on the way to the docks."
            }
          ]
        },
        {
          "title": "Admiralty Court",
          "text": "A sailor wants to keep the courthouse he found afloat. Red saw how it got there.",
          "choices": [
            {
              "label": "Back the sailor",
              "reward": "permit",
              "result": "The sailor gets a floating courthouse. His first case is a parking fine."
            },
            {
              "label": "Demand a hearing at low tide",
              "reward": "lantern",
              "result": "The water drops. Under the steps is a rudder. The court was a ship all along."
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
          "text": "Tom catches a trout with a fishing licence signed by the mayor. At noon the licence runs out.",
          "choices": [
            {
              "label": "Keep it in a bucket",
              "reward": "supper",
              "result": "The trout dictates a complaint. Tom writes until the bucket leaks."
            },
            {
              "label": "Let it swim upstream",
              "reward": "lantern",
              "result": "Tom follows the silver wake to a sunken ballot box."
            }
          ]
        },
        {
          "title": "A School of Voters",
          "text": "The trout have come to vote. Tom can translate one proposal before the fishers cast their nets.",
          "choices": [
            {
              "label": "Ban hooks on polling day",
              "reward": "drill",
              "result": "The ban passes. Tom spends election day catching butterflies."
            },
            {
              "label": "Elect the trout",
              "reward": "permit",
              "result": "The new mayor signs a law with one flick of her tail."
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
          "text": "Finn promised the same sea breeze to the laundry and the mill. The sheets are wet and the mill has stopped.",
          "choices": [
            {
              "label": "Blow it through the laundry",
              "reward": "lesson",
              "result": "Sheets fly off the line. A mill blade catches the biggest one."
            },
            {
              "label": "Send it to the mill",
              "reward": "rally",
              "result": "The mill spins so fast its backdraft dries the washing too."
            }
          ]
        },
        {
          "title": "The Wind Collector",
          "text": "There’s a little wind left after the delivery. Finn catches the scent of salt from his village.",
          "choices": [
            {
              "label": "Return it to the shore",
              "reward": "lantern",
              "result": "A fishing boat catches the gust and sails safely through the fog."
            },
            {
              "label": "Bottle it for winter",
              "reward": "supper",
              "result": "In January Finn opens the bottle. The kitchen smells of summer."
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
          "text": "The new map shows open water where Brine lives. Somehow the mail still arrives every Tuesday.",
          "choices": [
            {
              "label": "Follow the post boat",
              "reward": "lantern",
              "result": "The boat stops in open water. Brine hears his own doorbell."
            },
            {
              "label": "Read the old charts",
              "reward": "drill",
              "result": "On every chart the island sits a mile farther west."
            }
          ]
        },
        {
          "title": "The Moving Address",
          "text": "Brine finally sees why his house keeps moving. He built it on a whale, and the rent is due.",
          "choices": [
            {
              "label": "Rent the garden to barnacles",
              "reward": "permit",
              "result": "The barnacles pay in advance. The whale gets a back scratch."
            },
            {
              "label": "Move the cottage ashore",
              "reward": "lesson",
              "result": "The whale waves goodbye. Brine’s chimney finally stands straight."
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
          "text": "Lumen’s lighthouse points at a farm. The cows think it’s morning and follow the light into town.",
          "choices": [
            {
              "label": "Cover the lens",
              "reward": "supper",
              "result": "The cows settle down on the opera steps. The town goes back to bed."
            },
            {
              "label": "Turn the tower",
              "reward": "lesson",
              "result": "The beam swings seaward. A lost milk cart follows it home."
            }
          ]
        },
        {
          "title": "Milk Fleet",
          "text": "The dairy likes the midnight milk run. Can Lumen guide the cows without waking the whole town?",
          "choices": [
            {
              "label": "Fit a red signal",
              "reward": "lantern",
              "result": "The cows halt at red. The harbourmaster takes notes."
            },
            {
              "label": "Light the opera door",
              "reward": "rally",
              "result": "The cows sing outside the opera. By morning every seat is sold."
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
          "text": "Pouch has a letter for whoever found a missing boot. He looks down. It fits perfectly.",
          "choices": [
            {
              "label": "Admit the discovery",
              "reward": "drill",
              "result": "Pouch opens the letter. Inside is a map to the cobbler’s, drawn on a sock."
            },
            {
              "label": "Trace the muddy prints",
              "reward": "lantern",
              "result": "Both trails end at the same cobbler’s door."
            }
          ]
        },
        {
          "title": "Matching Pair",
          "text": "The owner wants the boot back for tonight’s dance. The cobbler can make Pouch a replacement, for a price.",
          "choices": [
            {
              "label": "Arrange the dance",
              "reward": "rally",
              "result": "The owner gets the boot back. Pouch dances in his socks."
            },
            {
              "label": "Pay the repair bill",
              "reward": "permit",
              "result": "The cobbler fits Pouch with a matching pair for the first time in years."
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
          "text": "The gate swings one way. To get through, Pincers would have to break his oath and walk backwards.",
          "choices": [
            {
              "label": "Rotate the turnstile",
              "reward": "lesson",
              "result": "Pincers passes. Half the queue swings out over the canal."
            },
            {
              "label": "File a sideways exemption",
              "reward": "permit",
              "result": "The clerk stamps a special permit sideways."
            }
          ]
        },
        {
          "title": "The Narrow Parade",
          "text": "Now Pincers has to take the guild flag down an alley. There’s room for one crab, but no flag.",
          "choices": [
            {
              "label": "Fold the banner",
              "reward": "drill",
              "result": "Only the words “PAY US” show. The crowd cheers."
            },
            {
              "label": "March up the wall",
              "reward": "rally",
              "result": "The flag clears the rooftops. Twelve young crabs follow it up the wall."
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
          "text": "Viola comes to collect a bounty for catching a pirate. The wanted poster shows her own face.",
          "choices": [
            {
              "label": "Read the fine print",
              "reward": "permit",
              "result": "The bounty doubles if the pirate comes quietly. Viola puts her hands up."
            },
            {
              "label": "Stage a chase",
              "reward": "lesson",
              "result": "Viola hires actors to chase her twice around the pier. Then they break for tea."
            }
          ]
        },
        {
          "title": "The Prize Purse",
          "text": "The treasury pays Viola in fake silver. She recognises the handiwork of an old friend.",
          "choices": [
            {
              "label": "Return it to the mint",
              "reward": "drill",
              "result": "The apprentice spots her mistake. She’d engraved the king backwards."
            },
            {
              "label": "Pay the actors",
              "reward": "supper",
              "result": "The theatre finally has convincing stage money. Viola gets a front seat."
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
          "text": "The surveyors think Fen is a rare shrub. One more fence post and Fen won’t be able to leave.",
          "choices": [
            {
              "label": "Distract the surveyors",
              "reward": "rally",
              "result": "Fen slips away. The fence now protects a single twig."
            },
            {
              "label": "Ask for a second opinion",
              "reward": "lantern",
              "result": "A botanist declares Fen a walking hedge and orders a gate."
            }
          ]
        },
        {
          "title": "The Hedge Treaty",
          "text": "The village wants a hedge that can keep goats out of the cabbages. Everyone looks at Fen.",
          "choices": [
            {
              "label": "Plant thorn cuttings",
              "reward": "drill",
              "result": "The goats sniff one thorn and go back to eating grass."
            },
            {
              "label": "Hire the goats",
              "reward": "supper",
              "result": "The goats trim the hedge for a daily wage of cabbage leaves."
            }
          ]
        }
      ]
    }
  ]
};
