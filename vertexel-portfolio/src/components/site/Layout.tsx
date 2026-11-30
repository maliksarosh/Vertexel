import type { ReactNode } from "react";
import { Footer } from "./Footer";
import { Nav } from "./Nav";
import { useSiteSettings } from "@/hooks/useFirestore";

export function Layout({ children }: { children: ReactNode }) {
  const { data: settings } = useSiteSettings();

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav />
      {children}
      <Footer settings={settings} />
    </div>
  );
}
