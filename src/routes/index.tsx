import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Superpower Button — Pick a Mode" },
      { name: "description", content: "Choose random, Jujutsu Kaisen, My Hero Academia or One Piece powers, then press the red button." },
      { property: "og:title", content: "Superpower Button" },
      { property: "og:description", content: "Choose random, Jujutsu Kaisen, My Hero Academia or One Piece powers, then press the red button." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Menu,
});

const MODES = [
  { to: "/random", label: "Random Powers" },
  { to: "/jjk", label: "Jujutsu Kaisen" },
  { to: "/mha", label: "My Hero Academia" },
  { to: "/onepiece", label: "One Piece" },
] as const;

function Menu() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-10 bg-background px-6">
      <h1 className="text-3xl font-bold tracking-tight text-foreground">Superpower</h1>
      <nav className="flex w-full max-w-xs flex-col gap-3">
        {MODES.map((m) => (
          <Link key={m.to} to={m.to} className="menu-button">
            {m.label}
          </Link>
        ))}
        <Link to="/book" className="menu-button menu-button-book">
          📖 Book
        </Link>
      </nav>
    </main>
  );
}
