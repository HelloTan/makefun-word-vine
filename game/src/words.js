// Word Vine's dictionary: common English words, grouped by length.
// Built by tools/rebuild-words.mjs from the hand-written lists in
// tools/word-sources/ (words-raw.js, extra-words.js, long-words.js): every word
// is bucketed by its true length, and dead ends are pruned, so a hint always
// has an answer and the "possible words" count on screen is honest.
// No proper nouns, no abbreviations.
export const WORDS = {
  // 338 words; per starting letter: a22 b22 c15 d16 e12 f17 g12 h21 i6 j9 k6 l17 m15 n9 o16 p25 r21 s26 t21 u1 v5 w14 y8 z2
  3: `act add age ago aid aim air ale all and ant ape apt arc are arm art ash ask ate awe axe bad
    bag ban bar bat bay bed bee beg bet bid big bin bit bow box boy bud bug bus but buy cab can cap
    car cat cod cog con cow coy cry cub cue cup cut dad dam day den dew did die dig dim din dip dog
    dot dry due dug ear eat eel egg ego elf elk elm end era eve eye fan far fat fee few fig fin fir
    fit fix flu fly fog for fox fun fur gap gas gem get gig gin god got gum gun gut guy ham has hat
    hay hen her hey hid him hip his hit hog hop hot how hub hue hug hum hut ice ill ink inn ion its
    jam jar jaw jet job jog joy jug jut keg ken key kid kin kit lab lad lag lam lap law lay led leg
    let lid lie lip lit log lot low mad man map mat may men met mew mix mob mom mop mud mug mum nap
    net new nil nod nor not now nut oak oar oat odd off oil old one opt orb ore our out owe owl own
    pad pal pan par pat paw pay pea peg pen per pet pie pig pin pit ply pod pop pot pry pub pun pup
    put rag ram ran rat raw ray red rib rid rig rim rip rob rod rot row rub rug rum run rut sad sap
    sat saw say sea see set sew she shy sip sir sit six ski sky sob son sow soy spa spy sub sum sun
    tab tag tan tap tax tea ten the tie tin tip toe ton too top tow toy try tub tug two use van vat
    vet via vow war was wax way web wed wet who why win wit wok won wow yak yam yap yaw yen yes yet
    you zip zoo`,
  // 784 words; per starting letter: a9 b56 c69 d52 e16 f59 g33 h46 i8 j8 k15 l52 m52 n21 o9 p55 q2 r44 s76 t48 u6 v7 w35 x1 y4 z1
  4: `able acid acre aged also area army auto away baby back bail bake ball band bank bare bark barn
    base bath beam bean bear beat beef been beer bell belt bend bent best bill bind bird bite blow
    blue boat body boil bold bolt bomb bond bone book boot born boss both bowl brow buck bulb bulk
    bull bump burn bury bush busy butt buzz cafe cage cake calf call calm came camp cane card care
    cart case cash cast cave cell cent chap char chat chef chew chin chip chop cite city clad clam
    clan clap claw clay clip club clue coal coat code coil coin cold colt comb come cone cook cool
    cope copy cord core cork corn cost cozy crab crew crib crop crow cube cuff cult curb cure curl
    cute damp dare dark dart dash data date dawn dead deaf deal dean dear debt deck deed deep deer
    dell demo dent deny desk dial dice diet dine ding dirt disc dish dive dock doll dome done doom
    door dose dove down drag draw drop drum duck dude dull dump dune dust duty each earn ease east
    easy echo edge edit else emit epic even ever evil exam exit face fact fade fail fair fall fame
    farm fast fate fear feat feed feel feet fell felt fern file fill film find fine fire firm fish
    fist five flag flap flat flaw flea flee flex flip flow foam fold folk fond font food fool foot
    ford fork form fort foul four free frog from fuel full fund fury fuss gain gala game gate gave
    gear gene gent germ gift girl give glad glam glow glue goal goat gold golf gone good gore gown
    grab gram gray grey grin grip grit grow grub hair half hall hand hang hard harm harp hate have
    hawk haze head heal heap hear heat heel held hell help herb herd here hero hers hide high hill
    hint hire hive hold hole holy home hood hook hope horn hose host hour huge hunt hurt icon idea
    idle inch into iron isle item jazz join joke jump june junk jury just keen keep kept kick kill
    kind king kiss kite knee knew knit knob knot know lace lack lady lake lamp land lane lark lash
    last late lawn lazy lead leaf leak lean leap left lend lens less liar life lift like limb line
    link lion list live load loaf loan lock lone long look loom loop lord lose loss lost loud love
    luck lump lung lure lush made mage mail main make male mall mane many mare mark mart mask mass
    mast mate math maze meal mean meat meet melt mend menu meow mere mess mice mild mile milk mill
    mind mine mint miss mist moan mode mood moon more morn most moth move much mule mull mute myth
    nail name nape navy near neat neck need nest news next nice nick nine node none noon nose note
    noun numb oath obey omit once only open oral oven over pace pack pact page pain pair pale palm
    pane pant park part pass past path peak pear peas peep peer pick pike pile pill pine pink pint
    pipe pity plan play plea plot plug plum plus poem poet pole poll pond pool poor pore pork port
    pose post pour pout pray pull pump pure push quad quit race rack rage raid rail rain ramp rank
    rare rate read real rear redo rein rely rent rest rice rich ride ring riot ripe rise risk road
    roam roar robe rock role roll roof room root rope rose rude ruin rule rush rust ruth sack safe
    saga sage sail sake sale salt same sand sane save scan scar seal seat seed seek seem seen self
    sell send sent ship shoe shop shot show shut sick side sigh sign silk sing sink site size skin
    slab slam slap slim slip slow snap snow soap sock soda soft soil sold sole some song soon sore
    sort soul soup sour spin spot star stay stem step stir stop such suit sure swap swim tail take
    tale talk tall tank tape task team tear tech tell temp tend tent term test text than that them
    then they thin this thus tide tile till time tiny tire told tone tool tour town trap tray tree
    trip true tube tuck tune turn twin type ugly unit upon urge used user vary vast verb very view
    vine vote wage wait wake walk wall want warm warn wash wave weak wear week well west what when
    wide wife wild will wind wine wing wipe wire wise wish with wolf wood wool word work wrap xray
    yard year yell your zone`,
  // 491 words; per starting letter: a40 b34 c40 d17 e21 f33 g28 h12 i5 j4 k6 l9 m2 n1 o6 p31 q7 r23 s92 t37 u6 v11 w18 x1 y3 z4
  5: `about above abuse actor acute adapt admit adopt adult after agent agree ahead alarm album
    alert alike alive allow alone along aloud alpha alter anger angle angry apart apple apply argue
    arise armed arrow aside asset avoid awake award aware badge basic basis beach beard beast being
    below bench birth blade blame blast blaze bleed bless blind blood board boost bound brand brave
    bread brief bring broad broke broom brush build bunch burst buyer cable carry catch cause cease
    chair chaos chart chase cheap chest chief child claim class clear climb close cloth cloud coach
    coast color comic couch could count court cover craft crash crazy cream crime crisp cross crowd
    crush curve cycle daily dairy dance death delay depth diary dirty ditch doubt draft drama dream
    dress drift drive drove eager eagle early earth eight elbow elder elect elite empty enemy enjoy
    enter entry error essay event every exact exist extra faith false fancy fault favor feast fence
    fetch fever field fifth fifty fight first flame flash fleet flesh float flood floor flour fluid
    focus force forth found frame fresh front frost fruit funny ghost giant glass gleam glide glory
    glove goose gorge grace grade grand grant grape grasp grass grave great greed greet grief group
    guard guess guest guide guild guilt habit happy heart heavy hedge hello hoist honey honor horse
    house humor image imply inner input issue jeans joint judge juice kebab khaki kitty knelt knife
    knots labor large laugh layer lease least leave light loose march match night olive orbit order
    other ought ounce paint pence perch phase phone photo piece pitch place plane plant plate plaza
    plead pleat point power press price pride prime print prior prize probe proof proud prove pulse
    punch purse query quest queue quiet quite quota quote radar radio raise rally ranch range rapid
    ratio reach react ready realm refer relay reply ridge rifle right river roast rough round route
    saint scale scene scent scope score scout scrap screw seize sense serve shade shake shame shape
    share sharp sheep sheet shelf shift shine shirt shoot shore short shout sight silly since skate
    skirt slave sleep slice slide slope smart smile smoke snake snare solar solid solve sound south
    space spare speed spend split spoke sport spray staff stage stair stake stand stare start state
    steam steep steer stiff sting stone stood store storm story stove strap straw stray strip study
    stuff style sugar suite super surge swear sweat sweep sweet swift swing table taste teach their
    there these thief thing third those three throw thumb tight title toast today tooth topaz topic
    torch touch tough tower trace trade trait tread treat trend tribe tried troop truly trust truth
    twice uncle under unite unity upper upset vague valid value vapor vault verse viola virus visit
    vivid voice waltz waste watch water weave weird where which while white whole world worry worth
    would wound write wrong xylem yield young youth zebra zesty zippy zones`,
  // 321 words; per starting letter: a35 b31 c30 d28 e24 f21 g10 h5 i22 j2 m1 o1 p14 q1 r27 s38 t10 u2 v7 w6 y1 z5
  6: `accent accept access accuse across active advice advise affair affect afford afraid almost
    always amount animal annual answer anyone appeal appear around arrest arrive artist asleep
    aspect assess assist assume assure attach attend author avenue banana banner basket battle
    became become before behalf behave behind belief belong beside better beyond bitter border
    borrow bottle bought bounce branch breath breeze bridge bright bronze bubble bucket budget
    butter camera cancel cancer candle cannot canvas career carpet castle cattle center chance
    change charge cheese choice choose church circle clever client coffee collar combat couple
    course create credit crisis critic damage danger debate decade decide defeat defect defend
    define degree delete demand depart depend derive desert desire detail detect device devote
    differ dinner direct divide doctor donate double effect effort either emerge empire enable
    engage engine enough ensure entire escape estate ethics exceed except excite excuse expand
    expect expert export expose extend fabric factor famous father fellow female fierce figure
    finger finish fiscal flavor flight fluent follow forest forget former freeze friend future
    garage gather gender genius gentle glance global ground growth guitar handle hazard health
    height honest ignore impact import impose income indeed indoor infant infect insect inside
    insist insure intact intake intend intent invent invest invite island itself jacket jaguar
    murmur orchid period permit pledge powder praise preach prefer priest prince profit prompt
    proper public purple quaint rabbit rather recall recent recipe record reduce refuge refuse
    regard regret relate relief remind remote remove repair repeat report rescue resist resort
    result retire reveal review reward scheme school script search second secret sector secure
    select series settle should silver simple single sketch slight smooth social sphere spirit
    spread spring square stable street stress strict strike string stroke strong submit suburb
    suffer summer switch symbol tackle target tennis though threat throat ticket toilet tongue
    travel unable useful vacant vanish vendor vessel visual volume voyage wealth window winner
    winter wonder writer yellow zenith zephyr zigzag zodiac zombie`,
  // 225 words; per starting letter: a35 b7 c49 d14 e16 f12 g5 h3 i11 j3 l1 p21 q3 r8 s17 t3 u1 v11 w5
  7: `abandon ability absence academy account achieve acquire address advance against airport
    alcohol algebra already amateur amazing ancient another antenna antique anxiety anxious anytime
    apology appoint approve arrange article ashamed athlete attempt attract auction average awkward
    balance bargain barrier because benefit blanket brother capable capital captain capture careful
    ceiling century certain chapter chicken citizen climate collect college comfort command comment
    company compare compete compose conceal concept concern concert conduct confirm confuse connect
    consent consist consult contact contain content contest context control convene convert correct
    cottage courage crucial crystal culture curious current curtain declare decline delight deliver
    deposit despite develop diagram diamond digital discuss disease dismiss display educate elegant
    element elevate emotion english enhance episode evening example expense explain explode explore
    express extreme fashion feather feature federal fiction fifteen finance fitness forgive fortune
    forward further gallery general genuine gesture grocery harvest holiday horizon imagine improve
    initial inquiry inspect inspire install instead integer intense involve january journal journey
    leather perfect perform precise predict premise premium present prevent problem proceed process
    produce product profile program project promise propose protect provide purpose quality quarrel
    quarter regular release replace require reserve resolve respect respond science section several
    similar special station strange stretch student subject suggest support suppose surface survive
    suspect sustain thought through tonight utility various vehicle venture version veteran victory
    village vintage violent virtual visible weather wedding welcome without witness`,
  // 134 words; per starting letter: a18 b3 c16 d14 e8 f4 g1 h1 i7 l2 m7 n4 o4 p16 q1 r7 s11 t4 u1 v3 w1 y1
  8: `absolute academic accident addition adequate airplane alliance alphabet aluminum ambition
    analysis ancestor announce apparent approach approval argument audience bachelor bacteria
    business chemical collapse complain complete compound comprise computer conclude concrete
    conflict congress consider constant contract criteria critical daughter decision decorate
    decrease dedicate describe disagree disaster discount discover distance distinct district
    document elephant eligible enormous envelope estimate evidence exchange exercise familiar
    festival forecast frequent grateful hospital incident increase instance interact interest
    internal internet language location magazine material medicine membrane midnight minister
    movement national necklace negative november occasion official opposite original parallel
    particle patience personal physical pleasant politics position positive possible powerful
    pregnant pressure previous progress proposal question reaction rehearse remember research
    resemble resource response schedule sentence separate solution specific standard straight
    strength struggle surprise surround thousand together tomorrow triangle ultimate vacation
    vertical violence whatever yourself`,
  // 91 words; per starting letter: a9 b2 c6 d6 e10 f5 g1 h3 i7 k1 l2 m5 n4 o3 p7 r5 s6 t5 v2 w2
  9: `advantage adventure advertise agreement amendment apartment architect associate available
    beautiful beginning candidate celebrate character childhood classroom component dangerous
    departure dependent determine difficult disappear effective eliminate emotional encourage
    enjoyment essential establish excellent executive existence fantastic financial following
    fortunate furniture guarantee happiness highlight household ignorance important including
    influence interpret interrupt introduce knowledge landscape limestone marketing meanwhile
    mechanism messenger miserable narrative negotiate newspaper nighttime objective otherwise
    ourselves passenger permanent practical president principle procedure professor realistic
    recognize recommend reference represent scientist sensitive something sometimes spiritual
    structure technique telephone translate transport treatment vegetable volunteer waterfall
    wonderful`,
  // 59 words; per starting letter: a2 b2 c5 d4 e4 f2 g2 h2 i8 l2 m3 o3 p6 r3 s4 t5 u2
  10: `appearance atmosphere background basketball conference confidence connection consequent
    convenient department dictionary discussion distribute especially everything experience
    experiment foundation friendship generation government helicopter hypothesis impossible
    impression individual industrial ingredient innovation instrument invitation leadership
    literature management membership mysterious occupation occurrence optimistic particular
    permission population production protection psychology resistance restaurant revolution
    statistics successful suggestion suspicious technology television themselves throughout
    tremendous understand university`,
};

/** All words of a length, as a sorted array. */
export function wordsOfLength(length) {
  return WORDS[length].split(/\s+/).filter(Boolean);
}

/** Words of `length` starting with `letter` (lowercase). */
export function wordsStartingWith(length, letter) {
  return wordsOfLength(length).filter((word) => word[0] === letter);
}

/** True when the dictionary holds this exact word. */
export function isWord(word) {
  return word.length >= 3 && word.length <= 10 && wordsOfLength(word.length).includes(word);
}
