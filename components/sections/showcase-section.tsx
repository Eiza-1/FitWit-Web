import {
  CoachScreen,
  DashboardScreen,
  NutritionScreen,
  ProgressScreen,
  WorkoutScreen,
} from "@/components/product/screens";
import { Showcase, type ShowcaseTab } from "@/components/product/showcase";
import { regional } from "@/content/regional";
import type { Region } from "@/lib/region";

const tabsFor = (region: Region): ShowcaseTab[] => [
  {
    id: "dashboard",
    label: "Dashboard",
    title: "The day, at a glance.",
    copy: "What is next, what is done and how the week is going. Nothing to dig for.",
    points: ["Your next session first", "The week as it stands", "Training and meals together"],
    status: "in-development",
    screen: <DashboardScreen />,
  },
  {
    id: "workout",
    label: "Workout",
    title: "Made for the minute between sets.",
    copy: "Big numbers, few taps and a rest timer you can read from the floor.",
    points: ["Sets, reps and load", "Rest timing", "Your last session for reference"],
    status: "in-development",
    screen: <WorkoutScreen />,
  },
  {
    id: "nutrition",
    label: "Nutrition",
    title: "A suggestion. Your decision.",
    copy: "The intended flow offers a likely meal, then waits for you to confirm or correct it.",
    points: ["Suggests, never assumes", "Household portions", "Every entry editable"],
    status: "planned",
    screen: <NutritionScreen meal={regional[region].screen} />,
  },
  {
    id: "coach",
    label: "AI Coach",
    title: "Advice that has read your log.",
    copy: "Planned guidance that shows what it is based on, and says when a question needs a professional.",
    points: ["Draws on what you log", "Shows its reasons", "Knows its limits"],
    status: "planned",
    screen: <CoachScreen />,
  },
  {
    id: "progress",
    label: "Progress",
    title: "Proof of the work.",
    copy: "Volume, records and consistency in one place, so you can see change that the mirror misses.",
    points: ["Volume over time", "Personal records", "Consistency by week"],
    status: "in-development",
    screen: <ProgressScreen />,
  },
];

export function ShowcaseSection({ region }: { region: Region }) {
  return (
    <section className="section-y bg-surface" aria-labelledby="showcase-title">
      <div className="shell">
        <h2 id="showcase-title" className="headline mb-12 lg:mb-16">
          Built around your day.
        </h2>
        <Showcase tabs={tabsFor(region)} />
      </div>
    </section>
  );
}
