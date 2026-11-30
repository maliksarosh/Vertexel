import { createFileRoute, Outlet } from "@tanstack/react-router";
import { Layout } from "@/components/site/Layout";

export const Route = createFileRoute("/work")({
  component: WorkPage,
});

function WorkPage() {
  return (
    <Layout>
      <Outlet />
    </Layout>
  );
}
