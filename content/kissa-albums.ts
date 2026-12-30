import type { CoverLayout } from "@/content/kissa-occasions";

type Photo = { src: string; alt: string };

export type AlbumSpread =
  | { variant: "wide"; photos: [Photo]; caption: string }
  | { variant: "opening"; photos: [Photo]; title: string; caption: string }
  | { variant: "gallery"; photos: [Photo, Photo, Photo] };

export type Album = {
  title: string;
  subtitle: string;
  description: string;
  layout: CoverLayout;
  colour: string;
  cover: Photo;
  spreads: AlbumSpread[];
};

const photo = (file: string, alt: string): Photo => ({
  src: `/images/products/albums/${file}.jpg`,
  alt,
});

/** One sample album per occasion, keyed by occasion slug. */
export const kissaAlbums: Record<string, Album> = {
  travel: {
    title: "Ladakh, Together",
    subtitle: "Nine days in the mountains",
    description:
      "A road trip told in order: the train, the long road, the cold mornings, and the lake at the end of it all.",
    layout: "band",
    colour: "Midnight",
    cover: photo("travel-lake5", "Motorbikes parked beside a blue mountain lake"),
    spreads: [
      {
        variant: "opening",
        photos: [photo("travel-train1", "Passengers looking out of a blue train")],
        title: "It began on a train",
        caption: "Window seats, shared snacks, and no phone signal by evening.",
      },
      {
        variant: "wide",
        photos: [photo("travel-road1", "Empty road running through bare mountains")],
        caption: "Day three. The road to ourselves.",
      },
      {
        variant: "gallery",
        photos: [
          photo("travel-hike2", "Four friends facing snowy peaks arm in arm"),
          photo("travel-chai1", "Glasses of chai with toast on a tray"),
          photo("travel-lake6", "Prayer flags above a mountain lake"),
        ],
      },
      {
        variant: "opening",
        photos: [photo("travel-tent2", "Orange tent on a green hillside")],
        title: "Home for one night",
        caption: "Nobody slept much. Nobody minded.",
      },
      {
        variant: "wide",
        photos: [photo("travel-lake1", "Still lake below brown mountains")],
        caption: "The last morning. We said we would come back.",
      },
    ],
  },
  weddings: {
    title: "Ananya & Rohan",
    subtitle: "Three days of celebration",
    description:
      "Mehndi, haldi, the ceremony, and both families in one frame. Each event gets its own pages.",
    layout: "arch",
    colour: "Terracotta",
    cover: photo("weddings-mehndi1", "Couple holding hands with fresh henna"),
    spreads: [
      {
        variant: "opening",
        photos: [photo("weddings-mehndi2", "Friends showing their henna-covered hands")],
        title: "Mehndi",
        caption: "Yellow everywhere, and songs until midnight.",
      },
      {
        variant: "wide",
        photos: [photo("weddings-haldi1", "Bride smiling as family hands apply haldi")],
        caption: "Haldi morning. Nobody stayed clean.",
      },
      {
        variant: "gallery",
        photos: [
          photo("weddings-bride2", "Bride in gold jewellery looking down"),
          photo("weddings-mehndi6", "Bride's hands with red bangles and flowers"),
          photo("weddings-fire2", "Offering being poured into the ceremonial fire"),
        ],
      },
      {
        variant: "opening",
        photos: [photo("weddings-fire3", "Wedding ritual around the sacred fire")],
        title: "Seven steps",
        caption: "The quietest and longest minutes of the day.",
      },
      {
        variant: "wide",
        photos: [photo("weddings-dance2", "Wedding party standing together in bright clothes")],
        caption: "Two families, one very full photo.",
      },
    ],
  },
  festivals: {
    title: "A Year of Festivals",
    subtitle: "January to December",
    description:
      "One book for the whole year: kites in January, colours in March, lamps in autumn, and lights in December.",
    layout: "label",
    colour: "Ivory",
    cover: photo("festivals-diya2", "Clay lamps arranged around an orange rangoli"),
    spreads: [
      {
        variant: "opening",
        photos: [photo("festivals-kite3", "Kite flying against the evening sun")],
        title: "It starts with kites",
        caption: "January, on the roof, until it was too dark to see the string.",
      },
      {
        variant: "wide",
        photos: [photo("festivals-gulal2", "Bowls of bright Holi powder at a market")],
        caption: "Holi shopping. We bought every colour.",
      },
      {
        variant: "gallery",
        photos: [
          photo("festivals-ganesh2", "Decorated Ganesh idol surrounded by lamps"),
          photo("festivals-sweets2", "Trays piled high with Indian sweets"),
          photo("festivals-onam3", "Red roses and white and yellow flowers"),
        ],
      },
      {
        variant: "opening",
        photos: [photo("festivals-sparkler1", "Friends holding lit sparklers together")],
        title: "The brightest night",
        caption: "Everyone lit theirs from the same one.",
      },
      {
        variant: "wide",
        photos: [photo("festivals-xmas1", "Christmas tree with warm lights behind it")],
        caption: "December. One last reason to stay up late.",
      },
    ],
  },
  family: {
    title: "Our Year at Home",
    subtitle: "Holi to Diwali",
    description:
      "Festivals, visits to Nani, and quiet evenings in the kitchen, gathered into one book for the whole family.",
    layout: "frame",
    colour: "Forest",
    cover: photo("family-grandma3", "Woman in pink smiling at a baby beside her"),
    spreads: [
      {
        variant: "opening",
        photos: [photo("family-cook2", "Person cooking in a warmly lit kitchen")],
        title: "The kitchen, always",
        caption: "Every good conversation this year started here.",
      },
      {
        variant: "wide",
        photos: [photo("family-holi4", "Children covered in bright Holi colours")],
        caption: "Holi. The whole lane came over.",
      },
      {
        variant: "gallery",
        photos: [
          photo("family-grandma2", "Grandmother sitting beside a small child"),
          photo("family-picnic2", "Two girls laughing in a garden"),
          photo("family-diwali1", "Rows of lit clay lamps on flower petals"),
        ],
      },
      {
        variant: "opening",
        photos: [
          {
            src: "/images/products/designs/birthday4.jpg",
            alt: "Chocolate birthday cake with colourful candles",
          },
        ],
        title: "One more candle",
        caption: "The cake leaned a little. It tasted perfect.",
      },
      {
        variant: "wide",
        photos: [photo("family-steps6", "Parents walking with a child between them")],
        caption: "An ordinary Sunday, and our favourite page.",
      },
    ],
  },
  "new-baby": {
    title: "Your First Year",
    subtitle: "With love, Mumma and Papa",
    description:
      "From the first sleepy days to the first steps, with short notes for your child to read one day.",
    layout: "window",
    colour: "Blush",
    cover: photo("baby-sleep3", "Newborn baby asleep in a white wrap"),
    spreads: [
      {
        variant: "opening",
        photos: [photo("baby-sleep2", "Smiling newborn wrapped in a blue cloth")],
        title: "Hello, you",
        caption: "You slept all day and kept us up all night.",
      },
      {
        variant: "wide",
        photos: [photo("baby-toys5", "Baby lying on a colourful play mat")],
        caption: "Month four. The panda was your best friend.",
      },
      {
        variant: "gallery",
        photos: [
          photo("baby-food1", "Baby being fed with a spoon"),
          photo("baby-toys1", "Toddler playing with toys on the floor"),
          photo("baby-crawl1", "Baby crawling across a wooden floor"),
        ],
      },
      {
        variant: "opening",
        photos: [photo("baby-crawl2", "Baby in yellow clothes crawling outdoors")],
        title: "On the move",
        caption: "You learned to crawl, and we never sat down again.",
      },
      {
        variant: "wide",
        photos: [photo("baby-steps1", "Baby taking steps while holding a parent's hands")],
        caption: "Your first steps, holding on tight.",
      },
    ],
  },
};
