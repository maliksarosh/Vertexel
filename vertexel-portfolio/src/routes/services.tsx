import { createFileRoute } from "@tanstack/react-router";
import { Layout } from "@/components/site/Layout";
import { Services } from "@/components/site/Services";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — Vertexel" },
      {
        name: "description",
        content:
          "Discover Vertexel's software and digital services, including web and mobile applications, AI integrations, and custom solutions.",
      },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <Layout>
      <main className="pt-16">
        <Services />
      </main>
    </Layout>
  );
}
