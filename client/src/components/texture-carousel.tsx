import { useState } from "react";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { WoodTexturePreview } from "./wood-texture-preview";
import { flooringTextures, categoryLabels, getTexturesByCategory } from "@/lib/flooring-textures";
import { cn } from "@/lib/utils";
import type { FlooringTexture } from "@shared/schema";

interface TextureCarouselProps {
  selectedTextureId: string | null;
  onSelectTexture: (texture: FlooringTexture) => void;
  plankWidth?: number;
  direction?: 0 | 90;
  finishType?: "matte" | "satin" | "gloss";
}

const categories = [
  "oak-light",
  "oak-natural",
  "oak-dark",
  "maple",
  "hickory",
  "walnut",
  "gray",
  "whitewashed",
] as const;

export function TextureCarousel({
  selectedTextureId,
  onSelectTexture,
  plankWidth = 5,
  direction = 0,
  finishType = "satin",
}: TextureCarouselProps) {
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const filteredTextures = activeCategory === "all" 
    ? flooringTextures 
    : getTexturesByCategory(activeCategory);

  return (
    <div className="flex flex-col gap-4 p-4 bg-card rounded-lg border border-card-border">
      <div className="flex items-center justify-between gap-4">
        <h3 className="text-lg font-medium">Flooring Library</h3>
        <span className="text-sm text-muted-foreground">
          {filteredTextures.length} options
        </span>
      </div>

      <Tabs value={activeCategory} onValueChange={setActiveCategory}>
        <ScrollArea className="w-full">
          <TabsList className="inline-flex h-9 w-max">
            <TabsTrigger value="all" data-testid="tab-category-all">
              All
            </TabsTrigger>
            {categories.map(cat => (
              <TabsTrigger 
                key={cat} 
                value={cat}
                data-testid={`tab-category-${cat}`}
              >
                {categoryLabels[cat]}
              </TabsTrigger>
            ))}
          </TabsList>
          <ScrollBar orientation="horizontal" />
        </ScrollArea>
      </Tabs>

      <ScrollArea className="w-full">
        <div className="flex gap-3 pb-2">
          {filteredTextures.map(texture => (
            <button
              key={texture.id}
              onClick={() => onSelectTexture(texture)}
              className={cn(
                "flex flex-col items-center gap-2 p-2 rounded-lg transition-all",
                "hover-elevate active-elevate-2",
                selectedTextureId === texture.id 
                  ? "ring-2 ring-primary bg-accent" 
                  : "bg-transparent"
              )}
              data-testid={`texture-${texture.id}`}
            >
              <WoodTexturePreview
                texture={texture}
                plankWidth={plankWidth}
                direction={direction}
                finishType={finishType}
                size="md"
                className={cn(
                  "border-2 transition-all",
                  selectedTextureId === texture.id 
                    ? "border-primary" 
                    : "border-transparent"
                )}
              />
              <span className="text-xs font-medium text-center whitespace-nowrap">
                {texture.name}
              </span>
            </button>
          ))}
        </div>
        <ScrollBar orientation="horizontal" />
      </ScrollArea>
    </div>
  );
}
