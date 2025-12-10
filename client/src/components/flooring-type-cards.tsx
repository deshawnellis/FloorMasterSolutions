import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { Layers, Grid3X3, Sofa, ChevronRight, Info } from "lucide-react";
import { 
  flooringTypeDescriptions, 
  woodSubTypeDescriptions,
  type FlooringType,
  type WoodSubType,
} from "@shared/schema";
import { woodSubTypeLabels } from "@/lib/flooring-textures";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

interface FlooringTypeCardsProps {
  selectedType: FlooringType;
  selectedWoodSubType: WoodSubType | null;
  onSelectType: (type: FlooringType) => void;
  onSelectWoodSubType: (subType: WoodSubType) => void;
  className?: string;
}

const flooringTypeIcons: Record<FlooringType, typeof Layers> = {
  wood: Layers,
  tile: Grid3X3,
  carpet: Sofa,
};

const flooringTypeColors: Record<FlooringType, string> = {
  wood: "bg-amber-100 dark:bg-amber-900/30",
  tile: "bg-slate-100 dark:bg-slate-800/50",
  carpet: "bg-purple-100 dark:bg-purple-900/30",
};

const woodSubTypeColors: Record<WoodSubType, string> = {
  prefinished: "bg-orange-50 dark:bg-orange-900/20",
  unfinished: "bg-yellow-50 dark:bg-yellow-900/20",
  engineered: "bg-amber-50 dark:bg-amber-900/20",
  lvp: "bg-teal-50 dark:bg-teal-900/20",
};

export function FlooringTypeCards({
  selectedType,
  selectedWoodSubType,
  onSelectType,
  onSelectWoodSubType,
  className,
}: FlooringTypeCardsProps) {
  return (
    <div className={cn("space-y-4", className)}>
      {/* Header */}
      <div className="text-center space-y-1">
        <h2 className="text-2xl font-bold">Let's Pick Your Floors!</h2>
        <p className="text-muted-foreground">Choose a flooring type to get started</p>
      </div>

      {/* Main Flooring Type Cards */}
      <div className="grid gap-3">
        {(["wood", "tile", "carpet"] as FlooringType[]).map(type => {
          const Icon = flooringTypeIcons[type];
          const isSelected = selectedType === type;
          
          return (
            <Card 
              key={type}
              className={cn(
                "cursor-pointer transition-all",
                "hover-elevate",
                isSelected && "ring-2 ring-primary",
                flooringTypeColors[type]
              )}
              onClick={() => onSelectType(type)}
              data-testid={`card-type-${type}`}
            >
              <CardHeader className="flex flex-row items-center justify-between gap-4 pb-2">
                <div className="flex items-center gap-3">
                  <div className={cn(
                    "p-2 rounded-lg",
                    isSelected ? "bg-primary text-primary-foreground" : "bg-background"
                  )}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <CardTitle className="text-lg capitalize">{type}</CardTitle>
                    <CardDescription className="text-sm">
                      {flooringTypeDescriptions[type].split('.')[0]}.
                    </CardDescription>
                  </div>
                </div>
                <Button 
                  variant={isSelected ? "default" : "outline"} 
                  size="sm"
                  className="shrink-0"
                  data-testid={`button-select-${type}`}
                >
                  {isSelected ? "Selected" : "Select"}
                </Button>
              </CardHeader>

              {/* Wood Sub-Types */}
              {type === "wood" && isSelected && (
                <CardContent className="pt-2 pb-4">
                  <div className="grid grid-cols-2 gap-2">
                    {(["prefinished", "unfinished", "engineered", "lvp"] as WoodSubType[]).map(subType => (
                      <WoodSubTypeCard
                        key={subType}
                        subType={subType}
                        isSelected={selectedWoodSubType === subType}
                        onSelect={() => onSelectWoodSubType(subType)}
                      />
                    ))}
                  </div>
                </CardContent>
              )}
            </Card>
          );
        })}
      </div>
    </div>
  );
}

interface WoodSubTypeCardProps {
  subType: WoodSubType;
  isSelected: boolean;
  onSelect: () => void;
}

function WoodSubTypeCard({ subType, isSelected, onSelect }: WoodSubTypeCardProps) {
  return (
    <div
      className={cn(
        "p-3 rounded-lg border cursor-pointer transition-all",
        "hover-elevate",
        isSelected 
          ? "border-primary bg-primary/10 ring-1 ring-primary" 
          : "border-border bg-card",
        woodSubTypeColors[subType]
      )}
      onClick={(e) => {
        e.stopPropagation();
        onSelect();
      }}
      data-testid={`card-subtype-${subType}`}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className="font-medium text-sm">{woodSubTypeLabels[subType]}</span>
            {isSelected && (
              <Badge variant="default" className="text-xs px-1.5 py-0">
                Active
              </Badge>
            )}
          </div>
        </div>
        
        <Dialog>
          <DialogTrigger asChild onClick={(e) => e.stopPropagation()}>
            <Button variant="ghost" size="icon" className="h-7 w-7 shrink-0">
              <Info className="w-4 h-4" />
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{woodSubTypeLabels[subType]} Flooring</DialogTitle>
              <DialogDescription className="pt-2">
                {woodSubTypeDescriptions[subType]}
              </DialogDescription>
            </DialogHeader>
          </DialogContent>
        </Dialog>
      </div>
      
      <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
        {woodSubTypeDescriptions[subType].split('.')[0]}.
      </p>
    </div>
  );
}
