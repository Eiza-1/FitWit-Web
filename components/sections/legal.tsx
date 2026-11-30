export function LegalPage({
  title,
  sections,
}: {
  title: string;
  sections: { heading: string; body: string[] }[];
}) {
  return (
    <article className="shell py-16 lg:py-28">
      <div className="max-w-3xl">
        <p className="border border-fg p-5">
          <strong className="font-semibold">Draft for review.</strong> This text has not been
          reviewed by a lawyer, is not final and should not be relied on.
        </p>
        <h1 className="headline mt-14">{title}</h1>
        {sections.map((section) => (
          <section key={section.heading} className="mt-12">
            <h2 className="text-2xl font-semibold tracking-tight">{section.heading}</h2>
            {section.body.map((paragraph) => (
              <p key={paragraph} className="mt-4 text-fg-2">
                {paragraph}
              </p>
            ))}
          </section>
        ))}
      </div>
    </article>
  );
}
