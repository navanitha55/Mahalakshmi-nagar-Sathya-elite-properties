import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  Landmark,
  Leaf,
  MapPin,
  Phone,
  Route as RouteIcon,
  ShieldCheck,
  Users,
} from "lucide-react";
import entrance from "@/assets/Photos/entrance.jpg";
import logo from "@/assets/Photos/logo.jpg";
import { submitLead } from "@/lib/leads";
import { RATE_PER_SQFT, amenities, formatINR, nearby, site } from "@/data/project";


export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Mahalakshmi Nagar — CMDA & RERA Approved Plots at ₹2,799/sq.ft" },
      {
        name: "description",
        content:
          "CMDA & RERA approved residential villa plots at Nathamedu, Thiruninravur from ₹2,799 per sq.ft. Gated layout, black top roads, 90% bank loan support.",
      },
      { property: "og:title", content: "Mahalakshmi Nagar — CMDA & RERA Approved Plots, Thiruninravur" },
      {
        property: "og:description",
        content:
          "Premium villa plots from ₹2,799 per sq.ft. 118 plots, clear title, gated amenities and bank loan support.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "RealEstatelisting",
          name: `${site.name} — Premium Villa Plots`,
          description: "CMDA & RERA approved residential villa plots at Nathamedu, Thiruninravur.",
          url: "/",
          telephone: site.phone,
          address: {
            "@type": "PostalAddress",
            streetAddress: "Nathamedu Village, Thiruninravur",
            addressRegion: "Tamil Nadu",
            addressCountry: "IN",
          },
          offers: {
            "@type": "Offer",
            price: RATE_PER_SQFT,
            priceCurrency: "INR",
            unitText: "per square foot",
          },
        }),
      },
    ],
  }),
  component: Home,
});

const trust = [
  { icon: ShieldCheck, title: "Legal & Secure", text: "CMDA & RERA approved project" },
  { icon: RouteIcon, title: "Excellent Connectivity", text: "Close to schools, colleges & IT parks" },
  { icon: Landmark, title: "Bank Loan Available", text: "Up to 90% home loan" },
  { icon: Leaf, title: "Premium Living", text: "Modern amenities for a better life" },
];

const stats = [
  { icon: Building2, value: "100+", label: "Premium plots" },
  { icon: Building2, value: "10+", label: "Amenities" },
  { icon: Users, value: "500+", label: "Happy families" },
  { icon: ShieldCheck, value: "100%", label: "Legal & secure" },
];

const usps = [
  { icon: BadgeCheck, title: "CMDA & RERA Approved" },
  { icon: Landmark, title: "90% Bank Loan" },
  { icon: ShieldCheck, title: "Gated Community" },
  { icon: MapPin, title: "Well Planned Layout" },
];

function Home() {
  return (
    <div>
      <HeroSection />

      {/* Trust strip */}
      <section className="relative z-10 mx-auto max-w-6xl px-4 pt-10">
        <div className="grid gap-6 rounded-2xl border border-border bg-card px-6 py-8 shadow-[0_18px_45px_-28px_oklch(0.4_0.15_27/0.5)] sm:grid-cols-2 lg:grid-cols-4">

          {trust.map((t) => (
            <div key={t.title} className="flex items-start gap-3">
              <t.icon className="mt-0.5 h-7 w-7 shrink-0 text-primary" />
              <div>
                <p className="font-semibold">{t.title}</p>
                <p className="text-sm text-muted-foreground">{t.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Amenities + nearby, side by side */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="grid gap-12 lg:grid-cols-2 lg:divide-x lg:divide-border">
          <div className="lg:pr-10">
            <h2 className="text-center font-display text-3xl">Site Amenities</h2>
            <div className="mx-auto mt-2 h-px w-24 bg-primary/40" />
            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {amenities.slice(0, 12).map((a) => (
                <div
                  key={a}
                  className="rounded-lg border border-border bg-card px-3 py-4 text-center text-xs font-medium transition-transform hover:-translate-y-0.5 hover:border-primary/60"
                >
                  {a}
                </div>
              ))}
            </div>
          </div>
          <div className="lg:pl-10">
            <h2 className="text-center font-display text-3xl">Nearby Landmarks</h2>
            <div className="mx-auto mt-2 h-px w-24 bg-primary/40" />
            <ul className="mt-8 grid gap-2 sm:grid-cols-2">
              {nearby.map((n) => (
                <li
                  key={n}
                  className="flex items-start gap-2 rounded-lg border border-border bg-card px-3 py-3 text-xs"
                >
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" /> {n}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Stats band */}
      <section className="border-y border-border surface-gold">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <s.icon className="mx-auto h-8 w-8" />
              <p className="mt-3 font-display text-4xl font-semibold">{s.value}</p>
              <p className="text-sm tracking-widest uppercase">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="rounded-2xl border border-border bg-card px-6 py-10 text-center">
          <h2 className="font-display text-3xl">Book a site visit this weekend</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Bank loan support from LIC HFL, SBI, HDFC, IOB, Tata Capital and more.
          </p>
          <Link
            to="/contact"
            className="mt-6 inline-flex items-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground"
          >
            Enquire now <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}

function HeroSection() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [interest, setInterest] = useState("Residential plot");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");


  return (
    <section className="relative isolate overflow-hidden pb-14">
      <img
        src={entrance}
        alt="Entrance arch of Mahalakshmi Nagar premium villa plots at Nathamedu"
        className="absolute inset-0 -z-10 h-full w-full object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-foreground/70" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-32 bg-gradient-to-b from-transparent to-background" />


      <div className="mx-auto grid max-w-6xl items-start gap-10 px-4 pt-14 pb-10 lg:grid-cols-[1.15fr_0.85fr] lg:pt-20">
        <div className="text-background">
          <img
            src={logo}
            alt="Sathya Elite Properties logo"
            className="h-16 w-auto rounded-md bg-background/95 p-2"
          />
          <span className="mt-6 inline-flex items-center gap-2 rounded-full bg-background/95 px-3 py-1 text-xs font-semibold tracking-widest text-foreground uppercase">
            <BadgeCheck className="h-4 w-4" /> CMDA & RERA approved
          </span>
          <h1 className="mt-4 font-display text-4xl leading-tight sm:text-6xl">
            Premium Plots for
            <span className="block text-gold">Better Living</span>
          </h1>
          <p className="mt-3 flex items-center gap-2 text-lg">
            <MapPin className="h-5 w-5" /> Thiruninravur – Nathamedu
          </p>

          <div className="mt-8 grid max-w-lg grid-cols-2 gap-6 sm:grid-cols-4">
            {usps.map((u) => (
              <div key={u.title} className="text-center text-xs">
                <span className="mx-auto grid h-12 w-12 place-items-center rounded-full border border-background/50">
                  <u.icon className="h-5 w-5" />
                </span>
                <p className="mt-2 leading-snug">{u.title}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 inline-block rounded-lg border border-background/60 bg-foreground/40 px-6 py-4">
            <p className="text-xs font-semibold tracking-widest uppercase">Price starts from</p>
            <p className="font-display text-4xl font-semibold text-gold">
              {formatINR(RATE_PER_SQFT)} <span className="text-xl">/ Sq.ft</span>
            </p>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/project"
              className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground"
            >
              Explore project <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={`tel:${site.phone.replace(/\s/g, "")}`}
              className="inline-flex items-center gap-2 rounded-md border border-background/70 px-5 py-3 text-sm font-semibold"
            >
              <Phone className="h-4 w-4" /> {site.phone}
            </a>
          </div>
        </div>

        <form
          className="rounded-2xl bg-card p-6 shadow-xl"
          onSubmit={async (e) => {
            e.preventDefault();
            setError("");
            setSuccess("");
            if (!name.trim()) {
              setError("Please enter your name");
              return;
            }
            if (!phone.trim()) {
              setError("Please enter your phone number");
              return;
            }
            if (!/^\d{10}$/.test(phone.trim())) {
              setError("Please enter a valid 10 digit phone number");
              return;
            }
            setSending(true);
            try {
              await submitLead({
                name: name.trim(),
                phone: phone.trim(),
                email: email.trim(),
                purpose: interest,
              });
              setSuccess("Thank you! Your site visit has been booked successfully.");
              setName("");
              setPhone("");
              setEmail("");
              setInterest("Residential plot");
            } catch {
              setError("Sorry, something went wrong. Please call us instead.");
            } finally {
              setSending(false);
            }
          }}
        >

          <h2 className="text-center font-display text-2xl text-primary">Book Your Site Visit</h2>
          <p className="mt-1 text-center text-sm text-muted-foreground">
            Fill in your details and our team will contact you soon.
          </p>
          <div className="mt-5 grid gap-3">
            <input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className="rounded-md border border-border bg-background px-3 py-2.5 text-sm"
            />
            <input
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Phone number"
              inputMode="tel"
              className="rounded-md border border-border bg-background px-3 py-2.5 text-sm"
            />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email address"
              className="rounded-md border border-border bg-background px-3 py-2.5 text-sm"
            />
            <select
              value={interest}
              onChange={(e) => setInterest(e.target.value)}
              className="rounded-md border border-border bg-background px-3 py-2.5 text-sm"
            >
              <option>Residential plot</option>
              <option>Commercial plot</option>
              <option>Investment</option>
            </select>
            <button
              type="submit"
              disabled={sending}
              className="rounded-md bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground disabled:opacity-70"
            >
              {sending ? "Sending…" : "Book Site Visit"}
            </button>
            {error ? (
              <p role="alert" className="text-sm font-medium text-destructive">
                {error}
              </p>
            ) : null}
            {success ? (
              <p role="status" className="text-sm font-medium text-leaf">
                {success}
              </p>
            ) : null}
          </div>

        </form>
      </div>
    </section>
  );
}
