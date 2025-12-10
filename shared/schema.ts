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
export const carpetSubTypes = ["nylon", "polyester", "olefin", "wool"] as const;
export type CarpetSubType = typeof carpetSubTypes[number];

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
