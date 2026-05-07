const CATS = {
  olympian:  {label:'Olympian God',        fill:'#2e2878',stroke:'#9f96e8',text:'#ede9ff',bg:'rgba(83,74,183,0.25)',tc:'#c4beff'},
  titan:     {label:'Titan / Elder God',   fill:'#5a1a50',stroke:'#c884b8',text:'#fce8f3',bg:'rgba(122,58,138,0.25)',tc:'#e8a8d8'},
  hero:      {label:'Greek Hero',          fill:'#0a4a38',stroke:'#4ecaa0',text:'#e1f5ee',bg:'rgba(15,110,86,0.25)',tc:'#80e0c0'},
  trojan:    {label:'Trojan / Troy-side',  fill:'#0c3560',stroke:'#60a8e0',text:'#e6f1fb',bg:'rgba(24,95,165,0.25)',tc:'#90c8f0'},
  family:    {label:"Odysseus' Household", fill:'#2a4a08',stroke:'#80c040',text:'#eaf3de',bg:'rgba(99,153,34,0.25)',tc:'#b0e060'},
  nymph:     {label:'Nymph / Minor Deity', fill:'#5a3808',stroke:'#d89030',text:'#faeeda',bg:'rgba(186,117,23,0.25)',tc:'#f0b060'},
  monster:   {label:'Monster / Beast',     fill:'#5a1010',stroke:'#e06060',text:'#fcebeb',bg:'rgba(163,45,45,0.25)',tc:'#f09090'},
  suitor:    {label:'Suitor / Antagonist', fill:'#303028',stroke:'#a0a090',text:'#f1efe8',bg:'rgba(95,94,90,0.25)',tc:'#c0c0b0'},
  shade:     {label:'Shade / Underworld',  fill:'#18165a',stroke:'#6860d0',text:'#eeedfe',bg:'rgba(38,33,92,0.25)',tc:'#9890e0'},
};

const NODES = [
  // OLYMPIANS
  {id:'zeus',       cat:'olympian', r:22, label:'Zeus',           desc:'King of Olympus. Controls the fate of Odysseus, commands Hermes to free him from Calypso, and balances pleas from Athena and Poseidon.'},
  {id:'hera',       cat:'olympian', r:14, label:'Hera',           desc:'Queen of Olympus, wife of Zeus. Staunch supporter of the Greeks in the Trojan War; despises Troy and aided its downfall.'},
  {id:'athena',     cat:'olympian', r:19, label:'Athena',         desc:'Goddess of wisdom. Odysseus\'s divine patron — she pleads his case to Zeus, guides Telemachus, and appears in many disguises to help.'},
  {id:'poseidon',   cat:'olympian', r:18, label:'Poseidon',       desc:'God of the sea. Implacable enemy of Odysseus after Polyphemus\'s blinding. He destroys his rafts and delays his homecoming for years.'},
  {id:'hermes',     cat:'olympian', r:13, label:'Hermes',         desc:'Divine messenger. Delivers Zeus\'s order to Calypso; gives Odysseus the herb moly to resist Circe\'s magic.'},
  {id:'ares',       cat:'olympian', r:12, label:'Ares',           desc:'God of war. Son of Zeus and Hera. Backed Troy during the war. His affair with Aphrodite is sung by Demodocus at the Phaeacian court.'},
  {id:'aphrodite',  cat:'olympian', r:13, label:'Aphrodite',      desc:'Goddess of love. Her liaison with Ares is famously narrated by the bard Demodocus while Odysseus is a guest of the Phaeacians.'},
  {id:'apollo',     cat:'olympian', r:13, label:'Apollo',         desc:'God of the sun and prophecy. Backed Troy in the war. His oracle at Delphi shapes the backdrop of many heroes\' fates.'},
  {id:'helios',     cat:'olympian', r:13, label:'Helios',         desc:'God of the sun. His sacred cattle graze on Thrinacia. When Odysseus\'s crew slaughters them, Helios demands Zeus destroy the crew.'},
  {id:'hecate',     cat:'olympian', r:10, label:'Hecate',         desc:'Goddess of magic and crossroads. Closely associated with Circe\'s witchcraft and the boundary between the living and the dead.'},
  {id:'persephone', cat:'olympian', r:12, label:'Persephone',     desc:'Queen of the Underworld. When Odysseus visits Hades, it is her realm he enters, and he sees the shades she rules.'},
  {id:'hades',      cat:'olympian', r:13, label:'Hades',          desc:'Lord of the Underworld. Odysseus journeys to the edges of his realm — not Hades itself — to consult the shade of Tiresias.'},
  // TITANS
  {id:'cronus',     cat:'titan', r:12, label:'Cronus',            desc:'Titan ruler of the previous divine age, father of Zeus, Poseidon, and Hades. Overthrown by his children; background cosmic figure.'},
  {id:'oceanus',    cat:'titan', r:11, label:'Oceanus',           desc:'Titan of the encircling world-ocean. Father of sea nymphs and rivers. Odysseus must sail to his western edge to approach Hades.'},
  {id:'atlas',      cat:'titan', r:11, label:'Atlas',             desc:'Titan condemned to hold up the sky. Father of Calypso — Homer calls him "the cunning one who knows the depths of all the sea."'},
  // ODYSSEUS FAMILY & HOUSEHOLD
  {id:'odysseus',   cat:'family', r:24, label:'Odysseus',         desc:'King of Ithaca, the epic\'s hero. Famed for cunning over strength. Spends ten years trying to return home after the fall of Troy.'},
  {id:'penelope',   cat:'family', r:17, label:'Penelope',         desc:'Odysseus\'s faithful wife. Weaves and unravels a burial shroud for Laertes for three years to delay the suitors, awaiting her husband.'},
  {id:'telemachus', cat:'family', r:16, label:'Telemachus',       desc:'Son of Odysseus and Penelope. Matures into a hero during the epic — journeys to Pylos and Sparta, then fights beside his father.'},
  {id:'laertes',    cat:'family', r:12, label:'Laertes',          desc:'Odysseus\'s elderly father. Withdrawn to his farm in grief. Reunites with his son after the suitors fall and even joins the final battle.'},
  {id:'anticleia',  cat:'shade',  r:11, label:'Anticleia',        desc:'Odysseus\'s mother. Died of grief while waiting for her son. Odysseus encounters her shade in the Underworld and weeps to embrace her.'},
  {id:'eumaeus',    cat:'family', r:13, label:'Eumaeus',          desc:'Loyal swineherd of Ithaca. Shelters the disguised Odysseus, does not recognize him, yet remains faithful. Fights at his side against the suitors.'},
  {id:'philoetius', cat:'family', r:11, label:'Philoetius',       desc:'Loyal cowherd. Remains devoted to Odysseus in his absence. Helps bar the hall doors during the great slaughter of the suitors.'},
  {id:'eurycleia',  cat:'family', r:11, label:'Eurycleia',        desc:'Devoted nurse who raised Odysseus. While washing his feet she recognizes him by an old hunting scar but keeps his secret on command.'},
  {id:'mentor',     cat:'family', r:12, label:'Mentor',           desc:'Trusted old friend left in charge of Ithaca. Athena repeatedly takes his form to guide, encourage, and protect Telemachus.'},
  // PHAEACIANS
  {id:'alcinous',   cat:'hero', r:14, label:'Alcinous',           desc:'King of the Phaeacians on Scheria. Generous host who listens to Odysseus\'s tales and provides the magical ship that finally brings him home.'},
  {id:'arete',      cat:'hero', r:12, label:'Arete',              desc:'Queen of the Phaeacians, wife of Alcinous. Respected and wise; Nausicaa instructs Odysseus to appeal to her directly for aid.'},
  {id:'nausicaa',   cat:'hero', r:13, label:'Nausicaa',           desc:'Phaeacian princess. Discovers Odysseus shipwrecked on the shore while doing laundry with her maids and guides him to her father\'s palace.'},
  {id:'demodocus',  cat:'hero', r:10, label:'Demodocus',          desc:'Blind bard at Alcinous\'s court. His songs of the Trojan War reduce Odysseus to tears; he also sings the comic affair of Ares and Aphrodite.'},
  // TROJANS & WAR-RELATED HEROES
  {id:'agamemnon',  cat:'trojan', r:15, label:'Agamemnon',        desc:'King of Mycenae, commander of the Greek expedition. His shade warns Odysseus: he was murdered by his own wife Clytemnestra upon returning home.'},
  {id:'achilles',   cat:'trojan', r:15, label:'Achilles',         desc:'Greatest Greek warrior at Troy. His shade tells Odysseus he would rather be a poor farm laborer alive than king among the dead.'},
  {id:'ajax',       cat:'trojan', r:12, label:'Ajax',             desc:'Mighty Greek hero. His shade refuses to speak to Odysseus in the Underworld, still furious over losing Achilles\'s armor to him.'},
  {id:'menelaus',   cat:'trojan', r:14, label:'Menelaus',         desc:'King of Sparta, Helen\'s husband. His wife\'s abduction started the Trojan War. Telemachus visits him in Sparta seeking news of Odysseus.'},
  {id:'helen',      cat:'trojan', r:14, label:'Helen',            desc:'"The face that launched a thousand ships." Her abduction by Paris caused the Trojan War. She hosts Telemachus warmly in Sparta.'},
  {id:'paris',      cat:'trojan', r:12, label:'Paris',            desc:'Trojan prince awarded Helen by Aphrodite for judging her the fairest goddess. His abduction of Helen ignited the decade-long Trojan War.'},
  {id:'priam',      cat:'trojan', r:12, label:'Priam',            desc:'Aged king of Troy, father of Hector and Paris. The sack of his city and his death sent the Greek victors — including Odysseus — on long voyages.'},
  {id:'hector',     cat:'trojan', r:13, label:'Hector',           desc:'Greatest Trojan hero, son of Priam. Killed by Achilles. His shade appears among the notable dead Odysseus encounters in the Underworld.'},
  {id:'nestor',     cat:'trojan', r:12, label:'Nestor',           desc:'Wisest aged king of Pylos. First stop in Telemachus\'s journey; he recounts what he knows of the Greeks\' troubled homeward voyages.'},
  {id:'diomedes',   cat:'trojan', r:10, label:'Diomedes',         desc:'Bold Greek king of Argos. Companion of Odysseus in the famous night raid on the Trojan camp; referenced in retrospective tales.'},
  // NYMPHS & MINOR DEITIES
  {id:'calypso',    cat:'nymph', r:16, label:'Calypso',           desc:'Nymph of the island Ogygia, daughter of Atlas. Detains Odysseus for seven years offering immortality. Releases him reluctantly on Zeus\'s command.'},
  {id:'circe',      cat:'nymph', r:16, label:'Circe',             desc:'Powerful witch-goddess of Aeaea, daughter of Helios. Transforms the crew into pigs; becomes Odysseus\'s lover and indispensable guide and advisor.'},
  {id:'ino',        cat:'nymph', r:11, label:'Ino',               desc:'Sea nymph (Leucothea). Takes pity on the shipwrecked Odysseus and gives him her immortal veil to keep him afloat until he reaches Phaeacia.'},
  {id:'aeolus',     cat:'nymph', r:12, label:'Aeolus',            desc:'Keeper of the Winds. Gives Odysseus a bag of all contrary winds; his crew opens it thinking it holds treasure, blowing them back to square one.'},
  {id:'scylla_n',   cat:'nymph', r:10, label:'Scylla (nymph)',    desc:'Once a beautiful nymph. Transformed into a six-headed sea monster by Circe (or jealous Amphitrite) for attracting Glaucus\'s love.'},
  // MONSTERS & DANGERS
  {id:'polyphemus', cat:'monster', r:15, label:'Polyphemus',      desc:'Son of Poseidon, a Cyclops. Traps Odysseus\'s men in his cave and eats six of them. Blinded by a burning stake — his prayer to his father dooms Odysseus.'},
  {id:'charybdis',  cat:'monster', r:13, label:'Charybdis',       desc:'Monstrous whirlpool that swallows the sea three times a day. Destroys Odysseus\'s last raft; he clings to a fig tree above until it releases the wreckage.'},
  {id:'scylla',     cat:'monster', r:13, label:'Scylla',          desc:'Six-headed monster guarding a narrow strait. Snatches and devours six of Odysseus\'s finest sailors as the ship squeezes past.'},
  {id:'sirens',     cat:'monster', r:13, label:'Sirens',          desc:'Bird-women whose irresistible song lures sailors to their deaths. Odysseus plugs his crew\'s ears with wax and has himself lashed to the mast.'},
  {id:'laestrygones',cat:'monster',r:12,label:'Laestrygonians',   desc:'Race of giant cannibals. Hurl boulders from clifftops, destroying all of Odysseus\'s fleet except his own ship and killing most of his men.'},
  {id:'circe_pigs', cat:'monster', r:10, label:"Crew as Pigs",    desc:"Odysseus's men transformed into swine by Circe's potion. Hermes gives Odysseus the herb moly to resist; he forces her to restore his crew."},
  // SUITORS / ANTAGONISTS
  {id:'antinous',   cat:'suitor', r:14, label:'Antinous',         desc:'Most arrogant suitor, son of Eupeithes. First to die — Odysseus\'s arrow pierces his throat as he raises a wine cup — when the hero reveals himself.'},
  {id:'eurymachus', cat:'suitor', r:13, label:'Eurymachus',       desc:'Charming, calculating leading suitor. Attempts to bribe Odysseus; blames Antinous for the others\' behavior, then is cut down in the hall.'},
  {id:'amphinomus', cat:'suitor', r:11, label:'Amphinomus',       desc:'The most decent of the suitors. Odysseus even warns him privately to leave — but he ignores it and is killed by Telemachus in the battle.'},
  {id:'melanthius', cat:'suitor', r:10, label:'Melanthius',       desc:'Treacherous goatherd who sides with the suitors. Insults the disguised Odysseus and sneaks weapons to the suitors during the fight. Punished brutally.'},
  {id:'melantho',   cat:'suitor', r:10, label:'Melantho',         desc:"Disloyal maidservant, Eurymachus's lover. Mocks the disguised Odysseus repeatedly. After the battle, Telemachus has her and the disloyal maids hanged."},
  // SHADES / UNDERWORLD
  {id:'tiresias',   cat:'shade', r:13, label:'Tiresias',          desc:'Blind Theban prophet, the only shade retaining full wit in Hades. Warns Odysseus about the cattle of Helios, Poseidon\'s wrath, and the suitors waiting at home.'},
  {id:'elpenor',    cat:'shade', r:11, label:'Elpenor',           desc:"One of Odysseus's crew who fell drunk from Circe's roof and died unburied. His shade appears first in Hades, begging Odysseus to return and bury him."},
  {id:'sisyphus',   cat:'shade', r:11, label:'Sisyphus',          desc:'Condemned to roll a boulder uphill for eternity in Tartarus. Odysseus glimpses him among the famously punished during his tour of the Underworld.'},
  {id:'tantalus',   cat:'shade', r:11, label:'Tantalus',          desc:'Condemned to stand in water beneath fruit trees — both eternally receding when he reaches for them. Odysseus observes his suffering in Hades.'},
];

const EDGES = [
  // Titan lineage
  {a:'cronus',b:'zeus',rel:'father of'},{a:'cronus',b:'poseidon',rel:'father of'},{a:'cronus',b:'hades',rel:'father of'},
  {a:'oceanus',b:'atlas',rel:'titan kin'},{a:'atlas',b:'calypso',rel:'father of'},
  {a:'oceanus',b:'calypso',rel:'ancestor of'},{a:'oceanus',b:'ino',rel:'ancestor of'},
  // Olympian family
  {a:'zeus',b:'hera',rel:'married to'},{a:'zeus',b:'athena',rel:'father of'},
  {a:'zeus',b:'hermes',rel:'father of'},{a:'zeus',b:'ares',rel:'father of'},
  {a:'zeus',b:'apollo',rel:'father of'},{a:'zeus',b:'persephone',rel:'father of'},
  {a:'hera',b:'ares',rel:'mother of'},{a:'hades',b:'persephone',rel:'married to'},
  {a:'helios',b:'circe',rel:'father of'},{a:'hecate',b:'circe',rel:'magic kin'},
  // Poseidon
  {a:'poseidon',b:'polyphemus',rel:'father of'},{a:'poseidon',b:'odysseus',rel:'curses / nemesis'},
  // Athena
  {a:'athena',b:'odysseus',rel:'patron — protects'},{a:'athena',b:'telemachus',rel:'guides as Mentor'},
  {a:'athena',b:'mentor',rel:'disguises as'},
  // Hermes
  {a:'hermes',b:'calypso',rel:'commands release'},{a:'hermes',b:'odysseus',rel:'gives moly herb'},
  // Zeus plot
  {a:'zeus',b:'helios',rel:'grants request of'},{a:'helios',b:'odysseus',rel:'crew slaughters cattle'},
  {a:'zeus',b:'odysseus',rel:'controls fate of'},
  // Aphrodite / Ares
  {a:'ares',b:'aphrodite',rel:'lover of'},{a:'aphrodite',b:'paris',rel:'awarded Helen to'},
  {a:'ares',b:'priam',rel:'backed Troy'},
  // Odysseus family
  {a:'odysseus',b:'penelope',rel:'husband of'},{a:'odysseus',b:'telemachus',rel:'father of'},
  {a:'odysseus',b:'laertes',rel:'son of'},{a:'odysseus',b:'anticleia',rel:'son of'},
  {a:'penelope',b:'telemachus',rel:'mother of'},{a:'laertes',b:'anticleia',rel:'married to'},
  // Household
  {a:'odysseus',b:'eumaeus',rel:'loyal swineherd'},{a:'odysseus',b:'eurycleia',rel:'recognizes by scar'},
  {a:'odysseus',b:'philoetius',rel:'loyal cowherd'},{a:'mentor',b:'telemachus',rel:'guardian of'},
  {a:'eumaeus',b:'telemachus',rel:'allies with'},{a:'philoetius',b:'eumaeus',rel:'fights alongside'},
  // Nymphs
  {a:'calypso',b:'odysseus',rel:'detains 7 years'},{a:'circe',b:'odysseus',rel:'lover and guide'},
  {a:'circe',b:'elpenor',rel:'died at her hall'},{a:'ino',b:'odysseus',rel:'saves at sea'},
  {a:'aeolus',b:'odysseus',rel:'gives wind bag'},{a:'scylla_n',b:'scylla',rel:'transformed into'},
  // Warnings
  {a:'circe',b:'sirens',rel:'warns about'},{a:'circe',b:'scylla',rel:'warns about'},
  {a:'circe',b:'charybdis',rel:'warns about'},{a:'circe',b:'helios',rel:'warns about cattle'},
  {a:'tiresias',b:'odysseus',rel:'prophesies to'},{a:'tiresias',b:'helios',rel:'warns about cattle'},
  // Phaeacians
  {a:'nausicaa',b:'alcinous',rel:'daughter of'},{a:'nausicaa',b:'arete',rel:'daughter of'},
  {a:'arete',b:'alcinous',rel:'married to'},{a:'nausicaa',b:'odysseus',rel:'rescues / hosts'},
  {a:'alcinous',b:'odysseus',rel:'hosts / ships home'},{a:'arete',b:'odysseus',rel:'grants passage'},
  {a:'demodocus',b:'alcinous',rel:'bard at his court'},{a:'demodocus',b:'odysseus',rel:'sings of his deeds'},
  // Odysseus & monsters
  {a:'odysseus',b:'polyphemus',rel:'blinds with stake'},{a:'odysseus',b:'sirens',rel:'resists tied to mast'},
  {a:'odysseus',b:'scylla',rel:'loses 6 men to'},{a:'odysseus',b:'charybdis',rel:'escapes twice'},
  {a:'odysseus',b:'laestrygones',rel:'fleet destroyed by'},{a:'circe_pigs',b:'odysseus',rel:'crew transformed'},
  // Underworld
  {a:'odysseus',b:'tiresias',rel:'consults in Hades'},{a:'odysseus',b:'anticleia',rel:'sees shade of'},
  {a:'odysseus',b:'agamemnon',rel:'meets shade of'},{a:'odysseus',b:'achilles',rel:'meets shade of'},
  {a:'odysseus',b:'ajax',rel:'meets shade of'},{a:'odysseus',b:'elpenor',rel:'buries on return'},
  {a:'odysseus',b:'sisyphus',rel:'observes in Hades'},{a:'odysseus',b:'tantalus',rel:'observes in Hades'},
  {a:'persephone',b:'anticleia',rel:'rules over shade'},{a:'hades',b:'tiresias',rel:'rules over shade'},
  // Troy
  {a:'agamemnon',b:'menelaus',rel:'brother of'},{a:'menelaus',b:'helen',rel:'husband of'},
  {a:'helen',b:'paris',rel:'abducted by / fled with'},{a:'paris',b:'priam',rel:'son of'},
  {a:'hector',b:'priam',rel:'son of'},{a:'agamemnon',b:'odysseus',rel:'commanded at Troy'},
  {a:'achilles',b:'odysseus',rel:'fought alongside'},{a:'ajax',b:'odysseus',rel:'rival for armor'},
  {a:'nestor',b:'telemachus',rel:'hosts / informs'},{a:'menelaus',b:'telemachus',rel:'hosts / informs'},
  {a:'helen',b:'telemachus',rel:'hosts in Sparta'},{a:'hector',b:'achilles',rel:'killed by'},
  {a:'hera',b:'agamemnon',rel:'backed his campaign'},
  // Suitors
  {a:'antinous',b:'penelope',rel:'pursues'},{a:'eurymachus',b:'penelope',rel:'pursues'},
  {a:'amphinomus',b:'penelope',rel:'pursues'},{a:'odysseus',b:'antinous',rel:'kills first'},
  {a:'odysseus',b:'eurymachus',rel:'kills'},{a:'telemachus',b:'amphinomus',rel:'kills'},
  {a:'melanthius',b:'antinous',rel:'sides with suitors'},{a:'melantho',b:'eurymachus',rel:'lover of'},
  {a:'melantho',b:'penelope',rel:'disloyal maid to'},{a:'telemachus',b:'melantho',rel:'punishes'},
];

// Hand-crafted positions on a 1400 × 1100 canvas
const POS = {
  // Titans — top left
  cronus:{x:105,y:90}, oceanus:{x:240,y:75}, atlas:{x:172,y:168},
  // Olympians — top band center
  zeus:{x:660,y:85}, hera:{x:520,y:90}, poseidon:{x:800,y:85},
  hermes:{x:510,y:195}, athena:{x:620,y:200}, apollo:{x:720,y:195}, ares:{x:820,y:195},
  hades:{x:900,y:105}, persephone:{x:990,y:185}, helios:{x:905,y:265}, hecate:{x:1010,y:280},
  aphrodite:{x:430,y:145},
  // Nymphs / minor deities — left mid
  calypso:{x:130,y:335}, circe:{x:265,y:415}, ino:{x:70,y:445},
  aeolus:{x:130,y:530}, scylla_n:{x:220,y:520}, circe_pigs:{x:360,y:500},
  // ODYSSEUS — center
  odysseus:{x:660,y:510},
  // Family — bottom center-left
  penelope:{x:520,y:635}, telemachus:{x:580,y:755}, laertes:{x:390,y:745},
  anticleia:{x:350,y:640}, eumaeus:{x:430,y:850}, philoetius:{x:550,y:860},
  eurycleia:{x:680,y:840}, mentor:{x:390,y:850},
  // Phaeacians — center left
  alcinous:{x:275,y:280}, arete:{x:185,y:325}, nausicaa:{x:240,y:390}, demodocus:{x:155,y:415},
  // Troy heroes — top right
  agamemnon:{x:970,y:375}, achilles:{x:1090,y:370}, ajax:{x:1200,y:400},
  nestor:{x:1200,y:295}, hector:{x:1050,y:475}, priam:{x:1160,y:510},
  menelaus:{x:970,y:505}, helen:{x:855,y:505}, paris:{x:790,y:575}, diomedes:{x:1200,y:475},
  // Monsters — right mid
  polyphemus:{x:840,y:375}, sirens:{x:995,y:580}, scylla:{x:1110,y:600},
  charybdis:{x:1210,y:660}, laestrygones:{x:965,y:680},
  // Suitors — bottom right
  antinous:{x:760,y:710}, eurymachus:{x:865,y:755}, amphinomus:{x:800,y:840},
  melanthius:{x:670,y:930}, melantho:{x:800,y:930},
  // Shades — bottom
  tiresias:{x:330,y:950}, elpenor:{x:475,y:970}, sisyphus:{x:190,y:980}, tantalus:{x:90,y:905},
};

const W=1310, H=1070;
const svgEl=document.getElementById('svg');
const edgesG=document.getElementById('edges-g');
const nodesG=document.getElementById('nodes-g');
const tip=document.getElementById('tip');
const edgelabel=document.getElementById('edgelabel');
const app=document.getElementById('app');
const searchInput=document.getElementById('search-input');
const searchResultsEl=document.getElementById('search-results');
const timelineControls=document.getElementById('timeline-controls');
const storyControls=document.getElementById('story-controls');
const storyCaption=document.getElementById('story-caption');

let vx=0,vy=0,vw=W,vh=H;
let dragging=false,lastX=0,lastY=0;
let activeFilter=null;
let activeTimeline=null;
let activeStory=null;
let hoverNodeId=null;
let storyStepIdx=0;
let storyTimer=null;
let searchSpotlight=null;
let searchTimer=null;
let searchMatches=[];
let searchIndex=-1;

svgEl.setAttribute('viewBox',`${vx} ${vy} ${vw} ${vh}`);

const nodeMap={};
const neighborMap={};
const edgeIndexMap={};
const edgeKeys=[];
NODES.forEach(n=>{
  nodeMap[n.id]=n;
  neighborMap[n.id]=new Set();
});

function edgeKey(a,b){
  return a<b?`${a}|${b}`:`${b}|${a}`;
}

EDGES.forEach((e,idx)=>{
  neighborMap[e.a]?.add(e.b);
  neighborMap[e.b]?.add(e.a);
  const key=edgeKey(e.a,e.b);
  edgeKeys[idx]=key;
  if(!edgeIndexMap[key]) edgeIndexMap[key]=[];
  edgeIndexMap[key].push(idx);
});

const TIMELINES = {
  beforeWar:{
    label:'Before Trojan War',
    nodes:['cronus','oceanus','atlas','zeus','hera','athena','poseidon','aphrodite','ares','apollo','odysseus','helen','paris','priam','menelaus','agamemnon','nestor']
  },
  trojanWar:{
    label:'Trojan War',
    nodes:['agamemnon','achilles','ajax','menelaus','helen','paris','priam','hector','nestor','diomedes','odysseus','athena','hera','ares','apollo','aphrodite','zeus']
  },
  journeyHome:{
    label:'Journey Home',
    nodes:['odysseus','calypso','circe','ino','aeolus','sirens','scylla','charybdis','polyphemus','laestrygones','circe_pigs','nausicaa','alcinous','arete','demodocus','helios','poseidon','hermes','athena']
  },
  underworld:{
    label:'Underworld',
    nodes:['odysseus','tiresias','anticleia','agamemnon','achilles','ajax','elpenor','sisyphus','tantalus','hades','persephone','hecate','helios']
  },
  returnIthaca:{
    label:'Return to Ithaca',
    nodes:['odysseus','penelope','telemachus','laertes','eumaeus','philoetius','eurycleia','mentor','antinous','eurymachus','amphinomus','melanthius','melantho','athena','zeus']
  }
};

const STORY_PATHS = {
  odysseusJourney:{
    label:'Odysseus Journey',
    steps:[
      {nodes:['odysseus','calypso','zeus','hermes'],text:'Held on Ogygia, Odysseus is released only after Zeus sends Hermes to Calypso.'},
      {nodes:['odysseus','aeolus','circe','circe_pigs'],text:'Aid and danger interweave: Aeolus helps, Circe transforms the crew, then guides the voyage.'},
      {nodes:['odysseus','sirens','scylla','charybdis'],text:'He survives the strait by discipline and sacrifice, steering between singing death and sea terror.'},
      {nodes:['odysseus','tiresias','anticleia','elpenor'],text:'In the land of shades, prophecy and grief reveal the price and path of homecoming.'},
      {nodes:['odysseus','nausicaa','alcinous','arete'],text:'Shipwrecked and alone, he finds mercy among the Phaeacians who ferry him at last.'},
      {nodes:['odysseus','telemachus','penelope','antinous','eurymachus'],text:'Back in Ithaca, father and son reclaim the hall and end the suitors’ reign.'}
    ]
  },
  telemachusGrowth:{
    label:'Telemachus Growth',
    steps:[
      {nodes:['telemachus','athena','mentor'],text:'Athena, in Mentor’s shape, calls Telemachus to step from boyhood into action.'},
      {nodes:['telemachus','nestor','menelaus','helen'],text:'He travels to elders of war, gathering fragments of truth about his missing father.'},
      {nodes:['telemachus','eumaeus','odysseus'],text:'At the swineherd’s hut, Telemachus reunites with Odysseus and becomes his ally.'},
      {nodes:['telemachus','amphinomus','melantho','odysseus'],text:'In the reckoning at home, he stands firm in violence and judgment beside his father.'},
      {nodes:['telemachus','penelope','laertes'],text:'His growth is complete: he now anchors three generations of Ithaca’s house.'}
    ]
  },
  poseidonRevenge:{
    label:'Poseidon’s Revenge',
    steps:[
      {nodes:['poseidon','polyphemus','odysseus'],text:'When Odysseus blinds Polyphemus, the Cyclops calls on Poseidon for vengeance.'},
      {nodes:['poseidon','odysseus','aeolus'],text:'Even with help from Aeolus, hostile seas keep unraveling Odysseus’s progress.'},
      {nodes:['odysseus','laestrygones','sirens'],text:'The journey turns brutal: crews are devoured, and deadly song tests command.'},
      {nodes:['odysseus','scylla','charybdis'],text:'Poseidon’s world narrows into impossible choices between two devouring horrors.'},
      {nodes:['odysseus','ino','nausicaa'],text:'Only divine pity and mortal kindness break the god’s long campaign of ruin.'}
    ]
  },
  divineIntervention:{
    label:'Divine Intervention',
    steps:[
      {nodes:['athena','zeus','odysseus'],text:'Athena argues Odysseus’s cause before Zeus and keeps his fate alive among the gods.'},
      {nodes:['hermes','calypso','odysseus'],text:'Hermes carries Zeus’s decree: Calypso must release the hero she has kept.'},
      {nodes:['hermes','circe','odysseus'],text:'With Hermes’s moly and warning, Odysseus withstands Circe’s enchantments.'},
      {nodes:['athena','telemachus','mentor'],text:'Athena shepherds Telemachus, shaping him into a partner for Ithaca’s restoration.'},
      {nodes:['zeus','helios','odysseus'],text:'When Helios is wronged, Zeus strikes the crew, turning divine justice into mortal loss.'}
    ]
  },
  fallTroy:{
    label:'Fall of Troy',
    steps:[
      {nodes:['aphrodite','paris','helen','menelaus'],text:'Aphrodite’s gift to Paris ignites the chain that draws kingdoms into war.'},
      {nodes:['agamemnon','menelaus','odysseus','diomedes'],text:'Greek kings gather under Agamemnon; Odysseus joins the coalition against Troy.'},
      {nodes:['hector','priam','paris'],text:'Within Troy, Priam’s house bears both its greatest defender and its fatal spark.'},
      {nodes:['achilles','hector','ajax'],text:'The war’s peak is personal and merciless, ending with Hector’s death and bitter rivalries.'},
      {nodes:['hera','athena','agamemnon','odysseus'],text:'Divine partisanship and mortal strategy together seal Troy’s destruction.'}
    ]
  }
};

Object.values(TIMELINES).forEach(t=>{
  t.nodeSet=new Set(t.nodes);
});

Object.values(STORY_PATHS).forEach(path=>{
  const nodeSet=new Set();
  const edgeSet=new Set();
  path.steps.forEach(step=>{
    step.nodeSet=new Set(step.nodes);
    step.edgeSet=getEdgesWithinSet(step.nodeSet);
    step.edgeSet.forEach(k=>edgeSet.add(k));
    step.nodeSet.forEach(id=>nodeSet.add(id));
  });
  path.nodeSet=nodeSet;
  path.edgeSet=edgeSet;
});

let edgeEls=[];
let nodeEls=[];
const nodeElMap={};

function buildEdges(){
  edgesG.innerHTML='';
  edgeEls=[];
  EDGES.forEach((e,idx)=>{
    const a=POS[e.a],b=POS[e.b];
    if(!a||!b) return;
    const ca=CATS[nodeMap[e.a]?.cat]||CATS.hero;
    const mx=(a.x+b.x)/2,my=(a.y+b.y)/2;
    const dx=b.x-a.x,dy=b.y-a.y,len=Math.sqrt(dx*dx+dy*dy)||1;
    const nx=-dy/len*25,ny=dx/len*25;
    const path=document.createElementNS('http://www.w3.org/2000/svg','path');
    path.setAttribute('d',`M${a.x},${a.y} Q${mx+nx},${my+ny} ${b.x},${b.y}`);
    path.setAttribute('class','edge');
    path.setAttribute('stroke',ca.stroke);
    path.setAttribute('marker-end','url(#arr)');
    path.style.transition='opacity 0.24s,stroke-width 0.2s';
    path.dataset.idx=idx;
    path.addEventListener('mouseenter',ev=>{
      if(!hoverNodeId&&!activeStory&&!searchSpotlight){
        path.setAttribute('opacity','0.9');
        path.setAttribute('stroke-width','2');
      }
      showEdgeLabel(ev,e.rel);
    });
    path.addEventListener('mousemove',ev=>posEdgeLabel(ev));
    path.addEventListener('mouseleave',()=>{
      hideEdgeLabel();
      if(!hoverNodeId&&!activeStory&&!searchSpotlight) applyBaseState();
    });
    edgesG.appendChild(path);
    edgeEls.push({el:path,e,idx,key:edgeKeys[idx],baseRelevant:true});
  });
}

function buildNodes(){
  nodesG.innerHTML='';
  nodeEls=[];
  NODES.forEach(n=>{
    const p=POS[n.id];
    if(!p) return;
    const s=CATS[n.cat]||CATS.hero;
    const g=document.createElementNS('http://www.w3.org/2000/svg','g');
    g.setAttribute('class','node-group');
    g.setAttribute('transform',`translate(${p.x},${p.y})`);
    g.style.transition='opacity 0.25s';

    const ring=document.createElementNS('http://www.w3.org/2000/svg','circle');
    ring.setAttribute('r',n.r+5);
    ring.setAttribute('fill','none');
    ring.setAttribute('stroke',s.stroke);
    ring.setAttribute('stroke-width','0.8');
    ring.setAttribute('opacity','0.3');
    g.appendChild(ring);

    const c=document.createElementNS('http://www.w3.org/2000/svg','circle');
    c.setAttribute('class','node-circle');
    c.setAttribute('r',n.r);
    c.setAttribute('fill',s.fill);
    c.setAttribute('stroke',s.stroke);
    c.setAttribute('stroke-width','1.5');
    if(n.id==='odysseus'||n.id==='zeus'||n.id==='athena'||n.id==='poseidon'){
      c.setAttribute('filter','url(#glow-gold)');
    }else{
      c.setAttribute('filter','url(#glow-soft)');
    }
    g.appendChild(c);

    const words=n.label.split(' ');
    words.forEach((w,i)=>{
      const t=document.createElementNS('http://www.w3.org/2000/svg','text');
      t.setAttribute('class','node-label');
      t.setAttribute('y',n.r+11+i*13);
      t.setAttribute('fill',s.stroke);
      t.textContent=w;
      g.appendChild(t);
    });

    g.addEventListener('mouseenter',ev=>{
      c.setAttribute('r',n.r*1.18);
      ring.setAttribute('opacity','0.85');
      showTip(ev,n,s);
      if(!activeStory&&!searchSpotlight) highlightConnected(n.id);
    });
    g.addEventListener('mousemove',ev=>posTip(ev));
    g.addEventListener('mouseleave',()=>{
      c.setAttribute('r',n.r);
      ring.setAttribute('opacity','0.3');
      hideTip();
      if(!activeStory&&!searchSpotlight) clearHoverHighlight();
    });

    nodesG.appendChild(g);
    const nodeEntry={el:g,n,circle:c,ring,baseRelevant:true};
    nodeEls.push(nodeEntry);
    nodeElMap[n.id]=nodeEntry;
  });
}

function getEdgesWithinSet(nodeSet){
  const keys=new Set();
  EDGES.forEach(e=>{
    if(nodeSet.has(e.a)&&nodeSet.has(e.b)) keys.add(edgeKey(e.a,e.b));
  });
  return keys;
}

function categoryRelevantNode(n){
  if(!activeFilter) return true;
  if(n.cat===activeFilter) return true;
  return EDGES.some(e=>(e.a===n.id||e.b===n.id)&&(nodeMap[e.a]?.cat===activeFilter||nodeMap[e.b]?.cat===activeFilter));
}

function categoryRelevantEdge(e){
  if(!activeFilter) return true;
  return nodeMap[e.a]?.cat===activeFilter||nodeMap[e.b]?.cat===activeFilter;
}

function nodeRelevantByFilters(n){
  const timelineSet=activeTimeline?TIMELINES[activeTimeline].nodeSet:null;
  if(!categoryRelevantNode(n)) return false;
  if(timelineSet&&!timelineSet.has(n.id)) return false;
  return true;
}

function edgeRelevantByFilters(e){
  const timelineSet=activeTimeline?TIMELINES[activeTimeline].nodeSet:null;
  if(!categoryRelevantEdge(e)) return false;
  if(timelineSet&&!timelineSet.has(e.a)&&!timelineSet.has(e.b)) return false;
  return true;
}

function applyBaseState(){
  const hasFilter=Boolean(activeFilter||activeTimeline);
  nodeEls.forEach(item=>{
    item.el.classList.remove('pulse-node');
    const relevant=nodeRelevantByFilters(item.n);
    item.baseRelevant=relevant;
    item.el.style.opacity=relevant?'1':(hasFilter?'0.12':'1');
  });
  edgeEls.forEach(item=>{
    item.el.classList.remove('pulse-edge');
    const relevant=edgeRelevantByFilters(item.e);
    item.baseRelevant=relevant;
    item.el.setAttribute('opacity',relevant?'0.22':(hasFilter?'0.03':'0.22'));
    item.el.setAttribute('stroke-width','1');
    item.el._highlighted=false;
  });
}

function highlightConnected(id){
  hoverNodeId=id;
  const connected=neighborMap[id]||new Set();
  nodeEls.forEach(item=>{
    if(item.n.id===id||connected.has(item.n.id)){
      item.el.style.opacity='1';
    }else{
      item.el.style.opacity='0.22';
    }
  });
  edgeEls.forEach(item=>{
    const isConnected=item.e.a===id||item.e.b===id;
    if(isConnected){
      item.el.setAttribute('opacity','0.92');
      item.el.setAttribute('stroke-width','2');
      item.el._highlighted=true;
    }else{
      item.el.setAttribute('opacity','0.04');
      item.el.setAttribute('stroke-width','1');
      item.el._highlighted=false;
    }
  });
}

function clearHoverHighlight(){
  hoverNodeId=null;
  applyBaseState();
}

function applySearchSpotlight(id){
  const center=id;
  const connected=neighborMap[id]||new Set();
  const nearby=new Set();
  Object.keys(POS).forEach(other=>{
    if(other===id||connected.has(other)) return;
    const d=Math.hypot(POS[other].x-POS[id].x,POS[other].y-POS[id].y);
    if(d<210) nearby.add(other);
  });

  const edgeSet=new Set();
  edgeEls.forEach(item=>{
    if(item.e.a===id||item.e.b===id) edgeSet.add(item.idx);
  });

  searchSpotlight={center,connected,nearby,edgeSet};

  nodeEls.forEach(item=>{
    item.el.classList.remove('pulse-node');
    if(item.n.id===center){
      item.el.style.opacity='1';
      item.el.classList.add('pulse-node');
    }else if(connected.has(item.n.id)){
      item.el.style.opacity='0.96';
    }else if(nearby.has(item.n.id)){
      item.el.style.opacity='0.55';
    }else{
      item.el.style.opacity='0.07';
    }
  });

  edgeEls.forEach(item=>{
    item.el.classList.remove('pulse-edge');
    if(edgeSet.has(item.idx)){
      item.el.setAttribute('opacity','0.96');
      item.el.setAttribute('stroke-width','2.2');
      item.el.classList.add('pulse-edge');
    }else if(connected.has(item.e.a)&&connected.has(item.e.b)){
      item.el.setAttribute('opacity','0.24');
      item.el.setAttribute('stroke-width','1.2');
    }else{
      item.el.setAttribute('opacity','0.02');
      item.el.setAttribute('stroke-width','1');
    }
  });

  if(searchTimer) clearTimeout(searchTimer);
  searchTimer=setTimeout(()=>{
    clearSearchSpotlight();
  },4200);
}

function clearSearchSpotlight(){
  if(searchTimer){
    clearTimeout(searchTimer);
    searchTimer=null;
  }
  searchSpotlight=null;
  applyBaseState();
}

function runStoryStep(force=false){
  if(!activeStory) return;
  const story=STORY_PATHS[activeStory];
  if(!story) return;
  storyStepIdx%=story.steps.length;
  const step=story.steps[storyStepIdx];

  nodeEls.forEach(item=>{
    item.el.classList.remove('pulse-node');
    if(story.nodeSet.has(item.n.id)){
      item.el.style.opacity='0.34';
    }else{
      item.el.style.opacity='0.05';
    }
    if(step.nodeSet.has(item.n.id)){
      item.el.style.opacity='1';
      item.el.classList.add('pulse-node');
    }
  });

  edgeEls.forEach(item=>{
    item.el.classList.remove('pulse-edge');
    if(story.edgeSet.has(item.key)){
      item.el.setAttribute('opacity','0.16');
      item.el.setAttribute('stroke-width','1');
    }else{
      item.el.setAttribute('opacity','0.02');
      item.el.setAttribute('stroke-width','1');
    }
    if(step.edgeSet.has(item.key)){
      item.el.setAttribute('opacity','0.92');
      item.el.setAttribute('stroke-width','2.3');
      item.el.classList.add('pulse-edge');
    }
  });

  storyCaption.textContent=step.text;
  storyCaption.classList.add('show');
  if(!force){
    storyStepIdx=(storyStepIdx+1)%story.steps.length;
  }
}

function setStoryMode(key,btn){
  activeStory=key;
  document.querySelectorAll('.story-btn').forEach(b=>b.classList.remove('active'));
  if(btn) btn.classList.add('active');

  if(storyTimer){
    clearInterval(storyTimer);
    storyTimer=null;
  }

  clearSearchSpotlight();

  if(!activeStory){
    storyCaption.classList.remove('show');
    applyBaseState();
    return;
  }

  storyStepIdx=0;
  runStoryStep();
  storyTimer=setInterval(()=>runStoryStep(),2800);
}

function setFilter(cat,btn){
  activeFilter=cat;
  if(activeStory) setStoryMode(null,document.querySelector('.story-btn[data-key=\"all\"]'));
  document.querySelectorAll('.filt-btn').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
  if(searchSpotlight) clearSearchSpotlight();
  applyBaseState();
}

function setTimeline(key,btn){
  activeTimeline=key;
  if(activeStory) setStoryMode(null,document.querySelector('.story-btn[data-key=\"all\"]'));
  document.querySelectorAll('.timeline-btn').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
  if(searchSpotlight) clearSearchSpotlight();
  applyBaseState();
}

function showTip(ev,n,s){
  document.getElementById('tn').textContent=n.label;
  const tc=document.getElementById('tc');
  tc.textContent=s.label;
  tc.style.background=s.bg;
  tc.style.color=s.tc;
  tc.style.border='1px solid '+s.stroke+'55';
  document.getElementById('td').textContent=n.desc;
  posTip(ev);
  tip.style.opacity='1';
}

function posTip(ev){
  const r=app.getBoundingClientRect();
  const tx=ev.clientX-r.left+16, ty=ev.clientY-r.top-20;
  tip.style.left=Math.min(tx,r.width-248)+'px';
  tip.style.top=Math.max(8,Math.min(ty,r.height-180))+'px';
}

function hideTip(){
  tip.style.opacity='0';
}

function showEdgeLabel(ev,rel){
  edgelabel.textContent=rel;
  posEdgeLabel(ev);
  edgelabel.style.opacity='1';
}

function posEdgeLabel(ev){
  const r=app.getBoundingClientRect();
  edgelabel.style.left=(ev.clientX-r.left+14)+'px';
  edgelabel.style.top=(ev.clientY-r.top+14)+'px';
}

function hideEdgeLabel(){
  edgelabel.style.opacity='0';
}

function applyViewBox(){
  svgEl.setAttribute('viewBox',`${vx} ${vy} ${vw} ${vh}`);
}

function clampView(target){
  const minW=220;
  const maxW=W*1.3;
  target.vw=Math.max(minW,Math.min(maxW,target.vw));
  target.vh=Math.max(minW*(H/W),Math.min(maxW*(H/W),target.vh));
  const maxX=W-target.vw;
  const maxY=H-target.vh;
  target.vx=Math.max(-80,Math.min(maxX+80,target.vx));
  target.vy=Math.max(-80,Math.min(maxY+80,target.vy));
  return target;
}

function animateView(target,duration=700){
  const start=performance.now();
  const from={vx,vy,vw,vh};
  const to=clampView({...target});
  function tick(now){
    const t=Math.min(1,(now-start)/duration);
    const e=t<0.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
    vx=from.vx+(to.vx-from.vx)*e;
    vy=from.vy+(to.vy-from.vy)*e;
    vw=from.vw+(to.vw-from.vw)*e;
    vh=from.vh+(to.vh-from.vh)*e;
    applyViewBox();
    if(t<1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

function focusOnNode(nodeId){
  const p=POS[nodeId];
  if(!p) return;
  const targetW=Math.max(340,Math.min(430,vw*0.72));
  const targetH=targetW*(H/W);
  animateView({
    vx:p.x-targetW/2,
    vy:p.y-targetH/2,
    vw:targetW,
    vh:targetH
  },720);
}

function resetView(){
  animateView({vx:0,vy:0,vw:W,vh:H},620);
}

function renderSearchResults(matches){
  searchResultsEl.innerHTML='';
  searchMatches=matches;
  searchIndex=-1;
  if(!matches.length){
    searchResultsEl.classList.remove('show');
    return;
  }
  matches.forEach((n,idx)=>{
    const item=document.createElement('button');
    item.type='button';
    item.className='search-item';
    item.textContent=`${n.label} · ${CATS[n.cat]?.label||'Character'}`;
    item.addEventListener('mouseenter',()=>setSearchActive(idx));
    item.addEventListener('click',()=>selectSearchMatch(idx));
    searchResultsEl.appendChild(item);
  });
  searchResultsEl.classList.add('show');
}

function setSearchActive(idx){
  searchIndex=idx;
  Array.from(searchResultsEl.children).forEach((el,i)=>{
    el.classList.toggle('active',i===idx);
  });
}

function selectSearchMatch(idx){
  const node=searchMatches[idx];
  if(!node) return;
  searchInput.value=node.label;
  searchResultsEl.classList.remove('show');
  if(activeStory){
    setStoryMode(null,document.querySelector('.story-btn[data-key=\"all\"]'));
  }
  focusOnNode(node.id);
  applySearchSpotlight(node.id);
}

function refreshSearch(){
  const q=searchInput.value.trim().toLowerCase();
  if(!q){
    searchResultsEl.classList.remove('show');
    searchResultsEl.innerHTML='';
    searchMatches=[];
    searchIndex=-1;
    return;
  }
  const matches=NODES.filter(n=>n.label.toLowerCase().includes(q)).sort((a,b)=>{
    const as=a.label.toLowerCase().startsWith(q)?0:1;
    const bs=b.label.toLowerCase().startsWith(q)?0:1;
    if(as!==bs) return as-bs;
    return a.label.length-b.label.length;
  }).slice(0,9);
  renderSearchResults(matches);
}

function buildLegend(){
  const legEl=document.getElementById('legend');
  Object.entries(CATS).forEach(([,s])=>{
    const d=document.createElement('div');
    d.className='leg';
    d.innerHTML=`<div class="leg-dot" style="background:${s.fill};border-color:${s.stroke}"></div>${s.label}`;
    legEl.appendChild(d);
  });
}

function buildCategoryControls(){
  const ctrls=document.getElementById('controls');
  ctrls.innerHTML='';
  const allBtn=document.createElement('button');
  allBtn.className='filt-btn active';
  allBtn.textContent='All Categories';
  allBtn.addEventListener('click',()=>setFilter(null,allBtn));
  ctrls.appendChild(allBtn);

  Object.entries(CATS).forEach(([k,s])=>{
    const b=document.createElement('button');
    b.className='filt-btn';
    b.textContent=s.label.split(' ')[0];
    b.addEventListener('click',()=>setFilter(k,b));
    ctrls.appendChild(b);
  });

  const resetBtn=document.createElement('button');
  resetBtn.className='filt-btn';
  resetBtn.textContent='⟳ Reset view';
  resetBtn.style.marginLeft='4px';
  resetBtn.addEventListener('click',resetView);
  ctrls.appendChild(resetBtn);
}

function buildTimelineControls(){
  timelineControls.innerHTML='';
  const allBtn=document.createElement('button');
  allBtn.className='timeline-btn active';
  allBtn.dataset.key='all';
  allBtn.textContent='All Eras';
  allBtn.addEventListener('click',()=>setTimeline(null,allBtn));
  timelineControls.appendChild(allBtn);

  Object.entries(TIMELINES).forEach(([key,data])=>{
    const b=document.createElement('button');
    b.className='timeline-btn';
    b.dataset.key=key;
    b.textContent=data.label;
    b.addEventListener('click',()=>setTimeline(key,b));
    timelineControls.appendChild(b);
  });
}

function buildStoryControls(){
  storyControls.innerHTML='';
  const offBtn=document.createElement('button');
  offBtn.className='story-btn active';
  offBtn.dataset.key='all';
  offBtn.textContent='Story Mode Off';
  offBtn.addEventListener('click',()=>setStoryMode(null,offBtn));
  storyControls.appendChild(offBtn);

  Object.entries(STORY_PATHS).forEach(([key,data])=>{
    const b=document.createElement('button');
    b.className='story-btn';
    b.dataset.key=key;
    b.textContent=data.label;
    b.addEventListener('click',()=>setStoryMode(key,b));
    storyControls.appendChild(b);
  });
}

// Zoom & pan behavior remains unchanged.
svgEl.addEventListener('wheel',ev=>{
  ev.preventDefault();
  const f=ev.deltaY>0?1.12:0.89;
  const r=svgEl.getBoundingClientRect();
  const px=vx+(ev.clientX-r.left)/r.width*vw;
  const py=vy+(ev.clientY-r.top)/r.height*vh;
  vx=px-(px-vx)*f;
  vy=py-(py-vy)*f;
  vw*=f;
  vh*=f;
  applyViewBox();
},{passive:false});

svgEl.addEventListener('mousedown',ev=>{
  dragging=true;
  lastX=ev.clientX;
  lastY=ev.clientY;
});

window.addEventListener('mouseup',()=>{
  dragging=false;
});

window.addEventListener('mousemove',ev=>{
  if(!dragging) return;
  const r=svgEl.getBoundingClientRect();
  vx-=(ev.clientX-lastX)/r.width*vw;
  vy-=(ev.clientY-lastY)/r.height*vh;
  lastX=ev.clientX;
  lastY=ev.clientY;
  applyViewBox();
});

searchInput.addEventListener('input',refreshSearch);
searchInput.addEventListener('keydown',ev=>{
  if(!searchMatches.length) return;
  if(ev.key==='ArrowDown'){
    ev.preventDefault();
    const next=(searchIndex+1)%searchMatches.length;
    setSearchActive(next);
  }else if(ev.key==='ArrowUp'){
    ev.preventDefault();
    const prev=searchIndex<=0?searchMatches.length-1:searchIndex-1;
    setSearchActive(prev);
  }else if(ev.key==='Enter'){
    ev.preventDefault();
    selectSearchMatch(searchIndex>=0?searchIndex:0);
  }else if(ev.key==='Escape'){
    searchResultsEl.classList.remove('show');
  }
});

document.addEventListener('click',ev=>{
  if(!searchResultsEl.classList.contains('show')) return;
  if(!searchResultsEl.contains(ev.target)&&ev.target!==searchInput){
    searchResultsEl.classList.remove('show');
  }
});

buildLegend();
buildCategoryControls();
buildTimelineControls();
buildStoryControls();
buildEdges();
buildNodes();
applyBaseState();
