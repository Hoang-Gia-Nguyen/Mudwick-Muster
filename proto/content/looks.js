// What each foe skill looks like on the field: "flight prop hit colour". foefx.js draws all four in code.
//   flight  how it gets there: throw, roll, dash, under (through the ground), beam, or none
//   prop    the thing itself, taken from the creature's joke
//   hit     what it does to whoever it lands on
// Only the picture lives here. Rules are in tricks.js.
export const LOOKS={
  // The bridge, the marsh and the town
  brawler:"dash glove stamp red",slinger:"throw pebble rain stone",clerk:"throw ticket stamp paper",netter:"throw rope net sand",brute:"dash mud splat mud",
  toad:"throw pot splat green",mimic:"throw crumb bite wood",piglet:"dash mud cloud pink",
  // Crypt of Mild Regret
  bat:"dash fang drain violet",memo:"throw paper rain paper",skeleton:"none sign rise bone",drowned:"roll drop wave blue",gargoyle:"none leaf dome stone",
  // The Printing House
  typo:"throw letter orbit ink",extra:"dash paper burst red",redpen:"throw pen claw red",knight:"dash letter stamp ink",columnist:"beam eye shout violet",
  // Marsh
  reedSnail:"none note orbit green",lilyShark:"under leaf bite blue",bogMosquito:"dash straw drain red",cattailCrab:"throw shell bite sand",willowImp:"throw tear rain blue",
  peatBoar:"roll flame cloud fire",pondSquid:"throw yarn wrap pink",mossLeech:"roll leaf drain green",mudOtter:"roll heart wrap mud",bellFrog:"none clock rise green",
  sproutTurtle:"none carrot rise orange",duckKnight:"dash feather shout yellow",rotMushroom:"none mushroom cloud mud",eelWitch:"throw letter shock violet",stiltHeron:"dash feather claw blue",
  shellHermit:"none shell dome sand",fenWasp:"throw paper claw yellow",thornRat:"dash heart claw pink",
  // Coast
  saltScorpion:"throw crumb rain paper",pearlOyster:"beam pearl glint paper",coralWolf:"none note shout blue",shipwreckGhost:"roll anchor wrap ghost",barnacleBear:"throw coin drain sand",
  lanternFish:"beam bulb glint yellow",ropeSnake:"throw rope wrap sand",anchorOgre:"throw anchor stamp steel",tideHorse:"roll bubble wave blue",bottleGenie:"none star orbit violet",
  pirateGull:"dash chip drain yellow",sandFlea:"dash spring burst sand",clamMonk:"none pearl rise ghost",foamSprite:"none bubble orbit ghost",brineLobster:"dash shell claw red",
  sailBat:"roll leaf gust blue",pufferKnight:"none bubble shout yellow",driftwoodElk:"roll log stamp wood",
  // Graves
  candleSkull:"throw flame burst fire",tombSpider:"throw yarn net bone",dustRabbit:"roll crumb cloud sand",boneDog:"dash bone burst bone",urnGhost:"throw pot cloud violet",
  mourningMoth:"none tear cloud ghost",shroudOwl:"throw blanket wrap violet",shovelMole:"under pebble crack mud",bellWraith:"none bell shout ghost",marbleLion:"none pebble shout stone",
  graveRaven:"dash ring drain ink",coffinBeetle:"none sign dome wood",cursedDoll:"throw needle rain violet",waxMonk:"throw flame splat fire",vampireCat:"dash fang claw red",
  skullCentipede:"roll shoe rain bone",ghostHound:"dash bone bite ghost",garnetSerpent:"throw ticket orbit red",
  // Archive
  bookWyrm:"dash book bite wood",quillHedgehog:"throw needle burst ink",scrollMummy:"roll paper wrap sand",inkSquid:"throw drop splat ink",bookmarkFox:"dash ticket gust orange",
  parchmentFalcon:"throw plane claw paper",atlasTortoise:"roll book crack green",inkwellGoblin:"throw pot rain ink",penNibWasp:"dash pen drain ink",paperTiger:"none paper shout orange",
  waxSealSlime:"throw envelope stamp red",dictionaryMimic:"throw book orbit ink",origamiDragon:"none plane rise paper",letterBat:"dash envelope burst paper",eraserMouse:"roll crumb gust pink",
  stampRhino:"dash sign stamp red",compassCrab:"none clock gust steel",paperclipMantis:"throw clip net steel",
  // Machines
  gearSpider:"roll gear bite steel",boilerPig:"none drop cloud ghost",brassOwl:"beam clock glint orange",copperSnake:"roll bulb shock orange",clockKnight:"none clock dome steel",
  springHare:"dash spring stamp steel",drillMole:"under gear crack steel",steamBull:"dash flame gust ghost",magnetSlime:"none magnet wrap red",pistonBoxer:"dash glove burst steel",
  furnaceLizard:"roll flame wave fire",cogBeetle:"none gear rise orange",tinSoldier:"none star rise red",screwShark:"under screw claw steel",lampGhost:"none bulb burst ghost",
  ironRam:"dash horn stamp steel",sootGremlin:"dash screw drain ink",turbineFalcon:"none feather gust steel"
};
