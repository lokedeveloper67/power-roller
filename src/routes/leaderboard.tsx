import { createFileRoute, Link, useRouter } from "@tanstack/react-router";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { getLeaderboard } from "@/lib/leaderboard.functions";
import { useAuth } from "@/lib/auth";

const leaderboardQuery = queryOptions({
  queryKey: ["leaderboard"],
  queryFn: () => getLeaderboard(),
  staleTime: 10_000,
});

export const Route = createFileRoute("/leaderboard")({
  head: () => ({
    meta: [
      { title: "Leaderboard — Superpower Button" },
      { name: "description", content: "See who has pressed the red button the most times." },
      { property: "og:title", content: "Leaderboard — Superpower Button" },
      { property: "og:description", content: "See who has pressed the red button the most times." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(leaderboardQuery),
  component: Leaderboard,
  errorComponent: LeaderboardError,
  notFoundComponent: () => <p className="p-6 text-center text-muted-foreground">Nothing here.</p>,
});

function LeaderboardError() {
  const router = useRouter();
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-background px-6 text-center">
      <p className="text-muted-foreground">Couldn't load the leaderboard.</p>
      <button type="button" className="menu-button" onClick={() => router.invalidate()}>
        Try again
      </button>
    </main>
  );
}

function Leaderboard() {
  const { data: rows } = useSuspenseQuery(leaderboardQuery);
  const { user, profile, ready } = useAuth();

  return (
    <main className="mx-auto min-h-screen max-w-xl bg-background px-6 py-6">
      <Link to="/" className="text-sm text-muted-foreground hover:text-foreground">
        ← Menu
      </Link>
      <h1 className="mt-8 text-center text-3xl font-bold tracking-tight text-foreground">🏆 Leaderboard</h1>
      <p className="mt-2 text-center text-sm text-muted-foreground">Most rolls of the red button, across every mode.</p>

      {ready && (
        <p className="mt-4 text-center text-sm text-muted-foreground">
          {profile ? (
            <>
              You: <span className="font-semibold text-foreground">{profile.username}</span> · {profile.roll_count} rolls
            </>
          ) : (
            <>
              <Link to="/auth" className="font-semibold text-power hover:underline">
                Sign in
              </Link>{" "}
              to get on the leaderboard.
            </>
          )}
        </p>
      )}

      {rows.length === 0 ? (
        <p className="mt-12 text-center text-muted-foreground">No rolls yet. Be the first!</p>
      ) : (
        <ol className="mt-8 space-y-2 pb-16">
          {rows.map((row, i) => (
            <li key={row.id} className={`leader-row ${user?.id === row.id ? "leader-row-you" : ""}`}>
              <span className="leader-rank">{i < 3 ? ["🥇", "🥈", "🥉"][i] : `#${i + 1}`}</span>
              <span className="flex-1 truncate font-medium text-foreground">{row.username}</span>
              <span className="tabular-nums text-muted-foreground">
                {row.roll_count.toLocaleString()} {row.roll_count === 1 ? "roll" : "rolls"}
              </span>
            </li>
          ))}
        </ol>
      )}
    </main>
  );
}
