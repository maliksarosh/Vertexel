import { Link } from "@tanstack/react-router";
import { Reveal } from "./Reveal";

export function ContactCTA() {
  return (
    <section className="py-24 md:py-32 border-t border-border">
      <div className="container-x">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 rounded-2xl bg-primary p-8 md:p-12 text-primary-foreground">
            <h2 className="font-display text-4xl md:text-6xl text-balance">
              Let's build something.
            </h2>
            <Link
              to="/contact"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-background px-6 py-3 text-sm font-medium text-foreground hover:opacity-90 transition"
            >
              Book a call
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
