export type Rarity = "common" | "rare" | "legendary" | "mythic";

export const RARITY_WEIGHTS: Record<Rarity, number> = {
  common: 60,
  rare: 28,
  legendary: 10,
  mythic: 2,
};

export const RARITY_LABEL: Record<Rarity, string> = {
  common: "Common",
  rare: "Rare",
  legendary: "Legendary",
  mythic: "Mythic",
};

export interface Superpower {
  rarity: Rarity;
  name: string;
  description: string;
}

type Pool = { adjectives: string[]; nouns: string[]; effects: string[] };

const POOLS: Record<Rarity, Pool> = {
  common: {
    adjectives: ["Minor", "Slight", "Handy", "Casual", "Pocket", "Tiny", "Everyday"],
    nouns: ["Toast Sense", "Sock Finder", "Plant Whisper", "Echo Voice", "Static Touch", "Snack Radar", "Nap Mastery", "Puddle Walk"],
    effects: [
      "You always know when toast is perfectly done.",
      "You can find any lost sock within 10 seconds.",
      "Houseplants grow slightly faster when you talk to them.",
      "You can make your voice echo in any room.",
      "You can shock people with static on command.",
      "You sense the nearest snack within 50 meters.",
      "You fall asleep instantly, anywhere, anytime.",
      "Your shoes never get wet, no matter what.",
    ],
  },
  rare: {
    adjectives: ["Swift", "Hidden", "Silver", "Shifting", "Storm", "Phantom", "Lunar"],
    nouns: ["Wallwalk", "Shadow Step", "Beast Tongue", "Iron Skin", "Frost Grip", "Mind Echo", "Gravity Hop", "Night Sight"],
    effects: [
      "You can walk on walls and ceilings like the floor.",
      "You can teleport between any two shadows you can see.",
      "You can speak with and understand every animal.",
      "Your skin turns as hard as steel when you clench your fists.",
      "Anything you touch can be frozen solid.",
      "You hear people's thoughts for a few seconds at a time.",
      "You can jump ten times higher than any human.",
      "You see perfectly in complete darkness.",
    ],
  },
  legendary: {
    adjectives: ["Golden", "Radiant", "Eternal", "Sovereign", "Solar", "Titan", "Celestial"],
    nouns: ["Flight", "Time Pause", "Lightning Core", "Phoenix Rebirth", "Storm Crown", "Shapeshift", "Mind Command", "Starforge"],
    effects: [
      "You can fly faster than the speed of sound.",
      "You can freeze time for up to one minute.",
      "You summon and control lightning at will.",
      "If you ever fall, you rise again in a burst of flame.",
      "You command the weather across an entire city.",
      "You can transform into any creature you have seen.",
      "Anyone who hears your voice must obey one command.",
      "You can forge any object from pure starlight.",
    ],
  },
  mythic: {
    adjectives: ["Primordial", "Infinite", "Void", "Omni", "Cosmic", "Godborn", "Abyssal"],
    nouns: ["Reality Weave", "Time Lord", "Universe Reset", "Soul Dominion", "Wish Engine", "Dimension Breaker", "Fate Rewrite"],
    effects: [
      "You can rewrite the laws of reality with a thought.",
      "You travel freely through all of past and future.",
      "Once a day, you can restart the entire universe.",
      "You control the souls of every living thing.",
      "Any wish you speak out loud comes true.",
      "You can tear open portals to infinite dimensions.",
      "You choose how every story, including yours, will end.",
    ],
  },
};

const pick = <T,>(arr: T[], rand: () => number): T => arr[Math.floor(rand() * arr.length)] as T;

export function rollRarity(rand: () => number = Math.random): Rarity {
  const total = Object.values(RARITY_WEIGHTS).reduce((a, b) => a + b, 0);
  let roll = rand() * total;
  for (const [rarity, weight] of Object.entries(RARITY_WEIGHTS) as [Rarity, number][]) {
    if (roll < weight) return rarity;
    roll -= weight;
  }
  return "common";
}

export function generateSuperpower(rand: () => number = Math.random): Superpower {
  const rarity = rollRarity(rand);
  const pool = POOLS[rarity];
  // nouns[i] and effects[i] describe the same power, so pick one index for both.
  const i = Math.floor(rand() * pool.nouns.length);
  return {
    rarity,
    name: `${pick(pool.adjectives, rand)} ${pool.nouns[i] ?? ""}`,
    description: pool.effects[i] ?? "",
  };
}
