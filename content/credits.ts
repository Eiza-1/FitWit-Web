export type Credit = {
  subject: string;
  author: string;
  source: string;
  licence: string;
  licenceUrl: string;
};

const unsplash = {
  author: "Unsplash contributor",
  licence: "Unsplash License",
  licenceUrl: "https://unsplash.com/license",
};
const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;
const cc = (path: string) => `https://creativecommons.org/${path}/`;

// Photographs are cropped. Athletic photographs are also black and white and retouched.
export const credits: Credit[] = [
  {
    subject: "Jollof rice",
    author: "Phizzle01",
    source: commons("Jollof_rice_by_Chef_Phizzle._Native_Delight._04.jpg"),
    licence: "CC BY-SA 4.0",
    licenceUrl: cc("licenses/by-sa/4.0"),
  },
  {
    subject: "Suya",
    author: "Tope Asokere",
    source: commons("Tope_Ayodeji_Asokere_Asokeretope8_(The_Northern_SUYA_Spot_Collection).jpg"),
    licence: "CC BY-SA 2.0",
    licenceUrl: cc("licenses/by-sa/2.0"),
  },
  {
    subject: "Tuwo shinkafa",
    author: "YusufuAM",
    source: commons("Tuwon_Shinkafa_Miyan_Aleyaho.jpg"),
    licence: "CC0 1.0",
    licenceUrl: cc("publicdomain/zero/1.0"),
  },
  {
    subject: "Egusi soup",
    author: "Bibisuccess",
    source: commons("Egusi_soup_an_igbo_delicacy.jpg"),
    licence: "CC BY-SA 4.0",
    licenceUrl: cc("licenses/by-sa/4.0"),
  },
  {
    subject: "Moi moi",
    author: "Rka11111",
    source: commons("Moin_Moin.jpg"),
    licence: "CC BY-SA 3.0",
    licenceUrl: cc("licenses/by-sa/3.0"),
  },
  {
    subject: "Grilled chicken",
    author: "Frettie",
    source: commons(
      "Grilled_meat_-_chicken_legs_near_Host%C3%A1kov,_Vladislav,_T%C5%99eb%C3%AD%C4%8D_District.jpg",
    ),
    licence: "CC BY 3.0",
    licenceUrl: cc("licenses/by/3.0"),
  },
  {
    subject: "Rice and beans",
    author: "Taoheedah",
    source: commons("Rice_and_Beans_with_Egg.jpg"),
    licence: "CC BY-SA 4.0",
    licenceUrl: cc("licenses/by-sa/4.0"),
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
