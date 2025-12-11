import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, real, jsonb, timestamp, index } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Session storage table for Replit Auth
export const sessions = pgTable(
  "sessions",
  {
    sid: varchar("sid").primaryKey(),
    sess: jsonb("sess").notNull(),
    expire: timestamp("expire").notNull(),
  },
  (table) => [index("IDX_session_expire").on(table.expire)],
);

// User storage table for Replit Auth
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: varchar("email").unique(),
  firstName: varchar("first_name"),
  lastName: varchar("last_name"),
  profileImageUrl: varchar("profile_image_url"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export type UpsertUser = typeof users.$inferInsert;
export type User = typeof users.$inferSelect;

// Flooring types
export const flooringTypes = ["wood", "tile", "carpet"] as const;
export type FlooringType = typeof flooringTypes[number];

// Wood sub-types (as shown in Floor Master concept)
export const woodSubTypes = ["prefinished", "unfinished", "engineered", "lvp"] as const;
export type WoodSubType = typeof woodSubTypes[number];

// Tile sub-types
export const tileSubTypes = ["porcelain", "ceramic", "natural-stone", "glass", "mosaic", "lvt", "cement"] as const;
export type TileSubType = typeof tileSubTypes[number];

// Carpet sub-types (fiber types - most important choice for customers)
export const carpetSubTypes = ["nylon", "polyester", "olefin", "wool", "triexta"] as const;
export type CarpetSubType = typeof carpetSubTypes[number];

// Wood Species (16 types with categories)
export const woodSpecies = [
  "cork", "hickory", "maple", "walnut", "bamboo", "cherry", "pine",
  "brazilian-cherry", "red-oak", "white-oak", "parquet", "mahogany",
  "ash", "wenge", "bubinga", "teak"
] as const;
export type WoodSpecies = typeof woodSpecies[number];

export const woodSpeciesCategories = {
  cork: "Sustainable",
  hickory: "Hardwood",
  maple: "Hardwood",
  walnut: "Hardwood",
  bamboo: "Sustainable",
  cherry: "Hardwood",
  pine: "Softwood",
  "brazilian-cherry": "Exotic",
  "red-oak": "Hardwood",
  "white-oak": "Hardwood",
  parquet: "Patterned",
  mahogany: "Hardwood",
  ash: "Hardwood",
  wenge: "Exotic",
  bubinga: "Exotic",
  teak: "Hardwood",
} as const;

export const woodSpeciesDescriptions: Record<WoodSpecies, string> = {
  cork: "Cork is a sustainable material harvested from the bark of the cork oak tree. It is soft, lightweight, elastic, and naturally resistant to moisture, mold, and pests due to suberin. It provides excellent insulation and regrows every 9-12 years, making it highly eco-friendly.",
  hickory: "Hickory is one of the hardest domestic woods, extremely strong and durable with bold grain patterns and color variations. It resists wear and impact, making it ideal for high-traffic areas and homes with kids and pets.",
  maple: "Maple is durable with a smooth, fine grain and light color. Hard maple is used for flooring and furniture, while soft maple is easier to work with. It resists wear and takes stains well. Perfect for modern, clean looks.",
  walnut: "Walnut is a premium dark wood with rich brown tones and straight or occasionally wavy grain. It is strong, stable, and easy to work with. Often used for high-end flooring and furniture with a luxurious appearance.",
  bamboo: "Bamboo is a fast-growing, eco-friendly grass processed into durable flooring. Available in horizontal, vertical, and strand-woven patterns. It is moisture-resistant, modern-looking, and sustainable.",
  cherry: "Cherry flooring is known for its warm reddish-brown tone that deepens over time. It has a smooth, fine grain and is elegant. Softer than woods like oak or hickory, making it better for low-traffic areas.",
  pine: "Pine is light-colored with knots and rustic character. Softer than hardwoods, so it dents easily, giving it a lived-in charm. Takes stains well and fits farmhouse and cottage designs perfectly.",
  "brazilian-cherry": "Despite the name, Brazilian Cherry (Jatoba) is unrelated to American Cherry. It is extremely hard, strong, and durable with a reddish-brown color. Offers high value and striking appearance for exotic style.",
  "red-oak": "Red Oak is highly durable and versatile with warm tones and distinctive grain patterns. One of the most popular flooring materials for its longevity, classic look, and excellent value.",
  "white-oak": "White Oak is slightly harder than red oak with a more neutral tone. More water-resistant than red oak, making it perfect for modern designs. Excellent durability and takes stains beautifully.",
  parquet: "Parquet consists of small slats arranged in geometric patterns like herringbone or chevron. Modern parquet comes in tile form with pre-bonded backing. Creates stunning visual interest and timeless elegance.",
  mahogany: "Mahogany is a straight-grained, reddish-brown tropical hardwood known for its stability, beauty, and luxurious appearance. A premium choice for upscale interiors.",
  ash: "Ash ranges from cream to medium brown and is moderately hard, strong, and heavy. Often used as a substitute for Red Oak with similar durability but unique grain character.",
  wenge: "Wenge is a dark brown/black African hardwood with dramatic streaks. Very durable, hard, and visually striking. Commonly used in high-end flooring and furniture for a bold, modern look.",
  bubinga: "Bubinga is a dense African hardwood with reddish-brown color and darker streaks. Very durable with a fine to medium texture. Often used in luxury flooring and musical instruments.",
  teak: "Teak is a golden-brown, highly durable hardwood known for natural oils that resist water, rot, and insects. Used for indoor luxury flooring and outdoor applications due to weather resistance.",
};

export const woodSpeciesLabels: Record<WoodSpecies, string> = {
  cork: "Cork",
  hickory: "Hickory",
  maple: "Maple",
  walnut: "Walnut",
  bamboo: "Bamboo",
  cherry: "Cherry",
  pine: "Pine",
  "brazilian-cherry": "Brazilian Cherry (Jatoba)",
  "red-oak": "Red Oak",
  "white-oak": "White Oak",
  parquet: "Parquet",
  mahogany: "Mahogany",
  ash: "Ash",
  wenge: "Wenge",
  bubinga: "Bubinga",
  teak: "Teak",
};

// Tile Patterns
export const tilePatterns = [
  "straight-lay", "diagonal", "herringbone", "chevron", "running-bond",
  "basket-weave", "pinwheel", "versailles", "modular", "hexagonal"
] as const;
export type TilePattern = typeof tilePatterns[number];

export const tilePatternDescriptions: Record<TilePattern, { name: string; description: string; bestFor: string }> = {
  "straight-lay": { name: "Straight Lay (Grid)", description: "Tiles aligned in a simple grid pattern.", bestFor: "Clean, modern look" },
  "diagonal": { name: "Diagonal Lay", description: "Tiles rotated 45 degrees to the wall.", bestFor: "Making a room appear larger" },
  "herringbone": { name: "Herringbone", description: "Rectangular tiles laid in a zigzag pattern.", bestFor: "Stylish and dynamic layouts" },
  "chevron": { name: "Chevron", description: "Tiles meet at angled ends to create continuous V shapes.", bestFor: "Bold, modern style" },
  "running-bond": { name: "Running Bond (Brick)", description: "Tiles staggered like brickwork.", bestFor: "Classic and timeless look" },
  "basket-weave": { name: "Basket Weave", description: "Horizontal and vertical tile pairs woven together.", bestFor: "Vintage or decorative design" },
  "pinwheel": { name: "Pinwheel (Hopscotch)", description: "Small square tile surrounded by larger tiles.", bestFor: "Adding visual interest subtly" },
  "versailles": { name: "Versailles (French)", description: "Mixed tile sizes in a non-repeating interlocking pattern.", bestFor: "Rustic or old-world styles" },
  "modular": { name: "Modular Pattern", description: "Uses multiple tile sizes to create a complex grid.", bestFor: "Custom and intricate layouts" },
  "hexagonal": { name: "Hexagonal", description: "Honeycomb arrangement of hex tiles.", bestFor: "Modern or vintage styles" },
};

// Tile Shapes
export const tileShapes = ["square", "rectangle", "hexagon", "octagon", "triangle", "penny", "picket", "arabesque", "lantern"] as const;
export type TileShape = typeof tileShapes[number];

// Tile Traffic Classes
export const tileTrafficClasses = ["class-1", "class-2", "class-3", "class-4", "class-5"] as const;
export type TileTrafficClass = typeof tileTrafficClasses[number];

export const tileTrafficClassDescriptions: Record<TileTrafficClass, { name: string; description: string }> = {
  "class-1": { name: "Class I", description: "No foot traffic. Wall applications only." },
  "class-2": { name: "Class II", description: "Light traffic. Residential and commercial walls. Low abrasion (bathrooms)." },
  "class-3": { name: "Class III", description: "Light to moderate traffic. Residential floors, countertops, walls." },
  "class-4": { name: "Class IV", description: "Moderate to heavy traffic. All home use and medium commercial use." },
  "class-5": { name: "Class V", description: "Heavy to extra-heavy traffic. All residential, heavy commercial, and institutional use." },
};

// Carpet Pile Types
export const carpetPileTypes = ["cut-pile", "loop-pile", "cut-and-loop"] as const;
export type CarpetPileType = typeof carpetPileTypes[number];

export const carpetPileDescriptions: Record<CarpetPileType, { name: string; description: string }> = {
  "cut-pile": { name: "Cut Pile", description: "Yarn loops are cut to create a soft, upright surface. Includes plush, Saxony, and frieze styles." },
  "loop-pile": { name: "Loop Pile", description: "Yarn loops remain uncut for durability. Includes Berber and level loop styles." },
  "cut-and-loop": { name: "Cut & Loop", description: "Combines cut and looped fibers to create patterns and texture." },
};

// Carpet Backing Types
export const carpetBackingTypes = ["action-back", "foam", "jute", "rubber", "soft-back"] as const;
export type CarpetBackingType = typeof carpetBackingTypes[number];

// Carpet Grades
export const carpetGrades = ["low", "mid", "high"] as const;
export type CarpetGrade = typeof carpetGrades[number];

export const carpetGradeDescriptions: Record<CarpetGrade, { name: string; description: string }> = {
  low: { name: "Builder Grade", description: "Basic quality, lower pile density. Good for rentals or temporary use." },
  mid: { name: "Mid Grade", description: "Good quality, balanced durability and comfort. Suitable for most homes." },
  high: { name: "Premium Grade", description: "Highest quality, dense pile, luxury feel. Best durability and appearance retention." },
};

// Flooring texture categories by type
export const flooringCategories = [
  // Wood - Prefinished
  "prefinished-oak",
  "prefinished-maple",
  "prefinished-walnut",
  "prefinished-hickory",
  // Wood - Unfinished
  "unfinished-oak",
  "unfinished-maple",
  "unfinished-walnut",
  // Wood - Engineered
  "engineered-oak",
  "engineered-walnut",
  "engineered-hickory",
  // Wood - LVP
  "lvp-oak",
  "lvp-gray",
  "lvp-walnut",
  // Tile
  "ceramic",
  "porcelain",
  "marble",
  "slate",
  "terracotta",
  // Carpet
  "plush",
  "berber",
  "frieze",
  "pattern",
] as const;

export const finishTypes = ["matte", "satin", "gloss"] as const;
export const plankDirections = [0, 90] as const;

export interface FlooringTexture {
  id: string;
  name: string;
  type: FlooringType;
  subType?: WoodSubType;
  tileSubType?: TileSubType;
  carpetSubType?: CarpetSubType;
  category: string;
  previewUrl: string;
  textureUrl: string;
  description?: string;
}

// Flooring type descriptions (for educational content)
export const flooringTypeDescriptions: Record<FlooringType, string> = {
  wood: "Natural hardwood flooring offers timeless beauty and durability. Choose from prefinished, unfinished, engineered, or LVP options.",
  tile: "Durable and water-resistant tile flooring is perfect for kitchens, bathrooms, and high-traffic areas. Available in ceramic, porcelain, marble, and more.",
  carpet: "Soft and comfortable carpet flooring adds warmth and insulation to any room. Choose from plush, berber, frieze, and pattern styles.",
};

export const woodSubTypeDescriptions: Record<WoodSubType, string> = {
  prefinished: "Prefinished flooring comes already sanded, stained, and sealed by the manufacturer. Ready to use once installed, saving time and providing a consistent, durable finish.",
  unfinished: "Unfinished wood gives you complete control over the final look. Sand and stain to your exact color preferences for a seamless, customized appearance.",
  engineered: "Engineered flooring has a real hardwood top layer with plywood backing for stability. More resistant to moisture and temperature changes than solid wood.",
  lvp: "Luxury Vinyl Plank (LVP) is durable, waterproof, and scratch-resistant. Mimics the look of real wood at a more affordable price with less maintenance.",
};

export const tileSubTypeDescriptions: Record<TileSubType, string> = {
  porcelain: "Dense, durable, and water-resistant tile ideal for floors, kitchens, bathrooms, and high-traffic areas. Available in matte, polished, stone-look, and wood-look finishes.",
  ceramic: "Lighter and more affordable than porcelain. Great for walls and light floor traffic. Available in glossy, matte, subway, and patterned styles.",
  "natural-stone": "Real stone cut into tile including marble, granite, travertine, limestone, and slate. Premium, unique patterns with natural veining. Requires sealing.",
  glass: "Modern, reflective tile perfect for walls and backsplashes. Available in subway, mosaic, frosted, and mixed stone-glass blends.",
  mosaic: "Small tiles on mesh sheets for creating patterns. Great for showers and accent areas. Includes penny round, hexagon, and marble mosaic options.",
  lvt: "Luxury Vinyl Tile is waterproof, softer underfoot, and mimics stone or wood looks. Available in rigid core (SPC) and flexible options.",
  cement: "Handmade encaustic tiles with bold, colorful patterns. Perfect for creating statement floors with unique artistic designs.",
};

export const carpetSubTypeDescriptions: Record<CarpetSubType, string> = {
  nylon: "The most durable carpet fiber, excellent for high-traffic areas. Great for homes with kids and pets. Resistant to crushing and matting, with superior resilience that bounces back after heavy use.",
  polyester: "Very soft and comfortable underfoot at an affordable price. Perfect for bedrooms and low-traffic areas. Offers excellent stain resistance and vibrant color options.",
  olefin: "Also known as polypropylene, this fiber is extremely stain-resistant and ideal for basements and outdoor areas. Resists moisture, mold, and mildew. Budget-friendly option.",
  wool: "Natural, luxurious fiber that offers exceptional softness and durability. Naturally flame-resistant and eco-friendly. Premium choice with timeless elegance and superior insulation.",
  triexta: "A newer synthetic fiber (PTT polymer) that combines the best of nylon and polyester. Exceptionally soft with built-in stain resistance. Durable, eco-friendly (often made from corn glucose), and great for families.",
};

export interface FlooringSettings {
  textureId: string;
  plankWidth: number; // 3-8 inches
  direction: typeof plankDirections[number];
  finishType: typeof finishTypes[number];
}

// Room/project types for contractor mode
export interface Room {
  id: string;
  name: string;
  originalImage: string; // base64 or URL
  processedImage?: string;
  floorMask?: string; // SVG path or mask data
  flooringSettings?: FlooringSettings;
  squareFeet?: number;
  notes?: string;
  pricePerSqFt?: number;
  createdAt: Date;
}

export interface Project {
  id: string;
  name: string;
  customerName?: string;
  customerEmail?: string;
  customerPhone?: string;
  address?: string;
  rooms: Room[];
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

// Zod schemas for validation
export const flooringSettingsSchema = z.object({
  textureId: z.string(),
  plankWidth: z.number().min(3).max(8),
  direction: z.union([z.literal(0), z.literal(90)]),
  finishType: z.enum(finishTypes),
});

export const roomSchema = z.object({
  id: z.string(),
  name: z.string().min(1),
  originalImage: z.string(),
  processedImage: z.string().optional(),
  floorMask: z.string().optional(),
  flooringSettings: flooringSettingsSchema.optional(),
  squareFeet: z.number().positive().optional(),
  notes: z.string().optional(),
  pricePerSqFt: z.number().positive().optional(),
  createdAt: z.date(),
});

export const projectSchema = z.object({
  id: z.string(),
  name: z.string().min(1),
  customerName: z.string().optional(),
  customerEmail: z.string().email().optional().or(z.literal("")),
  customerPhone: z.string().optional(),
  address: z.string().optional(),
  rooms: z.array(roomSchema),
  notes: z.string().optional(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export const insertProjectSchema = projectSchema.omit({ id: true, createdAt: true, updatedAt: true });
export const insertRoomSchema = roomSchema.omit({ id: true, createdAt: true });

export type InsertProject = z.infer<typeof insertProjectSchema>;
export type InsertRoom = z.infer<typeof insertRoomSchema>;

// Floor detection result from AI
export interface FloorDetectionResult {
  success: boolean;
  maskPath?: string; // SVG path data
  maskPoints?: { x: number; y: number }[];
  confidence?: number;
  error?: string;
}

// Image processing types
export interface ProcessedImage {
  original: string;
  withFlooring: string;
  mask: string;
}
