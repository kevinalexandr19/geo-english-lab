// Readings. Each one shows a passage, a figure and four exercise blocks.
//
// id             Stable key used to save the learner's best score. Never change or reuse it.
// unit           A GEO.units id. category: a GEO.categories key (sets the color and label).
// figure         diagram: key of a drawing in js/diagrams.js; caption: text under it.
// paragraphs     English text. Wrap a vocabulary term in [[double brackets]] to make it
//                tappable; the text inside must equal a term's `en` exactly. Endings can
//                follow the brackets, as in [[dike]]s.
// comprehension  Multiple choice. Options are shuffled on screen.
// trueFalse      Statements with answer true or false.
// gaps           Sentences with ___ for the blank. answers[0] goes in the word bank and is
//                credited to the vocabulary term with that `en`; other answers are also accepted.
//                extraWords are added to the bank as distractors.
// match          Terms (by `en`) to match with their definitions.
window.GEO = window.GEO || {};

GEO.readings = [
  {
    id: "logging-core-from-a-copper-prospect",
    unit: 1,
    category: "m",
    title: "Logging core from a copper prospect",
    figure: { diagram: "hardness", caption: "Mohs hardness scale used in the core shed." },
    paragraphs: [
      "Hole DDH-07 was drilled into a porphyry copper prospect. Near surface, bright green [[malachite]] coats fractures in the oxidized rock. Just below the water table the core shows supergene [[chalcocite]], and deeper still the primary sulfides appear: [[chalcopyrite]], [[bornite]] and abundant [[pyrite]].",
      "Logging geologists separate the sulfides with simple tests. Pyrite has a [[hardness]] of about 6 and cannot be scratched by a steel knife, whereas chalcopyrite (about 3.5) scratches easily. Bornite is recognized by its purple-blue [[tarnish]], and all three minerals have a metallic [[luster]] and a dark [[streak]].",
      "The [[gangue]] is mainly [[quartz]] and [[calcite]]. Calcite fizzes in dilute acid and breaks along three [[cleavage]] planes, while quartz shows a curved, conchoidal [[fracture]]. Chalcopyrite is the main [[ore mineral]]; in the deepest samples, black [[magnetite]] makes the core stick to a hand magnet."
    ],
    comprehension: [
      {
        question: "Where is malachite found in the hole?",
        answer: "On fractures near surface",
        distractors: ["Only in the deepest samples", "Inside calcite crystals", "Together with magnetite"]
      },
      {
        question: "Which mineral is recognized by its purple-blue tarnish?",
        answer: "Bornite",
        distractors: ["Pyrite", "Quartz", "Chalcocite"]
      },
      {
        question: "What makes the deepest core stick to a magnet?",
        answer: "Magnetite",
        distractors: ["Calcite", "Malachite", "Chalcopyrite"]
      }
    ],
    trueFalse: [
      { statement: "Chalcopyrite is harder than pyrite.", answer: false },
      { statement: "Calcite reacts with dilute acid.", answer: true },
      { statement: "Quartz breaks along three cleavage planes.", answer: false }
    ],
    gaps: {
      sentences: [
        { text: "Pyrite and chalcopyrite are separated by their ___.", answers: ["hardness"] },
        { text: "Quartz and calcite form the ___ in this hole.", answers: ["gangue"] },
        { text: "All three sulfides have a metallic ___.", answers: ["luster", "lustre"] },
        { text: "Supergene ___ occurs just below the water table.", answers: ["chalcocite"] }
      ],
      extraWords: ["streak", "bornite"]
    },
    match: ["streak", "tarnish", "cleavage", "fracture"]
  },
  {
    id: "a-traverse-through-an-ophiolite",
    unit: 1,
    category: "r",
    title: "A traverse through an ophiolite",
    figure: { diagram: "dike", caption: "A dike cutting layered host rocks." },
    paragraphs: [
      "Along the wadi, the first [[outcrop]] is dark [[peridotite]], an ultramafic [[igneous rock]] made mostly of [[olivine]] and [[pyroxene]]. Much of the olivine has altered to [[serpentine]], and small black pods of [[chromite]] stand out on the [[weathering]] surface.",
      "Higher in the section, coarse-grained [[gabbro]] is cut by hundreds of vertical [[dike]]s that once fed the eruptions above. At the top, pillow [[basalt]] has a very fine [[grain size]] because the lava cooled quickly on the sea floor.",
      "At the base of the ophiolite, rocks that were heated and sheared during emplacement are now [[schist]], a [[metamorphic rock]] with shiny mica. In the foothills, the volcanic rocks are covered by [[limestone]], a [[sedimentary rock]] full of fossil shells."
    ],
    comprehension: [
      {
        question: "What has much of the olivine altered to?",
        answer: "Serpentine",
        distractors: ["Chromite", "Gabbro", "Schist"]
      },
      {
        question: "What was the role of the vertical dikes?",
        answer: "They fed the eruptions above",
        distractors: [
          "They formed the base of the ophiolite",
          "They weathered into chromite",
          "They deposited the limestone"
        ]
      },
      {
        question: "Why is the basalt fine-grained?",
        answer: "The lava cooled quickly",
        distractors: ["It cooled slowly at depth", "It was metamorphosed", "It contains fossil shells"]
      }
    ],
    trueFalse: [
      { statement: "Chromite appears as black pods in the peridotite.", answer: true },
      { statement: "Gabbro is finer-grained than basalt.", answer: false },
      { statement: "The limestone lies below the peridotite.", answer: false }
    ],
    gaps: {
      sentences: [
        { text: "Peridotite is made mostly of olivine and ___.", answers: ["pyroxene"] },
        {
          text: "Vertical sheets of igneous rock that cut the gabbro are called ___.",
          answers: ["dikes", "dike", "dykes", "dyke"]
        },
        { text: "Schist is a ___ rock.", answers: ["metamorphic"] },
        { text: "The first ___ along the wadi is peridotite.", answers: ["outcrop"] }
      ],
      extraWords: ["sill", "granite"]
    },
    match: ["gabbro", "basalt", "schist", "limestone"]
  },
  {
    id: "mapping-structures-in-a-limestone-ridge",
    unit: 1,
    category: "s",
    title: "Mapping structures in a limestone ridge",
    figure: { diagram: "normal", caption: "Cross-section of a normal fault." },
    paragraphs: [
      "On the ridge, the [[bedding]] has a [[strike]] of north–south and a [[dip]] of 35° to the east. To the west, the layers bend into a large [[anticline]]; its [[hinge]] is rounded and both [[limb]]s dip away from the core, where the oldest beds are exposed. Further east, a tighter [[syncline]] has a gentle [[plunge]] to the south.",
      "A [[normal fault]] cuts the eastern limb: the [[hanging wall]] has moved down relative to the [[footwall]]. The fault plane carries [[slickensides]] that show the direction of slip, and a soft clay [[fault gouge]] up to 20 cm thick. Several parallel normal faults have produced a small [[horst]] and [[graben]] system in the valley.",
      "The range front, in contrast, is a [[thrust fault]] that pushed older rocks up and over younger ones. Vertical [[joint]] sets cross the limestone without any offset. At the base of the ridge, an [[unconformity]] separates the limestone from older, folded rocks."
    ],
    comprehension: [
      {
        question: "In which direction do the beds dip?",
        answer: "To the east",
        distractors: ["To the west", "To the north", "They are horizontal"]
      },
      {
        question: "What is exposed in the core of the anticline?",
        answer: "The oldest beds",
        distractors: ["The youngest beds", "Fault gouge", "The unconformity"]
      },
      {
        question: "What do the slickensides show?",
        answer: "The direction of slip",
        distractors: [
          "The age of the beds",
          "The thickness of the gouge",
          "The position of the unconformity"
        ]
      }
    ],
    trueFalse: [
      { statement: "In the normal fault, the hanging wall moved up.", answer: false },
      { statement: "The joints show no offset.", answer: true },
      { statement: "The thrust fault placed older rocks over younger rocks.", answer: true }
    ],
    gaps: {
      sentences: [
        {
          text: "A down-dropped block between two normal faults is a ___.",
          answers: ["graben"]
        },
        {
          text: "The soft clay along the fault plane is called fault ___.",
          answers: ["gouge", "fault gouge"]
        },
        { text: "The syncline has a gentle ___ to the south.", answers: ["plunge"] },
        {
          text: "An ___ separates the limestone from older, folded rocks.",
          answers: ["unconformity"]
        }
      ],
      extraWords: ["horst", "hinge"]
    },
    match: ["hinge", "limb", "horst", "strike"]
  },
  {
    id: "from-satellite-image-to-drill-target",
    unit: 2,
    category: "gp",
    title: "From satellite image to drill target",
    figure: { diagram: "ip", caption: "Electrode array of a ground IP survey." },
    paragraphs: [
      "The exploration team started with [[remote sensing]]. A [[satellite image]] from a [[multispectral]] sensor was processed with a [[band ratio]] to highlight clay alteration, and a shaded [[digital elevation model]] revealed a northeast-trending [[lineament]] across the area. With a [[spatial resolution]] of 15 meters, each [[pixel]] was too large to resolve small outcrops.",
      "Next, an [[airborne survey]] was flown with a [[line spacing]] of 100 meters. The [[magnetic survey]] showed a circular [[magnetic anomaly]] over a buried intrusion, while the [[radiometric survey]] detected high potassium, consistent with potassic alteration.",
      "On the ground, an [[induced polarization]] survey measured [[chargeability]] and [[resistivity]] along six lines. A 3D [[inversion]] of the data produced a chargeable shell around the intrusion, the typical pyrite halo of a porphyry system. Finally, an [[electromagnetic survey]] found no strong [[conductor]], so massive sulfides were considered unlikely."
    ],
    comprehension: [
      {
        question: "What did the band ratio highlight?",
        answer: "Clay alteration",
        distractors: ["Magnetite", "Massive sulfides", "The drainage network"]
      },
      {
        question: "Why could small outcrops not be resolved in the image?",
        answer: "Each pixel was too large",
        distractors: [
          "The image was cloudy",
          "The sensor was hyperspectral",
          "The line spacing was too wide"
        ]
      },
      {
        question: "What did the 3D inversion of the IP data show?",
        answer: "A chargeable shell around the intrusion",
        distractors: ["A strong conductor", "A dense body at depth", "A new lineament"]
      }
    ],
    trueFalse: [
      { statement: "The magnetic anomaly was detected by the airborne survey.", answer: true },
      { statement: "The radiometric survey detected low potassium.", answer: false },
      { statement: "The electromagnetic survey found a strong conductor.", answer: false }
    ],
    gaps: {
      sentences: [
        { text: "A northeast-trending ___ crosses the area.", answers: ["lineament"] },
        { text: "The IP survey measured ___ and resistivity.", answers: ["chargeability"] },
        {
          text: "A 3D ___ of the data produced a model of the subsurface.",
          answers: ["inversion"]
        },
        { text: "Each ___ of the image covers 15 by 15 meters.", answers: ["pixel"] }
      ],
      extraWords: ["conductor", "reflectance"]
    },
    match: ["band ratio", "magnetic anomaly", "conductor", "spatial resolution"]
  },
  {
    id: "following-a-geochemical-trail",
    unit: 2,
    category: "gc",
    title: "Following a geochemical trail",
    figure: { diagram: "stream", caption: "Stream sediment sample sites in a drainage network." },
    paragraphs: [
      "In the first stage, [[stream sediment sampling]] covered 400 square kilometers. Each [[sample]] represented a [[catchment]] of about five square kilometers. Results of [[multi-element analysis]] showed copper well above [[background]] in two drainages, together with molybdenum, a useful [[pathfinder element]].",
      "The team then started [[soil sampling]] on a 50-meter grid upstream. Values above a [[threshold]] of 150 [[parts per million]] copper defined a [[geochemical anomaly]] 800 meters long, surrounded by a wider [[dispersion halo]] of zinc.",
      "To make the data reliable, the [[QA/QC]] program inserted a [[blank]], a [[duplicate]] and a [[certified reference material]] in every batch of twenty samples. All samples followed a documented [[chain of custody]] to the laboratory, where [[sample preparation]] included drying, crushing and pulverizing. Gold was analyzed by [[fire assay]] with a [[detection limit]] of 0.005 grams per tonne."
    ],
    comprehension: [
      {
        question: "What did each stream sediment sample represent?",
        answer: "A catchment of about five square kilometers",
        distractors: ["A single outcrop", "One drill interval", "One soil pit"]
      },
      {
        question: "Which element was used as a pathfinder?",
        answer: "Molybdenum",
        distractors: ["Copper", "Gold", "Zinc"]
      },
      {
        question: "How often were control samples inserted?",
        answer: "In every batch of twenty samples",
        distractors: ["Once per drill hole", "Only at the end of the program", "They were not used"]
      }
    ],
    trueFalse: [
      { statement: "Soil sampling was done on a 50-meter grid.", answer: true },
      { statement: "The zinc halo is narrower than the copper anomaly.", answer: false },
      { statement: "Gold was analyzed with a portable XRF.", answer: false }
    ],
    gaps: {
      sentences: [
        { text: "Values above the ___ were considered anomalous.", answers: ["threshold"] },
        {
          text: "A ___ has negligible target analyte content and helps detect contamination.",
          answers: ["blank"]
        },
        { text: "The chain of ___ records who handled the samples.", answers: ["custody"] },
        {
          text: "Drying, crushing and pulverizing are steps of sample ___.",
          answers: ["preparation"]
        }
      ],
      extraWords: ["grade", "duplicate"]
    },
    match: ["pathfinder element", "background", "duplicate", "detection limit"]
  },
  {
    id: "mapping-a-gossan-and-drilling-the-target",
    unit: 2,
    category: "mp",
    title: "Mapping a gossan and drilling the target",
    figure: { diagram: "geomap", caption: "A simple geological map with its legend." },
    paragraphs: [
      "Before going to the field, the geologist prepared a [[base map]] at a [[scale]] of 1:5,000 from a [[topographic map]] and planned each [[traverse]] across the main structures. Positions were recorded with a [[GPS]], and orientations were measured with a [[compass-clinometer]].",
      "On a hilltop, a red [[gossan]] covered an area of 300 by 200 meters, and mineralized [[float]] found downslope was traced back to it. The [[mapping]] showed a sharp [[contact]] between a porphyritic intrusion and limestone, and strong phyllic [[alteration]] in the intrusion. All observations were written in the [[field notebook]] and later drawn on the [[geological map]].",
      "A [[trench]] was dug across the gossan, and a [[channel sample]] was cut every two meters along its floor. Two holes were then drilled by [[diamond drilling]]. During [[logging]], the geologist measured [[core recovery]] and marked each [[interval]] for sampling; the best result was 1.1% copper over 36 meters of [[drill core]]. A [[cross-section]] through both holes showed the dip of the mineralized zone."
    ],
    comprehension: [
      {
        question: "Which tool was used to measure orientations?",
        answer: "A compass-clinometer",
        distractors: ["A GPS", "A magnetometer", "A portable XRF"]
      },
      {
        question: "Where was the mineralized float found?",
        answer: "Downslope from the gossan",
        distractors: ["Inside the trench", "In the drill core", "On top of the gossan"]
      },
      {
        question: "What did the cross-section show?",
        answer: "The dip of the mineralized zone",
        distractors: ["The scale of the base map", "The color of the gossan", "The core recovery"]
      }
    ],
    trueFalse: [
      { statement: "The base map was prepared at a scale of 1:5,000.", answer: true },
      {
        statement: "The contact between the intrusion and the limestone was gradual.",
        answer: false
      },
      { statement: "Channel samples were cut along the floor of the trench.", answer: true }
    ],
    gaps: {
      sentences: [
        { text: "Positions were recorded with a ___.", answers: ["GPS"] },
        { text: "Loose mineralized rocks found downslope are called ___.", answers: ["float"] },
        { text: "Before sampling, each ___ of core was marked.", answers: ["interval"] },
        {
          text: "The geologist planned each ___ across the main structures.",
          answers: ["traverse"]
        }
      ],
      extraWords: ["legend", "trench"]
    },
    match: ["gossan", "contact", "core recovery", "logging"]
  },
  {
    id: "tracing-an-ore-delivery",
    unit: 3,
    category: "op",
    title: "Tracing an ore delivery",
    figure: {
      diagram: "opStockpile",
      caption: "A conveyor builds a storage pile. The delivery record below describes a separate truck-fed pile."
    },
    paragraphs: [
      "At the start of the day shift, the [[grade control]] geologist marked two loading areas on the same [[bench]]. Trucks carried ore from the eastern [[working face]] to the north [[stockpile]]. Material from the western face was classified as [[waste rock]] and went to the west dump.",
      "Before lunch, eight trucks each delivered one load of ore. Each truck reported a [[payload]] of 75 tonnes. The stockpile received 600 tonnes. The [[haul road]] stayed open, and no loads went directly from the pit to the plant.",
      "One delivery ticket showed the correct mass but lacked a destination. The [[dispatch]] log confirmed that the load was part of the eight deliveries to the north pile. At the [[shift handover]], the outgoing supervisor asked the incoming crew to correct the ticket. Counting the ticket as an extra load would overstate the ore delivered."
    ],
    comprehension: [
      {
        question: "Where did the ore from the eastern face go?",
        answer: "To the north stockpile",
        distractors: ["Directly to the plant", "To the west dump", "To an underground level"]
      },
      {
        question: "What did the incomplete ticket lack?",
        answer: "The destination",
        distractors: ["The payload", "The number of trucks in the fleet", "The ore classification"]
      },
      {
        question: "Why should the crew avoid adding another 75 tonnes?",
        answer: "The load was already in the dispatch total",
        distractors: ["The road was closed", "The truck was empty", "Every load went to the dump"]
      }
    ],
    trueFalse: [
      {
        statement: "Ore and waste rock came from different faces on the same bench.",
        answer: true
      },
      { statement: "Eight ore loads went directly to the plant.", answer: false },
      { statement: "The incoming crew was asked to correct a delivery ticket.", answer: true }
    ],
    gaps: {
      sentences: [
        { text: "The mass carried by each truck was its ___.", answers: ["payload"] },
        {
          text: "The trucks used the ___ between the pit and the pile.",
          answers: ["haul road"]
        },
        { text: "The ___ log identified the missing destination.", answers: ["dispatch"] },
        {
          text: "The crews discussed the ticket at the ___.",
          answers: ["shift handover", "shift handoff"]
        }
      ],
      extraWords: ["downtime", "stope"]
    },
    match: ["bench", "working face", "stockpile", "waste rock"]
  },
  {
    id: "where-did-the-copper-go",
    unit: 4,
    category: "met",
    title: "Where did the copper go?",
    figure: {
      diagram: "metFlotation",
      caption: "Selected mineral particles rise with bubbles and leave the flotation cell in the froth."
    },
    paragraphs: [
      "A training plant treated 1,000 dry tonnes of sulfide ore in a complete test run. The [[head grade]] was 1.0% copper, so the [[plant feed]] contained 10 tonnes of copper. A [[crusher]] reduced the rock size before a [[ball mill]] ground the ore.",
      "The ground ore entered the [[flotation]] circuit as a [[slurry]]. The circuit produced 36 dry tonnes of [[concentrate]] at 25% copper. That product contained 9 tonnes of copper. The remaining 964 dry tonnes left as [[tailings]], carrying 1 tonne of copper.",
      "The test started and ended with the same amount of material in the circuit. The engineer checked the dry-solids [[mass balance]]: 36 plus 964 equals 1,000 tonnes. To report [[copper recovery]] to concentrate, she divided the copper in the concentrate by the copper in the feed. Her report listed two different results: concentrate grade, 25% copper; copper recovery, 90%."
    ],
    comprehension: [
      {
        question: "How much copper entered the test?",
        answer: "10 tonnes",
        distractors: ["1 tonne", "36 tonnes", "1,000 tonnes"]
      },
      {
        question: "Which calculation gives the copper recovered to concentrate, in tonnes?",
        answer: "36 × 0.25",
        distractors: ["1,000 × 0.25", "36 × 0.01", "964 × 0.25"]
      },
      {
        question: "What does 90% describe in this report?",
        answer: "The share of feed copper recovered to concentrate",
        distractors: [
          "The copper grade of the concentrate",
          "The share of feed solids sent to concentrate",
          "The copper grade of the tailings"
        ]
      }
    ],
    trueFalse: [
      { statement: "The feed and both products are reported on a dry basis.", answer: true },
      { statement: "The concentrate contained 25 tonnes of copper.", answer: false },
      { statement: "One tonne of copper left the circuit in the tailings.", answer: true }
    ],
    gaps: {
      sentences: [
        { text: "The ___ ground ore after the crusher.", answers: ["ball mill"] },
        { text: "The ground ore and water formed a ___.", answers: ["slurry"] },
        {
          text: "Bubbles carried selected particles upward during ___.",
          answers: ["flotation", "froth flotation"]
        },
        {
          text: "The engineer added the two dry product masses to check the ___.",
          answers: ["mass balance"]
        }
      ],
      extraWords: ["thickener", "leaching"]
    },
    match: ["head grade", "concentrate", "tailings", "copper recovery"]
  },
  {
    id: "blasting-the-next-bench",
    unit: 3,
    category: "db",
    title: "Blasting the next bench",
    figure: { diagram: "opBlastPattern", caption: "Plan view of a drill pattern. Burden is measured toward the free face; spacing is measured along a row." },
    paragraphs: [
      "On Monday the drill crew finished the [[drill pattern]] for Bench 14. The engineer had designed 48 holes in four rows. Each [[blasthole]] was 10 meters deep, with a [[burden]] of 5 meters to the free face and a [[spacing]] of 6 meters between holes in the same row.",
      "On Tuesday the blasting crew loaded the holes with emulsion explosive and filled the top 3 meters of each hole with [[stemming]]. Good stemming keeps the explosive energy in the rock and reduces [[flyrock]]. The planned [[powder factor]] was 0.30 kilograms of explosive per tonne of rock.",
      "Before the blast, guards closed every road into the [[exclusion zone]], and the supervisor confirmed by radio that all people and equipment were outside it. After the blast, the blaster inspected the broken rock and found a [[misfire]] in the last row. The area stayed closed until the charge was made safe. The next day, the [[shovel]] operator reported good [[fragmentation]] and fast loading."
    ],
    comprehension: [
      {
        question: "How far apart are the holes in the same row?",
        answer: "6 meters",
        distractors: ["5 meters", "10 meters", "3 meters"]
      },
      {
        question: "Why is stemming placed at the top of each hole?",
        answer: "To keep the explosive energy in the rock",
        distractors: ["To mark the hole for the shovel", "To measure the depth of the hole", "To replace the explosive in the last row"]
      },
      {
        question: "Why did the area stay closed after the blast?",
        answer: "A charge in the last row had not detonated",
        distractors: ["The fragmentation was poor", "The guards had not arrived", "Flyrock had damaged the shovel"]
      }
    ],
    trueFalse: [
      { statement: "Each blasthole was 10 meters deep.", answer: true },
      { statement: "The burden was measured between holes in the same row.", answer: false },
      { statement: "The shovel operator reported poor fragmentation.", answer: false }
    ],
    gaps: {
      sentences: [
        { text: "The distance from the first row to the free face is the ___.", answers: ["burden"] },
        { text: "Crushed rock placed at the top of a loaded hole is called ___.", answers: ["stemming"] },
        { text: "The exclusion zone protects people from ___.", answers: ["flyrock", "fly rock"] },
        { text: "A charge that fails to detonate is a ___.", answers: ["misfire"] }
      ],
      extraWords: ["spacing", "payload"]
    },
    match: ["drill pattern", "powder factor", "fragmentation", "exclusion zone"]
  },
  {
    id: "a-night-shift-underground",
    unit: 3,
    category: "ug",
    title: "A night shift underground",
    figure: { diagram: "opStope", caption: "A stope between two access levels. The crew in this reading works on level 2." },
    paragraphs: [
      "The night crew drove down the [[ramp]] to level 2 of the underground mine. At the start of the shift, the supervisor checked the [[ventilation]] readings and the gas monitors. Fresh air was reaching every working area, so diesel equipment could enter.",
      "In the main [[drift]], a new round had been blasted at the end of the day shift. Before anyone worked under the new roof, a miner carried out [[scaling]] to bring down loose rock. The bolting crew then installed a [[rock bolt]] every 1.5 meters and sprayed a layer of [[shotcrete]]. Until this [[ground support]] was complete, the end of the drift was marked as a [[hazard]] area and no one could enter it.",
      "Meanwhile, loaders moved ore from the [[stope]] to an ore pass, and the ore was later hoisted to the surface through the [[shaft]]. A neighboring stope, already empty, was being filled with paste [[backfill]] so that the next stope beside it could be mined safely. The backfill pipe reached the empty stope through a [[crosscut]] from the ramp."
    ],
    comprehension: [
      {
        question: "What did the supervisor check before diesel equipment entered?",
        answer: "The ventilation readings",
        distractors: ["The rock bolts", "The backfill pipe", "The shaft"]
      },
      {
        question: "What was done before the bolting crew started?",
        answer: "Loose rock was brought down by scaling",
        distractors: ["Shotcrete was sprayed", "The stope was backfilled", "The ore was hoisted"]
      },
      {
        question: "Why was the empty stope filled with backfill?",
        answer: "So that the stope beside it could be mined safely",
        distractors: ["To improve the ventilation", "To store waste rock from the surface", "To make the shaft deeper"]
      }
    ],
    trueFalse: [
      { statement: "The ore was hoisted to the surface through the shaft.", answer: true },
      { statement: "Rock bolts were installed before scaling.", answer: false },
      { statement: "Workers could enter the end of the drift before ground support was complete.", answer: false }
    ],
    gaps: {
      sentences: [
        { text: "Removing loose rock from the roof is called ___.", answers: ["scaling"] },
        { text: "Concrete sprayed onto the rock is called ___.", answers: ["shotcrete"] },
        { text: "The crew drove down the ___ to level 2.", answers: ["ramp"] },
        { text: "Paste ___ was placed in the empty stope.", answers: ["backfill"] }
      ],
      extraWords: ["raise", "lockout"]
    },
    match: ["drift", "ground support", "ventilation", "crosscut"]
  },
  {
    id: "inside-the-grinding-circuit",
    unit: 4,
    category: "cm",
    title: "Inside the grinding circuit",
    figure: { diagram: "metBallMill", caption: "A ball mill in cross-section. Steel balls and ore rise with the shell and fall back." },
    paragraphs: [
      "Trucks tip [[run-of-mine ore]] into a [[jaw crusher]], which breaks the largest blocks. A vibrating [[screen]] removes the fine material, and the crushed ore is stored on a stockpile before it feeds the [[SAG mill]]. Together, these steps of [[comminution]] use more energy than any other part of the plant.",
      "Ground ore from both mills is pumped to a cluster of hydrocyclones. In each [[hydrocyclone]], fine particles leave in the overflow and go to flotation. Coarse particles leave in the underflow and return to the [[ball mill]] for more grinding. This returned material is the [[circulating load]], and on this circuit it is normally about 250 percent of the new feed.",
      "The target [[grind size]] is a P80 of 150 microns: 80 percent of the particles must pass a 150-micron screen. If the grind is too coarse, valuable minerals stay locked in gangue and [[liberation]] is poor. If it is too fine, the mills use extra energy. On Tuesday, the control room raised the mill feed rate. The cyclone overflow became coarser, and the P80 rose to 190 microns."
    ],
    comprehension: [
      {
        question: "Where do coarse particles from the hydrocyclones go?",
        answer: "Back to the ball mill",
        distractors: ["To flotation", "To the jaw crusher", "To the stockpile"]
      },
      {
        question: "What does a P80 of 150 microns mean?",
        answer: "80 percent of the particles pass 150 microns",
        distractors: ["150 percent of the feed returns to the mill", "80 percent of the copper is liberated", "The mill processes 150 tonnes per hour"]
      },
      {
        question: "What happened after the feed rate was raised?",
        answer: "The grind became coarser",
        distractors: ["The grind became finer", "The circulating load stopped", "The jaw crusher stopped"]
      }
    ],
    trueFalse: [
      { statement: "Comminution uses more energy than any other part of the plant.", answer: true },
      { statement: "Fine particles leave the hydrocyclones in the underflow.", answer: false },
      { statement: "A grind that is too coarse can leave valuable minerals locked in gangue.", answer: true }
    ],
    gaps: {
      sentences: [
        { text: "A ___ separates fine particles from coarse ones by swirling the slurry.", answers: ["hydrocyclone", "cyclone"] },
        { text: "The coarse material returned to the mill is the ___.", answers: ["circulating load"] },
        { text: "Crushing and grinding together are called ___.", answers: ["comminution"] },
        { text: "A vibrating ___ removes the fine material after crushing.", answers: ["screen"] }
      ],
      extraWords: ["thickener", "liberation"]
    },
    match: ["jaw crusher", "SAG mill", "grind size", "run-of-mine ore"]
  },
  {
    id: "from-heap-to-cathode",
    unit: 4,
    category: "hy",
    title: "From heap to cathode",
    figure: { diagram: "metHeapLeach", caption: "A leach heap. Solution drains from its base into a pond and goes to SX-EW." },
    paragraphs: [
      "Oxide ore from the pit is crushed and stacked in a heap on a lined pad. In [[heap leaching]], drip lines on top of the heap apply dilute sulfuric acid at an [[irrigation rate]] of 10 liters per hour per square meter. As the solution moves down through the ore, [[leaching]] dissolves copper minerals such as [[malachite]].",
      "The [[pregnant leach solution]] drains from the base of the heap into a pond. It carries about 3 grams of copper per liter, together with iron and other impurities. In [[solvent extraction]], an organic liquid picks up the copper and leaves most of the impurities behind. The solution that remains, called [[raffinate]], still contains acid, so it is pumped back to irrigate the heap.",
      "The organic liquid then releases the copper into a clean, strong electrolyte. In the [[electrowinning]] tank house, an electric current deposits the copper onto steel plates. After seven days, each [[cathode]] is harvested and the copper sheets are stripped off for sale. Ore that contains [[calcite]] raises [[acid consumption]], because the acid dissolves the calcite as well as the copper minerals."
    ],
    comprehension: [
      {
        question: "What carries the copper out of the heap?",
        answer: "The pregnant leach solution",
        distractors: ["The raffinate", "The organic liquid", "The electrolyte in the tank house"]
      },
      {
        question: "Why is raffinate pumped back to the heap?",
        answer: "It still contains acid",
        distractors: ["It contains the most copper", "It is clean electrolyte", "It removes calcite from the pond"]
      },
      {
        question: "Why does calcite in the ore matter?",
        answer: "It increases acid consumption",
        distractors: ["It is the main copper mineral", "It improves the irrigation rate", "It plates onto the cathodes"]
      }
    ],
    trueFalse: [
      { statement: "The heap is irrigated with dilute sulfuric acid.", answer: true },
      { statement: "Solvent extraction leaves most of the impurities behind.", answer: true },
      { statement: "Cathodes are harvested after seven hours.", answer: false }
    ],
    gaps: {
      sentences: [
        { text: "The solution left after solvent extraction is called ___.", answers: ["raffinate"] },
        { text: "Copper is deposited on each ___ in the tank house.", answers: ["cathode"] },
        { text: "The volume of solution applied per square meter per hour is the ___.", answers: ["irrigation rate"] },
        { text: "Copper is recovered from the electrolyte by ___.", answers: ["electrowinning"] }
      ],
      extraWords: ["thickener", "frother"]
    },
    match: ["heap leaching", "pregnant leach solution", "solvent extraction", "acid consumption"]
  }
];
