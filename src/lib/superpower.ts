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
  /** Stable id for the collection book (base power name, without random adjective). */
  key: string;
}

type Pool = { adjectives: string[]; powers: [name: string, effect: string][] };

const POOLS: Record<Rarity, Pool> = {
  common: {
    adjectives: ["Minor", "Slight", "Handy", "Casual", "Pocket", "Tiny", "Everyday", "Humble", "Quirky", "Lazy"],
    powers: [
      ["Toast Sense", "You always know when toast is perfectly done."],
      ["Sock Finder", "You can find any lost sock within 10 seconds."],
      ["Plant Whisper", "Houseplants grow slightly faster when you talk to them."],
      ["Echo Voice", "You can make your voice echo in any room."],
      ["Static Touch", "You can shock people with static on command."],
      ["Snack Radar", "You sense the nearest snack within 50 meters."],
      ["Nap Mastery", "You fall asleep instantly, anywhere, anytime."],
      ["Puddle Walk", "Your shoes never get wet, no matter what."],
      ["Perfect Pitch", "You can hum any song exactly in tune."],
      ["Green Light", "Traffic lights turn green as you approach."],
      ["Wi-Fi Sense", "You always know where the strongest signal is."],
      ["Warm Hands", "Your hands stay perfectly warm in any weather."],
      ["Cat Charm", "Every cat you meet wants to be your friend."],
      ["Ice Breath", "You can cool any drink just by blowing on it."],
      ["Key Memory", "You never forget where you put your keys."],
      ["Battery Boost", "Your phone charges twice as fast in your hand."],
      ["Spicy Shield", "No food is ever too spicy for you."],
      ["Night Owl", "You never feel tired staying up late."],
      ["Cloud Shape", "You can make clouds take simple shapes."],
      ["Tangle Free", "Your headphones and cables never get tangled."],
      ["Bug Repel", "Mosquitoes and bugs avoid you completely."],
      ["Quick Math", "You can do any calculation in your head instantly."],
    ],
  },
  rare: {
    adjectives: ["Swift", "Hidden", "Silver", "Shifting", "Storm", "Phantom", "Lunar", "Crimson", "Arcane", "Iron"],
    powers: [
      ["Wallwalk", "You can walk on walls and ceilings like the floor."],
      ["Shadow Step", "You can teleport between any two shadows you can see."],
      ["Beast Tongue", "You can speak with and understand every animal."],
      ["Iron Skin", "Your skin turns as hard as steel when you clench your fists."],
      ["Frost Grip", "Anything you touch can be frozen solid."],
      ["Mind Echo", "You hear people's thoughts for a few seconds at a time."],
      ["Gravity Hop", "You can jump ten times higher than any human."],
      ["Night Sight", "You see perfectly in complete darkness."],
      ["Water Breath", "You can breathe underwater for as long as you want."],
      ["Super Speed", "You can run as fast as a race car."],
      ["Invisibility", "You can turn completely invisible for 5 minutes."],
      ["Fire Palm", "You can light flames in your hands without getting burned."],
      ["Healing Touch", "You can heal cuts and bruises with a touch."],
      ["Copycat", "You can perfectly copy any skill after seeing it once."],
      ["Magnet Body", "You can pull and push metal objects with your mind."],
      ["Size Shift", "You can shrink to the size of an ant and grow back."],
      ["Danger Sense", "You feel danger seconds before it happens."],
      ["Sound Blast", "Your shout can knock people off their feet."],
      ["Plant Control", "You can make vines and trees move at your command."],
      ["Lie Detector", "You always know when someone is lying."],
    ],
  },
  legendary: {
    adjectives: ["Golden", "Radiant", "Eternal", "Sovereign", "Solar", "Titan", "Celestial", "Divine", "Ancient"],
    powers: [
      ["Flight", "You can fly faster than the speed of sound."],
      ["Time Pause", "You can freeze time for up to one minute."],
      ["Lightning Core", "You summon and control lightning at will."],
      ["Phoenix Rebirth", "If you ever fall, you rise again in a burst of flame."],
      ["Storm Crown", "You command the weather across an entire city."],
      ["Shapeshift", "You can transform into any creature you have seen."],
      ["Mind Command", "Anyone who hears your voice must obey one command."],
      ["Starforge", "You can forge any object from pure starlight."],
      ["Telekinesis", "You can lift buildings with your mind."],
      ["Future Sight", "You can see 10 minutes into the future."],
      ["Earthshaker", "You can split the ground and raise mountains."],
      ["Teleportation", "You can instantly appear anywhere on Earth."],
      ["Immortal Body", "You never age and heal from any wound."],
      ["Ocean Lord", "You control every drop of water in the sea."],
    ],
  },
  mythic: {
    adjectives: ["Primordial", "Infinite", "Void", "Omni", "Cosmic", "Godborn", "Abyssal"],
    powers: [
      ["Reality Weave", "You can rewrite the laws of reality with a thought."],
      ["Time Lord", "You travel freely through all of past and future."],
      ["Universe Reset", "Once a day, you can restart the entire universe."],
      ["Soul Dominion", "You control the souls of every living thing."],
      ["Wish Engine", "Any wish you speak out loud comes true."],
      ["Dimension Breaker", "You can tear open portals to infinite dimensions."],
      ["Fate Rewrite", "You choose how every story, including yours, will end."],
      ["Star Eater", "You can swallow entire stars and gain their power."],
      ["Power Absorption", "You can steal and keep any power you touch."],
      ["Creation", "You can create life and entire worlds from nothing."],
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
  const [noun, effect] = pick(pool.powers, rand);
  return { rarity, name: `${pick(pool.adjectives, rand)} ${noun}`, description: effect, key: noun };
}

/** Base powers per rarity (without adjectives), used by the collection book. */
export const RANDOM_BASE_POWERS: Record<Rarity, [name: string, effect: string][]> = {
  common: POOLS.common.powers,
  rare: POOLS.rare.powers,
  legendary: POOLS.legendary.powers,
  mythic: POOLS.mythic.powers,
};
