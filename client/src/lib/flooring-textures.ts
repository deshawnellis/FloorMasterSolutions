import type { FlooringTexture, FlooringType, WoodSubType } from "@shared/schema";

export const flooringTextures: FlooringTexture[] = [
  // ========== WOOD - PREFINISHED ==========
  {
    id: "prefinished-oak-natural",
    name: "Natural Oak",
    type: "wood",
    subType: "prefinished",
    category: "prefinished-oak",
    previewUrl: "",
    textureUrl: "",
    description: "Classic natural oak with a warm, honey tone",
  },
  {
    id: "prefinished-oak-light",
    name: "Light Oak",
    type: "wood",
    subType: "prefinished",
    category: "prefinished-oak",
    previewUrl: "",
    textureUrl: "",
    description: "Bright, airy oak for modern spaces",
  },
  {
    id: "prefinished-oak-dark",
    name: "Espresso Oak",
    type: "wood",
    subType: "prefinished",
    category: "prefinished-oak",
    previewUrl: "",
    textureUrl: "",
    description: "Rich, dark oak with deep chocolate tones",
  },
  {
    id: "prefinished-maple-1",
    name: "Natural Maple",
    type: "wood",
    subType: "prefinished",
    category: "prefinished-maple",
    previewUrl: "",
    textureUrl: "",
    description: "Light, creamy maple with subtle grain",
  },
  {
    id: "prefinished-maple-2",
    name: "Amber Maple",
    type: "wood",
    subType: "prefinished",
    category: "prefinished-maple",
    previewUrl: "",
    textureUrl: "",
    description: "Warm amber tones for a cozy feel",
  },
  {
    id: "prefinished-walnut-1",
    name: "American Walnut",
    type: "wood",
    subType: "prefinished",
    category: "prefinished-walnut",
    previewUrl: "",
    textureUrl: "",
    description: "Classic rich brown with elegant grain",
  },
  {
    id: "prefinished-hickory-1",
    name: "Rustic Hickory",
    type: "wood",
    subType: "prefinished",
    category: "prefinished-hickory",
    previewUrl: "",
    textureUrl: "",
    description: "Character-rich hickory with natural variation",
  },

  // ========== WOOD - UNFINISHED ==========
  {
    id: "unfinished-oak-1",
    name: "Red Oak Unfinished",
    type: "wood",
    subType: "unfinished",
    category: "unfinished-oak",
    previewUrl: "",
    textureUrl: "",
    description: "Ready to customize with your choice of stain",
  },
  {
    id: "unfinished-oak-2",
    name: "White Oak Unfinished",
    type: "wood",
    subType: "unfinished",
    category: "unfinished-oak",
    previewUrl: "",
    textureUrl: "",
    description: "Premium white oak for a seamless finish",
  },
  {
    id: "unfinished-maple-1",
    name: "Hard Maple Unfinished",
    type: "wood",
    subType: "unfinished",
    category: "unfinished-maple",
    previewUrl: "",
    textureUrl: "",
    description: "Dense maple ready for custom finishing",
  },
  {
    id: "unfinished-walnut-1",
    name: "Black Walnut Unfinished",
    type: "wood",
    subType: "unfinished",
    category: "unfinished-walnut",
    previewUrl: "",
    textureUrl: "",
    description: "Luxury walnut awaiting your personal touch",
  },

  // ========== WOOD - ENGINEERED ==========
  {
    id: "engineered-oak-1",
    name: "Engineered White Oak",
    type: "wood",
    subType: "engineered",
    category: "engineered-oak",
    previewUrl: "",
    textureUrl: "",
    description: "Stable construction ideal for any room",
  },
  {
    id: "engineered-oak-2",
    name: "Engineered French Oak",
    type: "wood",
    subType: "engineered",
    category: "engineered-oak",
    previewUrl: "",
    textureUrl: "",
    description: "European style with excellent durability",
  },
  {
    id: "engineered-walnut-1",
    name: "Engineered Walnut",
    type: "wood",
    subType: "engineered",
    category: "engineered-walnut",
    previewUrl: "",
    textureUrl: "",
    description: "Rich walnut veneer on stable plywood core",
  },
  {
    id: "engineered-hickory-1",
    name: "Engineered Hickory",
    type: "wood",
    subType: "engineered",
    category: "engineered-hickory",
    previewUrl: "",
    textureUrl: "",
    description: "Durable hickory for high-traffic areas",
  },

  // ========== WOOD - LVP ==========
  {
    id: "lvp-oak-natural",
    name: "LVP Natural Oak",
    type: "wood",
    subType: "lvp",
    category: "lvp-oak",
    previewUrl: "",
    textureUrl: "",
    description: "Waterproof vinyl with realistic oak look",
  },
  {
    id: "lvp-oak-light",
    name: "LVP Scandinavian Oak",
    type: "wood",
    subType: "lvp",
    category: "lvp-oak",
    previewUrl: "",
    textureUrl: "",
    description: "Light, modern vinyl for contemporary spaces",
  },
  {
    id: "lvp-gray-1",
    name: "LVP Driftwood Gray",
    type: "wood",
    subType: "lvp",
    category: "lvp-gray",
    previewUrl: "",
    textureUrl: "",
    description: "Trendy gray tones with wood texture",
  },
  {
    id: "lvp-gray-2",
    name: "LVP Weathered Gray",
    type: "wood",
    subType: "lvp",
    category: "lvp-gray",
    previewUrl: "",
    textureUrl: "",
    description: "Reclaimed wood appearance in durable vinyl",
  },
  {
    id: "lvp-walnut-1",
    name: "LVP Dark Walnut",
    type: "wood",
    subType: "lvp",
    category: "lvp-walnut",
    previewUrl: "",
    textureUrl: "",
    description: "Elegant walnut pattern in scratch-resistant vinyl",
  },

  // ========== TILE TEXTURES ==========
  {
    id: "ceramic-white",
    name: "White Ceramic",
    type: "tile",
    category: "ceramic",
    previewUrl: "",
    textureUrl: "",
    description: "Clean, classic white ceramic tile",
  },
  {
    id: "ceramic-gray",
    name: "Gray Ceramic",
    type: "tile",
    category: "ceramic",
    previewUrl: "",
    textureUrl: "",
    description: "Modern gray ceramic for any space",
  },
  {
    id: "ceramic-beige",
    name: "Beige Ceramic",
    type: "tile",
    category: "ceramic",
    previewUrl: "",
    textureUrl: "",
    description: "Warm neutral ceramic tile",
  },
  {
    id: "porcelain-polished",
    name: "Polished Porcelain",
    type: "tile",
    category: "porcelain",
    previewUrl: "",
    textureUrl: "",
    description: "High-shine porcelain with elegant finish",
  },
  {
    id: "porcelain-matte",
    name: "Matte Porcelain",
    type: "tile",
    category: "porcelain",
    previewUrl: "",
    textureUrl: "",
    description: "Sophisticated matte finish porcelain",
  },
  {
    id: "marble-carrara",
    name: "Carrara Marble",
    type: "tile",
    category: "marble",
    previewUrl: "",
    textureUrl: "",
    description: "Classic Italian marble with gray veining",
  },
  {
    id: "marble-calacatta",
    name: "Calacatta Marble",
    type: "tile",
    category: "marble",
    previewUrl: "",
    textureUrl: "",
    description: "Premium marble with bold veining",
  },
  {
    id: "marble-black",
    name: "Black Marble",
    type: "tile",
    category: "marble",
    previewUrl: "",
    textureUrl: "",
    description: "Dramatic black marble for luxury spaces",
  },
  {
    id: "slate-natural",
    name: "Natural Slate",
    type: "tile",
    category: "slate",
    previewUrl: "",
    textureUrl: "",
    description: "Textured slate with natural color variation",
  },
  {
    id: "slate-dark",
    name: "Dark Slate",
    type: "tile",
    category: "slate",
    previewUrl: "",
    textureUrl: "",
    description: "Deep charcoal slate for modern design",
  },
  {
    id: "terracotta-classic",
    name: "Classic Terracotta",
    type: "tile",
    category: "terracotta",
    previewUrl: "",
    textureUrl: "",
    description: "Traditional warm terracotta clay tile",
  },
  {
    id: "terracotta-rustic",
    name: "Rustic Terracotta",
    type: "tile",
    category: "terracotta",
    previewUrl: "",
    textureUrl: "",
    description: "Aged terracotta with character",
  },

  // ========== CARPET TEXTURES ==========
  {
    id: "plush-cream",
    name: "Cream Plush",
    type: "carpet",
    category: "plush",
    previewUrl: "",
    textureUrl: "",
    description: "Soft, luxurious cream carpet",
  },
  {
    id: "plush-gray",
    name: "Gray Plush",
    type: "carpet",
    category: "plush",
    previewUrl: "",
    textureUrl: "",
    description: "Modern gray with plush comfort",
  },
  {
    id: "plush-navy",
    name: "Navy Plush",
    type: "carpet",
    category: "plush",
    previewUrl: "",
    textureUrl: "",
    description: "Rich navy blue for elegant rooms",
  },
  {
    id: "berber-oatmeal",
    name: "Oatmeal Berber",
    type: "carpet",
    category: "berber",
    previewUrl: "",
    textureUrl: "",
    description: "Durable loop pile in warm neutral",
  },
  {
    id: "berber-taupe",
    name: "Taupe Berber",
    type: "carpet",
    category: "berber",
    previewUrl: "",
    textureUrl: "",
    description: "Classic berber for high-traffic areas",
  },
  {
    id: "frieze-charcoal",
    name: "Charcoal Frieze",
    type: "carpet",
    category: "frieze",
    previewUrl: "",
    textureUrl: "",
    description: "Twisted pile hides footprints and wear",
  },
  {
    id: "frieze-sand",
    name: "Sand Frieze",
    type: "carpet",
    category: "frieze",
    previewUrl: "",
    textureUrl: "",
    description: "Light frieze for casual spaces",
  },
  {
    id: "pattern-diamond",
    name: "Diamond Pattern",
    type: "carpet",
    category: "pattern",
    previewUrl: "",
    textureUrl: "",
    description: "Geometric diamond design",
  },
  {
    id: "pattern-herringbone",
    name: "Herringbone Pattern",
    type: "carpet",
    category: "pattern",
    previewUrl: "",
    textureUrl: "",
    description: "Classic herringbone woven pattern",
  },
];

// Color palettes for rendering textures
export const textureColors: Record<string, { base: string; secondary: string; accent: string }> = {
  // Prefinished Wood
  "prefinished-oak-natural": { base: "#C4A67C", secondary: "#B09068", accent: "#D8BA90" },
  "prefinished-oak-light": { base: "#E8D4B8", secondary: "#D4C4A8", accent: "#F5EBD7" },
  "prefinished-oak-dark": { base: "#5C4033", secondary: "#4A3428", accent: "#705040" },
  "prefinished-maple-1": { base: "#E8D0B0", secondary: "#D8C0A0", accent: "#F8E8D0" },
  "prefinished-maple-2": { base: "#D8B88C", secondary: "#C8A878", accent: "#E8CCA0" },
  "prefinished-walnut-1": { base: "#5D4037", secondary: "#4E342E", accent: "#6D504A" },
  "prefinished-hickory-1": { base: "#9C7A56", secondary: "#8A6A48", accent: "#B08A66" },
  // Unfinished Wood
  "unfinished-oak-1": { base: "#D8C4A8", secondary: "#C8B498", accent: "#E8D4B8" },
  "unfinished-oak-2": { base: "#E0D0B8", secondary: "#D0C0A8", accent: "#F0E0C8" },
  "unfinished-maple-1": { base: "#F0E0C0", secondary: "#E0D0B0", accent: "#FFF0D0" },
  "unfinished-walnut-1": { base: "#6D5040", secondary: "#5D4030", accent: "#7D6050" },
  // Engineered Wood
  "engineered-oak-1": { base: "#C8B090", secondary: "#B8A080", accent: "#D8C0A0" },
  "engineered-oak-2": { base: "#B8A078", secondary: "#A89068", accent: "#C8B088" },
  "engineered-walnut-1": { base: "#5A4030", secondary: "#4A3020", accent: "#6A5040" },
  "engineered-hickory-1": { base: "#A08060", secondary: "#907050", accent: "#B09070" },
  // LVP
  "lvp-oak-natural": { base: "#C0A880", secondary: "#B09870", accent: "#D0B890" },
  "lvp-oak-light": { base: "#E8DCC8", secondary: "#D8CCB8", accent: "#F8ECD8" },
  "lvp-gray-1": { base: "#9E9E9E", secondary: "#8A8A8A", accent: "#B0B0B0" },
  "lvp-gray-2": { base: "#757575", secondary: "#616161", accent: "#888888" },
  "lvp-walnut-1": { base: "#4E3728", secondary: "#3E2718", accent: "#5E4738" },
  // Tile
  "ceramic-white": { base: "#F5F5F5", secondary: "#E8E8E8", accent: "#FFFFFF" },
  "ceramic-gray": { base: "#9E9E9E", secondary: "#8A8A8A", accent: "#B0B0B0" },
  "ceramic-beige": { base: "#E8DCC8", secondary: "#D8CCB8", accent: "#F0E8D8" },
  "porcelain-polished": { base: "#F8F8F8", secondary: "#ECECEC", accent: "#FFFFFF" },
  "porcelain-matte": { base: "#E0E0E0", secondary: "#D0D0D0", accent: "#EEEEEE" },
  "marble-carrara": { base: "#F5F5F5", secondary: "#D0D0D0", accent: "#FFFFFF" },
  "marble-calacatta": { base: "#FAFAFA", secondary: "#E8D8C8", accent: "#FFFFFF" },
  "marble-black": { base: "#2A2A2A", secondary: "#1A1A1A", accent: "#404040" },
  "slate-natural": { base: "#5A5A5A", secondary: "#4A4A4A", accent: "#6A6A6A" },
  "slate-dark": { base: "#3A3A3A", secondary: "#2A2A2A", accent: "#4A4A4A" },
  "terracotta-classic": { base: "#C45A3A", secondary: "#B04A2A", accent: "#D86A4A" },
  "terracotta-rustic": { base: "#A84020", secondary: "#903018", accent: "#C05030" },
  // Carpet
  "plush-cream": { base: "#F5F0E8", secondary: "#E8E0D8", accent: "#FFF8F0" },
  "plush-gray": { base: "#8A8A8A", secondary: "#7A7A7A", accent: "#9A9A9A" },
  "plush-navy": { base: "#1A3A5C", secondary: "#0A2A4C", accent: "#2A4A6C" },
  "berber-oatmeal": { base: "#D8D0C0", secondary: "#C8C0B0", accent: "#E8E0D0" },
  "berber-taupe": { base: "#A09080", secondary: "#908070", accent: "#B0A090" },
  "frieze-charcoal": { base: "#4A4A4A", secondary: "#3A3A3A", accent: "#5A5A5A" },
  "frieze-sand": { base: "#C8B8A0", secondary: "#B8A890", accent: "#D8C8B0" },
  "pattern-diamond": { base: "#E0D8C8", secondary: "#8A7A6A", accent: "#F0E8D8" },
  "pattern-herringbone": { base: "#B0A090", secondary: "#706050", accent: "#C0B0A0" },
};

export const woodColors = textureColors;

export function getTextureById(id: string): FlooringTexture | undefined {
  return flooringTextures.find(t => t.id === id);
}

export function getTexturesByCategory(category: string): FlooringTexture[] {
  return flooringTextures.filter(t => t.category === category);
}

export function getTexturesByType(type: FlooringType): FlooringTexture[] {
  return flooringTextures.filter(t => t.type === type);
}

export function getTexturesBySubType(subType: WoodSubType): FlooringTexture[] {
  return flooringTextures.filter(t => t.subType === subType);
}

export const categoryLabels: Record<string, string> = {
  // Wood - Prefinished
  "prefinished-oak": "Oak",
  "prefinished-maple": "Maple",
  "prefinished-walnut": "Walnut",
  "prefinished-hickory": "Hickory",
  // Wood - Unfinished
  "unfinished-oak": "Oak",
  "unfinished-maple": "Maple",
  "unfinished-walnut": "Walnut",
  // Wood - Engineered
  "engineered-oak": "Oak",
  "engineered-walnut": "Walnut",
  "engineered-hickory": "Hickory",
  // Wood - LVP
  "lvp-oak": "Oak Look",
  "lvp-gray": "Gray Tones",
  "lvp-walnut": "Walnut Look",
  // Tile
  "ceramic": "Ceramic",
  "porcelain": "Porcelain",
  "marble": "Marble",
  "slate": "Slate",
  "terracotta": "Terracotta",
  // Carpet
  "plush": "Plush",
  "berber": "Berber",
  "frieze": "Frieze",
  "pattern": "Pattern",
};

export const flooringTypeLabels: Record<FlooringType, string> = {
  wood: "Wood",
  tile: "Tile",
  carpet: "Carpet",
};

export const woodSubTypeLabels: Record<WoodSubType, string> = {
  prefinished: "Prefinished",
  unfinished: "Unfinished",
  engineered: "Engineered",
  lvp: "LVP",
};

export const categoriesByType: Record<FlooringType, string[]> = {
  wood: [], // Wood uses sub-types instead
  tile: ["ceramic", "porcelain", "marble", "slate", "terracotta"],
  carpet: ["plush", "berber", "frieze", "pattern"],
};

export const categoriesByWoodSubType: Record<WoodSubType, string[]> = {
  prefinished: ["prefinished-oak", "prefinished-maple", "prefinished-walnut", "prefinished-hickory"],
  unfinished: ["unfinished-oak", "unfinished-maple", "unfinished-walnut"],
  engineered: ["engineered-oak", "engineered-walnut", "engineered-hickory"],
  lvp: ["lvp-oak", "lvp-gray", "lvp-walnut"],
};
