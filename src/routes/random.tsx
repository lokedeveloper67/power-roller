import { createFileRoute } from "@tanstack/react-router";
import { PowerRoller } from "@/components/PowerRoller";
import { generateSuperpower } from "@/lib/superpower";

export const Route = createFileRoute("/random")({
  head: () => ({
    meta: [
      { title: "Random Powers — Superpower Button" },
      { name: "description", content: "Press the red button once for a random superpower." },
      { property: "og:title", content: "Random Powers — Superpower Button" },
      { property: "og:description", content: "Press the red button once for a random superpower." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <PowerRoller generate={(luck) => generateSuperpower(Math.random, luck)} mode="random" label="Random Powers" />,
});
