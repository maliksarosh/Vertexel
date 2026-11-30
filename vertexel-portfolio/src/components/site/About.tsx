import { Link } from "@tanstack/react-router";
import { Reveal } from "./Reveal";
import type { SiteSettings } from "@/lib/types";

export function About({
  settings,
  preview = false,
}: {
  settings: SiteSettings;
  preview?: boolean;
}) {
  const bioWords = settings.bio.trim().split(/\s+/);
  const bio = preview
    ? `${bioWords.slice(0, 32).join(" ")}${bioWords.length > 32 ? "…" : ""}`
    : settings.bio;
  const stats = [
    { k: "Projects", v: "20+" },
    { k: "Since", v: "2023" },
    { k: "Focused", v: "100%" },
  ];

  return (
    <section id="about" className="pt-6 pb-24 md:pt-8 md:pb-32 border-t border-border">
      <div className="container-x grid grid-cols-1 md:grid-cols-12 gap-12">
        <div className="md:col-span-5">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-4">
              About
            </p>
            <h2 className="font-display text-4xl md:text-5xl text-balance">
              Professional Digital Solutions. No Compromise.
            </h2>
          </Reveal>
        </div>
        <div className="md:col-span-7">
          <Reveal delay={0.1}>
            <p className="text-lg md:text-xl text-foreground/90 leading-relaxed text-balance">
              {bio}
            </p>
            <div
              className={`mt-8 grid ${preview ? "grid-cols-2" : "grid-cols-3"} gap-6 max-w-md`}
            >
              {(preview ? stats.slice(0, 2) : stats).map((s) => (
                <div key={s.k}>
                  <div className="font-display text-3xl md:text-4xl text-accent-hover">{s.v}</div>
                  <div className="text-xs uppercase tracking-wider text-muted-foreground mt-1">
                    {s.k}
                  </div>
                </div>
              ))}
            </div>
            {preview && (
              <Link
                to="/about"
                className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-accent-hover hover:underline"
              >
                More about us →
              </Link>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
