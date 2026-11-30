import { Link } from "@tanstack/react-router";
import { Reveal } from "./Reveal";
import { useTestimonials } from "@/hooks/useFirestore";

export function Testimonials({ showMoreLink = false }: { showMoreLink?: boolean }) {
  const { data } = useTestimonials();
  if (!data.length) return null;
  return (
    <section className="pt-6 pb-24 md:pt-8 md:pb-32 border-t border-border">
      <div className="container-x">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-4">
            Kind words
          </p>
          <h2 className="font-display text-4xl md:text-6xl text-balance mb-16 max-w-3xl">
            What clients say.
          </h2>
        </Reveal>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {data.map((t, i) => (
            <Reveal key={t.id} delay={i * 0.05}>
              <figure className="p-8 md:p-10 rounded-2xl bg-surface border border-border h-full">
                <blockquote className="font-display text-2xl md:text-3xl leading-snug text-balance">
                  "{t.quote}"
                </blockquote>
              </figure>
            </Reveal>
          ))}
        </div>
        {showMoreLink && (
          <Reveal>
            <div className="mt-10">
              <Link
                to="/testimonials"
                className="inline-flex items-center gap-2 text-sm font-medium text-accent-hover hover:underline"
              >
                Read more reviews →
              </Link>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
