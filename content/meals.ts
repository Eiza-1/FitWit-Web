import type { StaticImageData } from "next/image";
import egusi from "@/public/images/food/egusi-soup.jpg";
import chicken from "@/public/images/food/grilled-chicken.jpg";
import jollof from "@/public/images/food/jollof-rice.jpg";
import moiMoi from "@/public/images/food/moi-moi.jpg";
import beans from "@/public/images/food/rice-and-beans.jpg";
import suya from "@/public/images/food/suya.jpg";
import tuwo from "@/public/images/food/tuwo-shinkafa.jpg";

export type Meal = {
  id: string;
  name: string;
  note: string;
  portion: string;
  alternative: string;
  alt: string;
  image: StaticImageData;
  /** CSS object-position, for photos whose subject sits off centre. */
  position?: string;
};

export const meals: Meal[] = [
  {
    id: "jollof-rice",
    name: "Jollof rice",
    note: "The meat on the side changes the count.",
    portion: "plate",
    alternative: "Fried rice",
    alt: "Jollof rice heaped beside fried beef on a dark plate",
    image: jollof,
  },
  {
    id: "suya",
    name: "Suya",
    note: "Counted by the stick, not by the hundred grams.",
    portion: "stick",
    alternative: "Grilled chicken",
    alt: "Suya skewers with red onion and tomato, beside a pepper dip",
    image: suya,
  },
  {
    id: "tuwo-shinkafa",
    name: "Tuwo shinkafa",
    note: "Served with a soup that changes everything.",
    portion: "wrap",
    alternative: "Pounded yam",
    alt: "Balls of tuwo shinkafa topped with herbs, beside a bowl of soup",
    image: tuwo,
  },
  {
    id: "egusi-soup",
    name: "Egusi soup",
    note: "One soup, a hundred household recipes.",
    portion: "bowl",
    alternative: "Ogbono soup",
    alt: "A pan of egusi soup with leafy greens and assorted meat",
    image: egusi,
  },
  {
    id: "moi-moi",
    name: "Moi moi",
    note: "What is folded inside matters.",
    portion: "wrap",
    alternative: "Bean cake",
    alt: "Moi moi baked in small white pots, one opened to show a boiled egg",
    image: moiMoi,
  },
  {
    id: "grilled-chicken",
    name: "Grilled chicken",
    note: "Skin on or off is worth asking.",
    portion: "piece",
    alternative: "Grilled turkey",
    alt: "Charred grilled chicken thighs with lemon wedges and parsley",
    image: chicken,
  },
  {
    id: "rice-and-beans",
    name: "Rice and beans",
    note: "Beans beside the rice or stirred through it.",
    portion: "plate",
    alternative: "Jollof rice",
    alt: "White rice beside a bean stew in a bowl, from above",
    image: beans,
    position: "30% 50%",
  },
];
