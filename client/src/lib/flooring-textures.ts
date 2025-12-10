import type { FlooringTexture } from "@shared/schema";

// Generate procedural wood texture patterns as CSS gradients
// These create realistic wood grain effects without external images
export const flooringTextures: FlooringTexture[] = [
  // Oak Light
  {
    id: "oak-light-1",
    name: "Natural Oak",
    category: "oak-light",
    previewUrl: "",
    textureUrl: "",
  },
  {
    id: "oak-light-2", 
    name: "Blonde Oak",
    category: "oak-light",
    previewUrl: "",
    textureUrl: "",
  },
  // Oak Natural
  {
    id: "oak-natural-1",
    name: "Classic Oak",
    category: "oak-natural",
    previewUrl: "",
    textureUrl: "",
  },
  {
    id: "oak-natural-2",
    name: "Honey Oak",
    category: "oak-natural",
    previewUrl: "",
    textureUrl: "",
  },
  // Oak Dark
  {
    id: "oak-dark-1",
    name: "Espresso Oak",
    category: "oak-dark",
    previewUrl: "",
    textureUrl: "",
  },
  {
    id: "oak-dark-2",
    name: "Charcoal Oak",
    category: "oak-dark",
    previewUrl: "",
    textureUrl: "",
  },
  // Maple
  {
    id: "maple-1",
    name: "Natural Maple",
    category: "maple",
    previewUrl: "",
    textureUrl: "",
  },
  {
    id: "maple-2",
    name: "Amber Maple",
    category: "maple",
    previewUrl: "",
    textureUrl: "",
  },
  // Hickory
  {
    id: "hickory-1",
    name: "Rustic Hickory",
    category: "hickory",
    previewUrl: "",
    textureUrl: "",
  },
  {
    id: "hickory-2",
    name: "Natural Hickory",
    category: "hickory",
    previewUrl: "",
    textureUrl: "",
  },
  // Walnut
  {
    id: "walnut-1",
    name: "American Walnut",
    category: "walnut",
    previewUrl: "",
    textureUrl: "",
  },
  {
    id: "walnut-2",
    name: "Black Walnut",
    category: "walnut",
    previewUrl: "",
    textureUrl: "",
  },
  // Gray
  {
    id: "gray-1",
    name: "Driftwood Gray",
    category: "gray",
    previewUrl: "",
    textureUrl: "",
  },
  {
    id: "gray-2",
    name: "Weathered Gray",
    category: "gray",
    previewUrl: "",
    textureUrl: "",
  },
  // Whitewashed
  {
    id: "whitewashed-1",
    name: "Nordic White",
    category: "whitewashed",
    previewUrl: "",
    textureUrl: "",
  },
  {
    id: "whitewashed-2",
    name: "Coastal White",
    category: "whitewashed",
    previewUrl: "",
    textureUrl: "",
  },
];

// Wood color palettes for CSS gradients
export const woodColors: Record<string, { base: string; grain: string; highlight: string }> = {
  "oak-light-1": { base: "#E8D4B8", grain: "#D4C4A8", highlight: "#F5EBD7" },
  "oak-light-2": { base: "#F0E0C8", grain: "#E0D0B8", highlight: "#FFF8E8" },
  "oak-natural-1": { base: "#C4A67C", grain: "#B09068", highlight: "#D8BA90" },
  "oak-natural-2": { base: "#D4B088", grain: "#C09C70", highlight: "#E8C4A0" },
  "oak-dark-1": { base: "#5C4033", grain: "#4A3428", highlight: "#705040" },
  "oak-dark-2": { base: "#3A2A1E", grain: "#2E2218", highlight: "#4E3A2A" },
  "maple-1": { base: "#E8D0B0", grain: "#D8C0A0", highlight: "#F8E8D0" },
  "maple-2": { base: "#D8B88C", grain: "#C8A878", highlight: "#E8CCA0" },
  "hickory-1": { base: "#9C7A56", grain: "#8A6A48", highlight: "#B08A66" },
  "hickory-2": { base: "#B89870", grain: "#A48860", highlight: "#CCAC84" },
  "walnut-1": { base: "#5D4037", grain: "#4E342E", highlight: "#6D504A" },
  "walnut-2": { base: "#3E2723", grain: "#2E1E18", highlight: "#4E3733" },
  "gray-1": { base: "#9E9E9E", grain: "#8A8A8A", highlight: "#B0B0B0" },
  "gray-2": { base: "#757575", grain: "#616161", highlight: "#888888" },
  "whitewashed-1": { base: "#F5F5F0", grain: "#E8E8E0", highlight: "#FFFFFF" },
  "whitewashed-2": { base: "#EBE8E0", grain: "#DED8D0", highlight: "#F8F5F0" },
};

export function getTextureById(id: string): FlooringTexture | undefined {
  return flooringTextures.find(t => t.id === id);
}

export function getTexturesByCategory(category: string): FlooringTexture[] {
  return flooringTextures.filter(t => t.category === category);
}

export const categoryLabels: Record<string, string> = {
  "oak-light": "Oak Light",
  "oak-natural": "Oak Natural",
  "oak-dark": "Oak Dark",
  "maple": "Maple",
  "hickory": "Hickory",
  "walnut": "Walnut",
  "gray": "Gray",
  "whitewashed": "Whitewashed",
};
