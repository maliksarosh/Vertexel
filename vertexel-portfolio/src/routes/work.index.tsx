import { createFileRoute } from "@tanstack/react-router";
import { Portfolio } from "@/components/site/Portfolio";

export const Route = createFileRoute("/work/")({
  head: () => ({
    meta: [
      { title: "Work — Vertexel" },
      {
        name: "description",
        content:
          "Explore selected web, software, mobile, and AI projects designed and developed by Vertexel.",
      },
    ],
  }),
  component: WorkIndexPage,
});

function WorkIndexPage() {
  return (
    <main className="pt-16">
      <Portfolio />
    </main>
  );
}
