import { useState } from "react";
import { useLocation } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  ArrowLeft, 
  ArrowRight, 
  Layers, 
  Grid3X3, 
  Sofa, 
  FileText, 
  LogOut, 
  Menu,
  CheckCircle,
  Image as ImageIcon,
  Palette,
  Settings,
  Edit,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useAppStore } from "@/lib/project-store";
import { useAuth } from "@/hooks/useAuth";
import { WoodTexturePreview } from "@/components/wood-texture-preview";
import { flooringTypeLabels, woodSubTypeLabels, tileSubTypeLabels, carpetSubTypeLabels } from "@/lib/flooring-textures";
import type { FlooringType } from "@shared/schema";

const flooringTypeIcons: Record<FlooringType, typeof Layers> = {
  wood: Layers,
  tile: Grid3X3,
  carpet: Sofa,
};

export default function Summary() {
  const [, navigate] = useLocation();
  const { user } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { 
    selectedType, 
    selectedWoodSubType, 
    selectedTileSubType,
    selectedCarpetSubType,
    selectedTexture,
    uploadedImage,
    plankWidth,
    direction,
    finishType,
    projects,
  } = useAppStore();

  if (!selectedTexture || !uploadedImage) {
    navigate("/flow/upload");
    return null;
  }

  const handleBack = () => {
    navigate("/flow/upload");
  };

  const handleContinue = () => {
    navigate("/visualizer");
  };

  const firstName = user?.firstName || "Guest";
  const Icon = selectedType ? flooringTypeIcons[selectedType] : Layers;

  const SidebarContent = () => (
    <>
      <div className="p-4 border-b">
        <div className="flex items-center gap-2">
          <Layers className="w-6 h-6 text-primary" />
          <span className="font-bold text-lg">FloorVision</span>
        </div>
      </div>
      
      <div className="p-4 flex-1">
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
    </>
  );

  return (
    <div className="flex h-screen bg-background">
      {/* Desktop Left Sidebar */}
      <div className="hidden md:flex w-64 border-r bg-card flex-col">
        <SidebarContent />
      </div>

      {/* Mobile Sidebar Sheet */}
      <Sheet open={sidebarOpen} onOpenChange={setSidebarOpen}>
        <SheetContent side="left" className="w-64 p-0 flex flex-col">
          <SidebarContent />
        </SheetContent>
      </Sheet>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="border-b p-3 md:p-4 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Button 
              variant="ghost" 
              size="icon" 
              className="md:hidden"
              onClick={() => setSidebarOpen(true)}
              data-testid="button-sidebar-toggle"
            >
              <Menu className="w-5 h-5" />
            </Button>
            <Button variant="ghost" size="sm" onClick={handleBack} className="gap-1" data-testid="button-back">
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Back</span>
            </Button>
            <h1 className="text-lg md:text-2xl font-bold hidden sm:block">LET'S DESIGN</h1>
          </div>
          <div className="flex items-center gap-2">
            <Avatar className="h-8 w-8">
              <AvatarImage src={user?.profileImageUrl || undefined} />
              <AvatarFallback>{firstName[0]}</AvatarFallback>
            </Avatar>
          </div>
        </div>

        {/* Content */}
        <ScrollArea className="flex-1 p-4 md:p-6">
          <div className="max-w-2xl mx-auto space-y-4 md:space-y-6">
            <div className="text-center space-y-2">
              <h2 className="text-xl sm:text-2xl md:text-3xl font-bold">REVIEW YOUR SELECTIONS</h2>
              <p className="text-sm text-muted-foreground">
                Here's a summary of your flooring choices before we visualize
              </p>
            </div>

            {/* Selection Summary */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base md:text-lg flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 md:w-5 md:h-5 text-primary" />
                  Your Flooring Selection
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Flooring Type */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-muted">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Flooring Type</p>
                      <p className="font-medium capitalize">
                        {selectedType === "wood" && selectedWoodSubType
                          ? `${woodSubTypeLabels[selectedWoodSubType]} Wood`
                          : selectedType === "tile" && selectedTileSubType
                            ? `${tileSubTypeLabels[selectedTileSubType]} Tile`
                            : selectedType === "carpet" && selectedCarpetSubType
                              ? `${carpetSubTypeLabels[selectedCarpetSubType]} Carpet`
                              : selectedType ? flooringTypeLabels[selectedType] : "Not selected"
                        }
                      </p>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm" onClick={() => navigate("/")} className="gap-1">
                    <Edit className="w-3 h-3" />
                    Edit
                  </Button>
                </div>

                <Separator />

                {/* Selected Texture */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <WoodTexturePreview
                      texture={selectedTexture}
                      plankWidth={plankWidth}
                      direction={direction}
                      finishType={finishType}
                      size="sm"
                      className="rounded-lg border"
                    />
                    <div>
                      <p className="text-xs text-muted-foreground">Selected Style</p>
                      <p className="font-medium">{selectedTexture.name}</p>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm" onClick={() => navigate("/flow/features")} className="gap-1">
                    <Edit className="w-3 h-3" />
                    Edit
                  </Button>
                </div>

                <Separator />

                {/* Settings */}
                {selectedType === "wood" && (
                  <>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-muted">
                          <Settings className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">Customizations</p>
                          <div className="flex flex-wrap gap-2 mt-1">
                            <Badge variant="secondary" className="text-xs">
                              {plankWidth}" plank
                            </Badge>
                            <Badge variant="secondary" className="text-xs">
                              {direction === 0 ? "Horizontal" : "Vertical"}
                            </Badge>
                            <Badge variant="secondary" className="text-xs capitalize">
                              {finishType} finish
                            </Badge>
                          </div>
                        </div>
                      </div>
                      <Button variant="ghost" size="sm" onClick={() => navigate("/flow/features")} className="gap-1">
                        <Edit className="w-3 h-3" />
                        Edit
                      </Button>
                    </div>
                    <Separator />
                  </>
                )}

                {/* Room Photo */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3 flex-1">
                    <div className="p-2 rounded-lg bg-muted shrink-0">
                      <ImageIcon className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-muted-foreground">Room Photo</p>
                      <img 
                        src={uploadedImage} 
                        alt="Your room" 
                        className="mt-2 w-full max-w-xs rounded-lg border"
                      />
                    </div>
                  </div>
                  <Button variant="ghost" size="sm" onClick={() => navigate("/flow/upload")} className="gap-1 shrink-0">
                    <Edit className="w-3 h-3" />
                    Edit
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* What happens next */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base md:text-lg flex items-center gap-2">
                  <Palette className="w-4 h-4 md:w-5 md:h-5 text-primary" />
                  What's Next?
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start gap-2">
                    <span className="bg-primary text-primary-foreground w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold shrink-0">1</span>
                    <span>Our local AI will detect the floor area in your photo</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="bg-primary text-primary-foreground w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold shrink-0">2</span>
                    <span>You can refine the detection with brush tools if needed</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="bg-primary text-primary-foreground w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold shrink-0">3</span>
                    <span>See your selected flooring applied to your room in real-time</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="bg-primary text-primary-foreground w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold shrink-0">4</span>
                    <span>Compare before/after and find contractors to install</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Continue Button */}
            <div className="flex justify-center pt-4 pb-8">
              <Button 
                size="lg" 
                className="gap-2 w-full sm:w-auto sm:min-w-48"
                onClick={handleContinue}
                data-testid="button-continue"
              >
                Start Visualizing
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </ScrollArea>
      </div>
    </div>
  );
}
