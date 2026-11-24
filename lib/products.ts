// Product catalogue. Benefits and uses are taken from the Devadatta product brochure.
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
  image?: string
  gallery?: string[]
}

export const categories: Category[] = [
  {
    id: "oils",
    name: "Oils",
    short: "Edible, massage & hair oils",
    blurb: "Gingelly for the lamp, coconut for the kitchen, and the old household oils — black cumin, Jyothishmathi, castor — for everything else.",
  },
  {
    id: "wellness",
    name: "Wellness",
    short: "Herbal powders, honey & tonics",
    blurb: "Arjuna, Indian kino, noni and honey: the remedies families have kept on the shelf for generations.",
  },
  {
    id: "pantry",
    name: "Kitchen & Pantry",
    short: "Spices, flours, seeds & jaggery",
    blurb: "Turmeric, cardamom and chilli; atta and ragi flour; jaggery, sea salt and seeds for the everyday kitchen.",
  },
  {
    id: "pooja",
    name: "Pooja Essentials",
    short: "Camphor, dhoopa, wicks & kumkum",
    blurb: "Camphor in four forms, dhoopa three ways, wicks by hand and by machine, kumkum, and gomaya for Agnihotra.",
  },
  {
    id: "ayurveda",
    name: "Ayurvedic & Home Care",
    short: "Thailas, essential oils & repellents",
    blurb: "Pain-relief thailas for joints and muscles, lemongrass oil for the room and a citronella spray for mosquitoes.",
  },
]

export const products: Product[] = [
  // ——— Oils
  {
    slug: "gingelly-oil", name: "Gingelly Oil", kannada: "ಎಳ್ಳೆಣ್ಣೆ", category: "oils", image: "gingelly-oil",
    intro: "Sesame oil for the evening lamp and for a warm oil massage.",
    uses: ["Lighting the diya", "Massage oil"],
  },
  {
    slug: "coconut-oil", name: "Coconut Oil", kannada: "ತೆಂಗಿನ ಎಣ್ಣೆ", category: "oils", image: "coconut-oil",
    intro: "Clear coconut oil that works as hard in the kitchen as it does on skin and hair.",
    benefits: ["Boosts good cholesterol", "Anti-microbial properties", "Aids digestion", "Moisturises skin", "Healing properties"],
    uses: ["Cooking oil", "Massage oil", "Skin and hair care"],
  },
  {
    slug: "black-cumin-oil", name: "Black Cumin Oil", category: "oils", image: "black-cumin-oil",
    intro: "Kalonji — “the holy seed in oil form”, as the pack says. A household standby for coughs, colds and an upset stomach.",
    benefits: ["Boosts immunity", "Reduces inflammation", "Supports respiratory health", "Supports liver and kidney health", "Helps with acne and eczema"],
    uses: ["Cough and cold", "Gastric symptoms"],
  },
  {
    slug: "jyothishmathi-oil", name: "Jyothishmathi Oil", category: "oils", image: "jyothishmathi-oil",
    intro: "Oil of the Jyothishmathi seed (Celastrus paniculatus), traditionally taken for memory and used for migraines.",
    benefits: ["Boosts memory and cognition", "Reduces mental fatigue", "Helpful in neurodegenerative conditions"],
    uses: ["Migraine", "Improving memory"],
  },
  {
    slug: "chia-seed-oil", name: "Chia Seed Oil", category: "oils", image: "chia-seed-oil",
    intro: "A light oil from chia seeds, rich in omega-3 fatty acids.",
    benefits: ["Rich in omega-3 fatty acids", "Excellent for skin health", "Reduces inflammation"],
    uses: ["Weight management"],
  },
  {
    slug: "flax-seed-oil", name: "Flax Seed Oil", category: "oils", image: "flax-seed-oil",
    intro: "Linseed oil, taken by the spoon as an omega-3 supplement and used on skin and hair.",
    benefits: ["Rich in omega-3 fatty acids", "Supports heart health", "Reduces inflammation"],
    uses: ["Dietary supplement", "Natural immunity booster", "Skin and hair care"],
  },
  {
    slug: "almond-oil", name: "Almond Oil", kannada: "ಬಾದಾಮಿ ಎಣ್ಣೆ", category: "oils", image: "almond-oil",
    intro: "A gentle, nourishing oil for massage, skin and hair.",
    benefits: ["Moisturises and softens skin", "Anti-ageing", "Promotes hair growth", "Rich in nutrients"],
    uses: ["Massage", "Skin and hair care"],
  },
  {
    slug: "castor-oil", name: "Castor Oil", kannada: "ಹರಳೆಣ್ಣೆ", category: "oils", image: "castor-oil",
    intro: "Thick, old-fashioned castor oil for hair, sore joints and a sluggish stomach.",
    benefits: ["Promotes hair growth", "Reduces inflammation", "Relieves muscle and joint pain", "Helps with constipation"],
  },
  {
    slug: "keshavriddi-hair-oil", name: "Keshavriddi Hair Oil", category: "oils", image: "keshavriddi-hair-oil",
    intro: "Devadatta’s own hair oil, made to cut down hair fall and encourage new growth.",
    benefits: ["Promotes hair growth", "Reduces hair fall", "Relieves stress and improves sleep"],
    uses: ["Hair care"],
  },

  // ——— Wellness
  {
    slug: "noni-juice", name: "Noni Juice", category: "wellness", image: "noni-juice",
    intro: "Noni fruit juice, taken as a daily tonic for the liver and for energy.",
    benefits: ["Boosts immunity", "Increases energy and reduces fatigue", "Anti-inflammatory", "Aids digestion"],
    uses: ["Liver health drink"],
  },
  {
    slug: "honey", name: "Honey", kannada: "ಜೇನುತುಪ್ಪ", category: "wellness", image: "honey",
    intro: "Natural honey for sore throats, small burns and the morning glass of warm water.",
    benefits: ["Natural immunity booster", "Anti-inflammatory and antibacterial", "Heals wounds and burns", "Soothes cough and sore throat", "Boosts brain health"],
  },
  {
    slug: "arjuna-powder", name: "Arjuna Powder", kannada: "ಹೊಳೆಮತ್ತಿ", category: "wellness", image: "arjuna-powder",
    intro: "Holematthi (Terminalia arjuna) powder, long used to look after the heart.",
    benefits: ["Strengthens the heart muscles", "Improves blood circulation"],
    uses: ["Helps control cholesterol and blood pressure"],
  },
  {
    slug: "indian-kino-powder", name: "Indian Kino Powder", kannada: "ಹೊನ್ನೆ", category: "wellness", image: "indian-kino-powder",
    intro: "Honne (Pterocarpus marsupium) powder, traditionally used to help manage blood sugar.",
    benefits: ["Helps control blood sugar naturally", "Aids weight management", "Supports liver health"],
    uses: ["Blood sugar and haemoglobin"],
  },
  {
    slug: "kamakasturi-seed", name: "Kamakasturi Seed", category: "wellness", image: "kamakasturi-seed",
    intro: "Sweet basil seeds that swell in water — a cooling drink for hot days.",
    uses: ["Naturally controls body heat"],
  },
  {
    slug: "jaljah", name: "Jaljah", category: "wellness", image: "jaljah",
    intro: "A herbal blend you add to drinking water to cool the body and settle digestion.",
    benefits: ["Aids digestion", "Refreshes and cools the body"],
    uses: ["Enhances the quality of drinking water"],
  },
  {
    slug: "surabhi-tooth-powder", name: "Surabhi Tooth Powder", category: "wellness", image: "surabhi-tooth-powder",
    intro: "A Panchagavya danta manjan — tooth powder the traditional way.",
    uses: ["Natural remedy for toothache and plaque"],
  },

  // ——— Kitchen & Pantry
  {
    slug: "organic-turmeric-powder", name: "Organic Turmeric Powder", kannada: "ಅರಿಶಿನ ಪುಡಿ", category: "pantry", image: "organic-turmeric-powder",
    intro: "Organic turmeric for cooking, for the face pack and for a glass of haldi milk.",
    benefits: ["Anti-inflammatory", "Boosts immunity", "Relieves joint and muscle pain", "Good for the skin"],
  },
  {
    slug: "organic-elachi", name: "Organic Elachi", kannada: "ಏಲಕ್ಕಿ", category: "pantry", image: "organic-elachi",
    intro: "Whole green cardamom for chai, payasam and after-meal freshness.",
    benefits: ["Relieves bloating, gas and indigestion", "Freshens breath naturally", "Helps flush out toxins"],
  },
  {
    slug: "chilly-powder", name: "Chilly Powder", kannada: "ಮೆಣಸಿನ ಪುಡಿ", category: "pantry", image: "chilly-powder",
    intro: "Ground red chilli powder for everyday cooking.",
  },
  {
    slug: "wheat-flour", name: "Whole Wheat Atta", kannada: "ಗೋಧಿ ಹಿಟ್ಟು", category: "pantry", image: "wheat-flour",
    intro: "Whole wheat flour for soft chapatis and everyday rotis.",
  },
  {
    slug: "ragi-flour", name: "Ragi Flour", kannada: "ರಾಗಿ ಹಿಟ್ಟು", category: "pantry",
    intro: "Finger millet flour for ragi mudde, porridge and dosa.",
    benefits: ["Strengthens bones", "Helps control blood sugar", "Boosts iron levels"],
  },
  {
    slug: "chia-seed", name: "Chia Seed", category: "pantry", image: "chia-seed",
    intro: "Chia seeds to soak overnight, stir into drinks or scatter over breakfast.",
    benefits: ["Boosts digestion", "Supports heart health", "Increases energy and stamina"],
    uses: ["Weight management"],
  },
  {
    slug: "flax-seed", name: "Flax Seed", kannada: "ಅಗಸೆ ಬೀಜ", category: "pantry", image: "flax-seed",
    intro: "Whole flax seeds — lightly roast and grind them into chutney powder or your morning bowl.",
    benefits: ["Rich in omega-3 fatty acids", "High in fibre", "Packed with antioxidants"],
    uses: ["Immunity booster", "Helps with hormone imbalance"],
  },
  {
    slug: "powder-jaggery", name: "Powder Jaggery", kannada: "ಬೆಲ್ಲದ ಪುಡಿ", category: "pantry", image: "powder-jaggery",
    intro: "Organic powdered jaggery — an easy swap for sugar in tea and sweets.",
    benefits: ["Aids digestion", "Natural detoxifier", "Boosts energy and immunity"],
  },
  {
    slug: "solid-jaggery", name: "Solid Jaggery", kannada: "ಅಚ್ಚು ಬೆಲ್ಲ", category: "pantry",
    intro: "Block jaggery, the traditional sweetener for payasam and panaka.",
    benefits: ["Aids digestion", "Natural detoxifier", "Boosts energy and immunity"],
  },
  {
    slug: "natural-sea-salt", name: "Natural Sea Salt", kannada: "ಸಮುದ್ರ ಉಪ್ಪು", category: "pantry", image: "natural-sea-salt",
    intro: "Natural, unrefined sea salt with its minerals left in.",
    benefits: ["Balances electrolytes", "Supports nervous system and brain function", "Aids digestion"],
  },

  // ——— Pooja
  {
    slug: "kum-kum", name: "Kum Kum", kannada: "ಕುಂಕುಮ", category: "pooja", image: "kum-kum",
    intro: "Traditional kumkum for pooja, utsav and daily rituals.",
    benefits: ["Balances energy", "Calms the mind", "Natural cooling effect"],
  },
  {
    slug: "organic-camphor-cone", name: "Organic Camphor Cone", kannada: "ಕರ್ಪೂರ", category: "pooja", image: "organic-camphor-cone",
    intro: "Camphor in a breathable cloth cone. Hang it in the car or a cupboard to keep the air fresh.",
    benefits: ["Purifies the air"],
    uses: ["Car air freshener"],
  },
  {
    slug: "organic-camphor-slab", name: "Organic Camphor Slab", kannada: "ಕರ್ಪೂರ", category: "pooja", image: "organic-camphor-slab",
    intro: "Camphor for wardrobes, drawers and suitcases.",
    uses: ["Keeps clothes in the wardrobe and luggage smelling fresh"],
  },
  {
    slug: "organic-camphor-tablet", name: "Organic Camphor Tablet", kannada: "ಕರ್ಪೂರ", category: "pooja", image: "organic-camphor-tablet",
    intro: "Organic camphor tablets for aarti and the pooja room.",
    uses: ["Pooja", "Aromatherapy"],
  },
  {
    slug: "pache-karpoora", name: "Pache Karpoora", kannada: "ಪಚ್ಚೆ ಕರ್ಪೂರ", category: "pooja", image: "pache-karpoora",
    intro: "Bheemaseni camphor — clear, crystalline and prized for pooja.",
  },
  {
    slug: "natural-dhoopa", name: "Natural Dhoopa", kannada: "ಧೂಪ", category: "pooja", image: "natural-dhoopa",
    intro: "Natural dhoopa for pooja, meditation and clearing the air of a room.",
    benefits: ["Cleanses negative energy", "Enhances meditation and focus", "Improves mood and reduces anxiety"],
    uses: ["Pooja", "Energy cleansing"],
  },
  {
    slug: "natural-raw-dhoopa", name: "Natural Raw Dhoopa", kannada: "ಧೂಪ", category: "pooja", image: "natural-raw-dhoopa",
    intro: "Dhoopa in its raw resin form, burned over coal or a gomaya cake.",
    benefits: ["Cleanses negative energy", "Enhances meditation and focus", "Improves mood and reduces anxiety"],
    uses: ["Pooja", "Energy cleansing"],
  },
  {
    slug: "natural-dhoopa-sticks", name: "Natural Dhoopa Sticks", kannada: "ಧೂಪ", category: "pooja", image: "natural-dhoopa-sticks",
    intro: "Short dhoopa sticks that burn steadily in a brass dhoop burner.",
    benefits: ["Cleanses negative energy", "Enhances meditation and focus", "Improves mood and reduces anxiety"],
    uses: ["Pooja", "Energy cleansing"],
  },
  {
    slug: "cow-dung-slab", name: "Cow Dung Slab", kannada: "ಗೋಮಯ", category: "pooja", image: "cow-dung-slab",
    intro: "Dried gomaya cakes for Agnihotra and for burning dhoop.",
    uses: ["Agnihotra", "Burning dhoop"],
  },
  {
    slug: "handmade-wick", name: "Handmade Wick", kannada: "ಬತ್ತಿ", category: "pooja", image: "handmade-wick",
    intro: "Cotton wicks rolled by hand for the oil lamp.",
    uses: ["Pooja"],
  },
  {
    slug: "machinemade-wick", name: "Machinemade Wick", kannada: "ಬತ್ತಿ", category: "pooja", image: "machinemade-wick",
    intro: "Evenly made cotton wicks, bundled for the daily lamp.",
    uses: ["Pooja"],
  },

  // ——— Ayurvedic & Home Care
  {
    slug: "vathasamhari-thaila", name: "Vathasamhari Thaila", category: "ayurveda", image: "vathasamhari-thaila",
    intro: "Panchagavya Vyatasamhari Taila, an Ayurvedic oil for joint pain caused by vata.",
    uses: ["Remedy for joint pain caused by vata"],
    note: "Ayurvedic proprietary medicine by M.K. Kamat Products.",
  },
  {
    slug: "panchavalli-thaila", name: "Panchavalli Thaila", kannada: "ಪಂಚವಲ್ಲೀ ತೈಲ", category: "ayurveda", image: "panchavalli-thaila",
    intro: "Panchavallee Thaila, a herbal oil for aches and pains. Available in two bottle sizes.",
    uses: ["Pain relief oil"],
  },
  {
    slug: "herbal-pain-relief-oil", name: "Herbal Pain Relief Massage Oil", category: "ayurveda", image: "herbal-pain-relief-oil",
    intro: "A herbal massage oil in a spray bottle for sore muscles and stiff joints.",
    uses: ["Massage gently into the affected area"],
  },
  {
    slug: "lemongrass-essential-oil", name: "Lemongrass Essential Oil", category: "ayurveda",
    intro: "Lemongrass essential oil — a fresh, clean scent for the room.",
    benefits: ["Reduces stress and anxiety", "Antibacterial and anti-fungal", "Relieves pain and inflammation"],
    uses: ["Room freshener"],
  },
  {
    slug: "citronella-spray", name: "Citronella Spray", category: "ayurveda", image: "citronella-spray",
    intro: "A herbal citronella spray to keep mosquitoes away.",
    benefits: ["Repels insects", "Cleanses the air"],
    uses: ["Mosquito repellent"],
  },
]

export const getCategory = (id: CategoryId) => categories.find((c) => c.id === id)!
export const getProduct = (slug: string) => products.find((p) => p.slug === slug)
export const productsIn = (id: CategoryId) => products.filter((p) => p.category === id)
export const pick = (...slugs: string[]) => slugs.map((s) => getProduct(s)!).filter(Boolean)
