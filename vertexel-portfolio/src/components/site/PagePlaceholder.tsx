export function PagePlaceholder({ title }: { title: string }) {
  return (
    <main className="container-x py-24 md:py-32">
      <h1 className="font-display text-5xl md:text-7xl">{title}</h1>
    </main>
  );
}
