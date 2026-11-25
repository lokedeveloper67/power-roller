export type Rarity = "common" | "rare" | "legendary" | "mythic" | "secret" | "transcendent";

export const RARITY_WEIGHTS: Record<Rarity, number> = {
  common: 59.45,
  rare: 28,
  legendary: 10,
  mythic: 2,
  secret: 0.5,
  transcendent: 0.05,
};

export const RARITY_LABEL: Record<Rarity, string> = {
  common: "Common",
  rare: "Rare",
  legendary: "Epic",
  mythic: "Mythic",
  secret: "Secret",
  transcendent: "Transcendent",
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
      ["Coin Luck", "You win every coin flip."],
      ["Perfect Parking", "You always park perfectly on the first try."],
      ["Cold Pillow", "Your pillow is always cool on both sides."],
      ["Shower Singer", "Your singing sounds amazing, but only in the shower."],
      ["Rain Nose", "You can smell rain hours before it comes."],
      ["No Brain Freeze", "You never get brain freeze, no matter how fast you eat ice cream."],
      ["Finger Light", "Your fingertip glows like a small flashlight."],
      ["Elevator Call", "Elevators arrive the moment you press the button."],
      ["Firm Grip", "Nothing ever slips out of your hands."],
      ["Bubble Master", "You can blow giant bubbles that never pop by accident."],
      ["Fast Fingers", "You type twice as fast as anyone you know."],
      ["No Hiccups", "You never get the hiccups."],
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
      ["Echo Location", "You can see your surroundings with sound, like a bat."],
      ["Spider Silk", "You can shoot strong, sticky webs from your wrists."],
      ["Sand Body", "You can turn your body into sand and reform it."],
      ["Smoke Form", "You can turn into smoke and drift through cracks."],
      ["Light Bend", "You bend light to create illusions around you."],
      ["Wind Dash", "You ride the wind to dash across rooftops."],
      ["Memory Read", "Touch an object to see its last memory."],
      ["Toxin Proof", "No poison or sickness can harm you."],
      ["Rubber Body", "You can stretch your body like rubber."],
      ["Twin Clone", "You can make one copy of yourself for an hour."],
      ["Stone Fist", "Your fists turn to stone and crack through walls."],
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
      ["Dragon Form", "You can turn into a fire-breathing dragon."],
      ["Plasma Burst", "You fire beams of pure plasma from your hands."],
      ["Gravity Well", "You can make anything as heavy or light as you want."],
      ["Lava Heart", "You control lava and walk through fire unharmed."],
      ["Metal Bender", "You can shape any metal with a wave of your hand."],
      ["Aurora Wings", "Glowing wings of light let you fly and shield others."],
      ["Time Rewind", "You can rewind the last 10 seconds."],
      ["Dream Walker", "You can enter and control anyone's dreams."],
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
      ["Omnipresence", "You can be everywhere in the universe at once."],
      ["Concept Erase", "You can erase any idea from existence, like gravity or fear."],
      ["Big Bang", "You can ignite a brand new universe from your palm."],
      ["Multiverse Self", "Every version of you across the multiverse fights at your side."],
      ["Absolute Luck", "Everything always goes your way, forever."],
    ],
  },
  secret: {
    adjectives: ["Forbidden", "Redacted", "Glitched", "Unknown", "Null", "Hidden"],
    powers: [
      ["Developer Mode", "You can open the settings of reality and change any value."],
      ["The Red Button", "You decide which powers everyone else gets."],
      ["Plot Armor", "Nothing can defeat you until the story is over."],
      ["Fourth Wall Break", "You know you're in a story and can talk to the reader."],
      ["Author's Pen", "Whatever you write down happens."],
      ["Infinite Rerolls", "You can swap your power for any other power, any time."],
      ["Error 404", "You can't be found by anyone or anything, ever."],
    ],
  },
  transcendent: {
    adjectives: ["Transcendent", "Absolute", "Ascended", "Eternal"],
    powers: [
      ["Omnipotence", "You can do literally anything. Every power, everywhere, forever."],
      ["The Final Roll", "You are the one who rolls the dice for the entire universe."],
      ["Beyond Existence", "You exist outside of time, space and every story ever told."],
    ],
  },
};

const pick = <T,>(arr: T[], rand: () => number): T => arr[Math.floor(rand() * arr.length)] as T;

/** Normalized drop percentages (summing to 100) after applying a luck multiplier to Rare+ tiers. */
export function getEffectiveWeights(luckMultiplier = 1): Record<Rarity, number> {
  const mult = Math.max(1, luckMultiplier);
  const raw: Record<Rarity, number> = {
    common: RARITY_WEIGHTS.common,
    rare: RARITY_WEIGHTS.rare * mult,
    legendary: RARITY_WEIGHTS.legendary * mult,
    mythic: RARITY_WEIGHTS.mythic * mult,
    secret: RARITY_WEIGHTS.secret * mult,
    transcendent: RARITY_WEIGHTS.transcendent * mult,
  };
  const total = Object.values(raw).reduce((a, b) => a + b, 0);
  return {
    common: (raw.common / total) * 100,
    rare: (raw.rare / total) * 100,
    legendary: (raw.legendary / total) * 100,
    mythic: (raw.mythic / total) * 100,
    secret: (raw.secret / total) * 100,
    transcendent: (raw.transcendent / total) * 100,
  };
}

export function rollRarity(rand: () => number = Math.random, luckMultiplier = 1): Rarity {
  const weights = luckMultiplier > 1 ? getEffectiveWeights(luckMultiplier) : RARITY_WEIGHTS;
  const total = Object.values(weights).reduce((a, b) => a + b, 0);
  let roll = rand() * total;
  for (const [rarity, weight] of Object.entries(weights) as [Rarity, number][]) {
    if (roll < weight) return rarity;
    roll -= weight;
  }
  return "common";
}

export function generateSuperpower(rand: () => number = Math.random, luckMultiplier = 1): Superpower {
  const rarity = rollRarity(rand, luckMultiplier);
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
  secret: POOLS.secret.powers,
  transcendent: POOLS.transcendent.powers,
};
