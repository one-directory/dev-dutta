// Product catalogue. Benefits and uses follow the Devadatta product brochure, and the printed
// pack labels for products added later.
// `image` is the slug of a photo in /public/products (slug.webp and slug-card.webp).

export type CategoryId = "oils" | "wellness" | "pantry" | "pooja" | "ayurveda"

export type Category = {
  id: CategoryId
  name: string
  short: string
  blurb: string
}

export type Product = {
  slug: string
  name: string
  kannada?: string
  category: CategoryId
  intro: string
  benefits?: string[]
  uses?: string[]
  note?: string
  /** Net quantity printed on the pack in the photo. */
  pack?: string
  image?: string
  /** Background-removed photo: transparent image shown on the site's own backdrop. */
  cutout?: boolean
  gallery?: string[]
  /** Kept on file but not shown on the website. Delete this flag to bring the product back. */
  hidden?: boolean
}

export const categories: Category[] = [
  {
    id: "oils",
    name: "Oils",
    short: "Edible, massage & hair oils",
    blurb: "Gingelly for the lamp, coconut for the kitchen, groundnut for everyday cooking, and black cumin, flax and almond for everything else.",
  },
  {
    id: "wellness",
    name: "Wellness",
    short: "Seeds, herbal powders & honey",
    blurb: "Halim seeds, gond katira, Indian kino and honey: the remedies families have kept on the shelf for generations.",
  },
  {
    id: "pantry",
    name: "Kitchen & Pantry",
    short: "Turmeric, dal, jaggery & seeds",
    blurb: "Organic turmeric, unpolished toor dal, flax seed, and jaggery in powder and block for the everyday kitchen.",
  },
  {
    id: "pooja",
    name: "Pooja Essentials",
    short: "Camphor, dhoopa, dupam & kumkum",
    blurb: "Camphor in three forms, dhoopa raw, powdered and in sticks, dupam for the daily pooja, kumkum and cow dung cakes.",
  },
  {
    id: "ayurveda",
    name: "Ayurvedic & Home Care",
    short: "Thailas, hair powders & repellents",
    blurb: "Thailas for joints and muscles, shikakai and arapu for hair, lemongrass oil for the room and a citronella spray for mosquitoes.",
  },
]

const allProducts: Product[] = [
  // ——— Oils
  {
    slug: "gingelly-oil", name: "Gingelly Oil", kannada: "ಗಾಣದ ಎಳ್ಳೆಣ್ಣೆ", category: "oils", image: "gingelly-oil", cutout: true,
    intro: "Ghani-pressed sesame oil for the evening lamp and for a warm oil massage.",
    uses: ["Lighting the diya", "Massage oil"],
  },
  {
    slug: "coconut-oil", name: "Coconut Oil", kannada: "ಗಾಣದ ತೆಂಗಿನ ಎಣ್ಣೆ", category: "oils", image: "coconut-oil", cutout: true,
    intro: "Ghani-pressed coconut oil for the kitchen, skin and hair.",
    benefits: ["Boosts good cholesterol", "Anti-microbial properties", "Aids digestion", "Moisturises skin", "Healing properties"],
    uses: ["Cooking oil", "Massage oil", "Skin and hair care"],
  },
  {
    slug: "black-cumin-oil", name: "Black Cumin Oil", category: "oils", image: "black-cumin-oil", cutout: true, pack: "15 ml",
    intro: "Kalonji — “the holy seed in oil form”, as the pack says. A household standby for coughs, colds and an upset stomach.",
    benefits: ["Boosts immunity", "Reduces inflammation", "Supports respiratory health", "Supports liver and kidney health", "Helps with acne and eczema"],
    uses: ["Cough and cold", "Gastric symptoms"],
  },
  {
    slug: "jyothishmathi-oil", name: "Jyothishmathi Oil", category: "oils", image: "jyothishmathi-oil", hidden: true,
    intro: "Oil of the Jyothishmathi seed (Celastrus paniculatus), traditionally taken for memory and used for migraines.",
    benefits: ["Boosts memory and cognition", "Reduces mental fatigue", "Helpful in neurodegenerative conditions"],
    uses: ["Migraine", "Improving memory"],
  },
  {
    slug: "chia-seed-oil", name: "Chia Seed Oil", category: "oils", image: "chia-seed-oil", hidden: true,
    intro: "A light oil from chia seeds, rich in omega-3 fatty acids.",
    benefits: ["Rich in omega-3 fatty acids", "Excellent for skin health", "Reduces inflammation"],
    uses: ["Weight management"],
  },
  {
    slug: "flax-seed-oil", name: "Flax Seed Oil", category: "oils", image: "flax-seed-oil", cutout: true,
    intro: "Linseed oil, taken by the spoon as an omega-3 supplement and used on skin and hair.",
    benefits: ["Rich in omega-3 fatty acids", "Supports heart health", "Reduces inflammation"],
    uses: ["Dietary supplement", "Natural immunity booster", "Skin and hair care"],
  },
  {
    slug: "almond-oil", name: "Almond Oil", kannada: "ಬಾದಾಮಿ ಎಣ್ಣೆ", category: "oils", image: "almond-oil", cutout: true,
    intro: "A gentle, nourishing oil for massage, skin and hair.",
    benefits: ["Moisturises and softens skin", "Anti-ageing", "Promotes hair growth", "Rich in nutrients"],
    uses: ["Massage", "Skin and hair care"],
  },
  {
    slug: "castor-oil", name: "Castor Oil", kannada: "ಹರಳೆಣ್ಣೆ", category: "oils", image: "castor-oil", hidden: true,
    intro: "Thick, old-fashioned castor oil for hair, sore joints and a sluggish stomach.",
    benefits: ["Promotes hair growth", "Reduces inflammation", "Relieves muscle and joint pain", "Helps with constipation"],
  },
  {
    slug: "keshavriddi-hair-oil", name: "Keshavriddi Hair Oil", category: "oils", image: "keshavriddi-hair-oil", cutout: true,
    intro: "Devadatta’s own hair oil, made to cut down hair fall and encourage new growth.",
    benefits: ["Promotes hair growth", "Reduces hair fall", "Relieves stress and improves sleep"],
    uses: ["Hair care"],
  },
  {
    slug: "groundnut-oil", name: "Groundnut Oil", kannada: "ಗಾಣದ ಶೇಂಗಾ ಎಣ್ಣೆ", category: "oils", image: "groundnut-oil", cutout: true,
    intro: "Ghani-pressed groundnut oil for everyday cooking.",
    uses: ["Cooking oil"],
  },
  {
    slug: "rice-bran-oil", name: "Rice Bran Oil", category: "oils", image: "rice-bran-oil", cutout: true,
    intro: "Edible rice bran oil that can also be used for massage.",
    uses: ["Edible oil", "Massage oil"],
  },

  // ——— Wellness
  {
    slug: "noni-juice", name: "Noni Juice", category: "wellness", image: "noni-juice", hidden: true,
    intro: "Noni fruit juice, taken as a daily tonic for the liver and for energy.",
    benefits: ["Boosts immunity", "Increases energy and reduces fatigue", "Anti-inflammatory", "Aids digestion"],
    uses: ["Liver health drink"],
  },
  {
    slug: "honey", name: "Honey", kannada: "ಪೆಟ್ಟಿಗೆ ಜೇನು", category: "wellness", image: "honey", cutout: true,
    intro: "Box-hive honey (pettige jenu), with the farmer named on the bottle.",
    benefits: ["Natural immunity booster", "Anti-inflammatory and antibacterial", "Heals wounds and burns", "Soothes cough and sore throat", "Boosts brain health"],
  },
  {
    slug: "arjuna-powder", name: "Arjuna Powder", kannada: "ಹೊಳೆಮತ್ತಿ", category: "wellness", image: "arjuna-powder", hidden: true,
    intro: "Holematthi (Terminalia arjuna) powder, long used to look after the heart.",
    benefits: ["Strengthens the heart muscles", "Improves blood circulation"],
    uses: ["Helps control cholesterol and blood pressure"],
  },
  {
    slug: "indian-kino-powder", name: "Indian Kino Powder", kannada: "ಹೊನ್ನೆ", category: "wellness", image: "indian-kino-powder", cutout: true, pack: "100 g",
    intro: "Honne (Pterocarpus marsupium) powder, traditionally used to help manage blood sugar.",
    benefits: ["Helps control blood sugar naturally", "Aids weight management", "Supports liver health"],
    uses: ["Blood sugar and haemoglobin", "Simmer 1 teaspoon in a glass of water for 10 minutes on low heat, strain and drink twice daily"],
  },
  {
    slug: "kamakasturi-seed", name: "Kamakasturi Seed", category: "wellness", image: "kamakasturi-seed", cutout: true, pack: "100 g",
    intro: "Sweet basil seeds that swell in water — a cooling drink for hot days.",
    uses: ["Naturally controls body heat"],
    note: "Printed on the pack: do not consume raw dry seeds. Soak them first.",
  },
  {
    slug: "jaljah", name: "Jaljah", category: "wellness", image: "jaljah", cutout: true, pack: "100 g",
    intro: "A herbal blend you add to drinking water to cool the body and settle digestion.",
    benefits: ["Aids digestion", "Refreshes and cools the body"],
    uses: ["Enhances the quality of drinking water"],
  },
  {
    slug: "surabhi-tooth-powder", name: "Danta Manjan Tooth Powder", category: "wellness", image: "surabhi-tooth-powder", cutout: true,
    intro: "Danta manjan, tooth powder the traditional way.",
    uses: ["Natural remedy for toothache and plaque"],
  },
  {
    slug: "halim-seeds", name: "Halim Seeds", category: "wellness", image: "halim-seeds", cutout: true, pack: "150 g",
    intro: "Garden cress seeds, rich in iron. Soak before eating.",
    benefits: ["Boosts haemoglobin", "Supports digestion", "Supports menstrual balance", "Nourishes hair and skin"],
    uses: ["Soak 1 to 2 teaspoons in water, milk or coconut water for 2 to 4 hours or overnight", "Mix soaked seeds into warm milk, smoothies or salads"],
    note: "Start with small amounts. Avoid during pregnancy.",
  },
  {
    slug: "gond-katira", name: "Gond Katira", category: "wellness", image: "gond-katira", cutout: true, pack: "100 g",
    intro: "Edible gum crystals, labelled as a natural body coolant.",
    uses: ["Natural body coolant"],
  },
  {
    slug: "madhupala", name: "Madhupala", category: "wellness", image: "madhupala", cutout: true,
    intro: "Labelled as a food supplement for people with diabetes.",
    note: "A food supplement, not a replacement for prescribed medicine. Speak to your doctor before using it.",
  },

  // ——— Kitchen & Pantry
  {
    slug: "organic-turmeric-powder", name: "Organic Turmeric Powder", kannada: "ಅರಿಶಿನ ಪುಡಿ", category: "pantry", image: "organic-turmeric-powder", cutout: true, pack: "100 g",
    intro: "Organic turmeric for pooja, home remedies and everyday cooking.",
    benefits: ["Anti-inflammatory", "Boosts immunity", "Relieves joint and muscle pain", "Good for the skin"],
  },
  {
    slug: "organic-elachi", name: "Organic Elachi", kannada: "ಏಲಕ್ಕಿ", category: "pantry", image: "organic-elachi", hidden: true,
    intro: "Whole green cardamom for chai, payasam and after-meal freshness.",
    benefits: ["Relieves bloating, gas and indigestion", "Freshens breath naturally", "Helps flush out toxins"],
  },
  {
    slug: "chilly-powder", name: "Chilly Powder", kannada: "ಮೆಣಸಿನ ಪುಡಿ", category: "pantry", image: "chilly-powder", hidden: true,
    intro: "Ground red chilli powder for everyday cooking.",
  },
  {
    slug: "wheat-flour", name: "Whole Wheat Atta", kannada: "ಗೋಧಿ ಹಿಟ್ಟು", category: "pantry", image: "wheat-flour", hidden: true,
    intro: "Whole wheat flour for soft chapatis and everyday rotis.",
  },
  {
    slug: "ragi-flour", name: "Ragi Flour", kannada: "ರಾಗಿ ಹಿಟ್ಟು", category: "pantry", hidden: true,
    intro: "Finger millet flour for ragi mudde, porridge and dosa.",
    benefits: ["Strengthens bones", "Helps control blood sugar", "Boosts iron levels"],
  },
  {
    slug: "chia-seed", name: "Chia Seed", category: "pantry", image: "chia-seed", hidden: true,
    intro: "Chia seeds to soak overnight, stir into drinks or scatter over breakfast.",
    benefits: ["Boosts digestion", "Supports heart health", "Increases energy and stamina"],
    uses: ["Weight management"],
  },
  {
    slug: "flax-seed", name: "Flax Seed", kannada: "ಅಗಸೆ ಬೀಜ", category: "pantry", image: "flax-seed", cutout: true, pack: "250 g",
    intro: "Whole flax seeds — lightly roast and grind them into chutney powder or your morning bowl.",
    benefits: ["Rich in omega-3 fatty acids", "High in fibre", "Packed with antioxidants"],
    uses: ["Immunity booster", "Helps with hormone imbalance"],
    note: "Printed on the pack: do not consume raw dry seeds.",
  },
  {
    slug: "powder-jaggery", name: "Powder Jaggery", kannada: "ಬೆಲ್ಲದ ಪುಡಿ", category: "pantry", image: "powder-jaggery", cutout: true, pack: "1 kg",
    intro: "Organic powdered jaggery — an easy swap for sugar in tea and sweets.",
    benefits: ["Aids digestion", "Natural detoxifier", "Boosts energy and immunity"],
  },
  {
    slug: "solid-jaggery", name: "Solid Jaggery", kannada: "ಅಚ್ಚು ಬೆಲ್ಲ", category: "pantry", image: "solid-jaggery", cutout: true, pack: "1 kg",
    intro: "Block jaggery, the traditional sweetener for payasam and panaka.",
    benefits: ["Aids digestion", "Natural detoxifier", "Boosts energy and immunity"],
  },
  {
    slug: "natural-sea-salt", name: "Natural Sea Salt", kannada: "ಸಮುದ್ರ ಉಪ್ಪು", category: "pantry", image: "natural-sea-salt", hidden: true,
    intro: "Natural, unrefined sea salt with its minerals left in.",
    benefits: ["Balances electrolytes", "Supports nervous system and brain function", "Aids digestion"],
  },
  {
    slug: "toor-dal", name: "Toor Dal", kannada: "ತೊಗರಿ ಬೇಳೆ", category: "pantry", image: "toor-dal", cutout: true, pack: "500 g",
    intro: "Natural, unpolished toor dal for sambar and everyday cooking.",
  },

  // ——— Pooja
  {
    slug: "kum-kum", name: "Kum Kum", kannada: "ಕುಂಕುಮ", category: "pooja", image: "kum-kum", cutout: true, pack: "40 g",
    intro: "Traditional kumkum for pooja, utsav and daily rituals.",
    benefits: ["Balances energy", "Calms the mind", "Natural cooling effect"],
  },
  {
    slug: "organic-camphor-cone", name: "Organic Camphor Cone", kannada: "ಕರ್ಪೂರ", category: "pooja", image: "organic-camphor-cone", hidden: true,
    intro: "Camphor in a breathable cloth cone. Hang it in the car or a cupboard to keep the air fresh.",
    benefits: ["Purifies the air"],
    uses: ["Car air freshener"],
  },
  {
    slug: "organic-camphor-slab", name: "Organic Camphor Slab", kannada: "ಕರ್ಪೂರ", category: "pooja", image: "organic-camphor-slab", cutout: true, pack: "40 g",
    intro: "Camphor for wardrobes, drawers and suitcases.",
    uses: ["Keeps clothes in the wardrobe and luggage smelling fresh"],
  },
  {
    slug: "organic-camphor-tablet", name: "Organic Camphor Tablet", kannada: "ಕರ್ಪೂರ", category: "pooja", image: "organic-camphor-tablet", cutout: true, pack: "50 g",
    intro: "Organic camphor tablets for aarti and the pooja room.",
    uses: ["Pooja", "Aromatherapy"],
  },
  {
    slug: "pache-karpoora", name: "Pache Karpoora", kannada: "ಪಚ್ಚೆ ಕರ್ಪೂರ", category: "pooja", image: "pache-karpoora", cutout: true, pack: "30 g",
    intro: "Bheemaseni camphor — clear, crystalline and prized for pooja.",
  },
  {
    slug: "natural-dhoopa", name: "Natural Dhoopa", kannada: "ಧೂಪ", category: "pooja", image: "natural-dhoopa", cutout: true, pack: "100 g",
    intro: "Natural dhoopa for pooja, meditation and clearing the air of a room.",
    benefits: ["Cleanses negative energy", "Enhances meditation and focus", "Improves mood and reduces anxiety"],
    uses: ["Pooja", "Energy cleansing"],
  },
  {
    slug: "natural-raw-dhoopa", name: "Natural Raw Dhoopa", kannada: "ಧೂಪ", category: "pooja", image: "natural-raw-dhoopa", cutout: true, pack: "100 g",
    intro: "Dhoopa in its raw resin form, burned over coal or a gomaya cake.",
    benefits: ["Cleanses negative energy", "Enhances meditation and focus", "Improves mood and reduces anxiety"],
    uses: ["Pooja", "Energy cleansing"],
  },
  {
    slug: "natural-dhoopa-sticks", name: "Natural Dhoopa Sticks", kannada: "ಧೂಪ", category: "pooja", image: "natural-dhoopa-sticks", hidden: true,
    intro: "Short dhoopa sticks that burn steadily in a brass dhoop burner.",
    benefits: ["Cleanses negative energy", "Enhances meditation and focus", "Improves mood and reduces anxiety"],
    uses: ["Pooja", "Energy cleansing"],
  },
  {
    slug: "cow-dung-slab", name: "Cow Dung Slab", kannada: "ಗೋಮಯ", category: "pooja", image: "cow-dung-slab", hidden: true,
    intro: "Dried gomaya cakes for Agnihotra and for burning dhoop.",
    uses: ["Agnihotra", "Burning dhoop"],
  },
  {
    slug: "handmade-wick", name: "Handmade Wick", kannada: "ಬತ್ತಿ", category: "pooja", image: "handmade-wick", hidden: true,
    intro: "Cotton wicks rolled by hand for the oil lamp.",
    uses: ["Pooja"],
  },
  {
    slug: "machinemade-wick", name: "Machinemade Wick", kannada: "ಬತ್ತಿ", category: "pooja", image: "machinemade-wick", hidden: true,
    intro: "Evenly made cotton wicks, bundled for the daily lamp.",
    uses: ["Pooja"],
  },
  {
    slug: "himalayan-vedic-dhoop", name: "Himalayan Vedic Dhoop", category: "pooja", image: "himalayan-vedic-dhoop", cutout: true, pack: "100 g",
    intro: "Vedic dhoop for pooja and meditation.",
    uses: ["Pooja"],
  },
  {
    slug: "nithya-pooja-dupam", name: "Nithya Pooja Dupam", kannada: "ಧೂಪ", category: "pooja", image: "nithya-pooja-dupam", cutout: true,
    intro: "Dupam in a jar for the daily pooja.",
    benefits: ["Calms the mind"],
    uses: ["Daily pooja"],
  },
  {
    slug: "vaishnavi-dhoop-sticks", name: "Vaishnavi Dhoop Sticks", category: "pooja", image: "vaishnavi-dhoop-sticks", cutout: true,
    intro: "Dhoop sticks in two varieties: Natural, and Aastha with halmaddi resin.",
    uses: ["Pooja"],
    note: "Made by SGPW, Sagar.",
  },
  {
    slug: "cow-dung-cakes", name: "Gau Anantha Cow Dung Cakes", category: "pooja", image: "cow-dung-cakes", cutout: true,
    intro: "Boxed Bharat desi cow dung cakes.",
    uses: ["Pooja and auspicious occasions"],
  },

  // ——— Ayurvedic & Home Care
  {
    slug: "vathasamhari-thaila", name: "Vathasamhari Thaila", category: "ayurveda", image: "vathasamhari-thaila", cutout: true,
    intro: "Vatasamhari Taila, an Ayurvedic oil for joint pain caused by vata.",
    uses: ["Remedy for joint pain caused by vata"],
    note: "Ayurvedic proprietary medicine by Kamat Products. For external use only.",
  },
  {
    slug: "panchavalli-thaila", name: "Panchavalli Thaila", kannada: "ಪಂಚವಲ್ಲೀ ತೈಲ", category: "ayurveda", image: "panchavalli-thaila", cutout: true,
    intro: "Panchavallee Thaila, a multi-purpose herbal oil for body massage and all kinds of aches.",
    uses: ["Pain relief oil", "Body massage"],
  },
  {
    slug: "lemongrass-essential-oil", name: "Lemongrass Essential Oil", category: "ayurveda", image: "lemongrass-essential-oil", cutout: true, pack: "50 ml",
    intro: "A lemongrass room spray, sold as DD Oils Natural Freshner.",
    benefits: ["Reduces stress and anxiety", "Antibacterial and anti-fungal", "Relieves pain and inflammation"],
    uses: ["Room freshener"],
  },
  {
    slug: "citronella-spray", name: "Citronella Spray", category: "ayurveda", image: "citronella-spray", cutout: true, pack: "100 ml",
    intro: "DD Oils Natural Mosquito Repellent Spray, made with citronella.",
    benefits: ["Repels insects", "Cleanses the air"],
    uses: ["Mosquito repellent"],
  },
  {
    slug: "shikakai-powder", name: "Shikakai Powder", kannada: "ಸೀಗೆಕಾಯಿ ಪುಡಿ", category: "ayurveda", image: "shikakai-powder", cutout: true, pack: "250 g",
    intro: "Shikakai powder for a traditional hair wash.",
    uses: ["Hair wash"],
  },
  {
    slug: "arapu-powder", name: "Arapu Powder", category: "ayurveda", image: "arapu-powder", cutout: true, pack: "250 g",
    intro: "S.R.K. Brand Special arapu powder, a traditional hair and bath powder.",
    note: "Made by Sree Ramakrishna Soapnut Works, Mysore.",
  },
]

/** Everything shown on the website. */
export const products = allProducts.filter((p) => !p.hidden)

export const getCategory = (id: CategoryId) => categories.find((c) => c.id === id)!
export const getProduct = (slug: string) => products.find((p) => p.slug === slug)
export const productsIn = (id: CategoryId) => products.filter((p) => p.category === id)
export const pick = (...slugs: string[]) => slugs.map((s) => getProduct(s)!).filter(Boolean)
