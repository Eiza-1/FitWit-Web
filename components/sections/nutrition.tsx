import { MealDemo } from "@/components/product/meal-demo";
import { StatusBadge } from "@/components/ui/status";

export function NutritionSection() {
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
            <p className="lede mt-3">
              Take a photo, get a suggestion, say yes or put it right. FitWit starts with Nigerian
              and African kitchens, and it is made for everyone&apos;s table.
            </p>
            <StatusBadge status="planned" className="mt-5 text-fg-2" />
          </div>
        </div>
        <div className="mt-14 lg:mt-20">
          <MealDemo />
        </div>
      </div>
    </section>
  );
}
