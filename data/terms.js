// Vocabulary terms.
//
// id            Stable key used to save each learner's progress. Never change or reuse it;
//               fixing the spelling of `en` is safe as long as `id` stays the same.
// category      A key of GEO.categories (data/units.js).
// en, es        The English term and its Spanish translation.
// definition    English definition, used in vocabulary and listening exercises.
// example       English sentence that must contain `en` (it becomes a fill-in-the-blank).
// diagram       Optional key of a drawing in js/diagrams.js. A drawing used by exactly one
//               term also appears in the "Diagramas" quiz.
// alternatives  Optional other spellings accepted as correct answers.
//
// Readings refer to terms by their `en` text. Run check.html after editing.
window.GEO = window.GEO || {};

GEO.terms = [
  {
    id: "quartz",
    category: "m",
    en: "quartz",
    es: "cuarzo",
    definition: "A hard silicate mineral (SiO2) with no cleavage and a glassy luster.",
    example: "The vein is made of milky quartz with minor pyrite.",
    diagram: "quartz"
  },
  {
    id: "feldspar",
    category: "m",
    en: "feldspar",
    es: "feldespato",
    definition: "The most abundant group of rock-forming silicate minerals in the crust.",
    example: "Pink feldspar gives this granite its color."
  },
  {
    id: "plagioclase",
    category: "m",
    en: "plagioclase",
    es: "plagioclasa",
    definition: "A sodium–calcium feldspar that often shows fine parallel twinning stripes.",
    example: "Plagioclase is the main light-colored mineral in gabbro.",
    diagram: "plag"
  },
  {
    id: "mica",
    category: "m",
    en: "mica",
    es: "mica",
    definition: "A sheet silicate that splits into thin, flexible flakes.",
    example: "Muscovite is a light-colored mica common in schist.",
    diagram: "mica"
  },
  {
    id: "pyrite",
    category: "m",
    en: "pyrite",
    es: "pirita",
    definition: "A brassy iron sulfide (FeS2), often called fool's gold.",
    example: "Cubic pyrite crystals are scattered through the shale.",
    diagram: "pyrite"
  },
  {
    id: "chalcopyrite",
    category: "m",
    en: "chalcopyrite",
    es: "calcopirita",
    definition: "A copper–iron sulfide (CuFeS2), the most important copper ore mineral.",
    example: "Chalcopyrite occurs as disseminated grains in the potassic zone."
  },
  {
    id: "bornite",
    category: "m",
    en: "bornite",
    es: "bornita",
    definition: "A copper–iron sulfide with a purple-blue tarnish, nicknamed peacock ore.",
    example: "Bornite is common in the high-grade core of the porphyry."
  },
  {
    id: "chalcocite",
    category: "m",
    en: "chalcocite",
    es: "calcosina",
    definition: "A dark gray copper sulfide (Cu2S) typical of supergene enrichment zones.",
    example: "A blanket of chalcocite lies just below the water table."
  },
  {
    id: "malachite",
    category: "m",
    en: "malachite",
    es: "malaquita",
    definition: "A green copper carbonate that forms in the oxidized zone of copper deposits.",
    example: "Bright green malachite stains the fractures near surface.",
    diagram: "malachite"
  },
  {
    id: "galena",
    category: "m",
    en: "galena",
    es: "galena",
    definition: "A heavy, silver-gray lead sulfide (PbS) with perfect cubic cleavage.",
    example: "Galena breaks into small, shiny cubes.",
    diagram: "galena"
  },
  {
    id: "sphalerite",
    category: "m",
    en: "sphalerite",
    es: "esfalerita",
    definition: "A zinc sulfide (ZnS), the main ore mineral of zinc.",
    example: "Brown sphalerite occurs with galena in the vein."
  },
  {
    id: "hematite",
    category: "m",
    en: "hematite",
    es: "hematita",
    definition: "An iron oxide (Fe2O3) with a characteristic reddish-brown streak.",
    example: "The weathered outcrop is stained red by hematite."
  },
  {
    id: "magnetite",
    category: "m",
    en: "magnetite",
    es: "magnetita",
    definition: "A black iron oxide (Fe3O4) that is strongly attracted to a magnet.",
    example: "The magnetometer survey detected abundant magnetite at depth.",
    diagram: "magnetite"
  },
  {
    id: "chromite",
    category: "m",
    en: "chromite",
    es: "cromita",
    definition: "A black chromium–iron oxide that forms pods in mantle peridotite.",
    example: "Massive chromite pods were mined in the ophiolite.",
    diagram: "chromite"
  },
  {
    id: "calcite",
    category: "m",
    en: "calcite",
    es: "calcita",
    definition: "A calcium carbonate mineral that fizzes in dilute hydrochloric acid.",
    example: "The calcite in the vein reacted vigorously with the acid.",
    diagram: "calcite"
  },
  {
    id: "gypsum",
    category: "m",
    en: "gypsum",
    es: "yeso",
    definition: "A soft calcium sulfate mineral (hardness 2) that can be scratched with a fingernail.",
    example: "Gypsum forms when seawater evaporates in shallow basins.",
    diagram: "gypsum"
  },
  {
    id: "garnet",
    category: "m",
    en: "garnet",
    es: "granate",
    definition: "A hard silicate mineral that often grows as well-formed twelve-sided crystals.",
    example: "Red garnet crystals stand out in the schist.",
    diagram: "garnet"
  },
  {
    id: "olivine",
    category: "m",
    en: "olivine",
    es: "olivino",
    definition: "A green magnesium–iron silicate typical of mantle rocks.",
    example: "Fresh olivine is rare because it alters easily to serpentine."
  },
  {
    id: "pyroxene",
    category: "m",
    en: "pyroxene",
    es: "piroxeno",
    definition: "A group of dark silicate minerals with two cleavages at about 90 degrees.",
    example: "The gabbro is composed of plagioclase and pyroxene.",
    diagram: "pyx"
  },
  {
    id: "serpentine",
    category: "m",
    en: "serpentine",
    es: "serpentina",
    definition: "A green, soapy-feeling mineral group formed by hydration of olivine.",
    example: "The peridotite is partly replaced by serpentine."
  },
  {
    id: "cleavage",
    category: "m",
    en: "cleavage",
    es: "clivaje",
    definition: "The tendency of a mineral to break along flat planes of weakness.",
    example: "Mica has perfect cleavage in one direction.",
    diagram: "cleavage"
  },
  {
    id: "fracture",
    category: "m",
    en: "fracture",
    es: "fractura",
    definition: "Breakage of a mineral along irregular or curved surfaces, not along planes.",
    example: "Quartz shows a conchoidal fracture, like broken glass.",
    diagram: "fracture"
  },
  {
    id: "luster",
    category: "m",
    en: "luster",
    es: "brillo",
    definition: "The way a mineral surface reflects light, for example metallic or glassy.",
    example: "Galena has a bright metallic luster.",
    diagram: "luster",
    alternatives: ["lustre"]
  },
  {
    id: "streak",
    category: "m",
    en: "streak",
    es: "raya",
    definition: "The color of a mineral's powder when rubbed on unglazed porcelain.",
    example: "Hematite has a reddish-brown streak.",
    diagram: "streak"
  },
  {
    id: "hardness",
    category: "m",
    en: "hardness",
    es: "dureza",
    definition: "The resistance of a mineral to scratching, measured on the Mohs scale.",
    example: "Quartz has a hardness of seven on the Mohs scale.",
    diagram: "hardness"
  },
  {
    id: "crystal-habit",
    category: "m",
    en: "crystal habit",
    es: "hábito cristalino",
    definition: "The typical external shape in which a mineral grows, such as cubic or prismatic.",
    example: "Asbestos minerals have a fibrous crystal habit.",
    diagram: "habit",
    alternatives: ["habit"]
  },
  {
    id: "specific-gravity",
    category: "m",
    en: "specific gravity",
    es: "peso específico",
    definition: "The density of a mineral compared with the density of water.",
    example: "Galena has a high specific gravity of about 7.5.",
    diagram: "sg",
    alternatives: ["relative density"]
  },
  {
    id: "tarnish",
    category: "m",
    en: "tarnish",
    es: "pátina (empañamiento)",
    definition: "A thin, often colorful film that forms on a mineral surface exposed to air.",
    example: "The purple tarnish on bornite develops within days.",
    diagram: "tarnish"
  },
  {
    id: "ore-mineral",
    category: "m",
    en: "ore mineral",
    es: "mineral de mena",
    definition: "A mineral from which a metal can be extracted at a profit.",
    example: "Chalcopyrite is the main ore mineral at this mine.",
    diagram: "ore",
    alternatives: ["ore"]
  },
  {
    id: "gangue",
    category: "m",
    en: "gangue",
    es: "ganga",
    definition: "The worthless minerals that surround the ore minerals.",
    example: "The gangue consists mostly of quartz and calcite.",
    diagram: "gangue"
  },
  {
    id: "igneous-rock",
    category: "r",
    en: "igneous rock",
    es: "roca ígnea",
    definition: "A rock formed by the cooling and solidification of magma or lava.",
    example: "Granite is an igneous rock that crystallized at depth."
  },
  {
    id: "sedimentary-rock",
    category: "r",
    en: "sedimentary rock",
    es: "roca sedimentaria",
    definition: "A rock formed by the deposition and cementation of sediments.",
    example: "Sandstone is a common sedimentary rock."
  },
  {
    id: "metamorphic-rock",
    category: "r",
    en: "metamorphic rock",
    es: "roca metamórfica",
    definition: "A rock transformed by heat, pressure or fluids without melting.",
    example: "Marble is a metamorphic rock derived from limestone."
  },
  {
    id: "granite",
    category: "r",
    en: "granite",
    es: "granito",
    definition: "A coarse-grained, light-colored plutonic rock rich in quartz and feldspar.",
    example: "The granite intrusion cuts the older sedimentary rocks.",
    diagram: "granite"
  },
  {
    id: "diorite",
    category: "r",
    en: "diorite",
    es: "diorita",
    definition: "A coarse-grained plutonic rock of intermediate composition, speckled black and white.",
    example: "The diorite stock is surrounded by a halo of alteration.",
    diagram: "diorite"
  },
  {
    id: "gabbro",
    category: "r",
    en: "gabbro",
    es: "gabro",
    definition: "A dark, coarse-grained plutonic rock made of plagioclase and pyroxene.",
    example: "Layered gabbro forms the lower oceanic crust.",
    diagram: "gabbro"
  },
  {
    id: "basalt",
    category: "r",
    en: "basalt",
    es: "basalto",
    definition: "A dark, fine-grained volcanic rock formed from rapidly cooled lava.",
    example: "Pillow basalt forms when lava erupts under the sea.",
    diagram: "basalt"
  },
  {
    id: "andesite",
    category: "r",
    en: "andesite",
    es: "andesita",
    definition: "A gray, fine-grained volcanic rock of intermediate composition, typical of the Andes.",
    example: "The stratovolcano is built of andesite lava flows."
  },
  {
    id: "rhyolite",
    category: "r",
    en: "rhyolite",
    es: "riolita",
    definition: "A light-colored, silica-rich volcanic rock, the fine-grained equivalent of granite.",
    example: "Flow-banded rhyolite caps the hill."
  },
  {
    id: "peridotite",
    category: "r",
    en: "peridotite",
    es: "peridotita",
    definition: "An ultramafic rock composed mostly of olivine and pyroxene.",
    example: "Peridotite makes up most of the upper mantle.",
    diagram: "peridotite"
  },
  {
    id: "porphyry",
    category: "r",
    en: "porphyry",
    es: "pórfido",
    definition: "An igneous rock with large crystals set in a fine-grained groundmass.",
    example: "The copper deposit is centered on a quartz monzonite porphyry.",
    diagram: "porphyry"
  },
  {
    id: "phenocryst",
    category: "r",
    en: "phenocryst",
    es: "fenocristal",
    definition: "A large, early-formed crystal in a finer-grained igneous rock.",
    example: "Each phenocryst of feldspar is about one centimeter long.",
    diagram: "pheno"
  },
  {
    id: "tuff",
    category: "r",
    en: "tuff",
    es: "toba",
    definition: "A rock made of consolidated volcanic ash.",
    example: "The welded tuff was deposited by a hot pyroclastic flow."
  },
  {
    id: "limestone",
    category: "r",
    en: "limestone",
    es: "caliza",
    definition: "A sedimentary rock composed mainly of calcium carbonate.",
    example: "The limestone contains abundant fossil shells.",
    diagram: "limestone"
  },
  {
    id: "sandstone",
    category: "r",
    en: "sandstone",
    es: "arenisca",
    definition: "A sedimentary rock made of sand-sized grains cemented together.",
    example: "The sandstone is well sorted and cross-bedded.",
    diagram: "sandstone"
  },
  {
    id: "shale",
    category: "r",
    en: "shale",
    es: "lutita",
    definition: "A fine-grained sedimentary rock that splits into thin layers.",
    example: "Black shale can be rich in organic matter.",
    diagram: "shale"
  },
  {
    id: "conglomerate",
    category: "r",
    en: "conglomerate",
    es: "conglomerado",
    definition: "A sedimentary rock of rounded pebbles in a finer matrix.",
    example: "The conglomerate was deposited by a fast-flowing river.",
    diagram: "conglomerate"
  },
  {
    id: "breccia",
    category: "r",
    en: "breccia",
    es: "brecha",
    definition: "A rock made of angular fragments cemented together.",
    example: "The hydrothermal breccia is cemented by tourmaline and chalcopyrite.",
    diagram: "breccia"
  },
  {
    id: "slate",
    category: "r",
    en: "slate",
    es: "pizarra",
    definition: "A fine-grained metamorphic rock that splits into thin, flat sheets.",
    example: "Roofing tiles are often made of slate.",
    diagram: "slate"
  },
  {
    id: "schist",
    category: "r",
    en: "schist",
    es: "esquisto",
    definition: "A metamorphic rock with strong foliation and visible mica flakes.",
    example: "The schist shines because of its abundant mica.",
    diagram: "schist"
  },
  {
    id: "gneiss",
    category: "r",
    en: "gneiss",
    es: "gneis",
    definition: "A high-grade metamorphic rock with alternating light and dark bands.",
    example: "The gneiss shows bands of quartz-feldspar and biotite.",
    diagram: "gneiss"
  },
  {
    id: "marble",
    category: "r",
    en: "marble",
    es: "mármol",
    definition: "A metamorphic rock formed by recrystallization of limestone.",
    example: "White marble is quarried for buildings.",
    diagram: "marble"
  },
  {
    id: "quartzite",
    category: "r",
    en: "quartzite",
    es: "cuarcita",
    definition: "A very hard metamorphic rock formed from quartz-rich sandstone.",
    example: "The ridge is held up by resistant quartzite."
  },
  {
    id: "outcrop",
    category: "r",
    en: "outcrop",
    es: "afloramiento",
    definition: "A place where bedrock is exposed at the surface.",
    example: "We sampled the fresh outcrop along the road cut.",
    diagram: "outcrop"
  },
  {
    id: "bedrock",
    category: "r",
    en: "bedrock",
    es: "roca firme",
    definition: "The solid rock beneath soil and loose sediment.",
    example: "The drill hole reached bedrock at twelve meters.",
    diagram: "bedrock"
  },
  {
    id: "vein",
    category: "r",
    en: "vein",
    es: "veta",
    definition: "A sheet-like body of minerals that fills a fracture in rock.",
    example: "A gold-bearing quartz vein crosses the outcrop.",
    diagram: "vein"
  },
  {
    id: "dike",
    category: "r",
    en: "dike",
    es: "dique",
    definition: "A sheet of igneous rock that cuts across the layering of the host rocks.",
    example: "A basalt dike cuts the sandstone at a high angle.",
    diagram: "dike",
    alternatives: ["dyke", "dikes", "dykes"]
  },
  {
    id: "sill",
    category: "r",
    en: "sill",
    es: "sill (manto)",
    definition: "A sheet of igneous rock intruded parallel to the layering of the host rocks.",
    example: "A thick sill was injected between the shale beds.",
    diagram: "sill"
  },
  {
    id: "grain-size",
    category: "r",
    en: "grain size",
    es: "tamaño de grano",
    definition: "The average size of the crystals or particles in a rock.",
    example: "The grain size of basalt is much finer than that of granite.",
    diagram: "grain"
  },
  {
    id: "weathering",
    category: "r",
    en: "weathering",
    es: "meteorización",
    definition: "The breakdown of rocks at the surface by water, air and organisms.",
    example: "Chemical weathering has turned the granite into clay.",
    diagram: "weathering"
  },
  {
    id: "fault",
    category: "s",
    en: "fault",
    es: "falla",
    definition: "A fracture along which the rock blocks have moved relative to each other.",
    example: "The fault displaced the ore body by about fifty meters."
  },
  {
    id: "normal-fault",
    category: "s",
    en: "normal fault",
    es: "falla normal",
    definition: "A fault where the hanging wall moves down relative to the footwall, caused by extension.",
    example: "A normal fault bounds the eastern side of the basin.",
    diagram: "normal"
  },
  {
    id: "reverse-fault",
    category: "s",
    en: "reverse fault",
    es: "falla inversa",
    definition: "A steep fault where the hanging wall moves up relative to the footwall, caused by compression.",
    example: "The reverse fault brought deeper rocks to the surface.",
    diagram: "reverse"
  },
  {
    id: "thrust-fault",
    category: "s",
    en: "thrust fault",
    es: "falla de cabalgamiento",
    definition: "A low-angle reverse fault where the hanging wall moves up over the footwall.",
    example: "A major thrust fault placed old rocks on top of younger ones.",
    diagram: "thrust",
    alternatives: ["thrust"]
  },
  {
    id: "strike-slip-fault",
    category: "s",
    en: "strike-slip fault",
    es: "falla de rumbo (transcurrente)",
    definition: "A fault where the blocks move horizontally past each other.",
    example: "The strike-slip fault offset the river by two kilometers.",
    diagram: "sslip",
    alternatives: ["transcurrent fault", "wrench fault"]
  },
  {
    id: "hanging-wall",
    category: "s",
    en: "hanging wall",
    es: "bloque colgante (techo)",
    definition: "The block of rock above an inclined fault or vein.",
    example: "The miners reinforced the hanging wall of the stope.",
    diagram: "hw",
    alternatives: ["hangingwall"]
  },
  {
    id: "footwall",
    category: "s",
    en: "footwall",
    es: "bloque yacente (piso)",
    definition: "The block of rock below an inclined fault or vein.",
    example: "The ramp was driven in the footwall of the ore body.",
    diagram: "fw",
    alternatives: ["foot wall"]
  },
  {
    id: "fold",
    category: "s",
    en: "fold",
    es: "pliegue",
    definition: "A bend in originally flat rock layers caused by compression.",
    example: "The tight fold is visible in the cliff face.",
    diagram: "fold"
  },
  {
    id: "anticline",
    category: "s",
    en: "anticline",
    es: "anticlinal",
    definition: "A fold that is convex upward, with the oldest rocks in its core.",
    example: "Oil often accumulates at the crest of an anticline.",
    diagram: "anticline"
  },
  {
    id: "syncline",
    category: "s",
    en: "syncline",
    es: "sinclinal",
    definition: "A fold that is concave upward, with the youngest rocks in its core.",
    example: "The town sits in the center of a broad syncline.",
    diagram: "syncline"
  },
  {
    id: "limb",
    category: "s",
    en: "limb",
    es: "flanco",
    definition: "One of the two sides of a fold, between the hinges.",
    example: "The western limb of the anticline dips steeply.",
    diagram: "limb"
  },
  {
    id: "hinge",
    category: "s",
    en: "hinge",
    es: "charnela",
    definition: "The zone of maximum curvature of a fold.",
    example: "The hinge of the fold is well exposed in the quarry.",
    diagram: "hinge"
  },
  {
    id: "axial-plane",
    category: "s",
    en: "axial plane",
    es: "plano axial",
    definition: "The surface that joins the hinge lines of all the layers in a fold.",
    example: "The axial plane of the syncline is nearly vertical.",
    diagram: "axial",
    alternatives: ["axial surface"]
  },
  {
    id: "plunge",
    category: "s",
    en: "plunge",
    es: "inmersión (plunge)",
    definition: "The angle of a linear feature, such as a fold axis, below the horizontal.",
    example: "The fold axis has a plunge of twenty degrees to the south.",
    diagram: "plunge"
  },
  {
    id: "joint",
    category: "s",
    en: "joint",
    es: "diaclasa",
    definition: "A fracture in rock along which there has been no noticeable movement.",
    example: "Water flows along a vertical joint in the granite.",
    diagram: "joint",
    alternatives: ["joints"]
  },
  {
    id: "strike",
    category: "s",
    en: "strike",
    es: "rumbo",
    definition: "The direction of a horizontal line on an inclined plane.",
    example: "The beds have a strike of north thirty east.",
    diagram: "strike"
  },
  {
    id: "dip",
    category: "s",
    en: "dip",
    es: "buzamiento",
    definition: "The angle between an inclined plane and the horizontal, measured perpendicular to strike.",
    example: "The vein has a dip of sixty degrees to the west.",
    diagram: "dip"
  },
  {
    id: "bedding",
    category: "s",
    en: "bedding",
    es: "estratificación",
    definition: "The layering of sedimentary rocks.",
    example: "The bedding is nearly horizontal in this quarry.",
    diagram: "bedding"
  },
  {
    id: "unconformity",
    category: "s",
    en: "unconformity",
    es: "discordancia",
    definition: "A buried erosion surface that represents a gap in the geological record.",
    example: "An angular unconformity separates the two sequences.",
    diagram: "unconf"
  },
  {
    id: "foliation",
    category: "s",
    en: "foliation",
    es: "foliación",
    definition: "A planar fabric in metamorphic rocks produced by aligned minerals.",
    example: "The foliation in the schist dips steeply to the south.",
    diagram: "foliation"
  },
  {
    id: "lineation",
    category: "s",
    en: "lineation",
    es: "lineación",
    definition: "A linear fabric in a rock, such as aligned elongated minerals.",
    example: "The stretching lineation plunges gently to the east.",
    diagram: "lineation"
  },
  {
    id: "shear-zone",
    category: "s",
    en: "shear zone",
    es: "zona de cizalla",
    definition: "A tabular zone of intense deformation where rocks have been sheared.",
    example: "Gold is concentrated along the shear zone.",
    diagram: "shear"
  },
  {
    id: "slickensides",
    category: "s",
    en: "slickensides",
    es: "estrías de falla",
    definition: "Polished, grooved fault surfaces that record the direction of slip.",
    example: "The slickensides indicate oblique movement on the fault.",
    diagram: "slick",
    alternatives: ["slickenside", "slickenlines"]
  },
  {
    id: "horst",
    category: "s",
    en: "horst",
    es: "horst (pilar tectónico)",
    definition: "An uplifted block bounded by two normal faults.",
    example: "The mine is located on a horst between two basins.",
    diagram: "horst"
  },
  {
    id: "graben",
    category: "s",
    en: "graben",
    es: "graben (fosa tectónica)",
    definition: "A down-dropped block bounded by two normal faults.",
    example: "The valley occupies a graben filled with gravels.",
    diagram: "graben"
  },
  {
    id: "fault-gouge",
    category: "s",
    en: "fault gouge",
    es: "panizo de falla",
    definition: "Soft, clay-rich, finely ground rock along a fault plane.",
    example: "The fault gouge made the tunnel walls unstable.",
    diagram: "gouge",
    alternatives: ["gouge"]
  },
  {
    id: "geophysical-survey",
    category: "gp",
    en: "geophysical survey",
    es: "levantamiento geofísico",
    definition: "A systematic measurement of physical properties of the ground, such as magnetism or density.",
    example: "The company commissioned a geophysical survey over the claim."
  },
  {
    id: "magnetic-survey",
    category: "gp",
    en: "magnetic survey",
    es: "levantamiento magnético (magnetometría)",
    definition: "A survey that measures variations in the Earth's magnetic field caused by magnetic minerals.",
    example: "The ground magnetic survey outlined a magnetite-rich intrusion.",
    diagram: "magprof"
  },
  {
    id: "magnetic-anomaly",
    category: "gp",
    en: "magnetic anomaly",
    es: "anomalía magnética",
    definition: "A local departure of the measured magnetic field from the regional background.",
    example: "A strong magnetic anomaly coincides with the skarn.",
    diagram: "magmap"
  },
  {
    id: "magnetometer",
    category: "gp",
    en: "magnetometer",
    es: "magnetómetro",
    definition: "An instrument that measures the strength of the magnetic field.",
    example: "The operator carried a proton magnetometer along each line."
  },
  {
    id: "gravity-survey",
    category: "gp",
    en: "gravity survey",
    es: "levantamiento gravimétrico",
    definition: "A survey that measures small variations in gravity caused by differences in rock density.",
    example: "The gravity survey detected a dense massive sulfide body.",
    diagram: "gravprof"
  },
  {
    id: "density-contrast",
    category: "gp",
    en: "density contrast",
    es: "contraste de densidad",
    definition: "The difference in density between a target body and its host rocks.",
    example: "The density contrast between the ore and the host rock is large."
  },
  {
    id: "induced-polarization",
    category: "gp",
    en: "induced polarization",
    es: "polarización inducida (IP)",
    definition: "An electrical method that measures how the ground stores charge; it is sensitive to disseminated sulfides.",
    example: "The induced polarization survey mapped the pyrite halo around the porphyry.",
    diagram: "ip",
    alternatives: ["ip", "induced polarisation", "ip survey"]
  },
  {
    id: "chargeability",
    category: "gp",
    en: "chargeability",
    es: "cargabilidad",
    definition: "The ability of rocks to hold an electrical charge for a short time, measured in IP surveys.",
    example: "High chargeability suggests disseminated sulfides at depth.",
    diagram: "charge"
  },
  {
    id: "resistivity",
    category: "gp",
    en: "resistivity",
    es: "resistividad",
    definition: "The resistance of rocks to the flow of electrical current.",
    example: "Silicified rocks show high resistivity on the section."
  },
  {
    id: "electromagnetic-survey",
    category: "gp",
    en: "electromagnetic survey",
    es: "levantamiento electromagnético (EM)",
    definition: "A method that induces currents in conductive bodies and measures the secondary magnetic field they produce.",
    example: "The airborne electromagnetic survey found three strong conductors.",
    diagram: "em",
    alternatives: ["em survey", "em"]
  },
  {
    id: "conductor",
    category: "gp",
    en: "conductor",
    es: "conductor",
    definition: "A body that conducts electricity well, such as massive sulfide or graphite.",
    example: "The drill hole intersected the conductor at 180 meters."
  },
  {
    id: "airborne-survey",
    category: "gp",
    en: "airborne survey",
    es: "levantamiento aerotransportado",
    definition: "A survey flown by plane, helicopter or drone to cover large areas quickly.",
    example: "The airborne survey was completed in two weeks.",
    diagram: "flight"
  },
  {
    id: "line-spacing",
    category: "gp",
    en: "line spacing",
    es: "espaciamiento entre líneas",
    definition: "The distance between parallel survey lines.",
    example: "A closer line spacing gives better resolution.",
    diagram: "flightls"
  },
  {
    id: "radiometric-survey",
    category: "gp",
    en: "radiometric survey",
    es: "levantamiento radiométrico (espectrometría gamma)",
    definition: "A survey that measures natural gamma radiation from potassium, uranium and thorium.",
    example: "The radiometric survey highlights potassic alteration."
  },
  {
    id: "seismic-survey",
    category: "gp",
    en: "seismic survey",
    es: "levantamiento sísmico",
    definition: "A method that records sound waves reflected or refracted by subsurface layers.",
    example: "A seismic survey imaged the basin to two kilometers depth.",
    diagram: "seismic"
  },
  {
    id: "inversion",
    category: "gp",
    en: "inversion",
    es: "inversión",
    definition: "A mathematical process that builds a model of the subsurface from geophysical data.",
    example: "The 3D inversion shows a chargeable body below the outcrop."
  },
  {
    id: "downhole-survey",
    category: "gp",
    en: "downhole survey",
    es: "registro de pozo (survey de fondo)",
    definition: "Measurements made by lowering an instrument into a drill hole.",
    example: "A downhole survey measured the deviation of the hole."
  },
  {
    id: "geochemical-anomaly",
    category: "gc",
    en: "geochemical anomaly",
    es: "anomalía geoquímica",
    definition: "An area where element concentrations are clearly higher (or lower) than the local background.",
    example: "A copper geochemical anomaly extends for two kilometers.",
    diagram: "gcmap"
  },
  {
    id: "background",
    category: "gc",
    en: "background",
    es: "fondo (valor de fondo)",
    definition: "The normal range of element concentrations in an area without mineralization.",
    example: "The anomaly is ten times above background.",
    diagram: "histbg"
  },
  {
    id: "threshold",
    category: "gc",
    en: "threshold",
    es: "umbral",
    definition: "The value that separates background from anomalous concentrations.",
    example: "Values above the threshold of 150 ppm were considered anomalous.",
    diagram: "histth"
  },
  {
    id: "pathfinder-element",
    category: "gc",
    en: "pathfinder element",
    es: "elemento guía (indicador)",
    definition: "An element associated with mineralization that is easier to detect than the target metal.",
    example: "Arsenic is a useful pathfinder element for gold.",
    alternatives: ["pathfinder"]
  },
  {
    id: "stream-sediment-sampling",
    category: "gc",
    en: "stream sediment sampling",
    es: "muestreo de sedimentos de quebrada",
    definition: "Collecting fine sediment from active streams to detect mineralization upstream.",
    example: "Stream sediment sampling was used in the first stage of exploration.",
    diagram: "stream",
    alternatives: ["stream sediment survey"]
  },
  {
    id: "catchment",
    category: "gc",
    en: "catchment",
    es: "cuenca de drenaje (cuenca de captación)",
    definition: "The area drained by a stream above a sampling point.",
    example: "Each sample represents a catchment of about five square kilometers.",
    diagram: "catch",
    alternatives: ["drainage basin"]
  },
  {
    id: "soil-sampling",
    category: "gc",
    en: "soil sampling",
    es: "muestreo de suelos",
    definition: "Collecting soil samples on a regular grid to map geochemical anomalies.",
    example: "Soil sampling on a 50-meter grid defined the target.",
    diagram: "soilgrid"
  },
  {
    id: "dispersion-halo",
    category: "gc",
    en: "dispersion halo",
    es: "halo de dispersión",
    definition: "A zone around an ore body where elements have spread into the host rocks or soil.",
    example: "The gold deposit is surrounded by a wide dispersion halo of arsenic.",
    diagram: "halo",
    alternatives: ["halo"]
  },
  {
    id: "assay",
    category: "gc",
    en: "assay",
    es: "ensayo (análisis químico)",
    definition: "A chemical analysis that measures the metal content of a sample.",
    example: "The assay returned 2.4 grams per tonne gold."
  },
  {
    id: "fire-assay",
    category: "gc",
    en: "fire assay",
    es: "ensayo al fuego",
    definition: "A classical method for measuring gold and platinum by melting the sample in a furnace.",
    example: "Gold was analyzed by fire assay with an atomic absorption finish."
  },
  {
    id: "detection-limit",
    category: "gc",
    en: "detection limit",
    es: "límite de detección",
    definition: "The lowest concentration that a method can reliably distinguish from the analytical background.",
    example: "Many samples were below the detection limit for silver."
  },
  {
    id: "parts-per-million",
    category: "gc",
    en: "parts per million",
    es: "partes por millón (ppm)",
    definition: "A unit of concentration equal to one gram per tonne.",
    example: "The soil contains 350 parts per million copper.",
    alternatives: ["ppm"]
  },
  {
    id: "grade",
    category: "gc",
    en: "grade",
    es: "ley",
    definition: "The concentration of a valuable metal in rock, ore or a sample.",
    example: "The average grade of the deposit is 0.6% copper."
  },
  {
    id: "portable-xrf",
    category: "gc",
    en: "portable XRF",
    es: "XRF portátil",
    definition: "A handheld X-ray fluorescence analyzer that gives element concentrations in the field.",
    example: "The geologist checked the core with a portable XRF.",
    alternatives: ["pxrf", "handheld xrf"]
  },
  {
    id: "multi-element-analysis",
    category: "gc",
    en: "multi-element analysis",
    es: "análisis multielemento",
    definition: "An analysis that reports the concentrations of many elements in one sample.",
    example: "Multi-element analysis revealed a zinc–lead–silver association.",
    alternatives: ["multielement analysis"]
  },
  {
    id: "geochemical-signature",
    category: "gc",
    en: "geochemical signature",
    es: "firma geoquímica",
    definition: "The characteristic combination of elements associated with a deposit type.",
    example: "The Cu–Mo–Au geochemical signature points to a porphyry system."
  },
  {
    id: "geological-map",
    category: "mp",
    en: "geological map",
    es: "mapa geológico",
    definition: "A map that shows the distribution of rock units, contacts and structures.",
    example: "The new geological map shows three intrusive phases.",
    diagram: "geomap",
    alternatives: ["geologic map"]
  },
  {
    id: "mapping",
    category: "mp",
    en: "mapping",
    es: "cartografiado (mapeo geológico)",
    definition: "Recording geological observations on a map in the field.",
    example: "Detailed mapping at 1:2,000 scale revealed new veins.",
    alternatives: ["geological mapping"]
  },
  {
    id: "base-map",
    category: "mp",
    en: "base map",
    es: "mapa base",
    definition: "A map with topography, roads and grid lines on which field data are plotted.",
    example: "The team printed a base map with contour lines."
  },
  {
    id: "scale",
    category: "mp",
    en: "scale",
    es: "escala",
    definition: "The ratio between a distance on the map and the real distance on the ground.",
    example: "A map at 1:10,000 scale is good for regional work.",
    diagram: "scale"
  },
  {
    id: "contact",
    category: "mp",
    en: "contact",
    es: "contacto",
    definition: "The boundary between two different rock units.",
    example: "The contact between the granite and the limestone is sharp.",
    diagram: "contact"
  },
  {
    id: "rock-unit",
    category: "mp",
    en: "rock unit",
    es: "unidad litológica",
    definition: "A body of rock with similar characteristics that can be mapped.",
    example: "Each rock unit has its own color on the map.",
    diagram: "unit",
    alternatives: ["map unit", "lithological unit"]
  },
  {
    id: "legend",
    category: "mp",
    en: "legend",
    es: "leyenda",
    definition: "The key that explains the colors and symbols used on a map.",
    example: "Check the legend before you read the map.",
    diagram: "legend"
  },
  {
    id: "cross-section",
    category: "mp",
    en: "cross-section",
    es: "sección transversal (perfil geológico)",
    definition: "A vertical slice through the ground that shows the geology at depth.",
    example: "The cross-section shows the dip of the ore body.",
    diagram: "xsec",
    alternatives: ["cross section"]
  },
  {
    id: "topographic-map",
    category: "mp",
    en: "topographic map",
    es: "mapa topográfico",
    definition: "A map that shows the shape of the land surface with contour lines.",
    example: "We used a topographic map to plan the traverse.",
    diagram: "topo"
  },
  {
    id: "contour-line",
    category: "mp",
    en: "contour line",
    es: "curva de nivel",
    definition: "A line on a map that joins points of equal elevation.",
    example: "Each contour line is labeled with its elevation.",
    diagram: "contour",
    alternatives: ["contour"]
  },
  {
    id: "compass-clinometer",
    category: "mp",
    en: "compass-clinometer",
    es: "brújula con clinómetro",
    definition: "A compass used to measure the orientation of planes and lines, such as strike and dip.",
    example: "She measured the bedding with a compass-clinometer.",
    diagram: "compass",
    alternatives: ["compass", "brunton", "brunton compass", "compass clinometer"]
  },
  {
    id: "traverse",
    category: "mp",
    en: "traverse",
    es: "recorrido (travesía)",
    definition: "A planned route along which a geologist makes and records observations.",
    example: "Each traverse crossed the main structures at right angles.",
    diagram: "traverse"
  },
  {
    id: "field-notebook",
    category: "mp",
    en: "field notebook",
    es: "libreta de campo",
    definition: "A notebook used to record observations, sketches and sample numbers in the field.",
    example: "Write the sample number in your field notebook.",
    alternatives: ["field book", "notebook"]
  },
  {
    id: "gps",
    category: "mp",
    en: "GPS",
    es: "GPS (navegador satelital)",
    definition: "A satellite-based system that gives the position of a point on the Earth.",
    example: "Every station was located with a handheld GPS.",
    alternatives: ["global positioning system"]
  },
  {
    id: "alteration",
    category: "mp",
    en: "alteration",
    es: "alteración (hidrotermal)",
    definition: "Changes in rock mineralogy and texture caused by hot fluids.",
    example: "Phyllic alteration surrounds the potassic core.",
    diagram: "alter",
    alternatives: ["hydrothermal alteration"]
  },
  {
    id: "gossan",
    category: "mp",
    en: "gossan",
    es: "gossan (sombrero de hierro)",
    definition: "An iron-oxide-rich, weathered cap over a sulfide deposit.",
    example: "The red gossan on the hilltop led to the discovery.",
    diagram: "gossan"
  },
  {
    id: "float",
    category: "mp",
    en: "float",
    es: "rodado (bloque suelto)",
    definition: "Loose rock fragments that have moved downslope from their source outcrop.",
    example: "Mineralized float was traced uphill to the vein.",
    diagram: "float",
    alternatives: ["boulder"]
  },
  {
    id: "remote-sensing",
    category: "rs",
    en: "remote sensing",
    es: "teledetección (sensores remotos)",
    definition: "Collecting information about the Earth's surface from satellites or aircraft, without direct contact.",
    example: "Remote sensing helped to select targets in the desert."
  },
  {
    id: "satellite-image",
    category: "rs",
    en: "satellite image",
    es: "imagen satelital",
    definition: "A picture of the Earth's surface recorded by a sensor on a satellite.",
    example: "The satellite image shows the outline of the intrusion.",
    alternatives: ["satellite imagery"]
  },
  {
    id: "spectral-band",
    category: "rs",
    en: "spectral band",
    es: "banda espectral",
    definition: "A range of wavelengths recorded by a sensor.",
    example: "Each spectral band is stored as a separate layer.",
    diagram: "bands",
    alternatives: ["band"]
  },
  {
    id: "multispectral",
    category: "rs",
    en: "multispectral",
    es: "multiespectral",
    definition: "Describes a sensor that records a few broad spectral bands.",
    example: "ASTER is a multispectral sensor with fourteen bands."
  },
  {
    id: "hyperspectral",
    category: "rs",
    en: "hyperspectral",
    es: "hiperespectral",
    definition: "Describes a sensor that records hundreds of narrow, contiguous spectral bands.",
    example: "Hyperspectral data can identify individual clay minerals."
  },
  {
    id: "reflectance",
    category: "rs",
    en: "reflectance",
    es: "reflectancia",
    definition: "The fraction of incoming light that a surface reflects at each wavelength.",
    example: "Kaolinite has a low reflectance near 2.2 micrometers.",
    diagram: "spectrum"
  },
  {
    id: "absorption-feature",
    category: "rs",
    en: "absorption feature",
    es: "rasgo de absorción",
    definition: "A dip in a reflectance spectrum caused by a specific mineral or chemical bond.",
    example: "The absorption feature at 2.2 micrometers indicates Al-OH clays.",
    diagram: "absorb",
    alternatives: ["absorption band"]
  },
  {
    id: "false-color-composite",
    category: "rs",
    en: "false color composite",
    es: "composición en falso color",
    definition: "An image made by displaying non-visible bands as red, green and blue.",
    example: "Vegetation appears red in this false color composite.",
    diagram: "fcc",
    alternatives: ["false colour composite", "false-color composite"]
  },
  {
    id: "band-ratio",
    category: "rs",
    en: "band ratio",
    es: "cociente de bandas",
    definition: "An image made by dividing one band by another to enhance specific materials.",
    example: "A band ratio of 4/6 highlights clay alteration.",
    alternatives: ["band ratioing"]
  },
  {
    id: "spatial-resolution",
    category: "rs",
    en: "spatial resolution",
    es: "resolución espacial",
    definition: "The size of the smallest area on the ground that one pixel represents.",
    example: "ASTER has a spatial resolution of 15 meters in the visible bands.",
    diagram: "res"
  },
  {
    id: "pixel",
    category: "rs",
    en: "pixel",
    es: "píxel",
    definition: "The smallest element of a digital image.",
    example: "Each pixel covers thirty by thirty meters.",
    diagram: "pixel"
  },
  {
    id: "digital-elevation-model",
    category: "rs",
    en: "digital elevation model",
    es: "modelo digital de elevación",
    definition: "A grid of elevation values that represents the land surface.",
    example: "Faults are easy to see on a shaded digital elevation model.",
    diagram: "dem",
    alternatives: ["dem"]
  },
  {
    id: "lineament",
    category: "rs",
    en: "lineament",
    es: "lineamiento",
    definition: "A long, straight feature in the landscape that may reflect a fault or fracture.",
    example: "Gold prospects cluster along a northeast-trending lineament.",
    diagram: "lineament"
  },
  {
    id: "aerial-photograph",
    category: "rs",
    en: "aerial photograph",
    es: "fotografía aérea",
    definition: "A photograph of the ground taken from an aircraft or drone.",
    example: "An aerial photograph from 1970 shows the original drainage.",
    alternatives: ["aerial photo"]
  },
  {
    id: "drone",
    category: "rs",
    en: "drone",
    es: "dron (UAV)",
    definition: "A small unmanned aircraft used for photography and surveys.",
    example: "A drone was used to map the open pit.",
    diagram: "drone",
    alternatives: ["uav"]
  },
  {
    id: "georeferencing",
    category: "rs",
    en: "georeferencing",
    es: "georreferenciación",
    definition: "Assigning real-world coordinates to an image or a scanned map.",
    example: "Georeferencing the old map took an afternoon."
  },
  {
    id: "sample",
    category: "sp",
    en: "sample",
    es: "muestra",
    definition: "A small portion of rock, soil or sediment collected for analysis.",
    example: "Label each sample with a unique number."
  },
  {
    id: "grab-sample",
    category: "sp",
    en: "grab sample",
    es: "muestra selectiva (de mano)",
    definition: "A single rock picked by hand; it is not representative of the whole outcrop.",
    example: "A grab sample from the vein returned high gold.",
    diagram: "grab"
  },
  {
    id: "chip-sample",
    category: "sp",
    en: "chip sample",
    es: "muestra por esquirlas (chip)",
    definition: "A sample made of small rock chips taken at regular intervals across an outcrop.",
    example: "The chip sample was collected across two meters of the vein.",
    diagram: "chip"
  },
  {
    id: "channel-sample",
    category: "sp",
    en: "channel sample",
    es: "muestra de canal",
    definition: "A sample cut as a continuous groove across an outcrop or vein.",
    example: "A channel sample is more representative than a grab sample.",
    diagram: "channel"
  },
  {
    id: "trench",
    category: "sp",
    en: "trench",
    es: "trinchera (zanja)",
    definition: "A long excavation dug to expose bedrock below soil cover.",
    example: "The trench exposed a sheared contact under the soil.",
    diagram: "trench"
  },
  {
    id: "diamond-drilling",
    category: "sp",
    en: "diamond drilling",
    es: "perforación diamantina",
    definition: "Drilling with a diamond-set bit that recovers a solid cylinder of rock.",
    example: "Diamond drilling is slower but gives better information.",
    diagram: "drill",
    alternatives: ["core drilling"]
  },
  {
    id: "reverse-circulation-drilling",
    category: "sp",
    en: "reverse circulation drilling",
    es: "perforación de circulación reversa (RC)",
    definition: "A drilling method that recovers rock chips through the inner tube of a dual-wall pipe.",
    example: "Reverse circulation drilling is cheaper than diamond drilling.",
    alternatives: ["rc drilling", "reverse circulation", "rc"]
  },
  {
    id: "drill-core",
    category: "sp",
    en: "drill core",
    es: "testigo de perforación",
    definition: "A cylinder of rock recovered by diamond drilling.",
    example: "The drill core is split in half with a diamond saw.",
    diagram: "core",
    alternatives: ["core"]
  },
  {
    id: "core-box",
    category: "sp",
    en: "core box",
    es: "caja de testigos",
    definition: "A tray with channels that holds drill core in order of depth.",
    example: "Each core box holds about four meters of core.",
    diagram: "corebox",
    alternatives: ["core tray"]
  },
  {
    id: "core-recovery",
    category: "sp",
    en: "core recovery",
    es: "recuperación de testigo",
    definition: "The length of core recovered divided by the length drilled, in percent.",
    example: "Core recovery was poor in the fault zone."
  },
  {
    id: "logging",
    category: "sp",
    en: "logging",
    es: "logueo (descripción de testigos)",
    definition: "Recording the geology of drill core or chips in a systematic way.",
    example: "Geotechnical logging is done before the core is split.",
    alternatives: ["core logging"]
  },
  {
    id: "interval",
    category: "sp",
    en: "interval",
    es: "intervalo (tramo)",
    definition: "A section of a drill hole between two depths.",
    example: "The best interval returned 1.2% copper over 40 meters.",
    diagram: "interval"
  },
  {
    id: "duplicate",
    category: "sp",
    en: "duplicate",
    es: "duplicado",
    definition: "A second sample of the same material, used to check sampling precision.",
    example: "Insert one duplicate every twenty samples."
  },
  {
    id: "blank",
    category: "sp",
    en: "blank",
    es: "blanco",
    definition: "A control sample with negligible target analyte content, used to check for contamination.",
    example: "A blank is inserted after each high-grade sample."
  },
  {
    id: "certified-reference-material",
    category: "sp",
    en: "certified reference material",
    es: "material de referencia certificado (estándar)",
    definition: "A sample with a known grade used to check the accuracy of the laboratory.",
    example: "The certified reference material returned the expected value.",
    alternatives: ["standard", "crm", "reference material"]
  },
  {
    id: "qa-qc",
    category: "sp",
    en: "QA/QC",
    es: "QA/QC (aseguramiento y control de calidad)",
    definition: "Quality assurance and quality control procedures that make assay data reliable.",
    example: "The QA/QC program includes blanks, duplicates and standards.",
    diagram: "qc",
    alternatives: ["qaqc", "quality assurance and quality control"]
  },
  {
    id: "chain-of-custody",
    category: "sp",
    en: "chain of custody",
    es: "cadena de custodia",
    definition: "A record of who handled the samples from the field to the laboratory.",
    example: "The chain of custody was documented for every shipment."
  },
  {
    id: "sample-preparation",
    category: "sp",
    en: "sample preparation",
    es: "preparación de muestras",
    definition: "Drying, crushing, splitting and pulverizing samples before analysis.",
    example: "Sample preparation was done at the site laboratory.",
    alternatives: ["preparation"]
  },
  {
    id: "bench",
    category: "op",
    en: "bench",
    es: "banco",
    definition: "A step-shaped working level cut into the side of an open pit.",
    example: "The crew loaded ore on the upper bench.",
    diagram: "opBench"
  },
  {
    id: "haul-road",
    category: "op",
    en: "haul road",
    es: "camino de acarreo",
    definition: "A road used by trucks to move material around a mine.",
    example: "The haul road connects the pit to the stockpile.",
    diagram: "opHaulRoad"
  },
  {
    id: "working-face",
    category: "op",
    en: "working face",
    es: "frente de trabajo",
    definition: "The exposed surface from which material is being excavated.",
    example: "The shovel moved to the eastern working face."
  },
  {
    id: "stockpile",
    category: "op",
    en: "stockpile",
    es: "pila de acopio",
    definition: "Material stored in a pile for later use or processing.",
    example: "The trucks delivered ore to the stockpile.",
    diagram: "opStockpile"
  },
  {
    id: "waste-rock",
    category: "op",
    en: "waste rock",
    es: "roca estéril",
    definition: "Rock removed during mining that is classified for disposal instead of ore processing.",
    example: "The dispatcher sent the waste rock to the designated dump."
  },
  {
    id: "payload",
    category: "op",
    en: "payload",
    es: "carga útil",
    definition: "The mass of material carried by a loaded truck, excluding the truck itself.",
    example: "The average payload was 80 tonnes."
  },
  {
    id: "cycle-time",
    category: "op",
    en: "cycle time",
    es: "tiempo de ciclo",
    definition: "The elapsed time for one complete operating cycle, such as loading, hauling, dumping and returning.",
    example: "The average cycle time increased by three minutes."
  },
  {
    id: "downtime",
    category: "op",
    en: "downtime",
    es: "tiempo de parada",
    definition: "The time during which a piece of equipment is out of service.",
    example: "The supervisor recorded 25 minutes of downtime for the shovel."
  },
  {
    id: "dispatch",
    category: "op",
    en: "dispatch",
    es: "despacho de flota",
    definition: "The function that assigns equipment and coordinates material movements at a mine.",
    example: "Call dispatch to confirm the destination of the next load."
  },
  {
    id: "shift-handover",
    category: "op",
    en: "shift handover",
    es: "entrega de turno",
    definition: "The exchange of operating information between the outgoing and incoming crews.",
    example: "The supervisor reported the road closure during the shift handover.",
    alternatives: ["shift handoff"]
  },
  {
    id: "dilution",
    category: "op",
    en: "dilution",
    es: "dilución",
    definition: "The inclusion of material of lower grade in the ore during mining, reducing its average grade.",
    example: "The geologist checked the ore boundary to assess dilution."
  },
  {
    id: "grade-control",
    category: "op",
    en: "grade control",
    es: "control de leyes",
    definition: "The work of sampling, interpreting and marking material to guide mining and routing decisions.",
    example: "The grade control team updated the ore boundary."
  },
  {
    id: "stope",
    category: "ug",
    en: "stope",
    es: "caserón o tajeo",
    definition: "An underground excavation from which ore is extracted.",
    example: "The survey team measured the volume of the empty stope.",
    diagram: "opStope"
  },
  {
    id: "ramp",
    category: "ug",
    en: "ramp",
    es: "rampa",
    definition: "An inclined access route that connects levels in a mine.",
    example: "The ramp connects the upper and lower levels."
  },
  {
    id: "plant-feed",
    category: "met",
    en: "plant feed",
    es: "alimentación de planta",
    definition: "The material entering a processing plant.",
    example: "The plant feed contained both oxide and sulfide minerals."
  },
  {
    id: "head-grade",
    category: "met",
    en: "head grade",
    es: "ley de cabeza",
    definition: "The concentration of a valuable component in the feed to a process.",
    example: "The head grade was 0.80 percent copper."
  },
  {
    id: "throughput",
    category: "met",
    en: "throughput",
    es: "tasa de procesamiento",
    definition: "The amount of material processed per unit of time.",
    example: "The mill throughput averaged 500 tonnes per hour."
  },
  {
    id: "crusher",
    category: "cm",
    en: "crusher",
    es: "chancadora o trituradora",
    definition: "A machine that breaks coarse rock into smaller pieces.",
    example: "The crusher reduced the size of the incoming rock.",
    diagram: "metCrusher"
  },
  {
    id: "ball-mill",
    category: "cm",
    en: "ball mill",
    es: "molino de bolas",
    definition: "A rotating mill in which grinding balls reduce particle size.",
    example: "The ball mill ground the crushed ore.",
    diagram: "metBallMill"
  },
  {
    id: "liberation",
    category: "cm",
    en: "liberation",
    es: "liberación mineral",
    definition: "The separation of valuable mineral grains from the surrounding minerals as particles break.",
    example: "The test measured copper mineral liberation at three grind sizes."
  },
  {
    id: "slurry",
    category: "fl",
    en: "slurry",
    es: "pulpa",
    definition: "A mixture of solid particles suspended in a liquid.",
    example: "The pump moved the slurry to the flotation cells."
  },
  {
    id: "flotation",
    category: "fl",
    en: "flotation",
    es: "flotación",
    definition: "A separation process in which selected particles attach to bubbles and rise into a froth.",
    example: "The flotation circuit produced a copper concentrate.",
    diagram: "metFlotation",
    alternatives: ["froth flotation"]
  },
  {
    id: "concentrate",
    category: "fl",
    en: "concentrate",
    es: "concentrado",
    definition: "A product enriched in the valuable mineral relative to the feed.",
    example: "The concentrate contained 24 percent copper."
  },
  {
    id: "tailings",
    category: "fl",
    en: "tailings",
    es: "relaves o colas",
    definition: "Material remaining after the valuable components have been separated in a processing plant.",
    example: "The tailings still contained some unrecovered copper."
  },
  {
    id: "copper-recovery",
    category: "fl",
    en: "copper recovery",
    es: "recuperación de cobre",
    definition: "The percentage of copper in the feed that reports to a specified product.",
    example: "The copper recovery to concentrate reached 90 percent."
  },
  {
    id: "thickener",
    category: "met",
    en: "thickener",
    es: "espesador",
    definition: "A settling vessel that separates a slurry into a denser underflow and a clearer overflow.",
    example: "Clear water flowed over the rim of the thickener.",
    diagram: "metThickener"
  },
  {
    id: "mass-balance",
    category: "met",
    en: "mass balance",
    es: "balance de masa",
    definition: "An accounting of the mass entering, leaving and accumulating inside a defined system.",
    example: "The engineer checked the mass balance across the flotation circuit."
  },
  {
    id: "leaching",
    category: "hy",
    en: "leaching",
    es: "lixiviación",
    definition: "The extraction of a valuable component from a solid by dissolving it in a liquid.",
    example: "The team compared copper extraction during leaching of two oxide samples."
  },
  {
    id: "blasthole",
    category: "db",
    en: "blasthole",
    es: "taladro de voladura",
    definition: "A hole drilled into rock and loaded with explosive.",
    example: "Each blasthole on this bench is 10 meters deep.",
    alternatives: ["blast hole"]
  },
  {
    id: "drill-pattern",
    category: "db",
    en: "drill pattern",
    es: "malla de perforación",
    definition: "The layout of blastholes on a bench, defined by the burden and the spacing.",
    example: "The engineer designed a drill pattern of 5 by 6 meters.",
    diagram: "opBlastPattern"
  },
  {
    id: "burden",
    category: "db",
    en: "burden",
    es: "burden (piedra)",
    definition: "The distance from a row of blastholes to the free face, or between one row and the next.",
    example: "The first row has a burden of 5 meters to the free face."
  },
  {
    id: "spacing",
    category: "db",
    en: "spacing",
    es: "espaciamiento",
    definition: "The distance between neighboring blastholes in the same row.",
    example: "The spacing between holes in each row is 6 meters."
  },
  {
    id: "stemming",
    category: "db",
    en: "stemming",
    es: "taco",
    definition: "Inert material, such as crushed rock, placed at the top of a blasthole to keep the explosive energy in the rock.",
    example: "The crew filled the top 3 meters of each hole with stemming."
  },
  {
    id: "powder-factor",
    category: "db",
    en: "powder factor",
    es: "factor de carga",
    definition: "The mass of explosive used per unit of rock broken, usually in kilograms per tonne or per cubic meter.",
    example: "The new pattern lowered the powder factor to 0.25 kilograms per tonne."
  },
  {
    id: "fragmentation",
    category: "db",
    en: "fragmentation",
    es: "fragmentación",
    definition: "The size distribution of the rock broken by a blast.",
    example: "Poor fragmentation slowed loading at the shovel."
  },
  {
    id: "misfire",
    category: "db",
    en: "misfire",
    es: "tiro fallado",
    definition: "A charge or blasthole that failed to detonate.",
    example: "Nobody may enter the area until the misfire has been made safe."
  },
  {
    id: "flyrock",
    category: "db",
    en: "flyrock",
    es: "proyección de rocas",
    definition: "Rock thrown unexpectedly far from a blast.",
    example: "The exclusion zone protects people and equipment from flyrock.",
    alternatives: ["fly rock"]
  },
  {
    id: "shovel",
    category: "op",
    en: "shovel",
    es: "pala",
    definition: "A large excavator that digs broken rock and loads it into haul trucks.",
    example: "The shovel loaded the first truck at 07:10."
  },
  {
    id: "haul-truck",
    category: "op",
    en: "haul truck",
    es: "camión de acarreo",
    definition: "A large off-road truck that carries ore or waste from the pit.",
    example: "Each haul truck carries about 220 tonnes of rock."
  },
  {
    id: "dump",
    category: "op",
    en: "dump",
    es: "botadero",
    definition: "An area where waste rock is placed permanently.",
    example: "Trucks from the western face went to the waste dump."
  },
  {
    id: "safety-berm",
    category: "op",
    en: "safety berm",
    es: "berma de seguridad (pretil)",
    definition: "A ridge of broken rock along the edge of a road or bench that helps stop vehicles from going over the edge.",
    example: "The grader rebuilt the safety berm along the haul road."
  },
  {
    id: "strip-ratio",
    category: "op",
    en: "strip ratio",
    es: "relación estéril/mineral",
    definition: "The amount of waste that must be removed for each unit of ore mined.",
    example: "With a strip ratio of 3 to 1, the pit moves three tonnes of waste for every tonne of ore."
  },
  {
    id: "availability",
    category: "op",
    en: "availability",
    es: "disponibilidad",
    definition: "The percentage of scheduled time during which equipment is mechanically ready to operate.",
    example: "Truck availability fell to 82 percent during the week of the gearbox failures."
  },
  {
    id: "utilization",
    category: "op",
    en: "utilization",
    es: "utilización",
    definition: "The percentage of available time during which equipment is actually operating.",
    example: "The loader had high availability but low utilization because no trucks were assigned to it."
  },
  {
    id: "queue-time",
    category: "op",
    en: "queue time",
    es: "tiempo de espera en cola",
    definition: "The time a truck spends waiting to be loaded or to tip its load.",
    example: "Queue time at the crusher increased when one dump pocket closed."
  },
  {
    id: "shaft",
    category: "ug",
    en: "shaft",
    es: "pique",
    definition: "A vertical or steeply inclined opening used to move people, materials or ore between the surface and underground levels.",
    example: "The ore is hoisted to the surface through the shaft."
  },
  {
    id: "drift",
    category: "ug",
    en: "drift",
    es: "galería",
    definition: "A horizontal underground tunnel, often driven along the orebody.",
    example: "The drift on level 2 follows the vein for 300 meters."
  },
  {
    id: "crosscut",
    category: "ug",
    en: "crosscut",
    es: "crucero",
    definition: "A horizontal tunnel driven across the orebody or the rock structure, often to connect a ramp or shaft with a drift.",
    example: "A crosscut connects the ramp with the ore drift."
  },
  {
    id: "raise",
    category: "ug",
    en: "raise",
    es: "chimenea",
    definition: "A vertical or inclined opening driven upward from one level to the level above.",
    example: "Fresh air flows up the raise from level 3 to level 2."
  },
  {
    id: "ground-support",
    category: "ug",
    en: "ground support",
    es: "sostenimiento",
    definition: "The bolts, mesh, shotcrete and other elements that hold the rock around an excavation in place.",
    example: "The engineer specified extra ground support at the intersection."
  },
  {
    id: "rock-bolt",
    category: "ug",
    en: "rock bolt",
    es: "perno de roca",
    definition: "A steel bar installed in a drilled hole to hold the rock around an excavation together.",
    example: "The crew installed a rock bolt every 1.5 meters.",
    alternatives: ["rockbolt"]
  },
  {
    id: "shotcrete",
    category: "ug",
    en: "shotcrete",
    es: "concreto lanzado (shotcrete)",
    definition: "Concrete sprayed onto rock surfaces to support them.",
    example: "Two layers of shotcrete cover the walls of the intersection."
  },
  {
    id: "ventilation",
    category: "ug",
    en: "ventilation",
    es: "ventilación",
    definition: "The supply of fresh air to underground workings and the removal of dust, heat and gases.",
    example: "Diesel equipment cannot enter the heading until ventilation is restored."
  },
  {
    id: "backfill",
    category: "ug",
    en: "backfill",
    es: "relleno",
    definition: "Material placed in mined-out stopes to support the surrounding rock.",
    example: "Paste backfill was poured into the empty stope."
  },
  {
    id: "scaling",
    category: "ug",
    en: "scaling",
    es: "desatado de rocas (desate)",
    definition: "The removal of loose rock from the roof and walls of an excavation.",
    example: "Scaling must be finished before the bolting crew enters."
  },
  {
    id: "hazard",
    category: "sf",
    en: "hazard",
    es: "peligro",
    definition: "Anything with the potential to cause injury, illness or damage.",
    example: "Loose rock on the roof is a serious hazard."
  },
  {
    id: "risk-assessment",
    category: "sf",
    en: "risk assessment",
    es: "evaluación de riesgos",
    definition: "A process that identifies hazards, estimates how likely and how serious harm would be, and decides on controls.",
    example: "The team completed a risk assessment before changing the blast pattern."
  },
  {
    id: "lockout",
    category: "sf",
    en: "lockout",
    es: "bloqueo (bloqueo y etiquetado)",
    definition: "The use of personal locks to isolate energy sources so that equipment cannot start during maintenance.",
    example: "The mechanic applied a lockout to the conveyor before opening the guard.",
    alternatives: ["lockout tagout", "lock out", "LOTO"]
  },
  {
    id: "near-miss",
    category: "sf",
    en: "near miss",
    es: "cuasi accidente",
    definition: "An unplanned event that could have caused injury or damage but did not.",
    example: "The operator reported a near miss when a pickup crossed the haul road."
  },
  {
    id: "exclusion-zone",
    category: "sf",
    en: "exclusion zone",
    es: "zona de exclusión",
    definition: "An area that people and equipment must not enter during a specific activity.",
    example: "Guards blocked every road into the exclusion zone before the blast."
  },
  {
    id: "personal-protective-equipment",
    category: "sf",
    en: "personal protective equipment",
    es: "equipo de protección personal (EPP)",
    definition: "Equipment worn to reduce exposure to hazards, such as a hard hat, safety glasses and gloves.",
    example: "Personal protective equipment is required beyond this sign.",
    alternatives: ["PPE"]
  },
  {
    id: "permit-to-work",
    category: "sf",
    en: "permit to work",
    es: "permiso de trabajo",
    definition: "A written authorization that defines how a specific high-risk task will be done safely.",
    example: "Welding near the fuel tank requires a permit to work."
  },
  {
    id: "pre-shift-inspection",
    category: "sf",
    en: "pre-shift inspection",
    es: "inspección de pre-turno",
    definition: "A check of equipment or a work area before work begins.",
    example: "The operator found a damaged tire during the pre-shift inspection.",
    alternatives: ["preshift inspection", "pre shift inspection"]
  },
  {
    id: "comminution",
    category: "cm",
    en: "comminution",
    es: "conminución",
    definition: "The reduction of rock size by crushing and grinding.",
    example: "Comminution uses more energy than any other step in the concentrator."
  },
  {
    id: "run-of-mine-ore",
    category: "cm",
    en: "run-of-mine ore",
    es: "mineral ROM (mineral tal como sale de la mina)",
    definition: "Ore as it comes from the mine, before any crushing.",
    example: "The trucks tip run-of-mine ore into the primary crusher.",
    alternatives: ["ROM ore", "run of mine ore"]
  },
  {
    id: "jaw-crusher",
    category: "cm",
    en: "jaw crusher",
    es: "chancadora de mandíbulas",
    definition: "A crusher that breaks rock between a fixed plate and a moving plate.",
    example: "The jaw crusher breaks the largest blocks to less than 200 millimeters."
  },
  {
    id: "sag-mill",
    category: "cm",
    en: "SAG mill",
    es: "molino SAG",
    definition: "A semi-autogenous grinding mill, which uses the ore itself and a small charge of steel balls to break rock.",
    example: "The SAG mill receives crushed ore from the stockpile.",
    alternatives: ["semi-autogenous mill", "semiautogenous mill"]
  },
  {
    id: "screen",
    category: "cm",
    en: "screen",
    es: "harnero (criba, zaranda)",
    definition: "A vibrating deck with openings that separates particles by size.",
    example: "Oversize from the screen returns to the crusher."
  },
  {
    id: "hydrocyclone",
    category: "cm",
    en: "hydrocyclone",
    es: "hidrociclón",
    definition: "A cone-shaped device that uses the swirling motion of a slurry to separate fine particles from coarse ones.",
    example: "The coarse underflow from the hydrocyclone returns to the ball mill.",
    alternatives: ["cyclone"]
  },
  {
    id: "circulating-load",
    category: "cm",
    en: "circulating load",
    es: "carga circulante",
    definition: "The coarse material returned to a mill for more grinding, often expressed as a percentage of the new feed.",
    example: "A circulating load of 250 percent is normal for this circuit."
  },
  {
    id: "grind-size",
    category: "cm",
    en: "grind size",
    es: "tamaño de molienda (granulometría)",
    definition: "The particle size of ground ore, often reported as P80: the size that 80 percent of the material passes.",
    example: "The target grind size is a P80 of 150 microns."
  },
  {
    id: "collector",
    category: "fl",
    en: "collector",
    es: "colector",
    definition: "A reagent that makes the surface of selected mineral particles water-repellent so that they attach to air bubbles.",
    example: "The collector makes chalcopyrite attach to the air bubbles."
  },
  {
    id: "frother",
    category: "fl",
    en: "frother",
    es: "espumante",
    definition: "A reagent that helps form small bubbles and a stable froth.",
    example: "Too much frother made the froth wet and unstable."
  },
  {
    id: "depressant",
    category: "fl",
    en: "depressant",
    es: "depresante",
    definition: "A reagent that stops selected minerals from floating.",
    example: "Lime acts as a depressant for pyrite in copper flotation."
  },
  {
    id: "froth",
    category: "fl",
    en: "froth",
    es: "espuma",
    definition: "The layer of bubbles and attached particles on top of a flotation cell.",
    example: "The operator checked the color of the froth on each cell."
  },
  {
    id: "rougher",
    category: "fl",
    en: "rougher",
    es: "etapa rougher (flotación primaria)",
    definition: "The first flotation stage, which recovers as much of the valuable mineral as possible from the feed.",
    example: "The rougher recovers most of the copper but produces a low-grade concentrate.",
    alternatives: ["roughers", "rougher flotation"]
  },
  {
    id: "cleaner",
    category: "fl",
    en: "cleaner",
    es: "etapa de limpieza (cleaner)",
    definition: "A flotation stage that upgrades a concentrate by floating it again.",
    example: "The cleaner raises the concentrate grade from 8 to 25 percent copper.",
    alternatives: ["cleaners", "cleaner flotation"]
  },
  {
    id: "reagent",
    category: "fl",
    en: "reagent",
    es: "reactivo",
    definition: "A chemical added to a process to control how minerals or solutions behave.",
    example: "Each reagent pump was calibrated at the start of the shift."
  },
  {
    id: "percent-solids",
    category: "fl",
    en: "percent solids",
    es: "porcentaje de sólidos",
    definition: "The mass of solids in a slurry divided by the total mass of the slurry, expressed as a percentage.",
    example: "The flotation feed was diluted to 32 percent solids.",
    alternatives: ["solids content"]
  },
  {
    id: "heap-leaching",
    category: "hy",
    en: "heap leaching",
    es: "lixiviación en pilas",
    definition: "A process in which crushed ore is stacked in heaps and irrigated with a solution that dissolves the metal.",
    example: "Heap leaching is used for low-grade oxide copper ore.",
    diagram: "metHeapLeach",
    alternatives: ["heap leach"]
  },
  {
    id: "pregnant-leach-solution",
    category: "hy",
    en: "pregnant leach solution",
    es: "solución rica (PLS)",
    definition: "The metal-bearing solution that drains from a leach heap.",
    example: "The pregnant leach solution contained 3 grams of copper per liter.",
    alternatives: ["PLS"]
  },
  {
    id: "raffinate",
    category: "hy",
    en: "raffinate",
    es: "refino",
    definition: "The solution left after solvent extraction has removed the metal; it is usually returned to the heaps.",
    example: "Raffinate is pumped back to irrigate the heaps."
  },
  {
    id: "solvent-extraction",
    category: "hy",
    en: "solvent extraction",
    es: "extracción por solventes (SX)",
    definition: "A process that moves a metal from an impure solution into an organic liquid and then into a clean, concentrated solution.",
    example: "Solvent extraction transfers the copper into a clean electrolyte.",
    alternatives: ["SX"]
  },
  {
    id: "electrowinning",
    category: "hy",
    en: "electrowinning",
    es: "electroobtención (EW)",
    definition: "The recovery of a metal from solution by passing an electric current so that the metal plates onto cathodes.",
    example: "Electrowinning produces copper of very high purity.",
    alternatives: ["EW"]
  },
  {
    id: "cathode",
    category: "hy",
    en: "cathode",
    es: "cátodo",
    definition: "The plate on which metal is deposited during electrowinning; also the metal product that is sold.",
    example: "Each cathode was harvested after seven days in the cell."
  },
  {
    id: "irrigation-rate",
    category: "hy",
    en: "irrigation rate",
    es: "tasa de riego",
    definition: "The volume of solution applied per unit area of a heap per unit of time, often in liters per hour per square meter.",
    example: "The irrigation rate was raised to 10 liters per hour per square meter."
  },
  {
    id: "acid-consumption",
    category: "hy",
    en: "acid consumption",
    es: "consumo de ácido",
    definition: "The amount of sulfuric acid used per tonne of ore, much of it by gangue minerals rather than by copper minerals.",
    example: "Calcite in the ore increased acid consumption."
  },
  {
    id: "sampler",
    category: "met",
    en: "sampler",
    es: "muestreador",
    definition: "An automatic device that cuts samples at regular intervals from a moving stream of slurry or ore.",
    example: "The sampler on the final tailings line cuts a sample every 15 minutes."
  },
  {
    id: "dry-tonne",
    category: "met",
    en: "dry tonne",
    es: "tonelada seca",
    definition: "A tonne of material counted without its water content.",
    example: "Production costs are reported per dry tonne of ore.",
    alternatives: ["dry ton", "dry metric tonne"]
  },
  {
    id: "moisture",
    category: "met",
    en: "moisture",
    es: "humedad",
    definition: "The water content of a material, usually given as a percentage of its wet mass.",
    example: "The belt scale weighs wet ore, so moisture must be measured to calculate dry tonnes."
  },
  {
    id: "filter",
    category: "met",
    en: "filter",
    es: "filtro",
    definition: "A machine that removes water from a slurry by forcing it through a cloth.",
    example: "The filter reduced the concentrate moisture to 9 percent."
  },
  {
    id: "tailings-storage-facility",
    category: "met",
    en: "tailings storage facility",
    es: "depósito de relaves",
    definition: "A structure that stores tailings safely, usually behind an embankment.",
    example: "Water from the tailings storage facility is pumped back to the plant.",
    alternatives: ["TSF", "tailings dam"]
  },
  {
    id: "process-water",
    category: "met",
    en: "process water",
    es: "agua de proceso",
    definition: "Water used in the plant, much of it recycled from thickeners and the tailings facility.",
    example: "The thickener overflow returns to the process water tank."
  },
  {
    id: "set-point",
    category: "met",
    en: "set point",
    es: "punto de ajuste (set point)",
    definition: "The target value that an automatic control system tries to maintain.",
    example: "The operator lowered the mill feed set point to 480 tonnes per hour.",
    alternatives: ["setpoint"]
  },
  {
    id: "metallurgical-accounting",
    category: "met",
    en: "metallurgical accounting",
    es: "balance metalúrgico",
    definition: "The system that reconciles measured tonnages and assays to report metal production and recovery.",
    example: "Monthly metallurgical accounting compares the metal in the feed with the metal shipped."
  }
];
