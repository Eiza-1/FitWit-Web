export const controlStyles =
  "block min-h-13 w-full border border-control bg-ink px-4 py-3 text-base text-fg placeholder:text-muted transition-colors hover:border-fg-2 focus-visible:border-fg aria-[invalid=true]:border-error";

export function Field({
  id,
  label,
  optional = false,
  error,
  children,
}: {
  id: string;
  label: string;
  optional?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 flex justify-between gap-4 font-semibold">
        {label}
        {optional && <span className="font-normal text-fg-2">Optional</span>}
      </label>
      {children}
      <FieldError id={`${id}-error`} message={error} />
    </div>
  );
}

export function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-2 text-[0.9375rem] font-medium text-error">
      {message}
    </p>
  );
}

export function describe(id: string, error?: string) {
  return {
    id,
    "aria-invalid": Boolean(error),
    "aria-describedby": error ? `${id}-error` : undefined,
  };
}

export function PortfolioNotice() {
  return (
    <Notice tone="info" title="This is a portfolio copy of the FitWit site.">
      Nothing was sent. The forms work on the live site.
    </Notice>
  );
}

export function Notice({
  tone,
  title,
  children,
}: {
  tone: "error" | "info";
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div
      role={tone === "error" ? "alert" : "status"}
      className={`border p-5 ${tone === "error" ? "border-error" : "border-fg"}`}
    >
      <p className="font-semibold">{title}</p>
      <p className="mt-1 text-fg-2">{children}</p>
    </div>
  );
}

export function Honeypot(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] size-px overflow-hidden">
      <label>
        Leave this empty
        <input type="text" tabIndex={-1} autoComplete="off" {...props} />
      </label>
    </div>
  );
}
