import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { generateSuperpower, RARITY_LABEL, type Superpower } from "@/lib/superpower";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Superpower Button — Get Your Random Power" },
      { name: "description", content: "Press the red button once to get a random superpower with its own rarity." },
      { property: "og:title", content: "Superpower Button" },
      { property: "og:description", content: "Press the red button once to get a random superpower with its own rarity." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const RARITY_CLASS: Record<Superpower["rarity"], string> = {
  common: "text-rarity-common",
  rare: "text-rarity-rare",
  legendary: "text-rarity-legendary",
  mythic: "text-rarity-mythic",
};

function Index() {
  const [power, setPower] = useState<Superpower | null>(null);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-12 bg-background px-6 text-center">
      <button
        type="button"
        onClick={() => !power && setPower(generateSuperpower())}
        disabled={!!power}
        aria-label="Get a superpower"
        className="power-button"
      />
      {power && (
        <div className="animate-in fade-in zoom-in-95 duration-500 max-w-xl">
          <p className={`text-sm font-semibold uppercase tracking-[0.25em] ${RARITY_CLASS[power.rarity]}`}>
            {RARITY_LABEL[power.rarity]}
          </p>
          <h1 className={`mt-2 text-5xl font-bold tracking-tight sm:text-6xl ${RARITY_CLASS[power.rarity]}`}>
            {power.name}
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">{power.description}</p>
        </div>
      )}
    </main>
  );
}
