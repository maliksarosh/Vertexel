import { createFileRoute } from "@tanstack/react-router";
import { Layout } from "@/components/site/Layout";
import { Hero } from "@/components/site/Hero";
import { Portfolio } from "@/components/site/Portfolio";
import { Services } from "@/components/site/Services";
import { About } from "@/components/site/About";
import { Testimonials } from "@/components/site/Testimonials";
import { FAQ } from "@/components/site/FAQ";
import { ContactCTA } from "@/components/site/ContactCTA";
import { useSiteSettings } from "@/hooks/useFirestore";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Vertexel — Software & Digital Solutions Company" },
      {
        name: "description",
        content:
          "Vertexel designs and develops modern, scalable digital solutions that help businesses establish a stronger online presence, streamline operations, and achieve their objectives.",
      },
      { property: "og:title", content: "Vertexel — Software & Digital Solutions Company" },
      {
        property: "og:description",
        content: "We design and develop modern, scalable digital solutions for businesses. Web applications, mobile apps, AI integrations, and custom software.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Home,
});

function Home() {
  const { data: settings } = useSiteSettings();
  return (
    <Layout>
      <main>
        <Hero settings={settings} />
        <Portfolio showAllLink />
        <Services showExploreLink />
        <About settings={settings} preview />
        <Testimonials showMoreLink />
        <FAQ preview showAllLink />
        <ContactCTA />
      </main>
    </Layout>
  );
}
