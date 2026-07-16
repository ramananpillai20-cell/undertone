export type SeasonReport = {
  name: string;
  subtitle: string;
  teaser: string;
  palette: { name: string; hex: string }[];
  bestNeutral: string;
  statement: string;
  metal: string;
  avoid: string;
  styling: string;
};

export const SEASONS: Record<string, SeasonReport> = {
  "Bright Spring": {
    name: "Bright Spring",
    subtitle: "Warm, Clear, Alive",
    teaser: "Clear, vivid, and full of warmth — you were never meant to blend in.",
    palette: [
      { name: "Coral", hex: "#FF6F61" },
      { name: "Warm turquoise", hex: "#2EC4B6" },
      { name: "Bright golden yellow", hex: "#F4C430" },
      { name: "Grass green", hex: "#5FA346" },
      { name: "Clear warm pink", hex: "#F17CA0" },
    ],
    bestNeutral: "Warm ivory or camel",
    statement: "Coral or bright turquoise",
    metal: "Bright yellow gold",
    avoid: "Dusty muted colors like sage or mauve — they'll make you look tired",
    styling:
      "You come alive in clear, vivid colors. A coral kurta or a turquoise saree with gold jewelry is your power look — don't hold back on brightness.",
  },
  "True Spring": {
    name: "True Spring",
    subtitle: "Sunlit and Warm",
    teaser: "Sunlit and warm — your best colors glow, they don't hide.",
    palette: [
      { name: "Golden amber", hex: "#D9822B" },
      { name: "Clear green", hex: "#6BBF59" },
      { name: "Warm coral-red", hex: "#E24A33" },
      { name: "Honey brown", hex: "#B07D3B" },
      { name: "Light warm turquoise", hex: "#57C4B0" },
    ],
    bestNeutral: "Warm beige or golden brown",
    statement: "Golden amber or warm coral",
    metal: "High-shine yellow gold",
    avoid: "Icy pastels or anything with a blue-gray undertone",
    styling:
      "Warm, sunlit colors are your best friend. Think mustard, warm rust, and golden tones — anything that looks like it's glowing.",
  },
  "Light Spring": {
    name: "Light Spring",
    subtitle: "Soft and Warm",
    teaser: "Soft and warm — delicate colors were always your strength, not your limitation.",
    palette: [
      { name: "Soft peach", hex: "#FBC7A4" },
      { name: "Light golden yellow", hex: "#F6E27A" },
      { name: "Pale warm green", hex: "#CDE4A5" },
      { name: "Light coral", hex: "#F8A48B" },
      { name: "Cream", hex: "#F4E9D0" },
    ],
    bestNeutral: "Cream or light camel",
    statement: "Soft coral or peach",
    metal: "Light gold, rose gold",
    avoid: "Anything too dark or too intense — black and deep jewel tones overpower you",
    styling:
      "You suit delicate, warm pastels far more than bold or dark colors. Light and soft is your natural register — think a peach kurta over a bold red one.",
  },
  "Light Summer": {
    name: "Light Summer",
    subtitle: "Cool and Gentle",
    teaser: "Cool and gentle — you shine in softness, not intensity.",
    palette: [
      { name: "Powder blue", hex: "#B4D0E7" },
      { name: "Soft lavender", hex: "#C9B7DA" },
      { name: "Light rose", hex: "#EEC1CB" },
      { name: "Pale cool green", hex: "#BDD8C2" },
      { name: "Dove gray", hex: "#C8CBD0" },
    ],
    bestNeutral: "Soft gray or dusty white",
    statement: "Soft lavender or powder blue",
    metal: "Brushed silver or platinum",
    avoid: "Warm, saturated colors like mustard or rust — they'll wash you out",
    styling:
      "Cool, soft colors flatter you the most. Pastel blues and soft rose tones will always look more 'you' than warm or bold shades.",
  },
  "True Summer": {
    name: "True Summer",
    subtitle: "Cool, Soft, Blended",
    teaser: "Cool, soft, blended — your calm is your signature.",
    palette: [
      { name: "Soft navy", hex: "#3E4B6E" },
      { name: "Dusty rose", hex: "#C68A94" },
      { name: "Cool gray-green", hex: "#8BA69B" },
      { name: "Cool raspberry", hex: "#B24B6B" },
      { name: "Powder blue", hex: "#A8C0D6" },
    ],
    bestNeutral: "Soft gray or navy",
    statement: "Dusty rose or cool raspberry",
    metal: "Brushed silver",
    avoid: "Golden yellows and warm oranges — they'll clash against your undertone",
    styling:
      "You're built for soft, cool, blended tones. Nothing too sharp, nothing too warm — think a dusty blue saree over a bright orange one.",
  },
  "Soft Summer": {
    name: "Soft Summer",
    subtitle: "Muted and Cool",
    teaser: "Muted and cool — your quiet elegance has a name now.",
    palette: [
      { name: "Mauve", hex: "#B197A6" },
      { name: "Sage green", hex: "#9AAE8B" },
      { name: "Soft slate blue", hex: "#7C8CA1" },
      { name: "Dusty lilac", hex: "#B7A6C4" },
      { name: "Muted rose", hex: "#C99AA0" },
    ],
    bestNeutral: "Taupe or soft gray",
    statement: "Mauve or dusty lilac",
    metal: "Matte pewter or brushed silver",
    avoid: "Neon or highly saturated brights — they'll overpower your naturally soft coloring",
    styling:
      "Muted, blended colors are your sweet spot. Think dusty rose and sage rather than hot pink and emerald.",
  },
  "Soft Autumn": {
    name: "Soft Autumn",
    subtitle: "Warm, Earthy, Quiet",
    teaser: "Warm, earthy, and quietly rich — your best colors have never really been on your radar.",
    palette: [
      { name: "Camel", hex: "#B48A5C" },
      { name: "Moss green", hex: "#7A8B4C" },
      { name: "Terracotta", hex: "#C5715A" },
      { name: "Soft mustard", hex: "#C9A24B" },
      { name: "Warm taupe", hex: "#A08A72" },
    ],
    bestNeutral: "Camel or warm taupe",
    statement: "Terracotta or moss green",
    metal: "Antique gold or rose gold",
    avoid: "Icy or stark cool colors like pure white or cobalt blue",
    styling:
      "Warm, earthy, and soft is your combination. A camel kurta with terracotta accents will look effortlessly put-together on you.",
  },
  "True Autumn": {
    name: "True Autumn",
    subtitle: "Rich and Warm",
    teaser: "Rich and warm — you were built for depth, not pastels.",
    palette: [
      { name: "Rust", hex: "#B4472B" },
      { name: "Olive", hex: "#6B7A2A" },
      { name: "Warm mustard", hex: "#C99A2E" },
      { name: "Chocolate brown", hex: "#5C3A1E" },
      { name: "Burnt orange", hex: "#CC5B1A" },
    ],
    bestNeutral: "Chocolate brown or camel",
    statement: "Rust or burnt orange",
    metal: "Bronze or antique gold",
    avoid: "Cool pastels and icy tones — they'll fight against your natural warmth",
    styling:
      "Rich, warm, earthy colors are made for you. Think rust, olive, and warm brown — colors that feel like autumn leaves.",
  },
  "Deep Autumn": {
    name: "Deep Autumn",
    subtitle: "Deep and Warm",
    teaser: "Deep and warm — you can handle richness most people can't.",
    palette: [
      { name: "Deep rust", hex: "#8A2E1A" },
      { name: "Chocolate", hex: "#3E2415" },
      { name: "Dark olive", hex: "#4A5228" },
      { name: "Burnt sienna", hex: "#994422" },
      { name: "Deep mustard", hex: "#8A6A1E" },
    ],
    bestNeutral: "Deep chocolate brown or espresso",
    statement: "Deep rust or burnt sienna",
    metal: "Warm yellow gold or brass",
    avoid: "Pale pastels — they'll wash out your naturally deep coloring",
    styling:
      "You can handle real depth and richness. Don't shy away from dark, warm colors — a deep rust saree or chocolate-brown kurta will suit you far better than something pale.",
  },
  "Deep Winter": {
    name: "Deep Winter",
    subtitle: "Bold and Cool",
    teaser: "Bold and cool — your natural intensity has always needed the right colors to match it.",
    palette: [
      { name: "True black", hex: "#0A0A0A" },
      { name: "Deep emerald", hex: "#0E5B3F" },
      { name: "Burgundy", hex: "#5C1E2E" },
      { name: "Cobalt blue", hex: "#0B3A8A" },
      { name: "Icy white", hex: "#F2F5F7" },
    ],
    bestNeutral: "True black or charcoal",
    statement: "Deep emerald or burgundy",
    metal: "Silver or platinum",
    avoid: "Soft muted pastels and warm earthy tones — they'll flatten your natural contrast",
    styling:
      "Bold and deep is your zone. Black paired with a jewel tone like emerald or burgundy will look sharp and intentional on you.",
  },
  "True Winter": {
    name: "True Winter",
    subtitle: "Clear and Cool",
    teaser: "Clear and cool — sharp, defined, unmistakable.",
    palette: [
      { name: "True red", hex: "#D0021B" },
      { name: "Sapphire blue", hex: "#0F52BA" },
      { name: "Emerald green", hex: "#009B77" },
      { name: "Pure white", hex: "#FFFFFF" },
      { name: "Black", hex: "#000000" },
    ],
    bestNeutral: "Black or pure white",
    statement: "True red or sapphire",
    metal: "High-shine silver or platinum",
    avoid: "Warm, muted, or earthy colors like mustard or camel",
    styling:
      "Clear, cool, high-contrast colors are your best look. A true red or sapphire blue outfit next to black will look striking, not overwhelming.",
  },
  "Bright Winter": {
    name: "Bright Winter",
    subtitle: "Vivid and Cool",
    teaser: "Vivid and cool — you were made for the boldest colors in the room.",
    palette: [
      { name: "Fuchsia", hex: "#D6006A" },
      { name: "Icy blue", hex: "#A9D6F5" },
      { name: "Emerald", hex: "#008F5B" },
      { name: "Bright white", hex: "#FFFFFF" },
      { name: "Jet black", hex: "#0A0A0A" },
    ],
    bestNeutral: "Jet black or bright white",
    statement: "Fuchsia or emerald",
    metal: "Bright white gold or silver",
    avoid: "Muted, dusty, or warm-toned colors — they'll make you look flat",
    styling:
      "You can wear the boldest, clearest colors in the whole palette without them overwhelming you. Fuchsia, emerald, and icy blue are made for you.",
  },
};

export function traitExplanation(dominant: string, secondary: string): string {
  const nice: Record<string, string> = {
    warm: "warm undertone",
    cool: "cool undertone",
    light: "lighter overall coloring",
    dark: "deeper overall coloring",
    bright: "high natural contrast",
    muted: "softer, blended coloring",
  };
  return `Your ${nice[dominant] ?? dominant} sits alongside a strong ${nice[secondary] ?? secondary}, and that combination is what places you in this season. It's less about a single feature and more about how your undertone, depth, and contrast read together.`;
}
