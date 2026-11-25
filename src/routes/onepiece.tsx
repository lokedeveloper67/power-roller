import { createFileRoute } from "@tanstack/react-router";
import { PowerRoller } from "@/components/PowerRoller";
import { ONE_PIECE_POWERS, makeListGenerator } from "@/lib/anime-powers";
const gen = makeListGenerator(ONE_PIECE_POWERS);

export const Route = createFileRoute("/onepiece")({
  head: () => ({
    meta: [
      { title: "One Piece — Superpower Button" },
      { name: "description", content: "Press the red button once for a random One Piece devil fruit." },
      { property: "og:title", content: "One Piece — Superpower Button" },
      { property: "og:description", content: "Press the red button once for a random One Piece devil fruit." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <PowerRoller generate={(luck) => gen(Math.random, luck)} mode="onepiece" label="One Piece" />,
});
