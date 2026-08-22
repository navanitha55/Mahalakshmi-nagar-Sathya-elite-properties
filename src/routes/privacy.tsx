import { createFileRoute } from "@tanstack/react-router";
import { site } from "@/data/project";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — Mahalakshmi Nagar" },
      {
        name: "description",
        content:
          "How Mahalakshmi Enterprises collects, uses and protects the details you share through the Mahalakshmi Nagar enquiry forms.",
      },
      { property: "og:title", content: "Privacy Policy — Mahalakshmi Nagar" },
      { property: "og:description", content: "Our policy on enquiry data, cookies and advertising." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/privacy" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: "/privacy" }],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14">
      <h1 className="font-display text-4xl">Privacy Policy</h1>
      <p className="mt-2 text-sm text-muted-foreground">Last updated: 21 August 2026</p>

      <div className="mt-8 grid gap-8 text-sm leading-relaxed">
        <section>
          <h2 className="font-display text-xl text-primary">Information we collect</h2>
          <p className="mt-2 text-muted-foreground">
            When you submit an enquiry or site-visit request we collect the name, phone number, email address and
            plot interest you provide. We do not ask for financial or identity documents through this website.
          </p>
        </section>
        <section>
          <h2 className="font-display text-xl text-primary">How we use it</h2>
          <p className="mt-2 text-muted-foreground">
            Your details are used only to contact you about plot availability, pricing, site visits and bank loan
            assistance for {site.name}. We do not sell or rent your information to third parties.
          </p>
        </section>
        <section>
          <h2 className="font-display text-xl text-primary">Cookies and advertising</h2>
          <p className="mt-2 text-muted-foreground">
            This site may use cookies and measurement tags from advertising platforms such as Google Ads to
            understand which campaigns bring visitors and to show relevant ads. You can disable cookies in your
            browser settings or opt out of personalised ads through your Google account settings.
          </p>
        </section>
        <section>
          <h2 className="font-display text-xl text-primary">Data retention and security</h2>
          <p className="mt-2 text-muted-foreground">
            Enquiry details are retained only as long as needed to serve your request and are accessible to our
            sales team alone. Messages sent through WhatsApp are additionally governed by WhatsApp's own policy.
          </p>
        </section>
        <section>
          <h2 className="font-display text-xl text-primary">Your choices</h2>
          <p className="mt-2 text-muted-foreground">
            To review, correct or delete the details you shared with us, call {site.phone} or email{" "}
            <a className="text-primary underline" href={`mailto:${site.email}`}>
              {site.email}
            </a>
            .
          </p>
        </section>
        <section>
          <h2 className="font-display text-xl text-primary">Contact</h2>
          <p className="mt-2 text-muted-foreground">
            {site.developer} — {site.address}
          </p>
        </section>
      </div>
    </div>
  );
}
