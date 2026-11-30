import { sampleDays, sampleProtein, sampleRecord, sampleVolume } from "@/content/samples";

const max = (values: number[]) => Math.max(...values);

export function VolumeChart() {
  const top = 10;
  return (
    <div
      role="img"
      aria-label="Sample bar chart: weekly training volume over 12 weeks, rising from 5.2 to 8.2 tonnes"
    >
      <div aria-hidden="true" className="relative h-56 md:h-72">
        {[0, 5, 10].map((tick) => (
          <div
            key={tick}
            className="tnum absolute inset-x-0 flex items-center gap-3 text-sm text-fg-2"
            style={{ bottom: `${(tick / top) * 100}%`, transform: "translateY(50%)" }}
          >
            <span className="w-8 text-right">{tick} t</span>
            <span className="h-px flex-1 bg-line" />
          </div>
        ))}
        <div className="absolute inset-y-0 right-0 left-11 flex items-end gap-[3%]">
          {sampleVolume.map((value, index) => (
            <div
              key={index}
              className={`relative flex-1 ${index === sampleVolume.length - 1 ? "bg-fg" : "bg-control"}`}
              style={{ height: `${(value / top) * 100}%` }}
            >
              {index === sampleVolume.length - 1 && (
                <span className="tnum absolute -top-7 right-0 text-sm font-semibold">{value}</span>
              )}
            </div>
          ))}
        </div>
      </div>
      <div aria-hidden="true" className="mt-4 ml-11 flex justify-between text-sm text-fg-2">
        <span>Week 1</span>
        <span>Week 12</span>
      </div>
    </div>
  );
}

export function RecordChart() {
  const min = 75;
  const span = 30;
  const step = 300 / (sampleRecord.length - 1);
  const y = (value: number) => 130 - ((value - min) / span) * 120;
  let path = `M0 ${y(sampleRecord[0])}`;
  sampleRecord.slice(1).forEach((value, index) => {
    path += `H${(index + 1) * step}V${y(value)}`;
  });
  return (
    <div role="img" aria-label="Sample step chart: squat record rising from 80 to 100 kilograms">
      <p aria-hidden="true" className="text-5xl font-semibold tracking-tight">
        100 <span className="text-xl text-fg-2">kg</span>
      </p>
      <svg
        viewBox="0 0 300 136"
        preserveAspectRatio="none"
        className="mt-6 h-36 w-full overflow-visible"
        aria-hidden="true"
      >
        <path
          d={path}
          fill="none"
          stroke="#fff"
          strokeWidth="2"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <div aria-hidden="true" className="tnum mt-3 flex justify-between text-sm text-fg-2">
        <span>80 kg, week 1</span>
        <span>Week 12</span>
      </div>
    </div>
  );
}

export function ConsistencyGrid() {
  const trained = sampleDays.join("").split("1").length - 1;
  return (
    <div role="img" aria-label={`Sample calendar: ${trained} training days in 12 weeks`}>
      <div aria-hidden="true" className="grid grid-flow-col grid-rows-7 gap-1.5">
        {sampleDays.flatMap((week, w) =>
          [...week].map((day, d) => (
            <span
              key={`${w}-${d}`}
              className={`aspect-square ${day === "1" ? "bg-fg" : "bg-line"}`}
            />
          )),
        )}
      </div>
      <p aria-hidden="true" className="tnum mt-5 text-sm text-fg-2">
        {trained} training days in 12 weeks
      </p>
    </div>
  );
}

export function ProteinChart() {
  const top = max(sampleProtein);
  return (
    <div role="img" aria-label="Sample chart: daily protein across one week, 88 to 126 grams">
      <div aria-hidden="true" className="space-y-2.5">
        {sampleProtein.map((value, index) => (
          <div
            key={index}
            className="tnum grid grid-cols-[1rem_1fr_3rem] items-center gap-3 text-sm text-fg-2"
          >
            <span>{"MTWTFSS"[index]}</span>
            <span
              className={index === sampleProtein.length - 1 ? "h-2.5 bg-fg" : "h-2.5 bg-control"}
              style={{ width: `${(value / top) * 100}%` }}
            />
            <span className="text-right">{value} g</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function Streak() {
  return (
    <div role="img" aria-label="Sample streak: 12 consecutive weeks with at least three sessions">
      <p
        aria-hidden="true"
        className="text-[6.5rem] leading-none font-semibold tracking-tighter [font-stretch:115%]"
      >
        12
      </p>
      <p aria-hidden="true" className="mt-4 text-sm text-fg-2">
        weeks in a row with three sessions or more
      </p>
    </div>
  );
}

const measurements = [
  ["Waist", "86 cm", "84 cm"],
  ["Chest", "101 cm", "103 cm"],
  ["Thigh", "58 cm", "59 cm"],
];

export function Measurements() {
  return (
    <table className="tnum w-full text-left text-[0.9375rem]">
      <caption className="sr-only">Sample body measurements, week 1 and week 12</caption>
      <thead className="text-sm text-fg-2">
        <tr>
          <th scope="col" className="pb-3 font-medium">
            Site
          </th>
          <th scope="col" className="pb-3 font-medium">
            Week 1
          </th>
          <th scope="col" className="pb-3 text-right font-medium">
            Week 12
          </th>
        </tr>
      </thead>
      <tbody className="divide-y divide-line border-t border-line">
        {measurements.map(([site, first, last]) => (
          <tr key={site}>
            <th scope="row" className="py-3 font-medium">
              {site}
            </th>
            <td className="py-3 text-fg-2">{first}</td>
            <td className="py-3 text-right font-semibold">{last}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function SampleTag() {
  return <span className="text-sm whitespace-nowrap text-fg-2">Sample data</span>;
}
