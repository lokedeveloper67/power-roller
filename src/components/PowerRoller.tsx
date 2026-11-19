import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { RARITY_LABEL, type Superpower } from "@/lib/superpower";
import { addToCollection, type Mode } from "@/lib/collection";
import { spinSchedule } from "@/lib/spin";

const RARITY_CLASS: Record<Superpower["rarity"], string> = {
  common: "text-rarity-common",
  rare: "text-rarity-rare",
  legendary: "text-rarity-legendary",
  mythic: "text-rarity-mythic",
};

type Phase = "idle" | "spinning" | "landed";

export function PowerRoller({ generate, label, mode }: { generate: () => Superpower; label: string; mode: Mode }) {
  const [shown, setShown] = useState<Superpower | null>(null);
  const [phase, setPhase] = useState<Phase>("idle");
  const timers = useRef<number[]>([]);

  useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), []);

  const spin = () => {
    if (phase === "spinning") return;
    setPhase("spinning");
    const final = generate();
    let elapsed = 0;
    for (const delay of spinSchedule()) {
      elapsed += delay;
      timers.current.push(window.setTimeout(() => setShown(generate()), elapsed));
    }
    timers.current.push(
      window.setTimeout(() => {
        addToCollection(mode, final.key);
        setShown(final);
        setPhase("landed");
        timers.current = [];
      }, elapsed + 250),
    );
  };

  const landed = phase === "landed" && shown;

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center gap-12 bg-background px-6 text-center">
      <Link to="/" className="absolute left-6 top-6 text-sm text-muted-foreground hover:text-foreground">
        ← Menu
      </Link>
      <p className="absolute top-6 text-xs uppercase tracking-[0.3em] text-muted-foreground">{label}</p>
      <button
        type="button"
        onClick={spin}
        disabled={phase === "spinning"}
        aria-label="Get a superpower"
        className="power-button"
      />
      <div
        key={landed ? `landed-${shown.key}` : "slot"}
        className={`slot-box ${landed ? `slot-landed slot-glow-${shown.rarity}` : ""}`}
        aria-live="polite"
      >
        {shown ? (
          <>
            <p className={`text-sm font-semibold uppercase tracking-[0.25em] ${RARITY_CLASS[shown.rarity]}`}>
              {RARITY_LABEL[shown.rarity]}
            </p>
            <h1
              className={`mt-2 text-4xl font-bold tracking-tight sm:text-5xl ${RARITY_CLASS[shown.rarity]} ${phase === "spinning" ? "slot-blur" : ""}`}
            >
              {shown.name}
            </h1>
            <p className={`mt-4 text-lg text-muted-foreground ${phase === "spinning" ? "invisible" : ""}`}>
              {shown.description}
            </p>
          </>
        ) : (
          <p className="text-5xl font-bold text-muted-foreground">?</p>
        )}
      </div>
    </main>
  );
}
