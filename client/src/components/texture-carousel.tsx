import { useState } from "react";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { WoodTexturePreview } from "./wood-texture-preview";
import { 
  flooringTextures, 
  categoryLabels, 
  getTexturesByType,
  getTexturesBySubType,
  getTexturesByCategory,
  flooringTypeLabels,
  woodSubTypeLabels,
  categoriesByType,
  categoriesByWoodSubType,
} from "@/lib/flooring-textures";
import { cn } from "@/lib/utils";
import type { FlooringTexture, FlooringType, WoodSubType } from "@shared/schema";
import { Layers, Grid3X3, Sofa, ChevronRight } from "lucide-react";
import { FlooringTypeCards } from "./flooring-type-cards";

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
  const [activeWoodSubType, setActiveWoodSubType] = useState<WoodSubType>("prefinished");
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [showTypeSelector, setShowTypeSelector] = useState(true);

  // Get textures based on current selection
  const getFilteredTextures = () => {
    if (activeType === "wood") {
      const subTypeTextures = getTexturesBySubType(activeWoodSubType);
      if (activeCategory === "all") {
        return subTypeTextures;
      }
      return subTypeTextures.filter(t => t.category === activeCategory);
    } else {
      const typeTextures = getTexturesByType(activeType);
      if (activeCategory === "all") {
        return typeTextures;
      }
      return typeTextures.filter(t => t.category === activeCategory);
    }
  };

  const filteredTextures = getFilteredTextures();
  
  // Get categories for current selection
  const getCurrentCategories = () => {
    if (activeType === "wood") {
      return categoriesByWoodSubType[activeWoodSubType] || [];
    }
    return categoriesByType[activeType] || [];
  };

  const currentCategories = getCurrentCategories();

  const handleTypeChange = (type: FlooringType) => {
    setActiveType(type);
    setActiveCategory("all");
    if (type === "wood") {
      setActiveWoodSubType("prefinished");
    }
    setShowTypeSelector(false);
  };

  const handleWoodSubTypeChange = (subType: WoodSubType) => {
    setActiveWoodSubType(subType);
    setActiveCategory("all");
    setShowTypeSelector(false);
  };

  // Show type selector cards if no texture selected yet
  if (showTypeSelector && !selectedTextureId) {
    return (
      <div className="p-4 bg-card rounded-lg border border-card-border">
        <FlooringTypeCards
          selectedType={activeType}
          selectedWoodSubType={activeType === "wood" ? activeWoodSubType : null}
          onSelectType={handleTypeChange}
          onSelectWoodSubType={handleWoodSubTypeChange}
        />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4 p-4 bg-card rounded-lg border border-card-border">
      {/* Header with type selector */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowTypeSelector(true)}
            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            data-testid="button-change-type"
          >
            Change Type
          </button>
          <ChevronRight className="w-4 h-4 text-muted-foreground" />
          <h3 className="text-lg font-medium flex items-center gap-2">
            {(() => {
              const Icon = flooringTypeIcons[activeType];
              return <Icon className="w-5 h-5" />;
            })()}
            {activeType === "wood" 
              ? `${woodSubTypeLabels[activeWoodSubType]} Wood` 
              : flooringTypeLabels[activeType]
            }
          </h3>
        </div>
        <span className="text-sm text-muted-foreground">
          {filteredTextures.length} options
        </span>
      </div>

      {/* Wood Sub-Type Pills (only for wood) */}
      {activeType === "wood" && (
        <div className="flex gap-2 flex-wrap">
          {(["prefinished", "unfinished", "engineered", "lvp"] as WoodSubType[]).map(subType => (
            <button
              key={subType}
              onClick={() => handleWoodSubTypeChange(subType)}
              className={cn(
                "px-3 py-1.5 rounded-full text-sm font-medium transition-all",
                "hover-elevate",
                activeWoodSubType === subType 
                  ? "bg-primary text-primary-foreground" 
                  : "bg-muted text-muted-foreground"
              )}
              data-testid={`pill-subtype-${subType}`}
            >
              {woodSubTypeLabels[subType]}
            </button>
          ))}
        </div>
      )}

      {/* Flooring Type Pills (for tile and carpet) */}
      {activeType !== "wood" && (
        <div className="flex gap-2 flex-wrap">
          {(["wood", "tile", "carpet"] as FlooringType[]).map(type => {
            const Icon = flooringTypeIcons[type];
            return (
              <button
                key={type}
                onClick={() => handleTypeChange(type)}
                className={cn(
                  "flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium transition-all",
                  "hover-elevate",
                  activeType === type 
                    ? "bg-primary text-primary-foreground" 
                    : "bg-muted text-muted-foreground"
                )}
                data-testid={`pill-type-${type}`}
              >
                <Icon className="w-4 h-4" />
                {flooringTypeLabels[type]}
              </button>
            );
          })}
        </div>
      )}

      {/* Category Tabs */}
      <Tabs value={activeCategory} onValueChange={setActiveCategory}>
        <ScrollArea className="w-full">
          <TabsList className="inline-flex h-9 w-max">
            <TabsTrigger value="all" data-testid="tab-category-all">
              All
            </TabsTrigger>
            {currentCategories.map(cat => (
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
              <span className="text-xs font-medium text-center whitespace-nowrap max-w-24 truncate">
                {texture.name}
              </span>
              {texture.description && (
                <span className="text-xs text-muted-foreground text-center line-clamp-1 max-w-24">
                  {texture.description.split(' ').slice(0, 3).join(' ')}...
                </span>
              )}
            </button>
          ))}
        </div>
        <ScrollBar orientation="horizontal" />
      </ScrollArea>
    </div>
  );
}
