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
          "text": "Roar IX spots a mouse on the royal pillow. His emergency licence only covers bears.",
          "choices": [
            {
              "label": "Call it a small bear",
              "reward": "permit",
              "result": "The palace accountant enters one exceptionally short bear in the ledger."
            },
            {
              "label": "Whisper a warning",
              "reward": "drill",
              "result": "The mouse whispers back. It is looking for a missing tooth."
            }
          ]
        },
        {
          "title": "The Royal Exchange",
          "text": "A child claims the mouse owes her a penny. Roar finds a tiny purse sewn into the pillow.",
          "choices": [
            {
              "label": "Pay the child",
              "reward": "supper",
              "result": "She buys a bun and shares it with the exhausted mouse."
            },
            {
              "label": "Hire the mouse",
              "reward": "rally",
              "result": "The palace gains a night guard small enough to patrol the keyholes."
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
          "text": "Dawn's opponent challenges her to a duel at sunrise. The town has two official sunrises.",
          "choices": [
            {
              "label": "Trust the east tower",
              "reward": "lantern",
              "result": "The first ray catches a second sword hidden in the grass."
            },
            {
              "label": "Wait for the market bell",
              "reward": "supper",
              "result": "Both duellists finish breakfast. Neither remembers the original insult."
            }
          ]
        },
        {
          "title": "Seconds Out",
          "text": "The seconds insist on fighting in their employers' places. Dawn recognises her old instructor.",
          "choices": [
            {
              "label": "Offer wooden blades",
              "reward": "drill",
              "result": "The instructor teaches a perfect parry and bows out undefeated."
            },
            {
              "label": "Declare a public lesson",
              "reward": "rally",
              "result": "Children line the fence practising footwork with sticks."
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
          "text": "Grin finds a royal joke so accurate it has been classified as a state secret.",
          "choices": [
            {
              "label": "Perform it in mime",
              "reward": "lesson",
              "result": "The ministers recognise themselves by their hats."
            },
            {
              "label": "Submit a blank page",
              "reward": "permit",
              "result": "The censor stamps it twice and laughs in spite of himself."
            }
          ]
        },
        {
          "title": "The Last Audience",
          "text": "The king summons Grin for a private performance. A dozen ears press against the door.",
          "choices": [
            {
              "label": "Open the door",
              "reward": "rally",
              "result": "The king laughs first. His ministers take careful notes on when to join."
            },
            {
              "label": "Tell the joke to a mirror",
              "reward": "lantern",
              "result": "The king sees the punchline in his own face."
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
          "text": "Fang loses a burglar's trail in a perfume shop. One bottle smells like an empty room.",
          "choices": [
            {
              "label": "Uncork the bottle",
              "reward": "lantern",
              "result": "Every scent vanishes except a trace of wet wool."
            },
            {
              "label": "Question the perfumer",
              "reward": "drill",
              "result": "She admits selling invisibility for noses at half price."
            }
          ]
        },
        {
          "title": "A Clean Getaway",
          "text": "The burglar turns out to be a sheep retrieving its own fleece. Fang needs a closing statement.",
          "choices": [
            {
              "label": "Return the wool",
              "reward": "supper",
              "result": "The sheep sleeps warmly and the shepherd learns to ask first."
            },
            {
              "label": "Charge the bottle",
              "reward": "permit",
              "result": "The court locks the scent away in a tightly sealed evidence jar."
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
          "text": "Judge Bench finds his chair on trial for collapsing during a verdict. The stool is a witness.",
          "choices": [
            {
              "label": "Hear the stool",
              "reward": "drill",
              "result": "It describes a long history of unpaid overtime."
            },
            {
              "label": "Examine the floor",
              "reward": "lantern",
              "result": "Four deep dents reveal where the judge keeps his law books."
            }
          ]
        },
        {
          "title": "A Seat of Justice",
          "text": "The carpenter proposes a settlement. Bench can order repairs or try a standing court.",
          "choices": [
            {
              "label": "Order community repairs",
              "reward": "lesson",
              "result": "Every defendant contributes a nail. The chair survives its first appeal."
            },
            {
              "label": "Hold court on foot",
              "reward": "rally",
              "result": "Hearings become shorter than anyone thought legally possible."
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
          "text": "Pip announces a royal arrival. The carriage is three counties away and the crowd is already cheering.",
          "choices": [
            {
              "label": "Lead a rehearsal",
              "reward": "rally",
              "result": "The townsfolk perfect a wave that travels from gate to palace."
            },
            {
              "label": "Serve the waiting crowd",
              "reward": "supper",
              "result": "The pie sellers declare the delay a national holiday."
            }
          ]
        },
        {
          "title": "The Empty Carriage",
          "text": "A carriage finally arrives carrying a note. The queen has walked in through the kitchen.",
          "choices": [
            {
              "label": "Play for the coachman",
              "reward": "drill",
              "result": "He stands a little taller and asks for a tune his mother knew."
            },
            {
              "label": "Escort the queen quietly",
              "reward": "permit",
              "result": "She signs Pip's pardon with a floury thumb."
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
          "text": "Lily's empty funeral chair is occupied by a woman attending her own service.",
          "choices": [
            {
              "label": "Check the guest list",
              "reward": "permit",
              "result": "A smudge has joined two names into one unfortunate announcement."
            },
            {
              "label": "Offer her tea",
              "reward": "supper",
              "result": "She sits through a lovely speech and asks for a copy."
            }
          ]
        },
        {
          "title": "A Living Eulogy",
          "text": "The embarrassed mourners want their flowers back. Lily has a room full of unsaid kindness.",
          "choices": [
            {
              "label": "Invite everyone to speak",
              "reward": "rally",
              "result": "The guest of honour hears fifty reasons to stay in town."
            },
            {
              "label": "Carry the flowers to the hospital",
              "reward": "lantern",
              "result": "Every bedside receives a bloom and a handwritten compliment."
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
          "text": "Wisp's first haunting is delayed by a locked door. He refuses to pass through without knocking.",
          "choices": [
            {
              "label": "Knock in code",
              "reward": "drill",
              "result": "A faint knock answers from inside the lock."
            },
            {
              "label": "Borrow a key",
              "reward": "permit",
              "result": "The key turns itself and signs a visitor book."
            }
          ]
        },
        {
          "title": "The House Guest",
          "text": "The house is afraid of ghosts. Wisp suggests a trial stay in the attic.",
          "choices": [
            {
              "label": "Install a night light",
              "reward": "lantern",
              "result": "The house stops creaking. Wisp finally gets a good day's sleep."
            },
            {
              "label": "Bake a welcome pie",
              "reward": "supper",
              "result": "Steam drifts through Wisp in the shape of a grateful smile."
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
          "text": "Giles arrives at the joust without a horse. The rules require four legs on the starting line.",
          "choices": [
            {
              "label": "Borrow a partner",
              "reward": "rally",
              "result": "Two knights tie their belts together and practise a cautious trot."
            },
            {
              "label": "Enter a wooden chair",
              "reward": "lesson",
              "result": "The judges count twice. All four legs are present."
            }
          ]
        },
        {
          "title": "The Final Tilt",
          "text": "The champion offers Giles his spare horse in exchange for a deliberate loss.",
          "choices": [
            {
              "label": "Race on foot",
              "reward": "drill",
              "result": "Giles crosses the line while the champion is still adjusting his saddle."
            },
            {
              "label": "Demand a fair mount",
              "reward": "permit",
              "result": "The stable lends him a donkey with an impressive record of refusing bribes."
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
          "text": "Cora's contract demands an encore after every song, including the encore. The audience needs sleep.",
          "choices": [
            {
              "label": "Play a lullaby",
              "reward": "supper",
              "result": "The entire front row falls asleep holding its applause."
            },
            {
              "label": "Read the contract backwards",
              "reward": "lesson",
              "result": "A small clause appears between the notes of the last bar."
            }
          ]
        },
        {
          "title": "The Silent Chord",
          "text": "A demon auditor arrives to count the final note. Cora asks the audience for one last favour.",
          "choices": [
            {
              "label": "Hold a minute of silence",
              "reward": "lantern",
              "result": "The auditor records a perfectly performed rest and closes the book."
            },
            {
              "label": "Sing the ending together",
              "reward": "rally",
              "result": "The contract splits across a hundred voices. Each owes less than a whisper."
            }
          ]
        }
      ]
    }
  ]
};
