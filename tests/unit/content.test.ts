import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { capabilities } from "@/content/capabilities";
import { credits } from "@/content/credits";
import { faq, faqFor } from "@/content/faq";
import { globalMeals, mealsFor, westAfricanMeals } from "@/content/meals";
import { regional } from "@/content/regional";
import { productLinks, sitemapPaths } from "@/content/navigation";
import { pageMetadata } from "@/lib/metadata";
import { jointAngle, nextRep, squatPose } from "@/lib/pose";
import { siteGraph } from "@/lib/structured-data";
import sitemap from "@/app/sitemap";

describe("product truth", () => {
  it("marks nothing as available before launch", () => {
    const statuses: string[] = Object.values(capabilities).map((item) => item.status);
    expect(statuses).not.toContain("available");
  });
  it("answers every required question once", () => {
    expect(faq).toHaveLength(11);
    expect(new Set(faq.map((item) => item.q)).size).toBe(11);
  });
  it("describes the company correctly and claims no ratings or offers", () => {
    const graph = JSON.stringify(siteGraph());
    expect(graph).toContain('"name":"Synapses Technology"');
    expect(graph).not.toMatch(/aggregateRating|"offers"|SoftwareApplication|downloadUrl/);
  });
});

describe("metadata", () => {
  it("sets canonical and social fields", () => {
    const meta = pageMetadata({ title: "Train", description: "d", path: "/train" });
    expect(meta.alternates?.canonical).toBe("/train");
    expect(meta.openGraph?.title).toBe("Train | FitWit");
    expect(meta.robots).toBeUndefined();
  });
  it("keeps drafts out of the index and the sitemap", () => {
    const meta = pageMetadata({ title: "P", description: "d", path: "/privacy", index: false });
    expect(meta.robots).toMatchObject({ index: false });
    const urls = sitemap().map((entry) => entry.url);
    expect(urls.some((url) => /privacy|terms|remove|api/.test(url))).toBe(false);
  });
  it("lists only pages that exist", () => {
    for (const path of [...sitemapPaths, ...productLinks.map((link) => link.href)]) {
      expect(existsSync(`app${path === "/" ? "" : path}/page.tsx`), path).toBe(true);
    }
  });
});

describe("pose geometry", () => {
  it("measures interior angles", () => {
    expect(jointAngle({ x: 1, y: 0 }, { x: 0, y: 0 }, { x: 0, y: 1 })).toBe(90);
    expect(jointAngle({ x: -1, y: 0 }, { x: 0, y: 0 }, { x: 1, y: 0 })).toBe(180);
  });
  it("counts a rep only after full depth and full extension", () => {
    const knee = (depth: number) => {
      const pose = squatPose(depth);
      return jointAngle(pose.hip, pose.knee, pose.ankle);
    };
    const run = (depths: number[]) =>
      depths.reduce((state, depth) => nextRep(state, knee(depth)), {
        phase: "up" as "up" | "down",
        reps: 0,
      }).reps;
    expect(run([0, 0.5, 1, 0.5, 0])).toBe(1);
    expect(run([0, 0.4, 0])).toBe(0);
    expect(run([0, 1, 0.4, 1, 0])).toBe(1);
  });
});

describe("image credits", () => {
  it("credits every meal photo exactly once", () => {
    for (const meal of [...westAfricanMeals, ...globalMeals]) {
      expect(
        credits.filter((credit) => credit.subject === meal.name),
        meal.name,
      ).toHaveLength(1);
    }
  });
  it("credits Kikifoodies for egusi, jollof and moi moi, linked to their site", () => {
    const theirs = credits.filter((credit) => credit.author === "Kikifoodies");
    expect(theirs.map((credit) => credit.subject).sort()).toEqual([
      "Egusi soup",
      "Jollof rice",
      "Moi moi",
    ]);
    for (const credit of theirs) expect(credit.source).toBe("https://kikifoodies.com");
  });
});

describe("regional content", () => {
  const nigerian = /nigeria|african|africa|jollof|suya|egusi|moi moi|tuwo/i;

  it("keeps the West African dishes exactly as they were", () => {
    expect(mealsFor("west-africa").map((meal) => meal.name)).toEqual([
      "Jollof rice",
      "Suya",
      "Tuwo shinkafa",
      "Egusi soup",
      "Moi moi",
      "Grilled chicken",
      "Rice and beans",
    ]);
  });
  it("gives Global its own seven dishes", () => {
    expect(mealsFor("global").map((meal) => meal.id)).toEqual([
      "salmon-rice-bowl",
      "chicken-salad",
      "grain-bowl",
      "mac-and-cheese",
      "breakfast-burrito",
      "avocado-toast",
      "yoghurt-granola",
    ]);
  });
  it("never mentions Nigeria or Africa in the Global version", () => {
    const text = JSON.stringify([globalMeals, regional.global, faqFor("global")]);
    expect(text).not.toMatch(nigerian);
  });
  it("answers eleven distinct questions in both regions", () => {
    for (const region of ["west-africa", "global"] as const) {
      const questions = faqFor(region).map((item) => item.q);
      expect(new Set(questions).size).toBe(11);
    }
    expect(faqFor("west-africa")).toEqual(faq);
  });
  it("credits the hero video and every Global photo from a free library", () => {
    const allowed = /^https:\/\/(unsplash\.com|www\.pexels\.com|pixabay\.com)\//;
    const videos = [
      "Hero video: deadlift",
      "Hero video: boxer at the ropes",
      "Hero video: wrapping hands",
    ];
    for (const subject of [...globalMeals.map((meal) => meal.name), ...videos]) {
      const credit = credits.find((item) => item.subject === subject);
      expect(credit?.source, subject).toMatch(allowed);
      expect(["Unsplash License", "Pexels License", "Pixabay Content License"]).toContain(
        credit?.licence,
      );
    }
  });
});
