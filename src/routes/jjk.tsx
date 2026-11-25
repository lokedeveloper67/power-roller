import { createFileRoute } from "@tanstack/react-router";
import { PowerRoller } from "@/components/PowerRoller";
import { JJK_POWERS, makeListGenerator } from "@/lib/anime-powers";
const gen = makeListGenerator(JJK_POWERS);

export const Route = createFileRoute("/jjk")({
  head: () => ({
    meta: [
      { title: "Jujutsu Kaisen — Superpower Button" },
      { name: "description", content: "Press the red button once for a random Jujutsu Kaisen technique." },
      { property: "og:title", content: "Jujutsu Kaisen — Superpower Button" },
      { property: "og:description", content: "Press the red button once for a random Jujutsu Kaisen technique." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <PowerRoller generate={(luck) => gen(Math.random, luck)} mode="jjk" label="Jujutsu Kaisen" />,
});
