import { useState } from "react";
import { useLocation } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { ArrowLeft, ArrowRight, Layers, Grid3X3, Sofa, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { useAppStore } from "@/lib/project-store";
import { WoodTexturePreview } from "@/components/wood-texture-preview";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { 
  getTexturesByType, 
  getTexturesBySubType,
  flooringTypeLabels,
  woodSubTypeLabels,
  categoryLabels,
} from "@/lib/flooring-textures";
import type { FlooringTexture } from "@shared/schema";

const flooringTypeIcons = {
  wood: Layers,
  tile: Grid3X3,
  carpet: Sofa,
};

export default function SelectFeatures() {
  const [, navigate] = useLocation();
  const { 
    selectedType, 
    selectedWoodSubType, 
    selectedTexture,
    setSelectedTexture,
    plankWidth,
    setPlankWidth,
    direction,
    setDirection,
    finishType,
    setFinishType,
  } = useAppStore();

  // Redirect if no type selected
  if (!selectedType) {
    navigate("/flow/type");
    return null;
  }

  // Get textures based on selection
  const textures = selectedType === "wood" && selectedWoodSubType
    ? getTexturesBySubType(selectedWoodSubType)
    : getTexturesByType(selectedType);

  // Group textures by category
  const texturesByCategory = textures.reduce((acc, texture) => {
    const cat = texture.category;
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(texture);
    return acc;
  }, {} as Record<string, FlooringTexture[]>);

  const handleBack = () => {
    navigate("/flow/type");
  };

  const handleContinue = () => {
    if (!selectedTexture) return;
    navigate("/flow/upload");
  };

  const Icon = flooringTypeIcons[selectedType];

  return (
    <div className="min-h-screen bg-background p-4 sm:p-8">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Button variant="ghost" onClick={handleBack} className="gap-2">
            <ArrowLeft className="w-4 h-4" />
            Back
          </Button>
          <div className="flex items-center gap-2">
            <Icon className="w-5 h-5 text-primary" />
            <span className="font-medium capitalize">
              {selectedType === "wood" && selectedWoodSubType 
                ? `${woodSubTypeLabels[selectedWoodSubType]} Wood`
                : flooringTypeLabels[selectedType]
              }
            </span>
          </div>
        </div>

        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold">Select Your Style</h1>
          <p className="text-muted-foreground">
            Choose a texture and customize the settings
          </p>
        </div>

        {/* Texture Selection */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-primary" />
              Choose a Texture
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {Object.entries(texturesByCategory).map(([category, catTextures]) => (
              <div key={category} className="space-y-2">
                <Label className="text-sm font-medium">{categoryLabels[category] || category}</Label>
                <ScrollArea className="w-full">
                  <div className="flex gap-3 pb-2">
                    {catTextures.map(texture => (
                      <button
                        key={texture.id}
                        onClick={() => setSelectedTexture(texture)}
                        className={cn(
                          "flex flex-col items-center gap-2 p-2 rounded-lg transition-all",
                          "hover-elevate active-elevate-2",
                          selectedTexture?.id === texture.id 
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
                            selectedTexture?.id === texture.id 
                              ? "border-primary" 
                              : "border-transparent"
                          )}
                        />
                        <span className="text-xs font-medium text-center whitespace-nowrap max-w-20 truncate">
                          {texture.name}
                        </span>
                      </button>
                    ))}
                  </div>
                  <ScrollBar orientation="horizontal" />
                </ScrollArea>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Settings */}
        {selectedType === "wood" && (
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Customize Appearance</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Plank Width */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Label>Plank Width</Label>
                  <Badge variant="secondary">{plankWidth}"</Badge>
                </div>
                <Slider
                  value={[plankWidth]}
                  onValueChange={([val]) => setPlankWidth(val)}
                  min={3}
                  max={8}
                  step={0.5}
                  data-testid="slider-plank-width"
                />
              </div>

              {/* Direction */}
              <div className="space-y-3">
                <Label>Plank Direction</Label>
                <RadioGroup 
                  value={String(direction)}
                  onValueChange={(val) => setDirection(Number(val) as 0 | 90)}
                  className="flex gap-4"
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="0" id="horizontal" data-testid="radio-horizontal" />
                    <Label htmlFor="horizontal" className="cursor-pointer">Horizontal</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="90" id="vertical" data-testid="radio-vertical" />
                    <Label htmlFor="vertical" className="cursor-pointer">Vertical</Label>
                  </div>
                </RadioGroup>
              </div>

              {/* Finish Type */}
              <div className="space-y-3">
                <Label>Finish Type</Label>
                <RadioGroup 
                  value={finishType}
                  onValueChange={(val) => setFinishType(val as "matte" | "satin" | "gloss")}
                  className="flex gap-4"
                >
                  {["matte", "satin", "gloss"].map(finish => (
                    <div key={finish} className="flex items-center space-x-2">
                      <RadioGroupItem value={finish} id={finish} data-testid={`radio-${finish}`} />
                      <Label htmlFor={finish} className="cursor-pointer capitalize">{finish}</Label>
                    </div>
                  ))}
                </RadioGroup>
              </div>
            </CardContent>
          </Card>
        )}

        {selectedType === "tile" && (
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Tile Settings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Tile Size */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Label>Tile Size</Label>
                  <Badge variant="secondary">{plankWidth * 2}"</Badge>
                </div>
                <Slider
                  value={[plankWidth]}
                  onValueChange={([val]) => setPlankWidth(val)}
                  min={3}
                  max={12}
                  step={1}
                  data-testid="slider-tile-size"
                />
              </div>
            </CardContent>
          </Card>
        )}

        {/* Continue Button */}
        <div className="flex justify-center">
          <Button 
            size="lg" 
            className="gap-2 min-w-48"
            disabled={!selectedTexture}
            onClick={handleContinue}
            data-testid="button-continue"
          >
            Continue to Upload
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
