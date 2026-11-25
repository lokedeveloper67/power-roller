import { createFileRoute, Link } from "@tanstack/react-router";
import { useAuth } from "@/lib/auth";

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
  const { profile, ready, signOut } = useAuth();
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center gap-10 bg-background px-6">
      <div className="absolute right-6 top-6 text-sm text-muted-foreground">
        {ready &&
          (profile ? (
            <span>
              <span className="font-medium text-foreground">{profile.username}</span> · {profile.roll_count} rolls ·{" "}
              <button type="button" className="hover:text-foreground" onClick={() => signOut()}>
                Sign out
              </button>
            </span>
          ) : (
            <Link to="/auth" className="hover:text-foreground">
              Sign in
            </Link>
          ))}
      </div>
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
        <Link to="/gears" className="menu-button menu-button-board">
          ⚙️ Gears
        </Link>
        <Link to="/leaderboard" className="menu-button menu-button-board">
          🏆 Leaderboard
        </Link>
      </nav>
    </main>
  );
}
