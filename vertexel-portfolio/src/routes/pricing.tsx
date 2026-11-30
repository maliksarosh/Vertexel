import { createFileRoute } from "@tanstack/react-router";
import { Layout } from "@/components/site/Layout";
import { FAQ } from "@/components/site/FAQ";

export const Route = createFileRoute("/pricing")({
  head: () => ({
    meta: [
      { title: "Pricing — Vertexel" },
      {
        name: "description",
        content:
          "Get answers about Vertexel's software projects, services, budgets, timelines, and engagement process.",
      },
    ],
  }),
  component: PricingPage,
});

function PricingPage() {
  return (
    <Layout>
      <main className="pt-16">
        <FAQ />
      </main>
    </Layout>
  );
}
