import { rollRarity, type Rarity, type Superpower } from "./superpower";

type Entry = [name: string, description: string];
export type PowerList = Record<Rarity, Entry[]>;

export const JJK_POWERS: PowerList = {
  common: [
    ["Straw Doll Technique", "Nail cursed energy into straw dolls to strike foes from afar."],
    ["Cursed Speech Lite", "Your words carry a weak curse that makes people stumble."],
    ["Blood Manipulation (Basic)", "Harden and shape small amounts of your own blood."],
    ["Puppet Manipulation", "Control cursed puppets with threads of energy."],
    ["Boogie Woogie", "Clap your hands to swap places with anything nearby."],
  ],
  rare: [
    ["Ten Shadows Technique", "Summon shikigami from your shadow to fight for you."],
    ["Ratio Technique", "Strike the 7:3 point of anything to force a critical hit."],
    ["Cursed Speech", "Command anyone with a single word: stop, sleep, crush."],
    ["Projection Sorcery", "Move at 24 frames per second and freeze those who can't keep up."],
    ["Idle Transfiguration", "Reshape the souls, and bodies, of anything you touch."],
  ],
  legendary: [
    ["Cursed Spirit Manipulation", "Absorb defeated curses and command them as your army."],
    ["Black Flash", "Land a hit within a millionth of a second for 2.5x power."],
    ["Disaster Flames", "Burn everything around you with volcanic cursed fire."],
    ["Reverse Cursed Technique", "Heal any wound instantly by reversing cursed energy."],
  ],
  mythic: [
    ["Limitless + Six Eyes", "Infinity surrounds you. Nothing can ever touch you."],
    ["Shrine (King of Curses)", "Cleave and Dismantle slice through anything in sight."],
    ["Unlimited Void", "Trap foes in a domain where they're flooded with infinite information."],
    ["Malevolent Shrine", "A domain that shreds everything in a 200 m radius."],
  ],
};

export const MHA_POWERS: PowerList = {
  common: [
    ["Hardening", "Turn your skin rock-hard to block attacks."],
    ["Tape", "Shoot sticky tape from your elbows."],
    ["Frog", "Leap far, stick to walls and use a long tongue."],
    ["Navel Laser", "Fire a sparkling laser from your belly button."],
    ["Zero Gravity", "Make anything you touch float."],
  ],
  rare: [
    ["Explosion", "Sweat nitroglycerin and blast it from your palms."],
    ["Electrification", "Discharge huge bursts of electricity from your body."],
    ["Creation", "Create any non-living object from your body's fat."],
    ["Engine", "Engines in your legs make you incredibly fast."],
    ["Dark Shadow", "A sentient shadow beast that fights alongside you."],
  ],
  legendary: [
    ["Half-Cold Half-Hot", "Freeze with your right side, burn with your left."],
    ["Hellflame", "Unleash scorching flames at will."],
    ["Permeation", "Phase through anything, even the ground itself."],
    ["Fierce Wings", "Control every single one of your razor-sharp feathers."],
  ],
  mythic: [
    ["One For All", "A stockpile of power passed down through nine generations."],
    ["All For One", "Steal other people's quirks and use them as your own."],
    ["Overhaul", "Disassemble and rebuild anything you touch."],
    ["Decay", "Turn anything you touch to dust."],
  ],
};

export function makeListGenerator(list: PowerList) {
  return (rand: () => number = Math.random): Superpower => {
    const rarity = rollRarity(rand);
    const pool = list[rarity];
    const [name, description] = pool[Math.floor(rand() * pool.length)] ?? ["", ""];
    return { rarity, name, description };
  };
}
