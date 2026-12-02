import { MealDemo } from "@/components/product/meal-demo";
import { StatusBadge } from "@/components/ui/status";
import { mealsFor } from "@/content/meals";
import { regional } from "@/content/regional";
import type { Region } from "@/lib/region";

export function NutritionSection({ region }: { region: Region }) {
  return (
    <section className="section-y" aria-labelledby="nutrition-title">
      <div className="shell">
        <div className="grid gap-8 lg:grid-cols-12">
          <h2 id="nutrition-title" className="headline lg:col-span-6">
            Your food.
            <br />
            Understood.
          </h2>
          <div className="self-end lg:col-span-6">
            <p className="text-xl font-semibold tracking-tight">
              Built for the meals you actually eat.
            </p>
            <p className="lede mt-3">{regional[region].nutritionIntro}</p>
            <StatusBadge status="planned" className="mt-5 text-fg-2" />
          </div>
        </div>
        <div className="mt-14 lg:mt-20">
          <MealDemo meals={mealsFor(region)} />
        </div>
      </div>
    </section>
  );
}
