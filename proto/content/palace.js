export default {
  "name": "Palace Guard",
  "members": [
    {
      "id": "roar",
      "name": "Roar IX",
      "cls": "Brandisher",
      "role": "Tank",
      "hp": 116,
      "power": 10,
      "speed": 7,
      "status": "weaken",
      "skill": "shieldup",
      "ult": "pleasedont",
      "attack": "Lion Crest",
      "talent": "Heraldry",
      "bio": "A palace lion whose roar is licensed for emergencies only.",
      "events": [
        {
          "title": "A Quiet Emergency",
          "text": "Roar finds a mouse on the royal pillow. His orders only say what to do about bears.",
          "choices": [
            {
              "label": "Call it a small bear",
              "reward": "permit",
              "result": "Roar files a bear report. He lists the weight in crumbs."
            },
            {
              "label": "Whisper a warning",
              "reward": "drill",
              "result": "The mouse tiptoes off the pillow. The king sleeps on."
            }
          ]
        },
        {
          "title": "The Royal Exchange",
          "text": "A girl says the mouse owes her a penny. Roar finds a tiny purse stitched inside the pillowcase.",
          "choices": [
            {
              "label": "Pay the child",
              "reward": "supper",
              "result": "The girl tucks the penny away. The mouse keeps the purse."
            },
            {
              "label": "Hire the mouse",
              "reward": "rally",
              "result": "The mouse earns its first penny guarding the royal cheese."
            }
          ]
        }
      ]
    },
    {
      "id": "dawn",
      "name": "Dawn Vale",
      "cls": "Brandisher",
      "role": "Damage",
      "hp": 98,
      "power": 12,
      "speed": 9,
      "status": "mark",
      "skill": "claim",
      "ult": "dragon",
      "attack": "First Light",
      "talent": "Duelling",
      "bio": "She wins duels before breakfast to leave the afternoons free.",
      "events": [
        {
          "title": "At First Light",
          "text": "Dawn agrees to duel at sunrise. The tower and the market disagree on when that is.",
          "choices": [
            {
              "label": "Trust the east tower",
              "reward": "lantern",
              "result": "Dawn arrives before her opponent. Her old teacher is already there."
            },
            {
              "label": "Wait for the market bell",
              "reward": "supper",
              "result": "The crowd brings breakfast and stays for the duel."
            }
          ]
        },
        {
          "title": "Seconds Out",
          "text": "The witnesses want to fight in place of the duellists. One of them taught Dawn how to hold a sword.",
          "choices": [
            {
              "label": "Offer wooden blades",
              "reward": "drill",
              "result": "The first blow showers the crowd with wood chips. Nobody bleeds."
            },
            {
              "label": "Declare a public lesson",
              "reward": "rally",
              "result": "By noon half the square knows how to parry."
            }
          ]
        }
      ]
    },
    {
      "id": "grin",
      "name": "Grin",
      "cls": "Skulker",
      "role": "Control",
      "hp": 73,
      "power": 11,
      "speed": 13,
      "status": "dazzle",
      "skill": "duck",
      "ult": "personhood",
      "attack": "Last Laugh",
      "talent": "Ventriloquism",
      "bio": "The only jester ever fined for telling the truth too quietly.",
      "events": [
        {
          "title": "The Honest Fool",
          "text": "Grin writes a joke about the palace. It’s so close to the truth the court declares it a state secret.",
          "choices": [
            {
              "label": "Perform it in mime",
              "reward": "lesson",
              "result": "The ministers laugh until Grin copies the way they laugh."
            },
            {
              "label": "Submit a blank page",
              "reward": "permit",
              "result": "The king holds it up to the light and asks for a private reading."
            }
          ]
        },
        {
          "title": "The Last Audience",
          "text": "The king wants to hear the joke alone. Six courtiers have their ears pressed to the door.",
          "choices": [
            {
              "label": "Open the door",
              "reward": "rally",
              "result": "Six courtiers land in a heap. The king applauds the opening act."
            },
            {
              "label": "Tell the joke to a mirror",
              "reward": "lantern",
              "result": "Grin watches the king try very hard not to laugh."
            }
          ]
        }
      ]
    },
    {
      "id": "fang",
      "name": "Marshal Fang",
      "cls": "Galloper",
      "role": "Tank",
      "hp": 100,
      "power": 10,
      "speed": 10,
      "status": "silence",
      "skill": "shieldup",
      "ult": "ballad",
      "attack": "Night Patrol",
      "talent": "Tracking",
      "bio": "His nose solves cases. His paperwork opens new ones.",
      "events": [
        {
          "title": "The Missing Scent",
          "text": "Fang tracks a burglar into a perfume shop. The trail ends at a bottle with no scent at all.",
          "choices": [
            {
              "label": "Uncork the bottle",
              "reward": "lantern",
              "result": "The scent of wet wool fills the shop."
            },
            {
              "label": "Question the perfumer",
              "reward": "drill",
              "result": "The perfumer points to a trail of hoofprints behind the counter."
            }
          ]
        },
        {
          "title": "A Clean Getaway",
          "text": "The burglar is a sheep trying to get its own fleece back. Fang still has to file a report.",
          "choices": [
            {
              "label": "Return the wool",
              "reward": "supper",
              "result": "The sheep leaves in a coat that fits perfectly."
            },
            {
              "label": "Charge the bottle",
              "reward": "permit",
              "result": "The bottle says nothing in its defence. Fang seals the case."
            }
          ]
        }
      ]
    },
    {
      "id": "bench",
      "name": "Judge Bench",
      "cls": "Flailer",
      "role": "Control",
      "hp": 93,
      "power": 12,
      "speed": 8,
      "status": "silence",
      "skill": "duck",
      "ult": "pleasedont",
      "attack": "Order Please",
      "talent": "Arbitration",
      "bio": "He sentences people to community service and often joins them.",
      "events": [
        {
          "title": "Contempt of Chair",
          "text": "Judge Bench’s chair collapsed during a verdict. Now the chair is on trial and a stool saw everything.",
          "choices": [
            {
              "label": "Hear the stool",
              "reward": "drill",
              "result": "The stool blames a loose leg. The chair demands a carpenter."
            },
            {
              "label": "Examine the floor",
              "reward": "lantern",
              "result": "A missing screw turns up beneath the judge’s shoe."
            }
          ]
        },
        {
          "title": "A Seat of Justice",
          "text": "The carpenter offers to fix the chair. Bench is beginning to see the appeal of standing up.",
          "choices": [
            {
              "label": "Order community repairs",
              "reward": "lesson",
              "result": "The whole neighbourhood helps. Even the witness gets a polish."
            },
            {
              "label": "Hold court on foot",
              "reward": "rally",
              "result": "Every hearing finishes before anyone’s knees give out."
            }
          ]
        }
      ]
    },
    {
      "id": "brass",
      "name": "Pip Brass",
      "cls": "Plinker",
      "role": "Support",
      "hp": 75,
      "power": 10,
      "speed": 12,
      "status": "dazzle",
      "skill": "chorus",
      "ult": "panic",
      "attack": "Bugle Call",
      "talent": "Fanfare",
      "bio": "He once announced a royal arrival three years early.",
      "events": [
        {
          "title": "Premature Fanfare",
          "text": "Pip announces the queen and the crowd cheers. Her carriage is still three counties away.",
          "choices": [
            {
              "label": "Lead a rehearsal",
              "reward": "rally",
              "result": "By the third rehearsal the town can cheer in perfect unison."
            },
            {
              "label": "Serve the waiting crowd",
              "reward": "supper",
              "result": "Pip hands out soup. The crowd starts cheering for the cook."
            }
          ]
        },
        {
          "title": "The Empty Carriage",
          "text": "The carriage pulls up empty. A note says the queen walked in through the kitchen.",
          "choices": [
            {
              "label": "Play for the coachman",
              "reward": "drill",
              "result": "The coachman bows. It’s the first fanfare he’s ever had."
            },
            {
              "label": "Escort the queen quietly",
              "reward": "permit",
              "result": "The queen slips upstairs with a warm pie and a grateful smile."
            }
          ]
        }
      ]
    },
    {
      "id": "lily",
      "name": "Lily Mourne",
      "cls": "Poker",
      "role": "Debuff",
      "hp": 87,
      "power": 11,
      "speed": 10,
      "status": "silence",
      "skill": "mimic",
      "ult": "dragon",
      "attack": "White Lily",
      "talent": "Last rites",
      "bio": "She keeps an empty seat for late arrivals at every funeral.",
      "events": [
        {
          "title": "Reserved Seating",
          "text": "A woman takes the last seat at Lily’s funeral parlour. Her name is on the coffin.",
          "choices": [
            {
              "label": "Check the guest list",
              "reward": "permit",
              "result": "She’s listed twice, once as a guest and once as the deceased."
            },
            {
              "label": "Offer her tea",
              "reward": "supper",
              "result": "She takes a second cup and asks who picked the flowers."
            }
          ]
        },
        {
          "title": "A Living Eulogy",
          "text": "The guest of honour is alive. The mourners want their flowers back, but nobody has read the tributes yet.",
          "choices": [
            {
              "label": "Invite everyone to speak",
              "reward": "rally",
              "result": "She gets to hear every kind word her friends had saved for the funeral."
            },
            {
              "label": "Carry the flowers to the hospital",
              "reward": "lantern",
              "result": "The patients wake to fresh flowers beside their beds."
            }
          ]
        }
      ]
    },
    {
      "id": "wisp",
      "name": "Wisp",
      "cls": "Skulker",
      "role": "Hybrid",
      "hp": 70,
      "power": 12,
      "speed": 14,
      "status": "slow",
      "skill": "mimic",
      "ult": "pleasedont",
      "attack": "Cold Spot",
      "talent": "Haunting",
      "bio": "A ghost who finds walking through walls terribly rude.",
      "events": [
        {
          "title": "Permission to Haunt",
          "text": "Wisp arrives for his first haunting. He could walk through the locked door, but that would be rude.",
          "choices": [
            {
              "label": "Knock in code",
              "reward": "drill",
              "result": "The door knocks back. It’s even more nervous than Wisp."
            },
            {
              "label": "Borrow a key",
              "reward": "permit",
              "result": "The lock clicks open and the whole house shivers."
            }
          ]
        },
        {
          "title": "The House Guest",
          "text": "It’s the house itself that’s frightened of ghosts. Wisp offers to stay in the attic for one night.",
          "choices": [
            {
              "label": "Install a night light",
              "reward": "lantern",
              "result": "The house sleeps with one window glowing softly."
            },
            {
              "label": "Bake a welcome pie",
              "reward": "supper",
              "result": "The smell of pie settles the creaking floorboards."
            }
          ]
        }
      ]
    },
    {
      "id": "lance",
      "name": "Giles Lance",
      "cls": "Galloper",
      "role": "Damage",
      "hp": 91,
      "power": 13,
      "speed": 9,
      "status": "slow",
      "skill": "claim",
      "ult": "pebbles",
      "attack": "Gilt Charge",
      "talent": "Jousting",
      "bio": "He sold his horse to buy armour. He runs very fast.",
      "events": [
        {
          "title": "A Knight on Foot",
          "text": "Giles forgot his horse. The tournament rules only say he needs four legs at the starting line.",
          "choices": [
            {
              "label": "Borrow a partner",
              "reward": "rally",
              "result": "Two knights stand together. The judges count four legs twice."
            },
            {
              "label": "Enter a wooden chair",
              "reward": "lesson",
              "result": "The chair passes inspection. Giles has to carry it to the start."
            }
          ]
        },
        {
          "title": "The Final Tilt",
          "text": "The champion will lend Giles a horse on one condition. Giles has to lose on purpose.",
          "choices": [
            {
              "label": "Race on foot",
              "reward": "drill",
              "result": "Giles loses by a nose. The horse offers him a lift home."
            },
            {
              "label": "Demand a fair mount",
              "reward": "permit",
              "result": "The judge draws lots for horses. The champion gets a pony."
            }
          ]
        }
      ]
    },
    {
      "id": "chord",
      "name": "Cora Chord",
      "cls": "Muddler",
      "role": "Support",
      "hp": 75,
      "power": 11,
      "speed": 11,
      "status": "weaken",
      "skill": "chorus",
      "ult": "dragon",
      "attack": "Devil Chord",
      "talent": "Harmony",
      "bio": "Her infernal contract guarantees one encore and a quiet room.",
      "events": [
        {
          "title": "One More Song",
          "text": "Cora has to sing one more song after every song. It’s past midnight and the audience can barely sit up.",
          "choices": [
            {
              "label": "Play a lullaby",
              "reward": "supper",
              "result": "Everyone falls asleep except Cora and the man checking the contract."
            },
            {
              "label": "Read the contract backwards",
              "reward": "lesson",
              "result": "The last clause says the audience can end the show."
            }
          ]
        },
        {
          "title": "The Silent Chord",
          "text": "A demon has come to check how the concert ends. Cora needs the audience’s help to get everyone home.",
          "choices": [
            {
              "label": "Hold a minute of silence",
              "reward": "lantern",
              "result": "The demon hears no encore and signs the release."
            },
            {
              "label": "Sing the ending together",
              "reward": "rally",
              "result": "The last note belongs to the audience. Cora is free to bow and leave."
            }
          ]
        }
      ]
    }
  ]
};
