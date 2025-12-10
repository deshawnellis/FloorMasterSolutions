import { useLocation } from "wouter";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { 
  Layers, 
  Grid3X3, 
  Sofa, 
  FileText, 
  Plus, 
  ChevronRight,
  HelpCircle,
  LogOut,
  Sparkles,
} from "lucide-react";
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

export default function Home() {
  const [, navigate] = useLocation();
  const { user } = useAuth();
  const { 
    selectedType, 
    setSelectedType, 
    selectedWoodSubType, 
    setSelectedWoodSubType,
    projects,
  } = useAppStore();

  const handleSelectType = (type: FlooringType) => {
    setSelectedType(type);
    if (type !== "wood") {
      // For tile and carpet, go directly to features
      navigate("/flow/features");
    }
  };

  const handleSelectWoodSubType = (subType: WoodSubType) => {
    setSelectedWoodSubType(subType);
    navigate("/flow/features");
  };

  const firstName = user?.firstName || "Guest";

  return (
    <div className="flex h-screen bg-background">
      {/* Left Sidebar */}
      <div className="w-64 border-r bg-card flex flex-col">
        <div className="p-4 border-b">
          <div className="flex items-center gap-2">
            <Layers className="w-6 h-6 text-primary" />
            <span className="font-bold text-lg">FloorVision</span>
          </div>
        </div>
        
        <div className="p-4">
          <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
            Drafts
          </h3>
          <ScrollArea className="h-48">
            {projects.length > 0 ? (
              <div className="space-y-2">
                {projects.map(project => (
                  <button
                    key={project.id}
                    className="w-full text-left p-2 rounded-lg hover-elevate text-sm"
                    data-testid={`draft-${project.id}`}
                  >
                    <FileText className="w-4 h-4 inline mr-2" />
                    {project.name}
                  </button>
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">No drafts yet</p>
            )}
          </ScrollArea>
        </div>

        <div className="mt-auto p-4 border-t">
          <a href="/api/logout">
            <Button variant="ghost" className="w-full justify-start gap-2">
              <LogOut className="w-4 h-4" />
              Sign Out
            </Button>
          </a>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="border-b p-4 flex items-center justify-between gap-4">
          <h1 className="text-2xl font-bold">LET'S DESIGN</h1>
          <div className="flex items-center gap-3">
            <span className="text-sm text-muted-foreground">Hi {firstName},</span>
            <Avatar className="h-8 w-8">
              <AvatarImage src={user?.profileImageUrl || undefined} />
              <AvatarFallback>{firstName[0]}</AvatarFallback>
            </Avatar>
          </div>
        </div>

        {/* Content */}
        <ScrollArea className="flex-1 p-6">
          <div className="max-w-2xl mx-auto space-y-6">
            <div className="text-center space-y-2">
              <h2 className="text-3xl font-bold">LET'S PICK YOUR FLOORS!</h2>
              <Badge variant="secondary" className="gap-1">
                <Sparkles className="w-3 h-3" />
                100% Local AI - No API Keys Required
              </Badge>
            </div>

            {/* Flooring Type Cards */}
            <div className="space-y-4">
              {/* Wood */}
              <Card 
                className={cn(
                  "cursor-pointer transition-all hover-elevate",
                  selectedType === "wood" && "ring-2 ring-primary"
                )}
                onClick={() => handleSelectType("wood")}
                data-testid="card-type-wood"
              >
                <CardHeader className="flex flex-row items-start justify-between gap-4 pb-3">
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-lg bg-amber-100 dark:bg-amber-900/30">
                      <Layers className="w-6 h-6 text-amber-700 dark:text-amber-400" />
                    </div>
                    <div>
                      <CardTitle className="text-xl">Wood</CardTitle>
                      <CardDescription className="mt-1">
                        {flooringTypeDescriptions.wood}
                      </CardDescription>
                    </div>
                  </div>
                  <Button 
                    variant={selectedType === "wood" ? "default" : "outline"}
                    data-testid="button-select-wood"
                  >
                    Select
                  </Button>
                </CardHeader>

                {/* Wood Sub-Types */}
                {selectedType === "wood" && (
                  <CardContent className="pt-0 space-y-3">
                    <Separator />
                    <div className="grid gap-3">
                      {(["prefinished", "engineered", "lvp", "unfinished"] as WoodSubType[]).map(subType => (
                        <WoodSubTypeCard
                          key={subType}
                          subType={subType}
                          isSelected={selectedWoodSubType === subType}
                          onSelect={() => handleSelectWoodSubType(subType)}
                        />
                      ))}
                    </div>
                    
                    <div className="pt-2">
                      <Button variant="ghost" className="gap-2 text-muted-foreground p-0 h-auto">
                        <HelpCircle className="w-4 h-4" />
                        Still need help?
                      </Button>
                    </div>
                  </CardContent>
                )}
              </Card>

              {/* Carpet */}
              <Card 
                className={cn(
                  "cursor-pointer transition-all hover-elevate",
                  selectedType === "carpet" && "ring-2 ring-primary"
                )}
                onClick={() => handleSelectType("carpet")}
                data-testid="card-type-carpet"
              >
                <CardHeader className="flex flex-row items-start justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-lg bg-purple-100 dark:bg-purple-900/30">
                      <Sofa className="w-6 h-6 text-purple-700 dark:text-purple-400" />
                    </div>
                    <div>
                      <CardTitle className="text-xl">Carpet</CardTitle>
                      <CardDescription className="mt-1">
                        {flooringTypeDescriptions.carpet}
                      </CardDescription>
                    </div>
                  </div>
                  <Button 
                    variant={selectedType === "carpet" ? "default" : "outline"}
                    data-testid="button-select-carpet"
                  >
                    Select
                  </Button>
                </CardHeader>
              </Card>

              {/* Tile */}
              <Card 
                className={cn(
                  "cursor-pointer transition-all hover-elevate",
                  selectedType === "tile" && "ring-2 ring-primary"
                )}
                onClick={() => handleSelectType("tile")}
                data-testid="card-type-tile"
              >
                <CardHeader className="flex flex-row items-start justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-lg bg-slate-100 dark:bg-slate-800">
                      <Grid3X3 className="w-6 h-6 text-slate-700 dark:text-slate-400" />
                    </div>
                    <div>
                      <CardTitle className="text-xl">Tile</CardTitle>
                      <CardDescription className="mt-1">
                        {flooringTypeDescriptions.tile}
                      </CardDescription>
                    </div>
                  </div>
                  <Button 
                    variant={selectedType === "tile" ? "default" : "outline"}
                    data-testid="button-select-tile"
                  >
                    Select
                  </Button>
                </CardHeader>
              </Card>
            </div>
          </div>
        </ScrollArea>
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
    <Dialog>
      <div
        className={cn(
          "flex items-center justify-between gap-4 p-4 rounded-lg border transition-all cursor-pointer",
          "hover-elevate",
          isSelected 
            ? "border-primary bg-primary/5 ring-1 ring-primary" 
            : "border-border bg-card"
        )}
        onClick={(e) => {
          e.stopPropagation();
          onSelect();
        }}
        data-testid={`card-subtype-${subType}`}
      >
        <div className="flex-1">
          <h4 className="font-semibold">{woodSubTypeLabels[subType]} Flooring</h4>
          <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
            {woodSubTypeDescriptions[subType].split('.')[0]}.
          </p>
        </div>
        
        <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
          <DialogTrigger asChild>
            <Button variant="ghost" size="sm" className="text-muted-foreground">
              Learn More
            </Button>
          </DialogTrigger>
          <Button 
            variant={isSelected ? "default" : "outline"} 
            size="sm"
            onClick={(e) => {
              e.stopPropagation();
              onSelect();
            }}
          >
            Select
          </Button>
        </div>
      </div>
      
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>{woodSubTypeLabels[subType]} Flooring</DialogTitle>
        </DialogHeader>
        <div className="prose prose-sm dark:prose-invert">
          <p>{woodSubTypeDescriptions[subType]}</p>
        </div>
        <div className="flex justify-end gap-2 mt-4">
          <Button variant="ghost" className="gap-2">
            <HelpCircle className="w-4 h-4" />
            Still need help?
          </Button>
          <Button onClick={onSelect}>
            Select {woodSubTypeLabels[subType]}
            <ChevronRight className="w-4 h-4 ml-1" />
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
