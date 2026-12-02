import type { CategoryId } from "./products"

export const shelfOrder: CategoryId[] = ["oils", "pooja", "wellness", "pantry", "ayurveda"]
export const shelfHref = (id: CategoryId) => `/shelves/${id}`

type Shelf = {
  /** Heading, split so the second half can be set in italics. */
  title: [string, string]
  kannada: string
  lede: string
  tone: "gold" | "terra" | "sage" | "sand" | "forest"
  /** Products that dress the shelf, front to back. */
  stage: [string, string, string]
}

export const shelves: Record<CategoryId, Shelf> = {
  oils: {
    title: ["The oil", "shelf"], kannada: "ಎಣ್ಣೆ", tone: "gold",
    stage: ["gingelly-oil", "coconut-oil", "groundnut-oil"],
    lede: "Ghani-pressed coconut, gingelly and groundnut oil, with black cumin, flax, almond, rice bran and our Keshavriddi hair oil beside them.",
  },
  pooja: {
    title: ["For the", "pooja room"], kannada: "ಪೂಜೆ", tone: "terra",
    stage: ["nithya-pooja-dupam", "vaishnavi-dhoop-sticks", "kum-kum"],
    lede: "Camphor, dhoopa, dupam, kumkum and cow dung cakes for the lamp, the aarti and the daily pooja.",
  },
  wellness: {
    title: ["The wellness", "shelf"], kannada: "ಆರೋಗ್ಯ", tone: "sage",
    stage: ["honey", "halim-seeds", "gond-katira"],
    lede: "Box-hive honey, seeds, barks and powders that have had a place in kitchens and medicine boxes for generations.",
  },
  pantry: {
    title: ["Kitchen", "& pantry"], kannada: "ಅಡುಗೆ ಮನೆ", tone: "sand",
    stage: ["toor-dal", "organic-turmeric-powder", "powder-jaggery"],
    lede: "Turmeric, unpolished toor dal, flax seed and jaggery, in pouches that carry our name and address.",
  },
  ayurveda: {
    title: ["Ayurvedic &", "home care"], kannada: "ಆಯುರ್ವೇದ", tone: "forest",
    stage: ["vathasamhari-thaila", "panchavalli-thaila", "shikakai-powder"],
    lede: "Thailas for aches and joints, shikakai and arapu for the hair wash, a lemongrass freshener and a mosquito spray.",
  },
}
