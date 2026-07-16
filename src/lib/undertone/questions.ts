import type { Question } from "./types";

const Q_TEMP_JEWELRY: Question = {
  id: "jewelry",
  prompt:
    "Think about gold jewelry vs. silver jewelry. Which one do people usually compliment you in, or which one just feels like 'you' when you wear it?",
  visual: "jewelry",
  options: [
    { label: "Gold — I get told I look good in it, or it just feels right", deltas: { warm: 2 } },
    { label: "Silver — same thing, that's my one", deltas: { cool: 2 } },
    { label: "Genuinely no strong preference, both feel fine", deltas: { warm: 1, cool: 1 } },
  ],
};

const Q_TEMP_WINTER: Question = {
  id: "winter-skin",
  prompt:
    "In winter, when you've got no tan, does your skin ever look kind of dull or grayish — not just paler, but almost tired-looking?",
  options: [
    { label: "Yes, I look washed out without a bit of color", deltas: { cool: 1 } },
    { label: "No, I just go lighter, still looks warm/golden", deltas: { warm: 1 } },
    { label: "My skin barely changes" },
  ],
};

const Q_TEMP_HAIR_SUN: Question = {
  id: "hair-sun",
  prompt:
    "Has anyone ever pointed out that your hair looks reddish or golden in strong sunlight, even though it looks plain black/brown indoors?",
  visual: "hair",
  options: [
    { label: "Yes, all the time", deltas: { warm: 2 } },
    { label: "No, it just looks the same dark shade always", deltas: { cool: 2 } },
    { label: "Never noticed" },
  ],
};

const Q_TEMP_EYE: Question = {
  id: "eye-color",
  prompt:
    "Think about your eye color without checking a mirror right now — would you describe it as having any warm golden-brown flecks, or is it a flatter, plain brown/black/blue-gray?",
  options: [
    { label: "Yeah, there's some gold or warm brown in there", deltas: { warm: 2 } },
    { label: "No, it's pretty flat/plain, no warm tones", deltas: { cool: 2 } },
    { label: "Not sure, never really looked closely" },
  ],
};

const Q_DEPTH_CONTRAST: Question = {
  id: "hair-skin-contrast",
  prompt: "How different are your hair color and skin color from each other?",
  options: [
    { label: "Pretty different — like dark hair with noticeably lighter skin (or the opposite)", deltas: { dark: 2 } },
    { label: "Somewhere in between", deltas: { light: 1, dark: 1 } },
    { label: "Pretty similar, not much difference", deltas: { light: 2 } },
  ],
};

const Q_DEPTH_GRAY: Question = {
  id: "gray-hair",
  prompt:
    "If your hair suddenly went fully gray tomorrow, do you think it'd look jarring on you, or actually kind of natural?",
  options: [
    { label: "Jarring, my coloring is deep and gray would clash", deltas: { dark: 2 } },
    { label: "Pretty natural, I've already got lighter/softer coloring", deltas: { light: 2 } },
    { label: "Not sure" },
  ],
};

const Q_DEPTH_HAIR: Question = {
  id: "natural-hair",
  prompt: "What's your natural hair color, roughly?",
  visual: "hair",
  options: [
    { label: "Black or really dark brown", deltas: { dark: 2 } },
    { label: "Light brown, honey, or blonde-ish", deltas: { light: 1 } },
    { label: "Regular medium brown", deltas: { light: 1, dark: 1 } },
  ],
};

const Q_CHROMA_BOLD: Question = {
  id: "bold-color",
  prompt: "When you wear a really bold color — bright red, royal blue, emerald green — what happens?",
  options: [
    { label: "It actually lights up my whole face, people notice", deltas: { bright: 2 }, swatches: ["#e63946", "#1d4ed8", "#059669"] },
    { label: "It's too much, kind of overwhelms me", deltas: { muted: 2 }, swatches: ["#e63946", "#1d4ed8", "#059669"] },
    { label: "Depends on the exact color" },
  ],
};

const Q_CHROMA_BOLDVSMUTED: Question = {
  id: "bold-vs-muted",
  prompt:
    "Be honest — do bold, punchy colors actually suit you, or do soft, muted ones suit you more, regardless of what you personally like looking at?",
  options: [
    { label: "Bold colors genuinely suit me", deltas: { bright: 2 }, swatches: ["#ff2d95", "#ff6b1a", "#00b4ff"] },
    { label: "Soft, muted colors genuinely suit me", deltas: { muted: 2 }, swatches: ["#a3b18a", "#d8a7a0", "#d6c8a8"] },
    { label: "Bit of both" },
  ],
};

const Q_CHROMA_EYE_HAIR: Question = {
  id: "eye-hair-contrast",
  prompt: "Is there a big contrast between your hair color and eye color — like really dark hair but light/bright eyes?",
  options: [
    { label: "Yes, pretty noticeable", deltas: { bright: 1 } },
    { label: "Not really, they're similar shades", deltas: { muted: 1 } },
  ],
};

const Q_CHROMA_BW: Question = {
  id: "black-white",
  prompt: "Do you look good in plain black and white worn together, or does it feel a bit harsh on you?",
  visual: "bw",
  options: [
    { label: "I can actually pull it off well", deltas: { bright: 2 } },
    { label: "Feels a bit harsh or draining", deltas: { muted: 2 } },
    { label: "Never really tried it" },
  ],
};

const Q_TEMP_TIRED: Question = {
  id: "tired-skin",
  prompt: "When you're sick or exhausted, does your skin look more yellow-ish/sickly, or more gray/blue-ish?",
  options: [
    { label: "Yellow-ish", deltas: { warm: 1 } },
    { label: "Gray/blue-ish", deltas: { cool: 1 } },
  ],
};

const Q_CROSS_BEST: Question = {
  id: "best-look",
  prompt: "Which of these feels most 'you' when you're dressed at your best?",
  options: [
    { label: "Deep, rich colors with a lot of contrast — dramatic", deltas: { dark: 1, bright: 1 }, swatches: ["#0b0f19", "#7f1d1d", "#065f46"] },
    { label: "Soft pastels, gentle and low-key", deltas: { light: 1, muted: 1 }, swatches: ["#f3d9e0", "#dfe7f2", "#e6e2d1"] },
    { label: "Warm, earthy tones — grounded and cozy", deltas: { warm: 1, muted: 1 }, swatches: ["#a0522d", "#8b6f3a", "#c98a5a"] },
    { label: "Crisp, clean, vivid colors", deltas: { bright: 1, light: 1 }, swatches: ["#ffffff", "#00b4ff", "#ff2d95"] },
  ],
};

// Women Q1 (makeup)
const Q_WOMEN_MAKEUP: Question = {
  id: "makeup-shift",
  prompt:
    "Ever notice your foundation or lipstick looking a bit orange, or a bit gray/ashy, by the end of the day?",
  options: [
    { label: "Yeah, it goes a little orange", deltas: { warm: 2 } },
    { label: "Yeah, it goes gray or dull", deltas: { cool: 2 } },
    { label: "Not really, stays the same", deltas: { warm: 1, cool: 1 } },
    { label: "I don't wear makeup / never noticed", skip: true },
  ],
};

// Men Q1 (sun)
const Q_MEN_SUN: Question = {
  id: "sun-shift",
  prompt: "After a day out in the sun (no sunscreen, or a tinted sunscreen), what happens to your skin?",
  options: [
    { label: "Looks a bit more golden/orange by evening", deltas: { warm: 2 } },
    { label: "Looks a bit gray or dull, doesn't really warm up", deltas: { cool: 2 } },
    { label: "Doesn't change much", deltas: { warm: 1, cool: 1 } },
    { label: "Never paid attention", skip: true },
  ],
};

// Men Q15 (facial hair)
const Q_MEN_BEARD: Question = {
  id: "facial-hair",
  prompt:
    "If you have facial hair, does it ever look reddish or golden in bright light, even though it looks plain brown/black indoors?",
  options: [
    { label: "Yeah, definitely", deltas: { warm: 2 } },
    { label: "No, stays the same flat shade", deltas: { cool: 2 } },
    { label: "No facial hair / can't tell", skip: true },
  ],
};

const SHARED_MIDDLE: Question[] = [
  Q_TEMP_JEWELRY,
  Q_TEMP_WINTER,
  Q_TEMP_HAIR_SUN,
  Q_TEMP_EYE,
  Q_DEPTH_CONTRAST,
  Q_DEPTH_GRAY,
  Q_DEPTH_HAIR,
  Q_CHROMA_BOLD,
  Q_CHROMA_BOLDVSMUTED,
  Q_CHROMA_EYE_HAIR,
  Q_CHROMA_BW,
  Q_TEMP_TIRED,
  Q_CROSS_BEST,
];

export const WOMEN_QUESTIONS: Question[] = [Q_WOMEN_MAKEUP, ...SHARED_MIDDLE];
export const MEN_QUESTIONS: Question[] = [Q_MEN_SUN, ...SHARED_MIDDLE, Q_MEN_BEARD];
