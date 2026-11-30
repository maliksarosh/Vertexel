import { createFileRoute } from "@tanstack/react-router";
import { Layout } from "@/components/site/Layout";
import { About } from "@/components/site/About";
import { ExperienceTimeline } from "@/components/site/ExperienceTimeline";
import { useSiteSettings } from "@/hooks/useFirestore";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Vertexel" },
      {
        name: "description",
        content:
          "Learn about Vertexel, a software and digital solutions company focused on professional digital products with no compromise.",
      },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  const { data: settings } = useSiteSettings();

  return (
    <Layout>
      <main className="pt-16">
        <About settings={settings} />
        <ExperienceTimeline />
      </main>
    </Layout>
  );
}
