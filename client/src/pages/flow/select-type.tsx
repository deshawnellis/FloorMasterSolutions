import { useLocation } from "wouter";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Layers, Grid3X3, Sofa, ArrowRight, Info } from "lucide-react";
import { cn } from "@/lib/utils";
import { 
  flooringTypeDescriptions, 
  woodSubTypeDescriptions,
  type FlooringType,
  type WoodSubType,
} from "@shared/schema";
import { woodSubTypeLabels } from "@/lib/flooring-textures";
import { useAppStore } from "@/lib/project-store";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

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

export default function SelectType() {
  const [, navigate] = useLocation();
  const { selectedType, setSelectedType, selectedWoodSubType, setSelectedWoodSubType } = useAppStore();

  const handleContinue = () => {
    if (selectedType === "wood" && !selectedWoodSubType) {
      return;
    }
    navigate("/flow/features");
  };

  const canContinue = selectedType && (selectedType !== "wood" || selectedWoodSubType);

  return (
    <div className="min-h-screen bg-background p-4 sm:p-8">
      <div className="max-w-2xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold">Let's Pick Your Floors!</h1>
          <p className="text-muted-foreground">
            Choose the type of flooring you're interested in
          </p>
        </div>

        {/* Flooring Type Cards */}
        <div className="grid gap-4">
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
                onClick={() => {
                  setSelectedType(type);
                  if (type !== "wood") {
                    setSelectedWoodSubType(null);
                  }
                }}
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
                  <Badge variant={isSelected ? "default" : "secondary"}>
                    {isSelected ? "Selected" : "Select"}
                  </Badge>
                </CardHeader>

                {/* Wood Sub-Types */}
                {type === "wood" && isSelected && (
                  <CardContent className="pt-2 pb-4">
                    <p className="text-sm text-muted-foreground mb-3">Choose a wood type:</p>
                    <div className="grid grid-cols-2 gap-2">
                      {(["prefinished", "unfinished", "engineered", "lvp"] as WoodSubType[]).map(subType => (
                        <div
                          key={subType}
                          className={cn(
                            "p-3 rounded-lg border cursor-pointer transition-all",
                            "hover-elevate",
                            selectedWoodSubType === subType 
                              ? "border-primary bg-primary/10 ring-1 ring-primary" 
                              : "border-border bg-card"
                          )}
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedWoodSubType(subType);
                          }}
                          data-testid={`card-subtype-${subType}`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-medium text-sm">{woodSubTypeLabels[subType]}</span>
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
                      ))}
                    </div>
                  </CardContent>
                )}
              </Card>
            );
          })}
        </div>

        {/* Continue Button */}
        <div className="flex justify-center">
          <Button 
            size="lg" 
            className="gap-2 min-w-48"
            disabled={!canContinue}
            onClick={handleContinue}
            data-testid="button-continue"
          >
            Continue
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
