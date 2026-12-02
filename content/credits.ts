export type Credit = {
  subject: string;
  author: string;
  source?: string;
  licence: string;
  licenceUrl?: string;
};

const unsplash = {
  author: "Unsplash contributor",
  licence: "Unsplash License",
  licenceUrl: "https://unsplash.com/license",
};
const kikifoodies = {
  author: "Kikifoodies",
  source: "https://kikifoodies.com",
  licence: "All rights reserved",
};
const supplied = { author: "Supplied to FitWit", licence: "All rights reserved" };

// Photographs are cropped. Athletic photographs are also black and white and retouched.
export const credits: Credit[] = [
  { subject: "Jollof rice", ...kikifoodies },
  { subject: "Suya", ...supplied },
  { subject: "Tuwo shinkafa", ...supplied },
  { subject: "Egusi soup", ...kikifoodies },
  { subject: "Moi moi", ...kikifoodies },
  { subject: "Grilled chicken", ...supplied },
  { subject: "Rice and beans", ...supplied },
  {
    subject: "Salmon rice bowl",
    source: "https://unsplash.com/photos/cooked-food-on-black-ceramic-bowls-w0JzqJZYX_E",
    ...unsplash,
    author: "Eiliv Aceron",
  },
  {
    subject: "Chicken salad",
    source:
      "https://unsplash.com/photos/flat-lay-photography-of-two-bowls-of-fruit-and-vegetable-salad-UaQCpG0frpI",
    ...unsplash,
    author: "Travis Yewell",
  },
  {
    subject: "Grain bowl",
    source: "https://unsplash.com/photos/bowl-filled-with-food-DAih2b5MFcA",
    ...unsplash,
    author: "Charlotte Karlsen",
  },
  {
    subject: "Mac and cheese",
    source:
      "https://unsplash.com/photos/bake-mac-on-brown-ceramic-bowl-beside-fork-and-knife-RKJElwIyCQw",
    ...unsplash,
    author: "Jonathan Pielmayer",
  },
  {
    subject: "Breakfast burrito",
    source: "https://unsplash.com/photos/a-plate-of-food-bmXDqfPf4Vo",
    ...unsplash,
    author: "Mikey Frost",
  },
  {
    subject: "Avocado toast",
    source:
      "https://unsplash.com/photos/rectangular-white-platter-of-sliced-food-and-eggs-HK4n3W95F2c",
    ...unsplash,
    author: "Wesual Click",
  },
  {
    subject: "Yoghurt and granola",
    source: "https://unsplash.com/photos/berry-and-nuts-in-clear-glass-bowl-efJu9SKIjLA",
    ...unsplash,
    author: "Dan Counsell",
  },
  {
    subject: "Hero video: deadlift",
    author: "Kakhraman Nazarov",
    source: "https://www.pexels.com/video/young-man-lifting-bar-in-deadlift-9778003/",
    licence: "Pexels License",
    licenceUrl: "https://www.pexels.com/license/",
  },
  {
    subject: "Hero video: boxer at the ropes",
    author: "Nourdinaska",
    source: "https://pixabay.com/videos/id-203718/",
    licence: "Pixabay Content License",
    licenceUrl: "https://pixabay.com/service/license-summary/",
  },
  {
    subject: "Hero video: wrapping hands",
    author: "Nourdinaska",
    source: "https://pixabay.com/videos/id-203720/",
    licence: "Pixabay Content License",
    licenceUrl: "https://pixabay.com/service/license-summary/",
  },
  {
    subject: "Pull-up",
    source: "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5",
    ...unsplash,
  },
  {
    subject: "Deadlift in the dark",
    source: "https://images.unsplash.com/photo-1605296867304-46d5465a13f1",
    ...unsplash,
  },
  {
    subject: "Barbell on the floor",
    source: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438",
    ...unsplash,
  },
  {
    subject: "Barbell squat from behind",
    source: "https://images.unsplash.com/photo-1574680096145-d05b474e2155",
    ...unsplash,
  },
  {
    subject: "Athlete in focus",
    source: "https://images.unsplash.com/photo-1550345332-09e3ac987658",
    ...unsplash,
  },
  {
    subject: "Starting blocks",
    source: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211",
    ...unsplash,
  },
  {
    subject: "Group barbell class",
    source: "https://images.unsplash.com/photo-1554284126-aa88f22d8b74",
    ...unsplash,
  },
  {
    subject: "Studio session",
    source: "https://unsplash.com/photos/a-woman-is-doing-exercises-in-a-gym-fQNaadxn6i4",
    ...unsplash,
    author: "SUNDAY II SUNDAY",
  },
  {
    subject: "Barbell row",
    source: "https://unsplash.com/photos/a-man-with-a-barbell-squats-in-a-gym-diR3QPkc-xg",
    ...unsplash,
  },
];
