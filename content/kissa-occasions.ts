type Photo = { src: string; alt: string };

export type CoverLayout =
  | "fade"
  | "frame"
  | "arch"
  | "label"
  | "band"
  | "window";

export type CoverColour = { name: string; paper: string; ink: string };

export type Design = {
  slug: string;
  name: string;
  description: string;
  layout: CoverLayout;
  /** Name of the cover colour the design starts with. */
  colour: string;
  title: string;
  subtitle: string;
  photo: Photo;
};

export type Occasion = {
  slug: string;
  title: string;
  description: string;
  image: Photo;
  headline: string;
  intro: string;
  /** Ideas for what to put in the book, in page order. */
  chapters: { title: string; description: string }[];
  tip: string;
  designs: Design[];
};

export const coverColours: CoverColour[] = [
  { name: "Ivory", paper: "#f6f0e4", ink: "#33291d" },
  { name: "Forest", paper: "#1d3d36", ink: "#f4eddc" },
  { name: "Terracotta", paper: "#a14a2e", ink: "#fff3e6" },
  { name: "Midnight", paper: "#1c2a44", ink: "#f1ede2" },
  { name: "Blush", paper: "#f0d9d3", ink: "#4d2427" },
  { name: "Marigold", paper: "#e9ae3c", ink: "#3a2408" },
];

const photo = (file: string, alt: string): Photo => ({
  src: `/images/products/designs/${file}.jpg`,
  alt,
});

export const kissaOccasions: Occasion[] = [
  {
    slug: "travel",
    title: "Travel",
    description: "From the first train ticket to the last sunset.",
    image: {
      src: "/images/products/kissa-travel.jpg",
      alt: "Friends watching the sunset from a rocky hilltop",
    },
    headline: "Travel photobooks for the trips you still talk about.",
    intro:
      "Hills, beaches, or a weekend two hours from home. Pick a design, try your own photo on the cover, and see your trip as a book.",
    chapters: [
      {
        title: "Setting off",
        description: "Packed bags, station platforms, and the first view.",
      },
      {
        title: "The places",
        description: "Your widest photos, given a full page each.",
      },
      {
        title: "The people",
        description: "Travel friends, candid shots, and shared meals.",
      },
      {
        title: "Heading home",
        description: "The last evening, and a few lines to remember it by.",
      },
    ],
    tip: "Mix wide views with small details. A ticket, a street sign, or a cup of tea tells as much of the story as the landscape.",
    designs: [
      {
        slug: "first-light",
        name: "First Light",
        description: "One big view that melts into the cover.",
        layout: "fade",
        colour: "Midnight",
        title: "Into the Hills",
        subtitle: "Five days, six friends",
        photo: photo("travel1", "Snowy mountain range glowing at sunrise"),
      },
      {
        slug: "green-valley",
        name: "Green Valley",
        description: "A framed photo with room to breathe.",
        layout: "frame",
        colour: "Ivory",
        title: "Monsoon Days",
        subtitle: "July on the road",
        photo: photo("travel3", "Small house on a bright green hillside"),
      },
      {
        slug: "salt-air",
        name: "Salt Air",
        description: "Photo above, bold title below.",
        layout: "band",
        colour: "Terracotta",
        title: "By the Sea",
        subtitle: "Our beach week",
        photo: photo("beach3", "Empty beach under a clear blue sky"),
      },
      {
        slug: "old-streets",
        name: "Old Streets",
        description: "A classic title plate over a full photo.",
        layout: "label",
        colour: "Ivory",
        title: "Lost in the City",
        subtitle: "Notes from every corner",
        photo: photo("city4", "Tall old buildings with wooden balconies"),
      },
      {
        slug: "blue-ridge",
        name: "Blue Ridge",
        description: "A soft arch for calm landscapes.",
        layout: "arch",
        colour: "Forest",
        title: "The Long Way",
        subtitle: "Mountains and mist",
        photo: photo("travel4", "Layers of misty blue mountains"),
      },
      {
        slug: "postcard",
        name: "Postcard",
        description: "Big words first, with a small photo.",
        layout: "window",
        colour: "Marigold",
        title: "One Bag, No Plan",
        subtitle: "A travel diary",
        photo: photo("city2", "Narrow sunlit lane between old houses"),
      },
    ],
  },
  {
    slug: "weddings",
    title: "Weddings",
    description: "Every ritual, every smile, all in one place.",
    image: {
      src: "/images/products/kissa-wedding.jpg",
      alt: "Bride with henna and red bangles holding the groom's hand",
    },
    headline: "Wedding photobooks for every ritual and every smile.",
    intro:
      "From the engagement to the last dance. Choose a design, add your names and date, and see how your day looks in print.",
    chapters: [
      {
        title: "Before the day",
        description: "The engagement, mehndi, haldi, and all the laughter.",
      },
      {
        title: "The ceremony",
        description: "The rituals, the vows, and the quiet moments between.",
      },
      {
        title: "The families",
        description: "Group photos, blessings, and faces you love.",
      },
      {
        title: "The celebration",
        description: "Music, food, dancing, and the goodbye.",
      },
    ],
    tip: "Give each event its own few pages. It keeps the story easy to follow, even when the celebrations ran for days.",
    designs: [
      {
        slug: "the-couple",
        name: "The Couple",
        description: "Your portrait, edge to edge.",
        layout: "fade",
        colour: "Terracotta",
        title: "Meera & Kabir",
        subtitle: "The day we said yes",
        photo: photo("wedding4", "Bride and groom in red garlands smiling at each other"),
      },
      {
        slug: "blessings",
        name: "Blessings",
        description: "A graceful arch for one special moment.",
        layout: "arch",
        colour: "Blush",
        title: "Two Families",
        subtitle: "One celebration",
        photo: photo("wedding3", "Hands holding a leaf and rose petals during a wedding ritual"),
      },
      {
        slug: "garland",
        name: "Garland",
        description: "A light, simple frame with fine lettering.",
        layout: "frame",
        colour: "Ivory",
        title: "Our Wedding",
        subtitle: "With love, from both of us",
        photo: photo("mandap3", "Strings of marigold flowers hanging in soft light"),
      },
      {
        slug: "haldi-morning",
        name: "Haldi Morning",
        description: "Bright flowers and a neat title plate.",
        layout: "label",
        colour: "Marigold",
        title: "Haldi & Mehndi",
        subtitle: "The days before",
        photo: photo("mandap1", "Rows of bright yellow marigold garlands"),
      },
      {
        slug: "mandap",
        name: "Mandap",
        description: "A full scene with a strong title below.",
        layout: "band",
        colour: "Forest",
        title: "Under the Mandap",
        subtitle: "Our wedding day",
        photo: photo("wedding1", "Wedding ceremony under a mandap covered in pink flowers"),
      },
      {
        slug: "engaged",
        name: "Engaged",
        description: "A small photo and a big announcement.",
        layout: "window",
        colour: "Midnight",
        title: "We Said Yes",
        subtitle: "Our engagement",
        photo: photo("couple5", "Couple holding hands on a lawn"),
      },
    ],
  },
  {
    slug: "festivals",
    title: "Festivals",
    description: "Diwali, Holi, Eid, Christmas, and every one between.",
    image: {
      src: "/images/products/kissa-festivals.jpg",
      alt: "Lit clay lamp beside a colourful rangoli",
    },
    headline: "Festival photobooks for the days that bring everyone home.",
    intro:
      "Lamps, colours, sweets, and a house full of people. Choose a design for one festival, or collect a whole year of them in one book.",
    chapters: [
      {
        title: "Getting ready",
        description: "Cleaning, shopping, decorating, and the first rangoli.",
      },
      {
        title: "Prayers and rituals",
        description: "The quiet moments before the celebration begins.",
      },
      {
        title: "Food and sweets",
        description: "The kitchen, the full plates, and the family recipes.",
      },
      {
        title: "Everyone together",
        description: "New clothes, visitors, games, and the group photo.",
      },
    ],
    tip: "Photograph the same festival from the same spot every year. Over time, those pictures become a book of their own.",
    designs: [
      {
        slug: "festival-of-lights",
        name: "Festival of Lights",
        description: "A glowing lamp in a soft arch, for Diwali.",
        layout: "arch",
        colour: "Midnight",
        title: "Diwali Nights",
        subtitle: "Lamps, sweets, and family",
        photo: photo("rangoli1", "Clay lamp at the centre of a painted rangoli"),
      },
      {
        slug: "colour-splash",
        name: "Colour Splash",
        description: "Edge-to-edge colour, made for Holi.",
        layout: "fade",
        colour: "Terracotta",
        title: "Colours of Holi",
        subtitle: "Nobody stayed clean",
        photo: photo("holi1", "Hands holding bright Holi powders"),
      },
      {
        slug: "bappa",
        name: "Bappa",
        description: "A calm frame for Ganesh Chaturthi.",
        layout: "frame",
        colour: "Ivory",
        title: "Bappa at Home",
        subtitle: "Ganesh Chaturthi",
        photo: photo("ganesh", "Ganesh idol with a pink turban"),
      },
      {
        slug: "lantern",
        name: "Lantern",
        description: "Warm light and a neat title plate, for Eid.",
        layout: "label",
        colour: "Forest",
        title: "Eid Mubarak",
        subtitle: "With family and friends",
        photo: photo("eid2", "Glowing lanterns in the evening"),
      },
      {
        slug: "evergreen",
        name: "Evergreen",
        description: "Classic and cheerful, for Christmas.",
        layout: "band",
        colour: "Forest",
        title: "Christmas at Ours",
        subtitle: "December, all lit up",
        photo: photo("xmas5", "Red ornament hanging on a Christmas tree"),
      },
      {
        slug: "kite-season",
        name: "Kite Season",
        description: "Big, bright words for Makar Sankranti.",
        layout: "window",
        colour: "Marigold",
        title: "Up on the Roof",
        subtitle: "Makar Sankranti",
        photo: photo("kite4", "Row of colourful paper kites"),
      },
    ],
  },
  {
    slug: "family",
    title: "Family",
    description: "Birthdays, holidays, and ordinary Sundays.",
    image: {
      src: "/images/products/kissa-family.jpg",
      alt: "Parents holding their young child beside a yellow wall",
    },
    headline: "Family photobooks for birthdays, holidays, and Sundays.",
    intro:
      "The days you all remember and the ones you nearly forgot. Start with a design, change the words, and make it your family's own.",
    chapters: [
      {
        title: "Everyone together",
        description: "The group photo, even the one where nobody was ready.",
      },
      {
        title: "Festivals",
        description: "Lights, sweets, new clothes, and full houses.",
      },
      {
        title: "Birthdays",
        description: "Cakes, candles, and one more year of growing up.",
      },
      {
        title: "Everyday life",
        description: "Breakfasts, homework, naps, and small jokes.",
      },
    ],
    tip: "Add an old photo beside a new one of the same people or place. It is often the page everyone stops at.",
    designs: [
      {
        slug: "festive-home",
        name: "Festive Home",
        description: "A warm photo that fills the cover.",
        layout: "fade",
        colour: "Terracotta",
        title: "Festive Days",
        subtitle: "At home, together",
        photo: photo("family2", "Father and young child during a festival at home"),
      },
      {
        slug: "candlelight",
        name: "Candlelight",
        description: "Glowing lights behind a title plate.",
        layout: "label",
        colour: "Ivory",
        title: "Our Diwali",
        subtitle: "Lights, sweets, and cousins",
        photo: photo("family6", "Floating candles and marigold flowers"),
      },
      {
        slug: "blossom",
        name: "Blossom",
        description: "A soft arch, made for grandparents.",
        layout: "arch",
        colour: "Blush",
        title: "Days with Dadu",
        subtitle: "A gift for grandpa",
        photo: photo("grand4", "Grandfather holding his grandchild beside pink blossom"),
      },
      {
        slug: "yearbook",
        name: "Yearbook",
        description: "A yearly book to add to the shelf.",
        layout: "band",
        colour: "Midnight",
        title: "Our Family Year",
        subtitle: "January to December",
        photo: photo("grand5", "Two generations of a family laughing outdoors"),
      },
      {
        slug: "family-kitchen",
        name: "Family Kitchen",
        description: "Recipes and the people behind them.",
        layout: "frame",
        colour: "Forest",
        title: "Recipes from Home",
        subtitle: "The way Nani makes them",
        photo: photo("family5", "Fresh samosas on plates in a home kitchen"),
      },
      {
        slug: "birthday",
        name: "Birthday",
        description: "Bright, bold, and ready to be gifted.",
        layout: "window",
        colour: "Marigold",
        title: "Happy Birthday, Maa",
        subtitle: "From all of us",
        photo: photo("birthday4", "Chocolate birthday cake with colourful candles"),
      },
    ],
  },
  {
    slug: "new-baby",
    title: "New baby",
    description: "The first year goes quickly. Keep all of it.",
    image: {
      src: "/images/products/kissa-baby.jpg",
      alt: "Mother smiling at her yawning newborn baby",
    },
    headline: "Baby photobooks for a first year that goes too fast.",
    intro:
      "First smiles, first steps, and everything between. Pick a gentle design, add a name, and start your little one's first book.",
    chapters: [
      {
        title: "Hello, world",
        description: "The first photo, the first cuddle, and the name.",
      },
      {
        title: "Month by month",
        description: "One photo a month shows how much has changed.",
      },
      {
        title: "Big firsts",
        description: "First smile, first food, first steps.",
      },
      {
        title: "Letters to you",
        description: "A few words from parents and grandparents.",
      },
    ],
    tip: "Take a photo next to the same toy every month. Side by side, those pictures make a lovely page.",
    designs: [
      {
        slug: "hello",
        name: "Hello",
        description: "Big, friendly words and a small photo.",
        layout: "window",
        colour: "Blush",
        title: "Hello, Little One",
        subtitle: "Your very first book",
        photo: photo("baby1", "Tiny baby feet peeking out of white blankets"),
      },
      {
        slug: "cloud",
        name: "Cloud",
        description: "A quiet arch in soft colours.",
        layout: "arch",
        colour: "Ivory",
        title: "Welcome Home",
        subtitle: "The first forty days",
        photo: photo("baby2", "Newborn baby feet on a soft white blanket"),
      },
      {
        slug: "first-year",
        name: "First Year",
        description: "One close-up, softly faded.",
        layout: "fade",
        colour: "Blush",
        title: "The First Year",
        subtitle: "Month by month",
        photo: photo("baby6", "Baby feet wrapped in a white cloth"),
      },
      {
        slug: "tiny-toes",
        name: "Tiny Toes",
        description: "Timeless black and white with a title plate.",
        layout: "label",
        colour: "Midnight",
        title: "Ten Tiny Toes",
        subtitle: "Our newest story",
        photo: photo("baby3", "Black and white close-up of a baby's foot"),
      },
      {
        slug: "little-explorer",
        name: "Little Explorer",
        description: "A framed photo for toddlers on the move.",
        layout: "frame",
        colour: "Forest",
        title: "Small Adventures",
        subtitle: "Age one and a half",
        photo: photo("toddler3", "Toddler playing with a garden hose"),
      },
      {
        slug: "big-smile",
        name: "Big Smile",
        description: "A bright portrait with a bold title.",
        layout: "band",
        colour: "Marigold",
        title: "Look Who's Two",
        subtitle: "A birthday book",
        photo: photo("toddler6", "Laughing toddler in a blue shirt"),
      },
    ],
  },
];
