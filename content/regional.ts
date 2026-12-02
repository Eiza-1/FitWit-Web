import type { StaticImageData } from "next/image";
import { capabilities, type Capability } from "@/content/capabilities";
import type { Region } from "@/lib/region";
import chickenSalad from "@/public/images/food/global/chicken-salad.jpg";
import macAndCheese from "@/public/images/food/global/mac-and-cheese.jpg";
import salmonBowl from "@/public/images/food/global/salmon-rice-bowl.jpg";
import jollof from "@/public/images/food/jollof-rice.jpg";

type Photo = { image: StaticImageData; alt: string };

export type RegionalCopy = {
  nutritionIntro: string;
  kitchensTitle: string;
  kitchensBody: string;
  aboutValue: [string, string];
  regionalFoodName: string;
  fuel: Photo & { snippet: [string, string] };
  nutritionHero: Photo;
  screen: { image: StaticImageData; name: string; rows: [string, string][] };
};

const jollofAlt = "Jollof rice heaped beside fried beef on a dark plate";

export const regional: Record<Region, RegionalCopy> = {
  "west-africa": {
    nutritionIntro:
      "Take a photo, get a suggestion, say yes or put it right. FitWit starts with Nigerian and African kitchens, and it is made for everyone's table.",
    kitchensTitle: "From our kitchens outward.",
    kitchensBody:
      "Regional food localisation is planned from the start, beginning with Nigerian and other African dishes and growing from there. These are the kinds of meals it is being designed around.",
    aboutValue: [
      "African-first innovation",
      "We begin with kitchens, gyms and networks that others add last.",
    ],
    regionalFoodName: "Nigerian and African foods",
    fuel: { image: jollof, alt: jollofAlt, snippet: ["Jollof rice, 1 plate", "Confirm?"] },
    nutritionHero: { image: jollof, alt: jollofAlt },
    screen: {
      image: jollof,
      name: "Jollof rice",
      rows: [
        ["Portion", "1 plate"],
        ["With", "Plantain, chicken"],
      ],
    },
  },
  global: {
    nutritionIntro:
      "Take a photo, get a suggestion, say yes or put it right. FitWit is built around the meals people really eat.",
    kitchensTitle: "Built around real plates.",
    kitchensBody:
      "Food recognition is planned around everyday meals and local dishes, with portions in the units you would use. These are the kinds of meals it is being designed around.",
    aboutValue: [
      "Local by design",
      "We build for the kitchens, gyms and networks people really use.",
    ],
    regionalFoodName: "Local and regional foods",
    fuel: {
      image: salmonBowl,
      alt: "Meal-prep bowls of salmon, chicken and tofu with rice and greens, from above",
      snippet: ["Salmon bowl, 1 bowl", "Confirm?"],
    },
    nutritionHero: {
      image: macAndCheese,
      alt: "Baked macaroni and cheese with roasted tomatoes in a brown dish",
    },
    screen: {
      image: chickenSalad,
      name: "Chicken salad",
      rows: [
        ["Portion", "1 bowl"],
        ["With", "Tomato, dressing"],
      ],
    },
  },
};

/** Renames the regional food capability to match the visitor's region. */
export function localiseCapabilities(items: readonly Capability[], region: Region): Capability[] {
  return items.map((item) =>
    item === capabilities.regionalFood
      ? { ...item, name: regional[region].regionalFoodName }
      : item,
  );
}
