import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RotateCw, Ruler, Sparkles } from "lucide-react";
import type { FlooringSettings, FlooringType } from "@shared/schema";

interface FlooringControlsProps {
  settings: FlooringSettings;
  onSettingsChange: (settings: Partial<FlooringSettings>) => void;
  disabled?: boolean;
  flooringType?: FlooringType;
}

export function FlooringControls({ 
  settings, 
  onSettingsChange, 
  disabled,
  flooringType = "wood"
}: FlooringControlsProps) {
  const showSizeControl = flooringType === "wood" || flooringType === "tile";
  const showDirectionControl = flooringType === "wood";
  const showFinishControl = flooringType !== "carpet";

  const sizeLabel = flooringType === "wood" ? "Plank Width" : "Tile Size";
  const sizeUnit = flooringType === "wood" ? '"' : '"';
  const sizeMin = flooringType === "wood" ? 3 : 6;
  const sizeMax = flooringType === "wood" ? 8 : 24;
  const sizeStep = flooringType === "wood" ? 0.5 : 2;

  return (
    <Card className="w-full">
      <CardHeader className="pb-4">
        <CardTitle className="text-lg flex items-center gap-2">
          <Ruler className="w-5 h-5" />
          Flooring Options
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Size Control (Plank Width for wood, Tile Size for tile) */}
        {showSizeControl && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label className="text-sm font-medium">{sizeLabel}</Label>
              <span className="text-sm text-muted-foreground">{settings.plankWidth}{sizeUnit}</span>
            </div>
            <Slider
              value={[settings.plankWidth]}
              onValueChange={([value]) => onSettingsChange({ plankWidth: value })}
              min={sizeMin}
              max={sizeMax}
              step={sizeStep}
              disabled={disabled}
              className="w-full"
              data-testid="slider-plank-width"
            />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>{sizeMin}{sizeUnit} {flooringType === "wood" ? "Narrow" : "Small"}</span>
              <span>{sizeMax}{sizeUnit} {flooringType === "wood" ? "Wide" : "Large"}</span>
            </div>
          </div>
        )}

        {/* Direction (wood only) */}
        {showDirectionControl && (
          <div className="space-y-3">
            <Label className="text-sm font-medium flex items-center gap-2">
              <RotateCw className="w-4 h-4" />
              Plank Direction
            </Label>
            <ToggleGroup
              type="single"
              value={String(settings.direction)}
              onValueChange={(value) => {
                if (value) onSettingsChange({ direction: Number(value) as 0 | 90 });
              }}
              disabled={disabled}
              className="justify-start"
            >
              <ToggleGroupItem 
                value="0" 
                aria-label="Horizontal"
                data-testid="toggle-direction-0"
                className="flex-1"
              >
                Horizontal (0°)
              </ToggleGroupItem>
              <ToggleGroupItem 
                value="90" 
                aria-label="Vertical"
                data-testid="toggle-direction-90"
                className="flex-1"
              >
                Vertical (90°)
              </ToggleGroupItem>
            </ToggleGroup>
          </div>
        )}

        {/* Finish Type (wood and tile only) */}
        {showFinishControl && (
          <div className="space-y-3">
            <Label className="text-sm font-medium flex items-center gap-2">
              <Sparkles className="w-4 h-4" />
              Finish Type
            </Label>
            <RadioGroup
              value={settings.finishType}
              onValueChange={(value) => onSettingsChange({ finishType: value as "matte" | "satin" | "gloss" })}
              disabled={disabled}
              className="flex gap-4"
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="matte" id="finish-matte" data-testid="radio-finish-matte" />
                <Label htmlFor="finish-matte" className="text-sm cursor-pointer">Matte</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="satin" id="finish-satin" data-testid="radio-finish-satin" />
                <Label htmlFor="finish-satin" className="text-sm cursor-pointer">Satin</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="gloss" id="finish-gloss" data-testid="radio-finish-gloss" />
                <Label htmlFor="finish-gloss" className="text-sm cursor-pointer">Gloss</Label>
              </div>
            </RadioGroup>
          </div>
        )}

        {/* Carpet has no adjustable controls - show info message */}
        {flooringType === "carpet" && (
          <div className="text-sm text-muted-foreground text-center py-4">
            Carpet patterns are applied uniformly across the floor area.
          </div>
        )}
      </CardContent>
    </Card>
  );
}
