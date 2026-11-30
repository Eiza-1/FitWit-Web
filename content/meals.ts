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
};

export const meals: Meal[] = [
  {
    id: "jollof-rice",
    name: "Jollof rice",
    note: "Plantain, chicken and salad on the same plate.",
    portion: "plate",
    alternative: "Fried rice",
    alt: "A plate of jollof rice with fried plantain, chicken, tomato and cucumber",
    image: jollof,
  },
  {
    id: "suya",
    name: "Suya",
    note: "Counted by the stick, not by the hundred grams.",
    portion: "stick",
    alternative: "Grilled chicken",
    alt: "Spiced suya skewers grilling over coals",
    image: suya,
  },
  {
    id: "tuwo-shinkafa",
    name: "Tuwo shinkafa",
    note: "Served with a soup that changes everything.",
    portion: "wrap",
    alternative: "Pounded yam",
    alt: "Tuwo shinkafa served with leafy green soup",
    image: tuwo,
  },
  {
    id: "egusi-soup",
    name: "Egusi soup",
    note: "One soup, a hundred household recipes.",
    portion: "bowl",
    alternative: "Ogbono soup",
    alt: "A bowl of egusi soup beside a ball of white swallow",
    image: egusi,
  },
  {
    id: "moi-moi",
    name: "Moi moi",
    note: "What is folded inside matters.",
    portion: "wrap",
    alternative: "Bean cake",
    alt: "A slice of steamed moi moi on a white plate",
    image: moiMoi,
  },
  {
    id: "grilled-chicken",
    name: "Grilled chicken",
    note: "Skin on or off is worth asking.",
    portion: "piece",
    alternative: "Grilled turkey",
    alt: "Charred grilled chicken pieces",
    image: chicken,
  },
  {
    id: "rice-and-beans",
    name: "Rice and beans",
    note: "With stew, with an egg, the way you make it.",
    portion: "plate",
    alternative: "Jollof rice",
    alt: "Rice and beans topped with red stew and a boiled egg",
    image: beans,
  },
];
