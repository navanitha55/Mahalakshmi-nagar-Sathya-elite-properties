
import { createFileRoute } from "@tanstack/react-router";

import image1 from "@/assets/Photos/image1.jpg";
import image2 from "@/assets/Photos/image2.jpg";
import image3 from "@/assets/Photos/image3.jpg";
import image4 from "@/assets/Photos/image4.jpg";
import image5 from "@/assets/Photos/image5.jpg";
import image6 from "@/assets/Photos/image6.jpg";
import image7 from "@/assets/Photos/image7.jpg";
import image8 from "@/assets/Photos/image8.jpg";
import image9 from "@/assets/Photos/image9.jpg";
import image10 from "@/assets/Photos/image10.jpg";
import image11 from "@/assets/Photos/image11.jpg";
import image12 from "@/assets/Photos/image12.jpg";

const shots = [
  {
    url: image1,
    title: "Mahalakshmi Nagar Layout",
    caption: "Project layout view of Mahalakshmi Nagar.",
  },
  {
    url: image3,
    title: "Site Amenities",
    caption: "Amenities and features available at Mahalakshmi Nagar.",
  },
  {
    url: image4,
    title: "Location Map",
    caption: "Mahalakshmi Nagar location map and nearby connectivity.",
  },
];

const photos = [
  { url: image5, title: "Mahalakshmi Nagar Entrance" },
  { url: image6, title: "Black Top Road" },
  { url: image7, title: "Site Development" },
  { url: image8, title: "Residential Plots" },
  { url: image9, title: "Site Entrance View" },
  { url: image10, title: "Project Site View" },
  { url: image11, title: "Internal Road View" },
  { url: image12, title: "Developed Site Road" },
];
export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery — Mahalakshmi Nagar Villa Plots, Thiruninravur" },
      {
        name: "description",
        content:
          "Real site photos of Mahalakshmi Nagar: entrance arch, black top roads, street lights, landscaping and launch day at Nathamedu, Thiruninravur.",
      },
      { property: "og:title", content: "Gallery — Mahalakshmi Nagar" },
      { property: "og:description", content: "Site photos of the entrance, roads, amenities and location." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/gallery" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/gallery" }],
  }),
  component: GalleryPage,
});

function GalleryPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-14">
      <header className="border-b border-border pb-8">
        <h1 className="font-display text-4xl">Gallery</h1>
        <p className="mt-2 text-muted-foreground">Project visuals and real photos from the site.</p>
      </header>

      <div className="mt-10 grid gap-12">
        {shots.map((s, i) => (
          <figure
            key={s.title}
            className={`grid items-center gap-6 md:grid-cols-2 ${i % 2 === 1 ? "md:[&>img]:order-2" : ""}`}
          >
            <img
              src={s.url}
              alt={s.title}
              loading="lazy"
              className="w-full rounded-2xl card-elegant object-cover"
            />
            <figcaption>
              <p className="text-xs tracking-[0.3em] text-muted-foreground uppercase">0{i + 1}</p>
              <h2 className="mt-2 font-display text-2xl text-primary">{s.title}</h2>
              <p className="mt-2 text-muted-foreground">{s.caption}</p>
            </figcaption>
          </figure>
        ))}
      </div>

      <section className="mt-16">
        <h2 className="font-display text-3xl">Site photos</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {photos.map((p) => (
            <figure key={p.url} className="overflow-hidden rounded-xl card-elegant">
              <img
                src={p.url}
                alt={p.title}
                loading="lazy"
                className="h-52 w-full object-cover transition-transform duration-500 hover:scale-105"
              />
              <figcaption className="px-4 py-3 text-xs text-muted-foreground">{p.title}</figcaption>
            </figure>
          ))}
        </div>
      </section>
    </div>
  );
}
