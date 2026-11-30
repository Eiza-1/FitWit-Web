const principles = [
  ["Private records", "Your logs are intended to be visible to you and nobody else by default."],
  ["Sharing is a choice", "Nothing reaches a buddy or a group until you decide it should."],
  ["Account security", "Protecting sign-in and account recovery is part of the core design."],
  ["Less data", "If a feature does not need a piece of information, it should not ask for it."],
  ["On your device", "Processing is intended to stay on your phone where that is practical."],
];

export function PrivacySection() {
  return (
    <section className="section-y border-t border-line" aria-labelledby="privacy-title">
      <div className="shell grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <div className="lg:sticky lg:top-36">
            <h2 id="privacy-title" className="headline">
              Your fitness.
              <br />
              Your data.
            </h2>
            <p className="lede mt-7 max-w-md">
              Training is personal. These are the principles FitWit is being designed around.
            </p>
          </div>
        </div>
        <dl className="lg:col-span-6">
          {principles.map(([term, detail]) => (
            <div key={term} className="border-t border-line py-8 last:border-b">
              <dt className="headline-sm">{term}</dt>
              <dd className="mt-3 max-w-lg text-fg-2">{detail}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
