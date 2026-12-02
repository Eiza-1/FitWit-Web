import { Phone, ConceptNote } from "@/components/product/phone";
import { NutritionScreen } from "@/components/product/screens";
import { WhereItStands } from "@/components/sections/capability-list";
import { FinalCta } from "@/components/sections/final-cta";
import { PageHero } from "@/components/sections/page-hero";
import { Photo } from "@/components/ui/photo";
import { WaitlistLink } from "@/components/ui/waitlist-link";
import { roadmap } from "@/content/capabilities";
import { meals } from "@/content/meals";
import { pageMetadata } from "@/lib/metadata";
import jollof from "@/public/images/food/jollof-rice.jpg";

export const metadata = pageMetadata({
  title: "Nutrition",
  description:
    "Meal logging, macronutrients, planned AI meal recognition and regional food localisation, with estimates you confirm.",
  path: "/nutrition",
});

const steps = [
  ["Capture", "Take a photo, search, or pick something you eat often."],
  ["Suggest", "FitWit offers a likely match and a portion in familiar units."],
  ["Confirm", "You accept it, adjust it or replace it. Nothing is logged without you."],
  ["Record", "Your confirmed entry joins the day, and you can edit it later."],
];

const macros = [
  ["Protein", "Helps build and repair tissue, muscle included."],
  ["Carbohydrate", "A main source of energy, especially for hard training."],
  ["Fat", "Supports hormones and helps you absorb some vitamins."],
];

export default function NutritionPage() {
  return (
    <>
      <PageHero
        title={
          <>
            Eat like
            <br />
            yourself.
          </>
        }
        lede="Good nutrition tracking begins with the food on your plate, not a database of somebody else's."
        image={jollof}
        alt="Jollof rice heaped beside fried beef on a dark plate"
      >
        <WaitlistLink location="nutrition">Get Early Access</WaitlistLink>
      </PageHero>

      <section className="section-y" aria-labelledby="flow-title">
        <div className="shell grid items-center gap-16 lg:grid-cols-[1fr_auto] lg:gap-28">
          <div>
            <h2 id="flow-title" className="headline">
              Nothing logged without you.
            </h2>
            <ol className="mt-12 border-t border-line">
              {steps.map(([name, detail], index) => (
                <li
                  key={name}
                  className="grid grid-cols-[2.5rem_1fr] gap-y-1 border-b border-line py-6 sm:grid-cols-[3rem_10rem_1fr]"
                >
                  <span className="text-fg-2">{index + 1}</span>
                  <span className="text-lg font-semibold tracking-tight">{name}</span>
                  <span className="col-start-2 text-fg-2 sm:col-start-3">{detail}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className="flex flex-col items-center gap-6">
            <Phone label="confirming a suggested meal">
              <NutritionScreen />
            </Phone>
            <ConceptNote className="max-w-[18rem] text-center" />
          </div>
        </div>
      </section>

      <section className="section-y border-t border-line" aria-labelledby="local-title">
        <div className="shell">
          <div className="grid gap-8 lg:grid-cols-12">
            <h2 id="local-title" className="headline lg:col-span-7">
              From our kitchens outward.
            </h2>
            <p className="lede self-end lg:col-span-5">
              Regional food localisation is planned from the start, beginning with Nigerian and
              other African dishes and growing from there. These are the kinds of meals it is being
              designed around.
            </p>
          </div>
          <ul className="mt-14 columns-2 gap-4 lg:mt-20 lg:columns-4 lg:gap-6">
            {meals.map((meal, index) => (
              <li key={meal.id} className="mb-6 break-inside-avoid">
                <Photo
                  src={meal.image}
                  alt={meal.alt}
                  sizes="(min-width: 64rem) 25vw, 50vw"
                  position={meal.position}
                  className={index % 3 === 0 ? "aspect-[4/5]" : "aspect-square"}
                />
                <h3 className="mt-3 font-semibold">{meal.name}</h3>
                <p className="text-sm text-fg-2">{meal.note}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-fg py-20 text-ink lg:py-32" aria-labelledby="limits-title">
        <div className="shell grid gap-12 lg:grid-cols-2 lg:gap-24">
          <div>
            <h2 id="limits-title" className="headline">
              An estimate is an estimate.
            </h2>
            <p className="mt-7 max-w-lg text-lg text-[#4d4d4d]">
              A photo cannot see oil, salt or what is at the bottom of the bowl. The same dish
              changes from one kitchen to the next. Any figure an AI suggests may be wrong, so
              FitWit is designed to ask you, and to let you correct it at any time.
            </p>
            <p className="mt-5 max-w-lg text-[#4d4d4d]">
              FitWit is not medical or dietary advice. If you manage a health condition, follow the
              guidance of your doctor or dietitian.
            </p>
          </div>
          <dl className="divide-y divide-[#d0d0d0] border-y border-[#d0d0d0]">
            {macros.map(([name, detail]) => (
              <div key={name} className="py-7">
                <dt className="headline-sm">{name}</dt>
                <dd className="mt-2 text-[#4d4d4d]">{detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <WhereItStands items={roadmap[1].items} />
      <FinalCta location="nutrition" />
    </>
  );
}
