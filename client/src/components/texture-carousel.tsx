import { useState } from "react";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { WoodTexturePreview } from "./wood-texture-preview";
import { 
  flooringTextures, 
  categoryLabels, 
  getTexturesByType,
  getTexturesByCategory,
  flooringTypeLabels,
  categoriesByType,
} from "@/lib/flooring-textures";
import { cn } from "@/lib/utils";
import type { FlooringTexture, FlooringType } from "@shared/schema";
import { Layers, Grid3X3, Sofa } from "lucide-react";

interface TextureCarouselProps {
  selectedTextureId: string | null;
  onSelectTexture: (texture: FlooringTexture) => void;
  plankWidth?: number;
  direction?: 0 | 90;
  finishType?: "matte" | "satin" | "gloss";
}

const flooringTypeIcons: Record<FlooringType, typeof Layers> = {
  wood: Layers,
  tile: Grid3X3,
  carpet: Sofa,
};

export function TextureCarousel({
  selectedTextureId,
  onSelectTexture,
  plankWidth = 5,
  direction = 0,
  finishType = "satin",
}: TextureCarouselProps) {
  const [activeType, setActiveType] = useState<FlooringType>("wood");
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const texturesForType = getTexturesByType(activeType);
  const categoriesForType = categoriesByType[activeType];
  
  const filteredTextures = activeCategory === "all" 
    ? texturesForType 
    : getTexturesByCategory(activeCategory);

  const handleTypeChange = (type: FlooringType) => {
    setActiveType(type);
    setActiveCategory("all");
  };

  return (
    <div className="flex flex-col gap-4 p-4 bg-card rounded-lg border border-card-border">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h3 className="text-lg font-medium">Flooring Library</h3>
        <span className="text-sm text-muted-foreground">
          {filteredTextures.length} options
        </span>
      </div>

      {/* Flooring Type Selector */}
      <div className="flex gap-2">
        {(["wood", "tile", "carpet"] as FlooringType[]).map(type => {
          const Icon = flooringTypeIcons[type];
          return (
            <button
              key={type}
              onClick={() => handleTypeChange(type)}
              className={cn(
                "flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all",
                "hover-elevate active-elevate-2",
                activeType === type 
                  ? "bg-primary text-primary-foreground" 
                  : "bg-muted text-muted-foreground"
              )}
              data-testid={`button-type-${type}`}
            >
              <Icon className="w-4 h-4" />
              {flooringTypeLabels[type]}
            </button>
          );
        })}
      </div>

      {/* Category Tabs */}
      <Tabs value={activeCategory} onValueChange={setActiveCategory}>
        <ScrollArea className="w-full">
          <TabsList className="inline-flex h-9 w-max">
            <TabsTrigger value="all" data-testid="tab-category-all">
              All {flooringTypeLabels[activeType]}
            </TabsTrigger>
            {categoriesForType.map(cat => (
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

      {/* Texture Grid */}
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
