import { createFileRoute } from "@tanstack/react-router";
import { Layout } from "@/components/site/Layout";
import { Contact } from "@/components/site/Contact";
import { useSiteSettings } from "@/hooks/useFirestore";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Vertexel" },
      {
        name: "description",
        content:
          "Contact Vertexel about your project, send a message through the form, or reach out by email and WhatsApp.",
      },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const { data: settings } = useSiteSettings();

  return (
    <Layout>
      <main className="pt-16">
        <Contact settings={settings} />
      </main>
    </Layout>
  );
}
