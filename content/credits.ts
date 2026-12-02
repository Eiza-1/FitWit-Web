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
  licence: "Used with permission",
};
const supplied = { author: "Supplied to FitWit", licence: "Used with permission" };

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
