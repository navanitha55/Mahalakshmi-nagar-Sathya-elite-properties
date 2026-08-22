import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { bankers, site } from "@/data/project";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact & Site Visit — Mahalakshmi Nagar" },
      {
        name: "description",
        content:
          "Call, WhatsApp or send an enquiry to book a site visit at Mahalakshmi Nagar, Nathambedu, Thiruninravur.",
      },
      { property: "og:title", content: "Contact — Mahalakshmi Nagar" },
      { property: "og:description", content: "Book a site visit or ask for plot availability and bank loan support." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");

  const waLink = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
    `Hi, I'm ${name || "interested"} (${phone || "phone"}). ${message || "Please share plot availability at Mahalakshmi Nagar."}`,
  )}`;

  return (
    <div className="mx-auto max-w-6xl px-4 py-14">
      <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-2xl surface-gold p-8">
          <h1 className="font-display text-4xl">Let's talk plots</h1>
          <p className="mt-2 text-sm">
            Share your details and we'll call you back with availability, pricing and site visit slots.
          </p>

          <form
            className="mt-8 grid gap-4"
            onSubmit={(e) => {
              e.preventDefault();
              window.open(waLink, "_blank");
            }}
          >
            <label className="grid gap-1 text-sm font-semibold">
              Name
              <input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="rounded-md border border-border bg-card px-3 py-2.5 font-normal text-foreground"
                placeholder="Your name"
              />
            </label>
            <label className="grid gap-1 text-sm font-semibold">
              Phone
              <input
                required
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="rounded-md border border-border bg-card px-3 py-2.5 font-normal text-foreground"
                placeholder="10-digit mobile number"
              />
            </label>
            <label className="grid gap-1 text-sm font-semibold">
              Message
              <textarea
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="rounded-md border border-border bg-card px-3 py-2.5 font-normal text-foreground"
                placeholder="Plot number, budget or preferred visit date"
              />
            </label>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground"
            >
              <MessageCircle className="h-4 w-4" /> Send on WhatsApp
            </button>
          </form>
        </div>

        <aside className="grid content-start gap-4">
          <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="flex items-center gap-3 rounded-xl card-elegant p-5">
            <Phone className="h-5 w-5 shrink-0 text-primary" />
            <span className="min-w-0">
              <span className="block text-xs tracking-widest text-muted-foreground uppercase">Call</span>
              <span className="block truncate font-semibold">{site.phone}</span>
            </span>
          </a>
          <a href={`mailto:${site.email}`} className="flex items-center gap-3 rounded-xl card-elegant p-5">
            <Mail className="h-5 w-5 shrink-0 text-primary" />
            <span className="min-w-0">
              <span className="block text-xs tracking-widest text-muted-foreground uppercase">Email</span>
              <span className="block truncate font-semibold">{site.email}</span>
            </span>
          </a>
          <div className="flex items-start gap-3 rounded-xl card-elegant p-5">
            <MapPin className="mt-1 h-5 w-5 shrink-0 text-primary" />
            <span>
              <span className="block text-xs tracking-widest text-muted-foreground uppercase">Site address</span>
              <span className="block text-sm">{site.address}</span>
            </span>
          </div>
          <div className="rounded-xl card-elegant p-5">
            <p className="text-xs tracking-widest text-muted-foreground uppercase">Preferred bankers</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {bankers.map((b) => (
                <span key={b} className="rounded-full bg-secondary px-3 py-1 text-xs font-semibold">
                  {b}
                </span>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
