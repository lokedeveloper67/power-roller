import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { RARITY_LABEL, type Superpower } from "@/lib/superpower";
import { addToCollection, type Mode } from "@/lib/collection";

const RARITY_CLASS: Record<Superpower["rarity"], string> = {
  common: "text-rarity-common",
  rare: "text-rarity-rare",
  legendary: "text-rarity-legendary",
  mythic: "text-rarity-mythic",
};

export function PowerRoller({ generate, label, mode }: { generate: () => Superpower; label: string; mode: Mode }) {
  const [power, setPower] = useState<Superpower | null>(null);
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center gap-12 bg-background px-6 text-center">
      <Link to="/" className="absolute left-6 top-6 text-sm text-muted-foreground hover:text-foreground">
        ← Menu
      </Link>
      <p className="absolute top-6 text-xs uppercase tracking-[0.3em] text-muted-foreground">{label}</p>
      <button
        type="button"
        onClick={() => {
          if (power) return;
          const p = generate();
          addToCollection(mode, p.key);
          setPower(p);
        }}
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
