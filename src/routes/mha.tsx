import { createFileRoute } from "@tanstack/react-router";
import { PowerRoller } from "@/components/PowerRoller";
import { MHA_POWERS, makeListGenerator } from "@/lib/anime-powers";
const gen = makeListGenerator(MHA_POWERS);

export const Route = createFileRoute("/mha")({
  head: () => ({
    meta: [
      { title: "My Hero Academia — Superpower Button" },
      { name: "description", content: "Press the red button once for a random My Hero Academia quirk." },
      { property: "og:title", content: "My Hero Academia — Superpower Button" },
      { property: "og:description", content: "Press the red button once for a random My Hero Academia quirk." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <PowerRoller generate={(luck) => gen(Math.random, luck)} mode="mha" label="My Hero Academia" />,
});
