import { Link } from "@tanstack/react-router";
import { site } from "@/data/project";

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-border bg-secondary/60">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:grid-cols-3">
        <div>
          <h3 className="font-display text-xl text-primary">{site.name}</h3>
          <p className="mt-2 text-sm text-muted-foreground">{site.tagline}</p>
          <p className="mt-2 text-sm text-muted-foreground">{site.location}</p>
        </div>
        <div className="text-sm">
          <p className="mb-3 text-xs tracking-widest text-muted-foreground uppercase">Pages</p>
          <div className="grid gap-2">
            <Link to="/">Home</Link>
            <Link to="/project">Project & plots</Link>
            <Link to="/gallery">Gallery</Link>
            <Link to="/contact">Contact</Link>
            <Link to="/privacy">Privacy policy</Link>

          </div>
        </div>
        <div className="text-sm">
          <p className="mb-3 text-xs tracking-widest text-muted-foreground uppercase">Reach us</p>
          <a className="block" href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a>
          <a className="block" href={`mailto:${site.email}`}>{site.email}</a>
          <p className="mt-2 text-muted-foreground">{site.developer} · Since {site.since}</p>
        </div>
      </div>
      <div className="border-t border-border py-4 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} {site.developer}. All rights reserved.
      </div>
    </footer>
  );
}
