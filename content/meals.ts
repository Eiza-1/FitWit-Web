import type { StaticImageData } from "next/image";
import type { Region } from "@/lib/region";
import egusi from "@/public/images/food/egusi-soup.jpg";
import chicken from "@/public/images/food/grilled-chicken.jpg";
import jollof from "@/public/images/food/jollof-rice.jpg";
import moiMoi from "@/public/images/food/moi-moi.jpg";
import beans from "@/public/images/food/rice-and-beans.jpg";
import suya from "@/public/images/food/suya.jpg";
import tuwo from "@/public/images/food/tuwo-shinkafa.jpg";
import avocadoToast from "@/public/images/food/global/avocado-toast.jpg";
import burrito from "@/public/images/food/global/breakfast-burrito.jpg";
import chickenSalad from "@/public/images/food/global/chicken-salad.jpg";
import grainBowl from "@/public/images/food/global/grain-bowl.jpg";
import macAndCheese from "@/public/images/food/global/mac-and-cheese.jpg";
import salmonBowl from "@/public/images/food/global/salmon-rice-bowl.jpg";
import yoghurt from "@/public/images/food/global/yoghurt-granola.jpg";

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

export const westAfricanMeals: Meal[] = [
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

export const globalMeals: Meal[] = [
  {
    id: "salmon-rice-bowl",
    name: "Salmon rice bowl",
    note: "Rice, greens and a fillet. The fillet sets the count.",
    portion: "bowl",
    alternative: "Chicken rice bowl",
    alt: "Meal-prep bowls of salmon, chicken and tofu with rice and greens, from above",
    image: salmonBowl,
  },
  {
    id: "chicken-salad",
    name: "Chicken salad",
    note: "The dressing on the side is worth counting.",
    portion: "bowl",
    alternative: "Tuna salad",
    alt: "Two bowls of chicken salad with tomato and leaves, beside a jug of dressing",
    image: chickenSalad,
  },
  {
    id: "grain-bowl",
    name: "Grain bowl",
    note: "Every topping is its own entry.",
    portion: "bowl",
    alternative: "Quinoa salad",
    alt: "A bowl of chickpeas, edamame, spinach, avocado and squash, from above",
    image: grainBowl,
  },
  {
    id: "mac-and-cheese",
    name: "Mac and cheese",
    note: "Homemade or boxed changes the numbers.",
    portion: "bowl",
    alternative: "Pasta bake",
    alt: "Baked macaroni and cheese with roasted tomatoes in a brown dish",
    image: macAndCheese,
  },
  {
    id: "breakfast-burrito",
    name: "Breakfast burrito",
    note: "What is rolled inside matters.",
    portion: "wrap",
    alternative: "Chicken wrap",
    alt: "A breakfast burrito cut in half, filled with egg and meat",
    image: burrito,
  },
  {
    id: "avocado-toast",
    name: "Avocado toast",
    note: "One slice or two, egg or not.",
    portion: "slice",
    alternative: "Egg on toast",
    alt: "Avocado on seeded toast beside a soft-boiled egg on a white plate",
    image: avocadoToast,
  },
  {
    id: "yoghurt-granola",
    name: "Yoghurt and granola",
    note: "The granola is where it adds up.",
    portion: "pot",
    alternative: "Overnight oats",
    alt: "Yoghurt with granola and blueberries in a glass bowl",
    image: yoghurt,
  },
];

export function mealsFor(region: Region): Meal[] {
  return region === "west-africa" ? westAfricanMeals : globalMeals;
}
