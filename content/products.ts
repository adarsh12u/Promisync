import {
  kissaOccasions,
  type Design,
  type Occasion,
} from "@/content/kissa-occasions";

type Detail = { title: string; description: string };
type Photo = { src: string; alt: string };

export type Product = {
  slug: string;
  name: string;
  category: string;
  headline: string;
  shortDescription: string;
  description: string;
  image: Photo;
  tags: string[];
  story: { title: string; paragraphs: string[]; image: Photo };
  steps: Detail[];
  /** How AI helps, shown as its own section. */
  ai: {
    title: string;
    description: string;
    /** One brief followed from start to finish, as an illustration. */
    example: {
      brief: { label: string; value: string }[];
      concepts: Pick<
        Design,
        "layout" | "colour" | "title" | "subtitle" | "photo"
      >[];
      /** Position of the concept shown as chosen. */
      chosen: number;
      approvals: string[];
    };
    uses: Detail[];
    note: string;
  };
  range: Detail[];
  occasions: Occasion[];
  reasons: Detail[];
  faqs: { question: string; answer: string }[];
};

// Confirm the range and features below match what is on sale before publishing.
export const products: Product[] = [
  {
    slug: "kissa",
    name: "Kissa",
    category: "Printed photobooks & keepsakes",
    headline: "Your photos have a story. Kissa puts it in print.",
    shortDescription:
      "Turn the photos on your phone into a beautifully printed book, with AI to help you design it.",
    description:
      "Kissa turns the photos on your phone into printed photobooks and keepsakes. Choose your pictures, pick a design you love, and we print it as a book made to be opened again and again.",
    image: {
      src: "/images/products/kissa-hero.jpg",
      alt: "Person turning the pages of a printed photobook",
    },
    tags: ["Photobooks", "Magazines", "Gifts", "AI-assisted design"],
    story: {
      title: "Kissa means “story”.",
      paragraphs: [
        "We take thousands of photos and rarely look at them again. The trip, the wedding, and the first steps all end up lost in the same endless scroll.",
        "We created Kissa to bring those moments back into the room. A book on the table gets picked up, passed around, and talked about, and that is how a photo becomes a story again.",
      ],
      image: {
        src: "/images/products/kissa-prints.jpg",
        alt: "Printed photographs spread out on a table",
      },
    },
    steps: [
      {
        title: "Add your photos",
        description:
          "Pick your favourites from your phone or computer. No sorting or editing skills needed.",
      },
      {
        title: "Make it yours",
        description:
          "Choose a ready-made design or let AI suggest one, then add names, dates, and captions in your own words.",
      },
      {
        title: "We print it",
        description:
          "Your book is printed, bound, and packed with care, ready to keep or to give.",
      },
    ],
    ai: {
      title: "AI-assisted design, from first brief to final proof.",
      description:
        "Kissa combines generative AI with ready-made print layouts. You describe the occasion, AI proposes design concepts, and you refine the one you like. You stay in control at every step.",
      example: {
        brief: [
          { label: "Occasion", value: "Haldi and mehndi" },
          { label: "Mood", value: "Warm, floral, full of colour" },
          { label: "Palette", value: "Marigold, blush, ivory" },
          { label: "Cover title", value: "Haldi & Mehndi" },
        ],
        concepts: [
          {
            layout: "frame",
            colour: "Ivory",
            title: "Haldi & Mehndi",
            subtitle: "The days before",
            photo: {
              src: "/images/products/designs/mandap3.jpg",
              alt: "Strings of marigold flowers hanging in soft light",
            },
          },
          {
            layout: "label",
            colour: "Marigold",
            title: "Haldi & Mehndi",
            subtitle: "The days before",
            photo: {
              src: "/images/products/designs/mandap1.jpg",
              alt: "Rows of bright yellow marigold garlands",
            },
          },
          {
            layout: "arch",
            colour: "Blush",
            title: "Haldi & Mehndi",
            subtitle: "The days before",
            photo: {
              src: "/images/products/albums/weddings-mehndi2.jpg",
              alt: "Friends showing their henna-covered hands",
            },
          },
        ],
        chosen: 1,
        approvals: [
          "Edit any word",
          "Swap any photo",
          "Change colours",
          "Approve before print",
        ],
      },
      uses: [
        {
          title: "Generative design",
          description:
            "Turns a short brief into cover and page concepts that share one style, palette, and mood.",
        },
        {
          title: "Photo curation",
          description:
            "Flags blurred shots and near-duplicates, so the strongest pictures lead the story.",
        },
        {
          title: "Layout composition",
          description:
            "Groups photos by moment and matches each set to a layout that suits its shape and detail.",
        },
        {
          title: "Caption drafting",
          description:
            "Suggests titles and captions in your tone, ready for you to rewrite or approve.",
        },
      ],
      note: "The brief and concepts above are an illustration of the process. Nothing is printed until you approve it.",
    },
    range: [
      {
        title: "Hardcover photobooks",
        description:
          "The classic choice, with a sturdy cover and your own photo and title on the front.",
      },
      {
        title: "Lay-flat photobooks",
        description:
          "Pages that open completely flat, so wide photos run across both sides without a break.",
      },
      {
        title: "Photo magazines",
        description:
          "A light, softcover format for weekends away, birthdays, and everyday moments.",
      },
      {
        title: "Gift boxes",
        description:
          "Present your book in a keepsake box, ready for a birthday, wedding, or anniversary.",
      },
    ],
    occasions: kissaOccasions,
    reasons: [
      {
        title: "Easy from start to finish",
        description:
          "Ready-made designs do the hard work, so your book looks good even if you have never made one.",
      },
      {
        title: "Personal to you",
        description:
          "Change the cover, layouts, colours, and words until it feels like your story.",
      },
      {
        title: "Made to be opened",
        description:
          "Printed and bound to be handled, shared, and left out on the table, not hidden in a drawer.",
      },
    ],
    faqs: [
      {
        question: "Do I need any design experience?",
        answer:
          "No. Start with a ready-made design and add your photos. You can change as much or as little as you like.",
      },
      {
        question: "Do I have to use AI to make my book?",
        answer:
          "No. You can pick a ready-made design and choose every photo and word yourself. AI suggestions are there when you want a head start.",
      },
      {
        question: "Which photos print best?",
        answer:
          "Use the original photos from your phone or camera where you can. Pictures saved from social media or chat apps are often compressed and may look less sharp in print.",
      },
      {
        question: "Will the colours match my screen exactly?",
        answer:
          "They will be close, but not identical. Screens glow and paper does not, so printed photos can look slightly softer or darker than they do on a bright phone.",
      },
      {
        question: "How do I order or find out prices?",
        answer:
          "Book a consultation and tell us what you would like to make. We will reply with the current options, prices, and delivery details.",
      },
    ],
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export function getAllProductSlugs(): string[] {
  return products.map((product) => product.slug);
}
