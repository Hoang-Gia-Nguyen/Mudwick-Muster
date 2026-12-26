// How every hero and foe strikes: "body flight prop hit colour".
//   body    what the fighter's own figure does (acts.js): lunge, leap, spin, blink, charge, swoop, skate, burrow, stomp, flurry, shoot, cast, strum
//   flight, prop, hit, colour   as in looks.js. movefx.js adds the heroes' own props, cuts, slams and flights.
// Three lines for a hero: the basic attack, the skill, the specialty. Only the picture lives here, rules are elsewhere.
const move=text=>text.split("|").map(s=>s.trim());
export const MOVES=Object.fromEntries(Object.entries({
  reginald:"lunge none shield slam steel | stomp none shield dome blue | lunge none shield burst blue",
  griselda:"cast spiral orb orbit green | cast throw duck stamp yellow | cast none duck burst yellow",
  bardolph:"strum volley note burst orange | strum none note orbit yellow | strum none star rise orange",
  chester:"lunge none fang bite wood | leap dash coin bite yellow | stomp none fang claw violet",
  hilda:"leap none flame boom fire | charge dash notice slam red | spin none flame whirl fire",
  wick:"shoot throw pebble stamp stone | shoot throw rope net green | shoot throw pebble meteor stone",
  journeyman:"lunge none sword burst steel | stomp none shield rise steel | lunge none sword thrust steel",
  nell:"lunge none cutlass cut blue | stomp none anchor dome blue | swoop none cutlass cross steel",
  red:"spin none anchor slam steel | leap none anchor crack blue | leap none anchor meteor steel",
  tom:"lunge none hook thrust sand | shoot hookline hook wrap green | shoot hookline hook wave blue",
  finn:"cast roll pearl wave blue | cast none shell rise pink | cast none drop rise blue",
  brine:"shoot arrow spyglass aim orange | shoot beam spyglass orbit yellow | shoot arrow spyglass burst steel",
  lumen:"cast beam lamp glint yellow | cast beam bulb shock orange | cast none lamp cloud ghost",
  pouch:"charge dash envelope burst blue | charge boomerang envelope rise paper | charge dash plane gust paper",
  pincers:"lunge none pincer bite red | skate none pincer crack sand | stomp none pincer dome red",
  viola:"shoot volley ticket claw pink | shoot boomerang ticket drain paper | shoot arrow ticket aim pink",
  fen:"blink none reed flurry green | blink none rope wrap green | blink none leaf gust green",
  flour:"lunge none pin slam sand | cast throw loaf rise sand | cast none loaf orbit orange",
  skillet:"spin none pan slam steel | leap none pan boom fire | spin none pan whirl fire",
  rind:"blink hookline cheese cut yellow | lunge dash paper drain ink | stomp none cheese rise yellow",
  sugar:"cast throw candy splat pink | cast roll candy wrap orange | cast none candy net pink",
  toll:"lunge none horn thrust sand | stomp roll coin drain yellow | lunge none sign stamp red",
  forge:"leap none hammer slam fire | stomp none hammer rise orange | spin none hammer shock fire",
  hem:"lunge none needle thrust pink | cast boomerang yarn rise pink | cast none yarn dome violet",
  paws:"blink none knife cross red | blink none knife drain violet | blink none knife glint pink",
  bloom:"shoot throw rose sprout pink | cast none rose rise green | cast none thorn flurry green",
  shard:"lunge none crystal burst blue | stomp none crystal dome violet | stomp none crystal glint blue",
  quill:"cast arrow quill splat red | stomp throw quill shout red | cast volley quill claw ink",
  page:"lunge none book slam wood | cast throw book gust violet | leap none book stamp red",
  orrin:"cast none star meteor blue | cast none star crack violet | cast none star rain fire",
  marrow:"blink none bone flurry bone | cast roll paper wrap ghost | cast none bone rise ghost",
  fizz:"shoot throw bottle boom green | shoot throw bottle cloud violet | cast throw bottle splat orange",
  rune:"cast spiral ball shock violet | cast none ball orbit violet | cast none eye shout violet",
  scale:"lunge none caliper bite steel | shoot beam caliper aim green | cast none caliper glint green",
  mask:"blink none lancet thrust red | cast throw lancet rise green | cast none lancet glint ghost",
  cog:"spin none gear whirl orange | leap none gear slam steel | stomp none gear rise orange",
  sand:"cast boomerang hourglass gust sand | cast none hourglass orbit sand | cast none hourglass stamp sand",
  briar:"cast under thorn sprout green | cast under thorn crack green | cast none thorn wrap green",
  burrow:"burrow under axe crack sand | burrow under axe cut mud | burrow none axe whirl mud",
  cap:"cast throw mushroom cloud red | cast none mushroom orbit violet | cast none mushroom burst green",
  honey:"shoot volley hive rain yellow | cast none hive rise yellow | shoot volley hive orbit orange",
  hop:"leap none crown stamp green | leap none crown wave blue | leap none crown burst yellow",
  wing:"swoop dash feather claw orange | swoop none feather meteor yellow | swoop none feather gust steel",
  snow:"cast volley flake freeze blue | skate none flake orbit ghost | cast none flake burst blue",
  jack:"spin none pumpkin whirl orange | stomp none pumpkin shout fire | leap none pumpkin boom orange",
  zen:"lunge none bamboo thrust green | cast none bamboo rise ghost | cast none bamboo orbit green",
  cliff:"charge none pick thrust steel | swoop hookline pick slam sand | leap none pick crack stone",
  roar:"lunge none paw claw yellow | stomp none paw shout orange | stomp none paw boom yellow",
  dawn:"lunge none sword cut yellow | leap none sword cross yellow | flurry none sword flurry orange",
  grin:"blink boomerang card cut red | stomp none card orbit red | stomp volley card rain violet",
  fang:"charge none badge bite blue | charge none badge aim yellow | charge none badge claw steel",
  bench:"spin none gavel slam wood | stomp none gavel shout violet | leap none gavel stamp red",
  brass:"shoot beam bugle shout yellow | strum none bugle rise yellow | strum none bugle orbit orange",
  lily:"lunge none lily thrust ghost | cast none lily cloud violet | cast none lily rise ghost",
  wisp:"blink none wisp drain ghost | blink spiral wisp freeze blue | blink none wisp cloud ghost",
  lance:"charge none lance thrust yellow | charge dash lance gust steel | charge none lance burst yellow",
  chord:"strum volley guitar shock red | strum none guitar rise violet | strum none guitar stamp red"
}).map(([k,t])=>[k,move(t)]));

// Bosses: the basic attack before and after they turn. Their skills and ultimates are drawn elsewhere.
export const BOSS_MOVES=Object.fromEntries(Object.entries({
  troll:"spin none log slam wood | leap throw coin rain yellow",
  inspector:"lunge none ticket stamp red | spin volley ticket claw paper",
  librarian:"cast volley book shout ghost | cast throw book rain ink",
  editor:"spin none pen cut red | cast throw paper splat ink",
  crownedSwampHydra:"lunge none fang bite green | flurry volley drop splat green",
  colossalLotusGolem:"stomp none leaf crack pink | cast none leaf rain pink",
  crownedKraken:"lunge hookline anchor wrap violet | spin none anchor wave violet",
  stormWalrusKing:"lunge none horn shock blue | charge none horn boom blue",
  crownedLichBishop:"cast spiral bone cloud violet | cast none bone meteor violet",
  toweringBoneGiant:"spin none bone slam bone | leap throw bone stamp bone",
  crownedArchiveSphinx:"cast throw eye orbit orange | cast beam eye glint orange",
  giantInkDevil:"stomp throw drop splat ink | stomp none drop boom ink",
  royalClockworkDragon:"lunge none clock thrust orange | spin none gear whirl orange",
  giantFurnaceTitan:"lunge none glove boom fire | leap none flame meteor fire"
}).map(([k,t])=>[k,move(t)]));

// Everybody else hits with the thing from their skill (looks.js), in the way their attack reaches.
export const BY_REACH={touch:["lunge none","leap none","flurry none"],sweep:["spin none","spin none","stomp none"],pole:["lunge none","charge none","lunge none"],line:["shoot arrow","charge none","shoot volley"],arc:["shoot throw","cast throw","shoot boomerang"],burst:["cast throw","stomp roll","cast volley"]};
export const HIT_BY_REACH={touch:["slam","cut","flurry","cross"],sweep:["whirl","slam","cut","whirl"],pole:["thrust","cross","thrust","cut"],line:["thrust","aim","burst","claw"],arc:["burst","aim","stamp","boom"],burst:["boom","burst","splat","boom"]};
