/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Disease, Severity, PreventionTask } from "./types";

export const DISEASES_DATABASE: Disease[] = [
  {
    id: "anthracnose",
    name: "Anthracnose",
    scientificName: "Colletotrichum gloeosporioides",
    severity: Severity.HIGH,
    description: "One of the most widespread and destructive fungal diseases affecting mangoes globally. It thrives in high humidity, warm temperatures, and frequent rainfall. The fungus can lie dormant in dead wood and leaves, attacking all plant parts but causing severe post-harvest damage on ripe fruits.",
    symptoms: [
      "Dark brown to black sunken, irregular spots (lesions) on the fruit skin.",
      "Lesions on fruits merge to form larger rotted regions, sometimes oozing pinkish fungal spores in wet weather.",
      "Teardrop-shaped dark stains running down the fruit skin from the stem end.",
      "Small, dark, circular spots on leaves that may dry up and leave 'shotholes'."
    ],
    cause: "The fungus Colletotrichum gloeosporioides, which overwinters in canopy debris, infected twigs, and dry leaves. Spores are primarily splashed by rainfall or irrigation onto active blossoms and developing fruits.",
    treatmentOrganic: [
      "Prune the canopy to facilitate light penetration and air movement, reducing humidity.",
      "Apply organic bio-fungicides containing *Bacillus subtilis* or copper hydroxide formulations.",
      "Spray hot-water treatment (52°C to 55°C for 5 minutes) on harvested fruits to kill dormant spores.",
      "Apply Neem seed kernel extract (NSKE) at regular intervals during high risk periods."
    ],
    treatmentChemical: [
      "Apply protective fungicides containing Mancozeb or Chlorothalonil during flowering and early fruit development.",
      "Use systemic fungicides like Azoxystrobin, Carbendazim, or Tebuconazole if disease pressure is extremely high.",
      "Administer post-harvest dipping in Prochloraz solutions within 24 hours of harvest."
    ],
    prevention: [
      "Remove and burn dead branches, fallen leaves, and mummified fruits from the orchard floor.",
      "Avoid overhead sprinkler irrigation which increases leaf wetness duration.",
      "Harvest early fruit during dry weather windows to prevent post-harvest spore germination."
    ],
    imagePlaceholder: "🥭"
  },
  {
    id: "powdery_mildew",
    name: "Powdery Mildew",
    scientificName: "Oidium mangiferae",
    severity: Severity.MEDIUM,
    description: "A highly contagious fungal disease that primarily targets the young blossoms, fresh flowers, and emerging fruits of the mango plant. If left untreated during the bloom period, it can cause catastrophic crop loss (up to 80-90% yield drop) by destroying flowers before pollination.",
    symptoms: [
      "Coarse, white-to-grayish powdery coating on flower panicles, flowers, and very young fruits.",
      "Infected flowers turn brown, dry up, and shed prematurely (blossom drop).",
      "Young, developing fruits turn black, wrinkly, and drop before reaching walnut size.",
      "Mottling and purple-brown spotty chlorosis on young leaves with powdery undersides."
    ],
    cause: "The fungus Oidium mangiferae, which is wind-borne and thrives in cool, dry nights paired with warm day temperatures and moderate humidity during the flowering phase.",
    treatmentOrganic: [
      "Apply spray of wettable sulfur (0.2%) at first signs of flowering panicle emergence.",
      "Use potassium bicarbonate-based sprays which disrupt the fungal cell walls.",
      "Spray organic milk formulations (1 part milk to 9 parts water) in bright sunlight to create natural antiseptic reactions.",
      "Apply botanical oils like tea tree oil or horticultural soaps to suppress fungal mycelium."
    ],
    treatmentChemical: [
      "Apply preventive systemic fungicides such as Dinocap, Hexaconazole, or Penconazole.",
      "Rotate fungicides with different modes of action (e.g., Triadimefon or Myclobutanil) to prevent resistance development.",
      "Spray systemic sulfur-based treatments during active bud burst and early bloom."
    ],
    prevention: [
      "Space out mango trees correctly during planting to support robust orchard ventilation.",
      "Ensure adequate pruning to keep center stems exposed to sunlight, which naturally kills Oidium spores.",
      "Monitor weather patterns to predict dry-warm bloom periods when sudden outbreaks occur."
    ],
    imagePlaceholder: "🌸"
  },
  {
    id: "bacterial_black_spot",
    name: "Bacterial Black Spot",
    scientificName: "Xanthomonas campestris pv. managiferaeindicae",
    severity: Severity.HIGH,
    description: "A severe bacterial disease of mangoes that causes water-soaked lesion formations. It affects both leaf quality and fruit marketability. Under high leaf moisture and warm, windy conditions, the bacteria can rapidly spread, rendering up to 70% of the tree's fruit unmarketable.",
    symptoms: [
      "Water-soaked, angular, raised lesions on leaves that turn brown-black and are surrounded by a prominent yellow halo.",
      "Star-shaped, water-soaked cracks on maturing fruits that ooze gum containing millions of bacterial cells.",
      "Dark brown necrotic cankers on young stems, twigs, and branches that cause dieback."
    ],
    cause: "The bacterium Xanthomonas campestris, which is highly resistant and enters leaves and fruit through natural pores (stomata) or physical wounds caused by harsh winds, pruning shears, or insects.",
    treatmentOrganic: [
      "Spray biological controls such as *Pseudomonas fluorescens* to outcompete pathogenic bacteria.",
      "Prune and destroy infected branches and twigs using sterilized pruning tools (disinfect with 70% ethanol between cuts).",
      "Apply Bordeaux mixture (copper sulfate and quicklime) on young foliage.",
      "Use compost teas and organic garlic extracts which possess mild antibacterial properties."
    ],
    treatmentChemical: [
      "Spray copper oxychloride (0.3%) or copper hydroxide systematically at 14-day intervals during wet periods.",
      "Combine copper sprays with agricultural Streptomycin Sulfate or Tetracycline where local regulations permit.",
      "Incorporate systemic bacterial suppressants during high wind and early monsoonal storms."
    ],
    prevention: [
      "Plant disease-resistant varieties if establishing a new mango orchard.",
      "Construct windbreak barriers of tall, non-host trees around the orchard to reduce whipping injury on leaves.",
      "Strictly avoid working in the orchard or pruning when the mango canopy is wet."
    ],
    imagePlaceholder: "🍃"
  },
  {
    id: "stem_end_rot",
    name: "Stem End Rot",
    scientificName: "Lasiodiplodia theobromae / Botryosphaeria spp.",
    severity: Severity.MEDIUM,
    description: "A post-harvest fungal decay of mango fruit that remains completely asymptomatic until the fruit begins to ripen. It causes rapid, dark, mushy rot starting around the fruit's stem junction, representing a significant source of commercial loss during shipping and export.",
    symptoms: [
      "Dark brown, water-soaked circular area starting directly around the button (stem end) of ripening fruit.",
      "The dark region expands rapidly within 2-3 days, turning purplish-black, mushy, and deeply wrinkled.",
      "Flesh beneath the infected rind turns dark brown, watery, and develops a sour, fermented odor.",
      "In advanced stages, dark mycelial growth breaks out through the stem scars and skin cracks."
    ],
    cause: "Endophytic fungi (principally Lasiodiplodia theobromae) that colonize twigs of the living tree without visible symptoms. When the fruit is cut or harvested, the fungus moves down the pedicel into the ripening pulp.",
    treatmentOrganic: [
      "Dip harvested mangoes in hot water (55°C) containing organic fruit-washing salts for 5 minutes.",
      "Leave a 1 to 2 cm stem attachment on the mango fruit during harvest, avoiding flush skin cuts.",
      "Apply organic wax coatings infused with essential oils (cinnamon or thyme) to prevent fungal respiration.",
      "Keep harvested mangoes immediately shaded and pre-cooled to 13°C to suppress fungal growth."
    ],
    treatmentChemical: [
      "Apply pre-harvest sprays of Azoxystrobin or Carbendazim 2 to 3 weeks before the anticipated harvest date.",
      "Treat stems immediately post-harvest with Fludioxonil, Thiabendazole, or Imazalil fungicide washes.",
      "Disinfect picking crates and packing house sorting lines with quaternary ammonium compounds."
    ],
    prevention: [
      "Sustain healthy soil nutrition (avoid excessive nitrogen which creates soft fruit tissue prone to rotting).",
      "Harvest fruit manually by holding pruning shears rather than pulling by hand to avoid stem scars.",
      "Refrigerate mangoes immediately during storage and transport (held at 13°C) to slow ripening and rot progress."
    ],
    imagePlaceholder: "🥭"
  },
  {
    id: "sooty_mould",
    name: "Sooty Mould",
    scientificName: "Meliola mangiferae / Capnodium mangiferae",
    severity: Severity.LOW,
    description: "Sooty mould is a secondary cosmetic fungus that does not directly infect mango tissue. Instead, it grows opportunistically on the sugary 'honeydew' excreted by sucking insects (like leafhoppers, mealybugs, and scale insects). It interferes with photosynthesis and spoils fruit appearance.",
    symptoms: [
      "Velvety black, soot-like papery film coating the upper surface of leaves, twigs, and fruits.",
      "Washing or rubbing reveals completely green, healthy skin underneath.",
      "Presence of massive ant colonies on branches, attracted to the sweet honeydew deposits.",
      "Reduced tree vigor and flowering due to the black coating blocking sunlight from leaves."
    ],
    cause: "Opportunistic black fungi (Capnodium/Meliola) capitalizing on sticky honeydew excretions of leafhoppers (*Idioscopus* spp.), scales, aphids, and mealybugs.",
    treatmentOrganic: [
      "Control the primary insect vectors by spraying organic Neem oil or insecticidal horticultural soaps.",
      "Apply forceful water jets mixed with starch paste, which dries, traps, and flakes off the black soot.",
      "Spray light starch suspensions (2%) on the canopy; as it dries, the black crust breaks off with wind.",
      "Release beneficial insects like ladybugs, hoverflies, or lacewings to devour mealybugs and aphids."
    ],
    treatmentChemical: [
      "Apply systemic insecticides such as Imidacloprid, Thiamethoxam, or Acetamiprid to destroy honeydew vectors.",
      "Spray copper sulfate formulations to kill the soot fungus after insects have been eradicated.",
      "Spray carbaryl or synthetic pyrethroids during active hopper leaf infestations."
    ],
    prevention: [
      "Regularly inspect tree canopy undersides for scales and leafhoppers before flowering begins.",
      "Keep anthills in or near the orchard under control, as ants protect sucking insects from natural predators.",
      "Maintain a balanced orchard ecosystem to allow natural insect predators to thrive and manage vectors."
    ],
    imagePlaceholder: "🌿"
  }
];

export const PREVENTION_TIMELINE: PreventionTask[] = [
  {
    id: "task1",
    season: "Pre-Flowering (Post-Harvest Pruning)",
    title: "Sanitation & Canopy Pruning",
    description: "Prune dead wood, twigs infected with dry lesions, and lower branch water shoots. Clears orchard floor of fallen leaves and old fruit mummy bodies.",
    difficulty: "Easy",
    iconName: "Scissors"
  },
  {
    id: "task2",
    season: "Bud Burst & Flowering",
    title: "Monitoring & Powdery Mildew Safeguard",
    description: "Apply preventative wettable sulfur when the terminal flower buds begin to swell. Check undersides of leaves and buds for early signs of Oidium mold.",
    difficulty: "Medium",
    iconName: "Flower"
  },
  {
    id: "task3",
    season: "Fruit Set (Pea to Walnut Size)",
    title: "Bacterial Spot & Wind Barrier Maintenance",
    description: "Examine leaves for yellow-ringed angular black spots. Ensure windbreaks are dense to prevent leaf-rubbing tissue wounds during spring storms.",
    difficulty: "Hard",
    iconName: "ShieldAlert"
  },
  {
    id: "task4",
    season: "Harvesting Phase",
    title: "Harvest with 2cm Pedicels",
    description: "Harvest using double-cut shears leaving a short stem. Place fruit cut-stem down on specialized clean dry trays to drain sticky sap safely.",
    difficulty: "Easy",
    iconName: "Hand"
  },
  {
    id: "task5",
    season: "Post-Harvest Treatment",
    title: "Eco Thermal Dip & Pre-cooling",
    description: "Subject mangoes to an organic hot water bath (53°C for 5 minutes) then quickly dry and store in climate-controlled lockers at exactly 13°C.",
    difficulty: "Medium",
    iconName: "Thermometer"
  }
];
