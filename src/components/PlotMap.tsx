import { useState } from "react";
import { Phone, MessageCircle, Compass, Ruler, IndianRupee, X } from "lucide-react";
import sitePlan from "@/assets/Photos/project-layout.jpg";
import { hotspots, MAP_H, MAP_W, type Hotspot } from "@/data/plotMap";
import { RATE_PER_SQFT, areaFor, formatINR, site } from "@/data/project";

export function PlotMap() {
  const [active, setActive] = useState<Hotspot | null>(null);

  const area = active ? areaFor(active.phase, active.label) : undefined;
  const total = area ? area * RATE_PER_SQFT : undefined;

  return (
    <div>
      <div className="overflow-x-auto rounded-xl border border-border bg-card p-2">
        <div className="relative mx-auto min-w-[720px]" style={{ aspectRatio: `${MAP_W} / ${MAP_H}` }}>
          <img
            src={sitePlan}
            alt="Approved layout plan of Mahalakshmi Nagar showing all plots"
            className="absolute inset-0 h-full w-full rounded-lg object-contain"
          />
          {hotspots.map((h) => (
            <button
              key={h.id}
              type="button"
              onClick={() => setActive(h)}
              title={`Plot ${h.label}`}
              aria-label={`Plot ${h.label}, Phase ${h.phase}`}
              className="group absolute cursor-pointer rounded-[3px] border border-transparent bg-transparent outline-none transition-all duration-200 ease-out hover:z-10 hover:scale-[1.12] hover:border-gold hover:bg-gold/35 hover:shadow-[0_6px_18px_-6px_oklch(0.4_0.15_27/0.45)] focus-visible:z-10 focus-visible:scale-[1.12] focus-visible:border-gold focus-visible:bg-gold/35 active:scale-[1.05]"
              style={{
                left: `${(h.x / MAP_W) * 100}%`,
                top: `${(h.y / MAP_H) * 100}%`,
                width: `${(h.w / MAP_W) * 100}%`,
                height: `${(h.h / MAP_H) * 100}%`,
              }}
            />
          ))}

        </div>
      </div>
      <p className="mt-3 text-center text-xs text-muted-foreground">
        Tap any plot on the layout to see its size, facing and price. Scroll sideways on small screens.
      </p>

      {active ? (
        <div
          className="fixed inset-0 z-60 flex items-end justify-center bg-foreground/50 p-0 sm:items-center sm:p-4"
          onClick={() => setActive(null)}
        >
          <div
            className="w-full max-w-md rounded-t-2xl bg-card p-6 shadow-xl sm:rounded-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
              <div className="min-w-0">
                <p className="text-xs tracking-widest text-muted-foreground uppercase">
                  Phase {active.phase} · {active.kind === "commercial" ? "Commercial" : "Residential"}
                </p>
                <h3 className="font-display text-2xl text-primary">
                  {active.kind === "commercial" ? active.label.replace("COMMERCIAL-", "Commercial ") : `Plot ${active.label}`}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActive(null)}
                aria-label="Close"
                className="shrink-0 rounded-md border border-border p-1.5"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <dl className="mt-5 grid gap-3 text-sm">
              <Row icon={<Compass className="h-4 w-4" />} label="Facing" value={`${active.facing} facing`} />
              <Row icon={<Ruler className="h-4 w-4" />} label="Plot area" value={area ? `${area.toLocaleString("en-IN")} sqft` : "On request"} />
              <Row icon={<IndianRupee className="h-4 w-4" />} label="Rate" value={`${formatINR(RATE_PER_SQFT)} / sqft`} />
            </dl>

            <div className="mt-5 rounded-lg surface-gold px-4 py-3">
              <p className="text-xs tracking-widest uppercase">Total price</p>
              <p className="font-display text-2xl font-semibold">
                {total ? formatINR(total) : "Contact us"}
              </p>
              {area ? (
                <p className="text-xs">
                  {area.toLocaleString("en-IN")} sqft × {formatINR(RATE_PER_SQFT)}
                </p>
              ) : null}
            </div>

            <div className="mt-5 grid gap-2 sm:grid-cols-2">
              <a
                href={`tel:${site.phone.replace(/\s/g, "")}`}
                className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground"
              >
                <Phone className="h-4 w-4" /> Call now
              </a>
              <a
                href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
                  `Hi, I'm interested in Plot ${active.label} (Phase ${active.phase}) at Mahalakshmi Nagar.`,
                )}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-md border border-primary px-4 py-2.5 text-sm font-semibold text-primary"
              >
                <MessageCircle className="h-4 w-4" /> WhatsApp
              </a>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

function Row({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-3 border-b border-border pb-2">
      <dt className="flex items-center gap-2 text-muted-foreground">
        {icon} {label}
      </dt>
      <dd className="text-right font-semibold">{value}</dd>
    </div>
  );
}
