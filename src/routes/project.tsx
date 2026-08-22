import { createFileRoute } from "@tanstack/react-router";
import { PlotMap } from "@/components/PlotMap";
import { RATE_PER_SQFT, formatINR, phase1Areas, phase2Areas, site } from "@/data/project";

export const Route = createFileRoute("/project")({
  head: () => ({
    meta: [
      { title: "Plot Layout & Prices — Mahalakshmi Nagar" },
      {
        name: "description",
        content:
          "Interactive approved layout of Mahalakshmi Nagar. Click any plot for its square feet, facing, per-sqft rate and total price.",
      },
      { property: "og:title", content: "Interactive Plot Layout — Mahalakshmi Nagar" },
      {
        property: "og:description",
        content: "Phase 1: 48 plots + 3 commercial. Phase 2: 70 plots. Tap a plot for size and price.",
      },
    ],
  }),
  component: ProjectPage,
});

function ProjectPage() {
  const p1 = Object.keys(phase1Areas).length;
  const p2 = Object.keys(phase2Areas).length;

  return (
    <div className="bg-sand/40">
      <section className="mx-auto max-w-6xl px-4 pt-16 pb-8 text-center">
        <p className="text-xs tracking-[0.3em] text-muted-foreground uppercase">Approved layout</p>
        <h1 className="mt-3 font-display text-4xl text-hero-gradient sm:text-5xl">Plot plan &amp; pricing</h1>
        <div className="mx-auto mt-4 flex items-center justify-center gap-3">
          <span className="h-px w-16 bg-primary/30" />
          <span className="h-1.5 w-1.5 rotate-45 bg-gold" />
          <span className="h-px w-16 bg-primary/30" />
        </div>
        <p className="mx-auto mt-5 max-w-2xl text-muted-foreground">
          Click a plot on the plan to open its details — facing, square feet, per-sqft rate and total price. Current
          rate: <strong>{formatINR(RATE_PER_SQFT)} per sqft</strong>.
        </p>

        <div className="mx-auto mt-10 grid max-w-3xl gap-4 sm:grid-cols-3">
          {[
            { k: "Phase 1", v: `${p1} plots`, s: "incl. commercial" },
            { k: "Phase 2", v: `${p2} plots`, s: "residential" },
            { k: "Rate", v: `${formatINR(RATE_PER_SQFT)}`, s: "per sq.ft" },
          ].map((c) => (
            <div key={c.k} className="rounded-xl card-elegant px-5 py-6">
              <p className="text-xs tracking-widest text-muted-foreground uppercase">{c.k}</p>
              <p className="mt-2 font-display text-2xl text-primary">{c.v}</p>
              <p className="text-xs text-muted-foreground">{c.s}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-12">
        <div className="rounded-3xl border border-gold/40 bg-card/70 p-3 shadow-[0_24px_60px_-40px_oklch(0.4_0.15_27/0.5)] sm:p-5">
          <PlotMap />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16">
        <h2 className="text-center font-display text-3xl">Plot areas</h2>
        <div className="mx-auto mt-2 h-px w-24 bg-primary/40" />
        <div className="mt-8 grid gap-8 lg:grid-cols-2">
          <AreaTable title="Phase 1 — plot areas" areas={phase1Areas} />
          <AreaTable title="Phase 2 — plot areas" areas={phase2Areas} />
        </div>
        <p className="mt-6 text-xs text-muted-foreground">
          Survey numbers: Phase I — 460/4B, 461/2, 3 · Phase II — 460/1, 44, 451/4B, 452/1A2 &amp; 452/2A2, Nathamedu
          Village, Thiruvallur Taluk. For registration and loan assistance call {site.phone}.
        </p>
      </section>
    </div>
  );
}

function AreaTable({ title, areas }: { title: string; areas: Record<string, number> }) {
  const rows = Object.entries(areas);
  return (
    <div className="rounded-2xl card-elegant p-6">
      <h3 className="font-display text-xl text-primary">{title}</h3>
      <div className="mt-1 h-px w-16 bg-gold" />
      <div className="mt-4 grid grid-cols-2 gap-x-6 gap-y-1 text-sm sm:grid-cols-3">
        {rows.map(([plot, sqft]) => (
          <div key={plot} className="flex justify-between border-b border-border/70 py-1.5 transition-colors hover:bg-sand/50">
            <span className="truncate text-muted-foreground">{plot.startsWith("COM") ? plot : `Plot ${plot}`}</span>
            <span className="font-semibold">{sqft.toLocaleString("en-IN")}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

