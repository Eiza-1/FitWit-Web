import { StatusBadge } from "@/components/ui/status";
import type { Capability } from "@/content/capabilities";

export function CapabilityList({ items }: { items: readonly Capability[] }) {
  return (
    <ul className="divide-y divide-line border-y border-line">
      {items.map((item) => (
        <li
          key={item.name}
          className="grid gap-x-8 gap-y-1 py-5 md:grid-cols-[1fr_1.4fr_10rem] md:items-baseline"
        >
          <span className="text-lg font-semibold tracking-tight">{item.name}</span>
          <span className="text-fg-2">{item.detail}</span>
          <StatusBadge status={item.status} className="mt-1 text-fg-2 md:mt-0" />
        </li>
      ))}
    </ul>
  );
}

export function WhereItStands({ items }: { items: readonly Capability[] }) {
  return (
    <section className="section-y border-t border-line" aria-labelledby="stands-title">
      <div className="shell">
        <h2 id="stands-title" className="headline mb-12">
          Where it stands.
        </h2>
        <CapabilityList items={items} />
        <p className="mt-6 text-sm text-fg-2">
          FitWit has not been released. Labels describe the intended product and can change.
        </p>
      </div>
    </section>
  );
}
