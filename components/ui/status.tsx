import { statusLabel, type Status } from "@/content/capabilities";

// Status reads from the shape of the marker as well as the words, never from colour.
const marker: Record<Status, React.ReactNode> = {
  available: <circle cx="6" cy="6" r="5" fill="currentColor" />,
  "in-development": (
    <>
      <circle cx="6" cy="6" r="4.5" fill="none" stroke="currentColor" />
      <path d="M6 1.5a4.5 4.5 0 0 1 0 9z" fill="currentColor" />
    </>
  ),
  planned: <circle cx="6" cy="6" r="4.5" fill="none" stroke="currentColor" />,
  experimental: (
    <circle cx="6" cy="6" r="4.5" fill="none" stroke="currentColor" strokeDasharray="2 2" />
  ),
};

export function StatusBadge({ status, className = "" }: { status: Status; className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-2 text-sm font-medium whitespace-nowrap ${className}`}
    >
      <svg viewBox="0 0 12 12" className="size-3 shrink-0" aria-hidden="true">
        {marker[status]}
      </svg>
      {statusLabel[status]}
    </span>
  );
}
