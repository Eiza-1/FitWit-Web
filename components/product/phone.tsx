/** Conceptual device frame. Contents are illustrations, so assistive tech gets the label only. */
export function Phone({
  label,
  camera = "pill",
  className = "",
  children,
}: {
  label: string;
  camera?: "pill" | "dot";
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      role="img"
      aria-label={`Concept preview: ${label}`}
      className={`relative w-[min(18.5rem,calc(100vw-2.5rem))] shrink-0 rounded-[2.9rem] bg-raised p-2 ring-1 ring-control ${className}`}
    >
      <div
        aria-hidden="true"
        className="relative flex aspect-[9/19] flex-col overflow-hidden rounded-[2.4rem] bg-ink"
      >
        <div className="flex h-11 shrink-0 items-center justify-center">
          <span
            className={
              camera === "pill"
                ? "h-5 w-20 rounded-full bg-raised"
                : "size-3.5 rounded-full bg-raised"
            }
          />
        </div>
        <div className="relative min-h-0 flex-1">{children}</div>
      </div>
    </div>
  );
}

export function ConceptNote({ className = "" }: { className?: string }) {
  return (
    <p className={`text-sm text-fg-2 ${className}`}>
      Concept preview with sample data. Not a screenshot of a released app.
    </p>
  );
}
