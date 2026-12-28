// The free part of each result. This ships to every visitor, so keep paid
// content out of it: the full report lives in seasons.server.ts.
export type SeasonTeaser = {
  teaser: string;
  freeColors: { name: string; hex: string }[];
};

export const TEASERS: Record<string, SeasonTeaser> = {
  "Bright Spring": {
    teaser: "Clear, vivid, and full of warmth — you were never meant to blend in.",
    freeColors: [
      {
        name: "Coral",
        hex: "#FF6F61",
      },
      {
        name: "Warm turquoise",
        hex: "#2EC4B6",
      },
    ],
  },
  "True Spring": {
    teaser: "Sunlit and warm — your best colors glow, they don't hide.",
    freeColors: [
      {
        name: "Golden amber",
        hex: "#D9822B",
      },
      {
        name: "Clear green",
        hex: "#6BBF59",
      },
    ],
  },
  "Light Spring": {
    teaser: "Soft and warm — delicate colors were always your strength, not your limitation.",
    freeColors: [
      {
        name: "Soft peach",
        hex: "#FBC7A4",
      },
      {
        name: "Light golden yellow",
        hex: "#F6E27A",
      },
    ],
  },
  "Light Summer": {
    teaser: "Cool and gentle — you shine in softness, not intensity.",
    freeColors: [
      {
        name: "Powder blue",
        hex: "#B4D0E7",
      },
      {
        name: "Soft lavender",
        hex: "#C9B7DA",
      },
    ],
  },
  "True Summer": {
    teaser: "Cool, soft, blended — your calm is your signature.",
    freeColors: [
      {
        name: "Soft navy",
        hex: "#3E4B6E",
      },
      {
        name: "Dusty rose",
        hex: "#C68A94",
      },
    ],
  },
  "Soft Summer": {
    teaser: "Muted and cool — your quiet elegance has a name now.",
    freeColors: [
      {
        name: "Mauve",
        hex: "#B197A6",
      },
      {
        name: "Sage green",
        hex: "#9AAE8B",
      },
    ],
  },
  "Soft Autumn": {
    teaser:
      "Warm, earthy, and quietly rich — your best colors have never really been on your radar.",
    freeColors: [
      {
        name: "Camel",
        hex: "#B48A5C",
      },
      {
        name: "Moss green",
        hex: "#7A8B4C",
      },
    ],
  },
  "True Autumn": {
    teaser: "Rich and warm — you were built for depth, not pastels.",
    freeColors: [
      {
        name: "Rust",
        hex: "#B4472B",
      },
      {
        name: "Olive",
        hex: "#6B7A2A",
      },
    ],
  },
  "Deep Autumn": {
    teaser: "Deep and warm — you can handle richness most people can't.",
    freeColors: [
      {
        name: "Deep rust",
        hex: "#8A2E1A",
      },
      {
        name: "Chocolate",
        hex: "#3E2415",
      },
    ],
  },
  "Deep Winter": {
    teaser:
      "Bold and cool — your natural intensity has always needed the right colors to match it.",
    freeColors: [
      {
        name: "True black",
        hex: "#0A0A0A",
      },
      {
        name: "Deep emerald",
        hex: "#0E5B3F",
      },
    ],
  },
  "True Winter": {
    teaser: "Clear and cool — sharp, defined, unmistakable.",
    freeColors: [
      {
        name: "True red",
        hex: "#D0021B",
      },
      {
        name: "Sapphire blue",
        hex: "#0F52BA",
      },
    ],
  },
  "Bright Winter": {
    teaser: "Vivid and cool — you were made for the boldest colors in the room.",
    freeColors: [
      {
        name: "Fuchsia",
        hex: "#D6006A",
      },
      {
        name: "Icy blue",
        hex: "#A9D6F5",
      },
    ],
  },
};
