import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, real, jsonb, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Users table for contractor mode
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

// Flooring types
export const flooringTypes = ["wood", "tile", "carpet"] as const;
export type FlooringType = typeof flooringTypes[number];

// Flooring texture categories by type
export const flooringCategories = [
  // Wood
  "oak-light",
  "oak-natural", 
  "oak-dark",
  "maple",
  "hickory",
  "walnut",
  "gray",
  "whitewashed",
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
  category: typeof flooringCategories[number];
  previewUrl: string;
  textureUrl: string;
}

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
