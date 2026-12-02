const Q = rows => rows.map(([q, a, c]) => ({ q, a, c }));

const models = {
  Sun: {
    category: "Solar System", kind: "local", type: "Star", icon: "☼", file: "./models/sun.glb?v=3",
    description: "The Sun is the star at the centre of our solar system. Its gravity keeps the planets in orbit, and energy made in its core reaches Earth as light and heat.",
    facts: [["1.39 million km", "Diameter"], ["About 4.6 billion years", "Age"], ["Star", "Object type"]],
    labels: [["Core", "The Sun's central region is where nuclear fusion releases energy."], ["Photosphere", "The visible layer from which most sunlight escapes."], ["Corona", "The Sun's very hot outer atmosphere, visible during a total solar eclipse."]],
    credit: "Illustrative 3D sphere created for this prototype.", creditUrl: "",
    quiz: Q([
      ["What kind of object is the Sun?", ["A star", "A planet", "A moon", "An asteroid"], 0],
      ["Where is energy produced inside the Sun?", ["The corona", "The core", "The photosphere", "The rings"], 1],
      ["What keeps planets in orbit around the Sun?", ["Its gravity", "Its clouds", "Its rings", "Its magnetic poles only"], 0],
      ["Which layer is the Sun's visible surface?", ["Core", "Photosphere", "Corona", "Mantle"], 1]
    ])
  },
  Mercury: {
    category: "Solar System", kind: "local", type: "Planet · 1st from Sun", icon: "☿", file: "./models/mercury.glb?v=3",
    description: "Mercury is the smallest planet and the closest to the Sun. It has a rocky, cratered surface and an extremely thin exosphere. It completes an orbit in just 88 Earth days.",
    facts: [["4,879 km", "Diameter"], ["88 Earth days", "One orbit"], ["0", "Known moons"]],
    labels: [["Impact craters", "Mercury's surface preserves many ancient impact marks."], ["Long day", "One solar day on Mercury lasts about 176 Earth days."], ["Thin exosphere", "Mercury has no substantial atmosphere to retain heat."]],
    credit: "NASA/JPL planetary map texture.", creditUrl: "https://maps.jpl.nasa.gov/",
    quiz: Q([
      ["Which planet is closest to the Sun?", ["Venus", "Mercury", "Earth", "Mars"], 1],
      ["How long is Mercury's year?", ["88 Earth days", "225 Earth days", "365 days", "687 days"], 0],
      ["What marks much of Mercury's surface?", ["Impact craters", "Oceans", "Thick forests", "Ice rings"], 0],
      ["Does Mercury have a substantial atmosphere?", ["No, it has a very thin exosphere", "Yes, thicker than Venus", "It has Earth's atmosphere", "It has no surface"], 0]
    ])
  },
  Venus: {
    category: "Solar System", kind: "local", type: "Planet · 2nd from Sun", icon: "♀", file: "./models/venus.glb?v=3",
    description: "Venus is the second planet from the Sun and is close to Earth in size. Its dense carbon-dioxide atmosphere traps heat in a powerful greenhouse effect, making Venus the hottest planet.",
    facts: [["12,104 km", "Diameter"], ["225 Earth days", "One orbit"], ["~467 °C", "Mean surface temperature"]],
    labels: [["Cloud cover", "Thick clouds of sulfuric acid obscure the surface in visible light."], ["Greenhouse effect", "The dense atmosphere traps heat at the surface."], ["Retrograde spin", "Venus rotates in the opposite direction to most planets."]],
    credit: "NASA/JPL planetary map texture.", creditUrl: "https://maps.jpl.nasa.gov/",
    quiz: Q([
      ["Which planet is the hottest?", ["Mercury", "Venus", "Mars", "Earth"], 1],
      ["What gas makes up most of Venus's atmosphere?", ["Carbon dioxide", "Oxygen", "Nitrogen", "Hydrogen"], 0],
      ["How long is a Venus year?", ["88 days", "225 days", "365 days", "687 days"], 1],
      ["What is Venus's position from the Sun?", ["First", "Second", "Third", "Fourth"], 1]
    ])
  },
  Earth: {
    category: "Solar System", kind: "local", type: "Planet · 3rd from Sun", icon: "🌍", file: "./models/earth.glb?v=3",
    description: "Earth is the third planet from the Sun and the only world currently known to support life. The 3D globe uses NASA's Blue Marble global surface map with approximate country outlines so you can rotate and zoom to compare regions.",
    facts: [["12,756 km", "Equatorial diameter"], ["365.25 days", "One orbit"], ["~71%", "Surface covered by water"]],
    labels: [["Country outlines", "Approximate borders from the Natural Earth reference dataset are drawn over the global map."], ["Oceans", "Liquid water covers most of Earth's surface."], ["Atmosphere", "A layer of gases surrounds Earth and supports life as we know it."]],
    credit: "NASA Earth Observatory Blue Marble map with Natural Earth country outlines.", creditUrl: "https://science.nasa.gov/earth/earth-observatory/blue-marble-next-generation/base-map/",
    referenceUrl: "https://sketchfab.com/3d-models/realistic-earth-planet-072ccdc6820c4cb698349d9b71089269",
    quiz: Q([
      ["Which planet is third from the Sun?", ["Venus", "Earth", "Mars", "Jupiter"], 1],
      ["About what fraction of Earth's surface is covered by water?", ["10%", "30%", "71%", "99%"], 2],
      ["How long is one Earth year?", ["24 hours", "30 days", "365.25 days", "687 days"], 2],
      ["Which continent contains India?", ["Asia", "Africa", "Europe", "South America"], 0]
    ])
  },
  Mars: {
    category: "Solar System", kind: "local", type: "Planet · 4th from Sun", icon: "♂", file: "./models/mars.glb?v=3",
    description: "Mars is a cold, rocky world with a thin atmosphere. Iron-rich dust gives its surface a rusty colour. It has two small moons, Phobos and Deimos, and evidence of ancient rivers and lakes.",
    facts: [["6,780 km", "Diameter"], ["687 Earth days", "One orbit"], ["2", "Moons"]],
    labels: [["Iron-rich dust", "Oxidized iron in rocks and dust gives Mars its familiar red appearance."], ["Valles Marineris", "A vast canyon system stretches across the Martian surface."], ["Phobos and Deimos", "Mars's two small, irregular moons."]],
    credit: "NASA/JPL planetary map texture.", creditUrl: "https://maps.jpl.nasa.gov/",
    quiz: Q([
      ["Which planet is called the Red Planet?", ["Venus", "Mars", "Mercury", "Neptune"], 1],
      ["What gives Mars much of its reddish colour?", ["Iron-rich dust", "Blue oceans", "Green plants", "Clouds of sulfur"], 0],
      ["How many moons does Mars have?", ["One", "Two", "Four", "None"], 1],
      ["How long is a Mars year?", ["88 Earth days", "225 Earth days", "365 Earth days", "687 Earth days"], 3]
    ])
  },
  Jupiter: {
    category: "Solar System", kind: "local", type: "Planet · 5th from Sun", icon: "♃", file: "./models/jupiter.glb?v=3",
    description: "Jupiter is the largest planet, a gas giant made mostly of hydrogen and helium. Its banded clouds include the Great Red Spot, a giant storm. Four large moons discovered by Galileo are called the Galilean moons.",
    facts: [["142,984 km", "Equatorial diameter"], ["11.9 Earth years", "One orbit"], ["9.9 hours", "One rotation"]],
    labels: [["Cloud bands", "Fast winds organize Jupiter's atmosphere into alternating bands."], ["Great Red Spot", "A long-lived storm larger than Earth."], ["Galilean moons", "Io, Europa, Ganymede, and Callisto orbit Jupiter."]],
    credit: "NASA/JPL planetary map texture.", creditUrl: "https://maps.jpl.nasa.gov/",
    quiz: Q([
      ["Which planet is the largest?", ["Saturn", "Earth", "Jupiter", "Neptune"], 2],
      ["What is Jupiter's Great Red Spot?", ["A giant storm", "A large moon", "A volcanic mountain", "A ring gap"], 0],
      ["What are Jupiter's four large moons first observed by Galileo called?", ["Galilean moons", "Titan moons", "Polar moons", "Jovian rings"], 0],
      ["About how long is a Jupiter year?", ["12 Earth years", "1 Earth year", "29.5 Earth years", "84 Earth years"], 0]
    ])
  },
  Saturn: {
    category: "Solar System", kind: "local", type: "Planet · 6th from Sun", icon: "♄", file: "./models/saturn.glb?v=3",
    description: "Saturn is a gas giant best known for its broad, bright ring system. The rings are made mostly of water-ice particles with some rocky material. Saturn is less dense than water, though it has no solid surface to stand on.",
    facts: [["120,536 km", "Equatorial diameter"], ["29.5 Earth years", "One orbit"], ["Mostly water ice", "Main ring particles"]],
    labels: [["A, B, and C rings", "The most prominent rings, separated by gaps including the Cassini Division."], ["Atmosphere", "Saturn is mostly hydrogen and helium."], ["Fast rotation", "Saturn spins once in roughly ten and a half hours."]],
    credit: "NASA/JPL planetary map texture; educational ring mesh generated for this prototype.", creditUrl: "https://maps.jpl.nasa.gov/",
    quiz: Q([
      ["Which planet is famous for its prominent rings?", ["Mars", "Saturn", "Mercury", "Venus"], 1],
      ["What are Saturn's main ring particles mostly made of?", ["Water ice", "Liquid water", "Pure iron", "Carbon gas"], 0],
      ["What is the name of the major gap between Saturn's A and B rings?", ["Cassini Division", "Galileo Gap", "Huygens Cut", "Titan Channel"], 0],
      ["About how long is one Saturn orbit?", ["29.5 Earth years", "12 Earth years", "84 Earth years", "165 Earth years"], 0]
    ])
  },
  Uranus: {
    category: "Solar System", kind: "local", type: "Planet · 7th from Sun", icon: "⛢", file: "./models/uranus.glb?v=3",
    description: "Uranus is an ice giant with a blue-green atmosphere. Its axis is tilted almost 98 degrees, so it rotates nearly on its side. Faint rings circle the planet.",
    facts: [["51,118 km", "Equatorial diameter"], ["84 Earth years", "One orbit"], ["~98°", "Axial tilt"]],
    labels: [["Sideways rotation", "The large axial tilt makes Uranus roll around the Sun on its side."], ["Ice giant", "Its interior contains hot, dense fluids including water, methane, and ammonia."], ["Faint rings", "Uranus is surrounded by narrow, dark rings."]],
    credit: "NASA/JPL planetary map texture.", creditUrl: "https://maps.jpl.nasa.gov/",
    quiz: Q([
      ["What is unusual about Uranus's rotation?", ["It spins nearly on its side", "It does not rotate", "It spins around the Sun twice per day", "It rotates backward every month"], 0],
      ["What type of planet is Uranus?", ["Ice giant", "Rocky planet", "Dwarf planet", "Star"], 0],
      ["About how long is a Uranus year?", ["84 Earth years", "12 Earth years", "29.5 Earth years", "165 Earth years"], 0],
      ["Which planet is seventh from the Sun?", ["Saturn", "Uranus", "Neptune", "Jupiter"], 1]
    ])
  },
  Neptune: {
    category: "Solar System", kind: "local", type: "Planet · 8th from Sun", icon: "♆", file: "./models/neptune.glb?v=3",
    description: "Neptune is a distant ice giant with a dynamic atmosphere and some of the fastest winds measured on any planet. It takes about 165 Earth years to orbit the Sun.",
    facts: [["49,528 km", "Approx. diameter"], ["165 Earth years", "One orbit"], ["16 hours", "One rotation"]],
    labels: [["Blue atmosphere", "Methane absorbs red light and contributes to Neptune's blue appearance."], ["Dark storms", "Large storm systems can form and disappear in Neptune's atmosphere."], ["Faint rings", "Neptune has narrow rings with clumps called arcs."]],
    credit: "NASA/JPL planetary map texture.", creditUrl: "https://maps.jpl.nasa.gov/",
    quiz: Q([
      ["Which planet is farthest from the Sun among the eight planets?", ["Uranus", "Neptune", "Saturn", "Jupiter"], 1],
      ["About how long is one Neptune year?", ["165 Earth years", "84 Earth years", "29.5 Earth years", "12 Earth years"], 0],
      ["What kind of planet is Neptune?", ["Ice giant", "Rocky planet", "Dwarf planet", "Star"], 0],
      ["Which planet is eighth from the Sun?", ["Neptune", "Uranus", "Saturn", "Pluto"], 0]
    ])
  },
  Pluto: {
    category: "Solar System", kind: "local", type: "Dwarf planet · Kuiper Belt", icon: "♇", file: "./models/pluto.glb?v=3",
    description: "Pluto is a dwarf planet in the Kuiper Belt beyond Neptune. It was once counted as the ninth planet, but it is now classified as a dwarf planet. NASA's New Horizons spacecraft flew past Pluto in 2015.",
    facts: [["2,377 km", "Diameter"], ["248 Earth years", "One orbit"], ["5", "Known moons"]],
    labels: [["Kuiper Belt", "A distant region beyond Neptune containing many icy bodies."], ["Sputnik Planitia", "A bright, heart-shaped region seen by New Horizons."], ["Charon", "Pluto's largest moon is so large relative to Pluto that the pair orbit a shared centre outside Pluto."]],
    credit: "NASA/JPL planetary map texture.", creditUrl: "https://maps.jpl.nasa.gov/",
    quiz: Q([
      ["What is Pluto's current classification?", ["Dwarf planet", "Eighth planet", "Moon", "Asteroid"], 0],
      ["Where is Pluto located?", ["The Kuiper Belt", "The asteroid belt", "Inside Earth's orbit", "Saturn's rings"], 0],
      ["How long does Pluto take to orbit the Sun?", ["248 Earth years", "165 Earth years", "84 Earth years", "12 Earth years"], 0],
      ["Which NASA spacecraft flew past Pluto in 2015?", ["New Horizons", "Cassini", "Juno", "MESSENGER"], 0]
    ])
  },
  "Human Body": {
    category: "Human", kind: "local", type: "Human anatomy", icon: "🧍", file: "./models/human-body.glb?v=4", uid: "764ea777dc9a4067a06d8355280f17e4",
    page: "https://sketchfab.com/3d-models/realistic-human-body-3d-model-764ea777dc9a4067a06d8355280f17e4",
    description: "Rotate the original full-body anatomy model and use it to introduce the main regions of the human body. Select Heart in this category to explore its separate 3D model. This is an educational visual model, not a diagnostic tool.",
    facts: [["Head to toe", "Whole-body view"], ["Major regions", "Anatomy study"], ["Interactive", "Rotate and zoom"]],
    labels: [["Head", "Contains the brain and sensory organs."], ["Chest", "Contains the heart and lungs, protected by the rib cage."], ["Limbs", "Arms and legs support movement and interaction with the environment."]],
    credit: "Realistic Human Body 3D Model by fahad_khan · CC BY.", creditUrl: "https://sketchfab.com/3d-models/realistic-human-body-3d-model-764ea777dc9a4067a06d8355280f17e4",
    quiz: Q([
      ["Which body region contains the brain?", ["Head", "Foot", "Hand", "Knee"], 0],
      ["Which bones protect the heart and lungs?", ["Rib cage", "Skull", "Pelvis", "Fingers"], 0],
      ["What are limbs?", ["Arms and legs", "Only chest organs", "The brain and skull", "The spine only"], 0],
      ["Which body organ pumps blood?", ["Heart", "Stomach", "Liver", "Lung"], 0]
    ])
  },
  Heart: {
    category: "Human", kind: "local", type: "Human anatomy · Heart model", icon: "🫀", file: "./models/heart.glb?v=4", uid: "5da08bb137014f0392c69f9997f777cd",
    page: "https://sketchfab.com/3d-models/human-heart-3d-model-anatomy-medical-project-5da08bb137014f0392c69f9997f777cd",
    description: "Explore the original detailed Human Heart 3D Model by Mesh-Magnet. The heart is a muscular organ that moves blood through pulmonary and systemic circulation. This model is for learning, not medical diagnosis.",
    facts: [["4", "Chambers"], ["Pulmonary", "Route to the lungs"], ["Systemic", "Route to the body"]],
    labels: [["Right atrium", "Receives oxygen-poor blood returning from the body."], ["Right ventricle", "Pumps oxygen-poor blood toward the lungs."], ["Left atrium", "Receives oxygen-rich blood from the lungs."], ["Left ventricle", "Pumps oxygen-rich blood around the body through the aorta."]],
    credit: "Human Heart 3D Model by Mesh-Magnet · CC BY.", creditUrl: "https://sketchfab.com/3d-models/human-heart-3d-model-anatomy-medical-project-5da08bb137014f0392c69f9997f777cd",
    quiz: Q([
      ["How many chambers does a human heart have?", ["Two", "Three", "Four", "Five"], 2],
      ["Which chamber sends oxygen-poor blood to the lungs?", ["Right ventricle", "Left ventricle", "Left atrium", "Aorta"], 0],
      ["Which chamber receives oxygen-rich blood from the lungs?", ["Left atrium", "Right atrium", "Right ventricle", "Vena cava"], 0],
      ["What is the heart's main job?", ["Pump blood", "Digest food", "Exchange air directly", "Filter sound"], 0]
    ])
  },
  Cat: {
    category: "Animals", kind: "local", type: "Animal · Mammal", icon: "🐈", file: "./models/cat.glb?v=4", uid: "baa1120483c844e6bce9744f3f868c63",
    page: "https://sketchfab.com/3d-models/cat-in-motion-3d-model-free-baa1120483c844e6bce9744f3f868c63",
    description: "Study the detailed cat model by rotating and zooming to inspect its head, torso, legs, paws, and tail. This large model may take a little longer to load on mobile.",
    facts: [["Mammal", "Animal group"], ["Carnivore", "Diet group"], ["Whiskers", "Touch-sensitive hairs"]],
    labels: [["Ears", "Help collect sounds and support balance."], ["Paws", "Padded paws help cats move and grip surfaces."], ["Whiskers", "Sensitive hairs help a cat sense nearby objects."]],
    credit: "Cat in Motion 3d model free by iRahulRajput · CC BY.", creditUrl: "https://sketchfab.com/3d-models/cat-in-motion-3d-model-free-baa1120483c844e6bce9744f3f868c63",
    quiz: Q([
      ["A cat is which type of animal?", ["Mammal", "Reptile", "Fish", "Insect"], 0],
      ["What are a cat's whiskers useful for?", ["Sensing nearby objects", "Breathing underwater", "Making sound", "Changing fur colour"], 0],
      ["What kind of animal is a domestic cat by diet?", ["Carnivore", "Herbivore", "Plant", "Fungus"], 0],
      ["Which body parts help a cat hear?", ["Ears", "Tail", "Paws", "Whiskers only"], 0]
    ])
  },
  Dog: {
    category: "Animals", kind: "local", type: "Animal · Mammal", icon: "🐕", file: "./models/dog.glb?v=4", uid: "51f498df96c049cbb9e600b0a88c5838",
    page: "https://sketchfab.com/3d-models/realistic-terrier-dog-game-ready-asset-51f498df96c049cbb9e600b0a88c5838",
    description: "Explore the detailed realistic terrier model and identify common mammal features. Rotate and zoom to inspect its body, legs, muzzle, ears, and tail.",
    facts: [["Mammal", "Animal group"], ["Canine", "Family"], ["Four", "Walking limbs"]],
    labels: [["Muzzle", "The nose and mouth region used for smelling, breathing, and eating."], ["Ears", "Dogs use their ears to detect sounds and communicate."], ["Paws", "The feet support movement and contain protective pads."]],
    credit: "Realistic Terrier Dog - Game Ready Asset by 3Dima · CC BY.", creditUrl: "https://sketchfab.com/3d-models/realistic-terrier-dog-game-ready-asset-51f498df96c049cbb9e600b0a88c5838",
    quiz: Q([
      ["A dog is which type of animal?", ["Mammal", "Bird", "Fish", "Insect"], 0],
      ["Which sense is especially strong in dogs?", ["Smell", "Taste only", "Colour vision only", "Touch in the tail"], 0],
      ["What does a dog's muzzle include?", ["Nose and mouth", "Only the ears", "The paws", "The ribs"], 0],
      ["How many walking limbs does a typical dog have?", ["Two", "Four", "Six", "Eight"], 1]
    ])
  },
  House: {
    category: "Buildings", kind: "local", type: "Building · House", icon: "🏠", file: "./models/house.glb?v=4", uid: "c57c2019e5c84e1a8cd0c37c5b87b7ec",
    page: "https://sketchfab.com/3d-models/realistic-house-with-interior-c57c2019e5c84e1a8cd0c37c5b87b7ec",
    description: "Explore the original realistic house model with an exterior and interior layout. Rotate the structure to examine how walls, doors, floors, and room divisions organize space. The published model is intentionally unfurnished, so the structure is easy to inspect.",
    facts: [["Exterior + interior", "Model scope"], ["77.5k", "Triangles"], ["Spatial layout", "Learning focus"]],
    labels: [["Walls", "Separate rooms and support parts of the structure."], ["Doors", "Create routes between rooms and the outside."], ["Floor plan", "Shows how interior spaces fit together."]],
    credit: "Realistic House (With Interior) by Blender Studio · CC BY.", creditUrl: "https://sketchfab.com/3d-models/realistic-house-with-interior-c57c2019e5c84e1a8cd0c37c5b87b7ec",
    quiz: Q([
      ["What does a floor plan show?", ["How spaces are arranged", "The weather", "A building's sound", "A planet's orbit"], 0],
      ["What separates rooms in the house model?", ["Walls", "Clouds", "Rings", "Roots"], 0],
      ["What does this model include?", ["An exterior and interior layout", "Only a roof", "Only furniture", "A street map"], 0],
      ["What can rotating a 3D building help you inspect?", ["Different sides and the room layout", "Its exact age", "Its owner's identity", "The indoor weather"], 0]
    ])
  },
  Sunflower: {
    category: "Flower", kind: "local", type: "Plant · Sunflower", icon: "🌻", file: "./models/sunflower.glb?v=1",
    description: "Explore the sunflower in 3D. Notice its bright flower head, petals, stem, and leaves.",
    facts: [["Helianthus", "Scientific genus"], ["Sunlight", "Needed for growth"], ["Seeds", "Develop in the flower head"]],
    labels: [["Flower head", "The central disc contains many tiny flowers that can develop into seeds."], ["Petals", "The yellow ray florets help attract pollinators."], ["Stem", "Supports the flower and carries water through the plant."], ["Leaves", "Capture sunlight to help the plant make food."]],
    credit: "Sunflower by Beeptea · Sketchfab Free Standard license.", creditUrl: "https://sketchfab.com/3d-models/sunflower-3a09a0a4b6ed444c9228707c1cd4f7b7",
    quiz: Q([
      ["Which part of a sunflower holds many developing seeds?", ["Flower head", "Root tip", "Stem base", "Leaf edge"], 0],
      ["What do sunflower leaves use to help make food?", ["Sunlight", "Moonlight only", "Sand", "Sound"], 0],
      ["What does the stem do?", ["Supports the flower and carries water", "Makes the soil", "Stores rain in petals", "Moves the plant to a new place"], 0],
      ["What may grow from a pollinated sunflower flower head?", ["Seeds", "Bark", "Rings", "Roots only"], 0]
    ])
  },
  Tomato: {
    category: "Vegetables", kind: "local", type: "Edible fruit · Used as a vegetable", icon: "🍅", file: "./models/tomato.glb?v=2",
    description: "Explore the realistic scanned tomato. Its seeds are inside, and it is botanically a fruit even though it is commonly used as a vegetable.",
    facts: [["Fruit", "Botanical type"], ["Seeds", "Inside the tomato"], ["Calyx", "Leaf-like parts by the stem"]],
    labels: [["Fruit wall", "The fleshy outer part protects the seeds."], ["Seeds", "Can grow into new tomato plants."], ["Calyx", "The green leaf-like parts remain near the stem."], ["Stem", "Connects the tomato to its plant."]],
    credit: "4K Tomato Photogrammetry 3D Model - Low poly by Tayfun Özen · CC BY.", creditUrl: "https://sketchfab.com/3d-models/4k-tomato-photogrammetry-3d-model-low-poly-e569c4763db04a32b2bc23361b82b3f0",
    quiz: Q([
      ["Why is a tomato botanically a fruit?", ["It develops from a flower and contains seeds", "It grows underground", "It has no seeds", "It is always sweet"], 0],
      ["Where are tomato seeds found?", ["Inside the fruit", "On the roots", "On the leaves", "In the stem"], 0],
      ["What is the green leafy part near the tomato stem called?", ["Calyx", "Root", "Petal", "Bark"], 0],
      ["How are tomatoes commonly used in cooking?", ["As vegetables", "As grains", "As tree bark", "As roots"], 0]
    ])
  },
  Onion: {
    category: "Vegetables", kind: "local", type: "Bulb vegetable", icon: "🧅", file: "./models/onion.glb?v=2",
    description: "Explore the realistic scanned onion bulb and its dry outer skin. Onion layers store food for the plant.",
    facts: [["Bulb", "Edible plant part"], ["Layers", "Store food for growth"], ["Outer skin", "Protective dry layer"]],
    labels: [["Bulb", "The rounded underground part stores food for the plant."], ["Outer skin", "The dry outer layer protects the inner layers."], ["Layers", "Fleshy scales store food inside the bulb."], ["Root base", "Roots grow from the base of the bulb."]],
    credit: "Onion low poly by 3DSCANPRO · CC BY.", creditUrl: "https://sketchfab.com/3d-models/onion-low-poly-d45c048951e24bd9ab18d75fb4ce9799",
    quiz: Q([
      ["Which part of the onion do we commonly eat?", ["Bulb", "Flower petal", "Tree bark", "Fruit skin"], 0],
      ["Where does an onion bulb usually grow?", ["Underground", "High in a tree", "Under water", "Inside a fruit"], 0],
      ["What grows upward from an onion bulb?", ["Green shoots", "Branches", "Rings", "Fins"], 0],
      ["What is one job of the onion bulb?", ["Store food for the plant", "Make sunlight", "Pollinate other plants", "Produce soil"], 0]
    ])
  }
};

const categories = {
  Human: { description: "Explore the detailed human body and heart models in 3D." },
  Animals: { description: "Choose the detailed cat or dog model to study animal body features." },
  "Solar System": { description: "Explore the Sun, all eight planets, and Pluto as a dwarf planet." },
  Buildings: { description: "Rotate and inspect a detailed 3D house and its interior layout." },
  Flower: { description: "Explore the sunflower in 3D and learn about its flower head, petals, stem, and leaves." },
  Vegetables: { description: "Explore a tomato and onion in 3D and learn about the parts we use as food." }
};

const countries = [
  ["India", "New Delhi", "Asia"], ["United States", "Washington, D.C.", "North America"],
  ["Brazil", "Brasília", "South America"], ["Egypt", "Cairo", "Africa"],
  ["United Kingdom", "London", "Europe"], ["Australia", "Canberra", "Oceania"],
  ["Japan", "Tokyo", "Asia"], ["Canada", "Ottawa", "North America"],
  ["France", "Paris", "Europe"], ["Kenya", "Nairobi", "Africa"], ["China", "Beijing", "Asia"]
];

const screens = [...document.querySelectorAll(".screen")];
const backButton = document.querySelector("#back-button");
let activeWorld = "Earth", currentCategory = "Solar System", selectedAnswer = -1;
let questionIndex = 0, score = 0, answered = false;
let sketchfabArApi = null, sketchfabArReady = false, sketchfabLoadVersion = 0;

function loadSketchfabAR(model, frame) {
  const loadVersion = ++sketchfabLoadVersion;
  sketchfabArApi = null;
  sketchfabArReady = false;
  frame.removeAttribute("src");

  if (!window.Sketchfab) {
    frame.src = `https://sketchfab.com/models/${model.uid}/embed?autostart=1&ui_theme=dark&ui_infos=0&ui_controls=1&ui_ar=1`;
    return;
  }

  const client = new window.Sketchfab("1.12.1", frame);
  client.init(model.uid, {
    autostart: 1, ui_ar: 1, ui_theme: "dark", ui_infos: 0, ui_controls: 1,
    success(api) {
      if (loadVersion !== sketchfabLoadVersion || models[activeWorld]?.uid !== model.uid) return;
      sketchfabArApi = api;
      api.addEventListener("viewerready", () => {
        if (loadVersion === sketchfabLoadVersion) sketchfabArReady = true;
      });
      api.start();
    },
    error() {
      if (loadVersion === sketchfabLoadVersion && models[activeWorld]?.uid === model.uid) {
        frame.src = `https://sketchfab.com/models/${model.uid}/embed?autostart=1&ui_theme=dark&ui_infos=0&ui_controls=1&ui_ar=1`;
      }
    }
  });
}
function showScreen(id) {
  screens.forEach(screen => screen.classList.toggle("active", screen.id === id));
  backButton.hidden = id === "home";
  window.scrollTo(0, 0);
}

function back() {
  const id = document.querySelector(".screen.active").id;
  const previous = { categories: "home", camera: "categories", lesson: "camera", info: "lesson", quiz: "info", result: "categories" };
  showScreen(previous[id] || "home");
}

function setViewer(model, viewerId, title) {
  const viewer = document.querySelector(viewerId);
  const frameId = viewerId === "#ar-viewer" ? "#ar-embed" : "#lesson-embed";
  const frame = document.querySelector(frameId);
  const external = model.kind === "external";
  viewer.style.display = external ? "none" : "block";
  frame.style.display = external ? "block" : "none";
  viewer.alt = title + " educational 3D model";

  if (external) {
    frame.title = title + " interactive 3D model";
    if (viewerId === "#ar-viewer") loadSketchfabAR(model, frame);
    else frame.src = `https://sketchfab.com/models/${model.uid}/embed?autostart=1&ui_theme=dark&ui_infos=0&ui_controls=1&ui_ar=1`;
    return;
  }

  if (viewerId === "#ar-viewer") {
    sketchfabLoadVersion++;
    sketchfabArApi = null;
    sketchfabArReady = false;
  }
  frame.removeAttribute("src");
  if (viewer.getAttribute("src") !== model.file) viewer.setAttribute("src", model.file);
}

function selectWorld(name) {
  activeWorld = name;
  const model = models[name];
  setViewer(model, "#ar-viewer", name);
  setViewer(model, "#lesson-viewer", name);
  document.querySelector("#camera-world").textContent = name;
  document.querySelector("#stage-world").textContent = name;
  document.querySelector("#lesson-world").textContent = name;
  const external = model.kind === "external";
  document.querySelector("#step-one-label").textContent = external ? "Step 1 · 3D Preview" : "Step 1 · AR Camera";
  document.querySelector("#info-title").textContent = name;
  document.querySelector("#info-heading").textContent = name;
  document.querySelector("#info-category").textContent = model.category;
  document.querySelector("#info-description").textContent = model.description;
  document.querySelector("#camera-title").textContent = external ? "Explore the model in 3D or AR" : "Place the model";
  document.querySelector("#camera-lead").textContent = external
    ? "Rotate the original detailed model. On a supported phone, tap Open AR camera to try placing it in your surroundings."
    : "On Android, use Chrome on an ARCore-supported phone; on iPhone, use Safari. Move slowly to find a surface, then tap the AR button.";
  document.querySelector("#camera-heading").textContent = external ? "Interactive 3D model" : "Surface detection";
  document.querySelector("#camera-description").textContent = external
    ? "This detailed model is hosted by Sketchfab. AR availability depends on the model publisher, Sketchfab, your phone, and browser."
    : "This 3D model is bundled with the app. On supported phones, the AR viewer scans a flat floor or table so you can place it in your real environment.";
  document.querySelector("#camera-step-one").textContent = external ? "Drag the model to rotate; pinch to zoom." : "Move the phone slowly across the surface.";
  document.querySelector("#camera-step-two").textContent = external ? "Tap Open AR camera to try the publisher's AR mode." : "Tap Open AR camera and choose a placement spot.";
  document.querySelector("#launch-ar").textContent = "Open AR camera ↗";
  document.querySelector("#ar-notice").textContent = external
    ? "This is the original detailed Sketchfab model. Tap Open AR camera to request its AR mode; the publisher and phone/browser must support it."
    : "Android: open this HTTPS site in Chrome on an ARCore-supported phone. iPhone: open it in Safari. Follow the AR prompt to scan a surface and place the selected model.";
  document.querySelector("#earth-country-panel").hidden = name !== "Earth";
  document.querySelector("#earth-reference").hidden = name !== "Earth";
  document.querySelector("#zoom-in").hidden = external;
  document.querySelector("#zoom-out").hidden = external;
  const credit = document.querySelector("#model-credit");
  credit.replaceChildren(document.createTextNode(model.credit + " "));
  if (model.creditUrl) {
    const source = document.createElement("a");
    source.href = model.creditUrl; source.target = "_blank"; source.rel = "noopener";
    source.textContent = "Model source";
    credit.append(source, document.createTextNode(" · "));
  }
  const projectCredits = document.createElement("a");
  projectCredits.href = "./ASSET_CREDITS.md"; projectCredits.textContent = "Full asset credits";
  credit.append(projectCredits);
  document.querySelector("#fact-grid").replaceChildren(...model.facts.map(([value, label]) => {
    const element = document.createElement("div"); element.className = "fact";
    element.innerHTML = "<strong>" + value + "</strong><span>" + label + "</span>";
    return element;
  }));
  document.querySelector("#label-list").replaceChildren(...model.labels.map(([heading, copy]) => {
    const element = document.createElement("div"); element.className = "label-row";
    element.innerHTML = "<strong>" + heading + "</strong><span>" + copy + "</span>";
    return element;
  }));
  document.querySelectorAll(".planet-card").forEach(card => card.classList.toggle("selected", card.dataset.world === name));
  document.querySelectorAll(".country-chip").forEach(chip => chip.classList.toggle("selected", chip.dataset.country === "India"));
}

function renderModels() {
  const entries = Object.entries(models).filter(([, model]) => model.category === currentCategory);
  if (!entries.some(([name]) => name === activeWorld)) activeWorld = entries[0][0];
  document.querySelector("#category-heading").textContent = currentCategory;
  document.querySelector("#category-description").textContent = categories[currentCategory].description;
  document.querySelector("#model-count").textContent = entries.length + " learning " + (entries.length === 1 ? "object" : "objects");
  const grid = document.querySelector("#planet-grid");
  grid.setAttribute("aria-label", "Select a model in " + currentCategory);
  grid.replaceChildren(...entries.map(([name, model]) => {
    const card = document.createElement("button");
    card.type = "button"; card.className = "planet-card"; card.dataset.world = name;
    const isSolarSystem = model.category === "Solar System";
    const sphereClass = isSolarSystem ? name.toLowerCase() : "object-icon";
    const symbol = isSolarSystem ? "" : model.icon;
    card.innerHTML = "<span class=\"planet-swatch\"><i class=\"planet-sphere " + sphereClass + "\" aria-hidden=\"true\">" + symbol + "</i></span><strong>" + name + "</strong><span>" + model.type + "</span>";
    card.addEventListener("click", () => selectWorld(name));
    return card;
  }));
  const note = document.querySelector("#category-notice");
  note.hidden = currentCategory !== "Solar System";
  note.textContent = "NASA recognizes eight planets. Pluto is included here as the requested ninth solar-system body and is correctly labeled a dwarf planet.";
  selectWorld(activeWorld);
}

function renderCountries() {
  const grid = document.querySelector("#country-grid");
  grid.replaceChildren(...countries.map(([name, capital, continent]) => {
    const button = document.createElement("button");
    button.type = "button"; button.className = "country-chip"; button.dataset.country = name; button.textContent = name;
    button.addEventListener("click", () => {
      grid.querySelectorAll(".country-chip").forEach(chip => chip.classList.toggle("selected", chip === button));
      document.querySelector("#country-detail").textContent = name + " · Capital: " + capital + " · Continent: " + continent + ". Find the outlined region on the globe by rotating and zooming the model above.";
    });
    return button;
  }));
  grid.querySelector("[data-country='India']").click();
}

function renderQuiz() {
  const questions = models[activeWorld].quiz, item = questions[questionIndex];
  selectedAnswer = -1; answered = false;
  document.querySelector("#quiz-model-name").textContent = activeWorld;
  document.querySelector("#quiz-counter").textContent = "Question " + (questionIndex + 1) + " / " + questions.length;
  document.querySelector("#quiz-progress").style.width = (questionIndex / questions.length * 100) + "%";
  document.querySelector("#quiz-question").textContent = item.q;
  document.querySelector("#quiz-feedback").textContent = "Choose one answer.";
  const submit = document.querySelector("#quiz-submit"); submit.textContent = "Submit answer"; submit.disabled = true;
  const options = document.querySelector("#quiz-options");
  const shuffled = item.a.map((answer, originalIndex) => ({ answer, originalIndex })).sort(() => Math.random() - .5);
  options.replaceChildren(...shuffled.map(({ answer, originalIndex }, index) => {
    const choice = document.createElement("button");
    choice.type = "button"; choice.className = "option";
    choice.dataset.answerIndex = originalIndex;
    choice.textContent = String.fromCharCode(65 + index) + ". " + answer;
    choice.addEventListener("click", () => {
      if (answered) return;
      selectedAnswer = originalIndex;
      options.querySelectorAll(".option").forEach(element => element.classList.toggle("selected", Number(element.dataset.answerIndex) === selectedAnswer));
      submit.disabled = false;
    });
    return choice;
  }));
}

document.querySelectorAll(".category-card").forEach(card => card.addEventListener("click", () => {
  currentCategory = card.dataset.category; renderModels(); showScreen("categories");
}));
document.querySelector("#home-start").addEventListener("click", () => {
  currentCategory = "Solar System"; renderModels(); showScreen("categories");
});
document.querySelector("#category-continue").addEventListener("click", () => { selectWorld(activeWorld); showScreen("camera"); });
document.querySelector("#launch-ar").addEventListener("click", () => {
  const viewer = document.querySelector("#ar-viewer"), notice = document.querySelector("#ar-notice");
  if (models[activeWorld].kind === "external") {
    if (!window.Sketchfab || !sketchfabArApi || !sketchfabArReady) {
      notice.textContent = "The Sketchfab model is still loading or unavailable. Check your internet connection, wait a moment, then tap Open AR camera again.";
      return;
    }
    sketchfabArApi.startAR(error => {
      notice.textContent = error
        ? "Sketchfab could not start AR for this model on this device. The detailed 3D model is still available above."
        : "AR is opening. Follow your phone's prompt to place the model.";
    });
    return;
  }
  if (viewer.canActivateAR) viewer.activateAR();
  else notice.textContent = "AR is not available in this browser or on this device. On Android, try Chrome on an ARCore-supported phone with Google Play Services for AR installed; on iPhone, try Safari. You can still rotate, zoom, and study the model here.";
});
backButton.addEventListener("click", back);
document.querySelector("#to-lesson").addEventListener("click", () => showScreen("lesson"));
document.querySelector("#to-info").addEventListener("click", () => showScreen("info"));
document.querySelector("#to-quiz").addEventListener("click", () => { questionIndex = 0; score = 0; renderQuiz(); showScreen("quiz"); });
document.querySelector("#zoom-in").addEventListener("click", () => {
  const viewer = document.querySelector("#lesson-viewer");
  viewer.fieldOfView = Math.max(15, (parseFloat(viewer.fieldOfView) || 30) - 5) + "deg";
});
document.querySelector("#zoom-out").addEventListener("click", () => {
  const viewer = document.querySelector("#lesson-viewer");
  viewer.fieldOfView = Math.min(70, (parseFloat(viewer.fieldOfView) || 30) + 5) + "deg";
});
document.querySelector("#quiz-submit").addEventListener("click", () => {
  const questions = models[activeWorld].quiz;
  if (!answered) {
    const correct = questions[questionIndex].c, options = [...document.querySelectorAll(".option")];
    const correctDisplayIndex = options.findIndex(option => Number(option.dataset.answerIndex) === correct);
    options[correctDisplayIndex].classList.add("correct");
    if (selectedAnswer === correct) { score++; document.querySelector("#quiz-feedback").textContent = "Correct answer."; }
    else {
      const selectedDisplayIndex = options.findIndex(option => Number(option.dataset.answerIndex) === selectedAnswer);
      options[selectedDisplayIndex].classList.add("wrong");
      document.querySelector("#quiz-feedback").textContent = "Review the correct answer: " + questions[questionIndex].a[correct] + ".";
    }
    answered = true; options.forEach(option => { option.disabled = true; });
    const submit = document.querySelector("#quiz-submit");
    submit.textContent = questionIndex === questions.length - 1 ? "See result" : "Next question";
    document.querySelector("#quiz-progress").style.width = ((questionIndex + 1) / questions.length * 100) + "%";
  } else {
    questionIndex++;
    if (questionIndex >= questions.length) {
      document.querySelector("#score-value").textContent = score;
      document.querySelector("#score-total").textContent = "/ " + questions.length;
      document.querySelector("#score-message").textContent = score >= Math.ceil(questions.length * .8)
        ? "Great job! You understand this lesson well."
        : score >= Math.ceil(questions.length * .5) ? "Good work. Review the model information and try again."
          : "Keep learning. Review the model information and play again.";
      showScreen("result");
    } else renderQuiz();
  }
});
document.querySelector("#play-again").addEventListener("click", () => { score = 0; questionIndex = 0; renderQuiz(); showScreen("quiz"); });
document.querySelector("#back-categories").addEventListener("click", () => { renderModels(); showScreen("categories"); });

renderCountries();
renderModels();
