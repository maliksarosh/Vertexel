import { createFileRoute } from "@tanstack/react-router";
import { Layout } from "@/components/site/Layout";
import { Testimonials } from "@/components/site/Testimonials";

export const Route = createFileRoute("/testimonials")({
  head: () => ({
    meta: [
      { title: "Testimonials — Vertexel" },
      {
        name: "description",
        content:
          "Read what Vertexel clients say about the software and digital solutions we have delivered.",
      },
    ],
  }),
  component: TestimonialsPage,
});

function TestimonialsPage() {
  return (
    <Layout>
      <main className="pt-16">
        <Testimonials />
      </main>
    </Layout>
  );
}
