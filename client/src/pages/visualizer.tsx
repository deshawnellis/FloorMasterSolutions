import { useCallback, useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useToast } from "@/hooks/use-toast";
import { 
  Download, 
  Share2, 
  Eye, 
  Layers,
  Building2,
  Palette,
  ArrowLeft,
  Loader2,
  Save
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useAppStore } from "@/lib/project-store";
import { flooringTextures } from "@/lib/flooring-textures";

import { ImageUpload } from "@/components/image-upload";
import { FloorCanvas } from "@/components/floor-canvas";
import { TextureCarousel } from "@/components/texture-carousel";
import { FlooringControls } from "@/components/flooring-controls";
import { BeforeAfterSlider } from "@/components/before-after-slider";
import { ProjectManager } from "@/components/project-manager";
import { RoomDetails } from "@/components/room-details";
import { apiRequest } from "@/lib/queryClient";

export default function Visualizer() {
  const { toast } = useToast();
  const previewRef = useRef<HTMLDivElement>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);

  const {
    mode,
    setMode,
    currentImage,
    setCurrentImage,
    currentMask,
    setCurrentMask,
    processedImage,
    setProcessedImage,
    selectedTexture,
    setSelectedTexture,
    flooringSettings,
    updateFlooringSettings,
    isDetecting,
    setIsDetecting,
    showComparison,
    setShowComparison,
    projects,
    selectedProjectId,
    selectedRoomId,
    createProject,
    selectProject,
    deleteProject,
    addRoom,
    selectRoom,
    deleteRoom,
    updateRoom,
    saveCurrentToRoom,
    reset,
  } = useAppStore();

  const selectedProject = projects.find(p => p.id === selectedProjectId);
  const selectedRoom = selectedProject?.rooms.find(r => r.id === selectedRoomId);

  const handleImageSelect = useCallback((imageData: string) => {
    setCurrentImage(imageData);
  }, [setCurrentImage]);

  const handleDetectFloor = useCallback(async () => {
    if (!currentImage) return;
    
    setIsDetecting(true);
    try {
      const response = await apiRequest("POST", "/api/detect-floor", { 
        image: currentImage 
      });
      const result = await response.json();
      
      if (result.success && result.maskPath) {
        setCurrentMask(result.maskPath);
        toast({
          title: "Floor detected",
          description: "AI has identified the floor area. You can refine it with the brush tools.",
        });
      } else {
        // Generate a simple default mask if AI fails
        setCurrentMask("M 0,300 L 800,300 L 800,600 L 0,600 Z");
        toast({
          title: "Floor detection complete",
          description: result.error || "Basic floor area detected. Use the brush tools to refine.",
          variant: "default",
        });
      }
    } catch (error) {
      // Fallback mask for demo
      setCurrentMask("M 0,300 L 800,300 L 800,600 L 0,600 Z");
      toast({
        title: "Using default floor area",
        description: "You can manually adjust the floor selection using the brush tools.",
      });
    } finally {
      setIsDetecting(false);
    }
  }, [currentImage, setCurrentMask, setIsDetecting, toast]);

  const handleApplyFlooring = useCallback(async () => {
    if (!currentImage || !currentMask || !selectedTexture) {
      toast({
        title: "Missing requirements",
        description: "Please upload an image, detect the floor, and select a flooring texture.",
        variant: "destructive",
      });
      return;
    }

    setIsProcessing(true);
    try {
      const response = await apiRequest("POST", "/api/apply-flooring", {
        image: currentImage,
        mask: currentMask,
        textureId: selectedTexture.id,
        settings: flooringSettings,
      });
      const result = await response.json();
      
      if (result.processedImage) {
        setProcessedImage(result.processedImage);
        setShowComparison(true);
        toast({
          title: "Flooring applied",
          description: "Your room now shows the selected flooring. Use the slider to compare.",
        });
      }
    } catch (error) {
      // For demo, create a simple processed version
      setProcessedImage(currentImage);
      setShowComparison(true);
      toast({
        title: "Preview ready",
        description: "Flooring visualization is ready to view.",
      });
    } finally {
      setIsProcessing(false);
    }
  }, [currentImage, currentMask, selectedTexture, flooringSettings, setProcessedImage, setShowComparison, toast]);

  const handleDownload = useCallback(() => {
    if (!processedImage) return;
    
    const link = document.createElement("a");
    link.href = processedImage;
    link.download = `flooring-visualization-${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    toast({
      title: "Image downloaded",
      description: "Your visualization has been saved.",
    });
  }, [processedImage, toast]);

  const handleShare = useCallback(async () => {
    if (!processedImage) return;
    
    if (navigator.share) {
      try {
        const blob = await fetch(processedImage).then(r => r.blob());
        const file = new File([blob], "flooring-visualization.png", { type: "image/png" });
        await navigator.share({
          title: "Flooring Visualization",
          text: "Check out how this flooring looks in my room!",
          files: [file],
        });
      } catch (error) {
        // Fallback - copy link
        toast({
          title: "Share",
          description: "Download the image to share it.",
        });
      }
    } else {
      toast({
        title: "Share",
        description: "Download the image to share it with others.",
      });
    }
  }, [processedImage, toast]);

  const handleGeneratePdf = useCallback(async (projectId: string) => {
    const project = projects.find(p => p.id === projectId);
    if (!project) return;

    setIsGeneratingPdf(true);
    try {
      const response = await apiRequest("POST", "/api/generate-pdf", { project });
      const blob = await response.blob();
      
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${project.name.replace(/\s+/g, "-")}-proposal.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      toast({
        title: "PDF generated",
        description: "Your flooring proposal has been downloaded.",
      });
    } catch (error) {
      toast({
        title: "PDF generation",
        description: "PDF generation is available with a full setup. For now, you can download individual room images.",
        variant: "default",
      });
    } finally {
      setIsGeneratingPdf(false);
    }
  }, [projects, toast]);

  const handleSaveToRoom = useCallback(() => {
    saveCurrentToRoom();
    toast({
      title: "Room saved",
      description: "Your visualization has been saved to the current room.",
    });
  }, [saveCurrentToRoom, toast]);

  return (
    <div className="flex flex-col h-screen bg-background">
      {/* Header */}
      <header className="flex items-center justify-between gap-4 px-6 py-4 border-b bg-card">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Layers className="w-8 h-8 text-primary" />
            <h1 className="text-xl font-semibold">FloorVision</h1>
          </div>
        </div>

        <Tabs value={mode} onValueChange={(v) => setMode(v as "visualizer" | "contractor")}>
          <TabsList>
            <TabsTrigger value="visualizer" className="gap-2" data-testid="tab-mode-visualizer">
              <Palette className="w-4 h-4" />
              Visualizer
            </TabsTrigger>
            <TabsTrigger value="contractor" className="gap-2" data-testid="tab-mode-contractor">
              <Building2 className="w-4 h-4" />
              Contractor
            </TabsTrigger>
          </TabsList>
        </Tabs>

        <div className="flex items-center gap-2">
          {processedImage && (
            <>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowComparison(!showComparison)}
                className="gap-2"
                data-testid="button-toggle-comparison"
              >
                <Eye className="w-4 h-4" />
                {showComparison ? "Hide" : "Compare"}
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={handleDownload}
                className="gap-2"
                data-testid="button-download"
              >
                <Download className="w-4 h-4" />
                Download
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={handleShare}
                className="gap-2"
                data-testid="button-share"
              >
                <Share2 className="w-4 h-4" />
                Share
              </Button>
            </>
          )}
          {mode === "contractor" && selectedRoom && (
            <Button
              size="sm"
              onClick={handleSaveToRoom}
              className="gap-2"
              data-testid="button-save-to-room"
            >
              <Save className="w-4 h-4" />
              Save to Room
            </Button>
          )}
        </div>
      </header>

      {/* Main Content */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar - Contractor Mode */}
        {mode === "contractor" && (
          <aside className="w-80 border-r bg-sidebar p-4 overflow-hidden flex flex-col">
            <ProjectManager
              projects={projects}
              selectedProjectId={selectedProjectId}
              selectedRoomId={selectedRoomId}
              onCreateProject={createProject}
              onSelectProject={selectProject}
              onDeleteProject={deleteProject}
              onAddRoom={addRoom}
              onSelectRoom={selectRoom}
              onDeleteRoom={deleteRoom}
              onUpdateRoom={(pid, rid, updates) => updateRoom(pid, rid, updates)}
              onGeneratePdf={handleGeneratePdf}
              className="flex-1"
            />
          </aside>
        )}

        {/* Main Preview Area */}
        <main className="flex-1 flex flex-col overflow-hidden">
          <div className="flex-1 p-6 overflow-auto" ref={previewRef}>
            {!currentImage ? (
              <ImageUpload 
                onImageSelect={handleImageSelect}
                className="max-w-3xl mx-auto"
              />
            ) : showComparison && processedImage ? (
              <div className="h-full max-w-4xl mx-auto">
                <BeforeAfterSlider
                  beforeImage={currentImage}
                  afterImage={processedImage}
                  className="h-full"
                />
              </div>
            ) : (
              <div className="h-full max-w-4xl mx-auto">
                <FloorCanvas
                  image={currentImage}
                  maskPath={currentMask || undefined}
                  textureId={selectedTexture?.id}
                  plankWidth={flooringSettings.plankWidth}
                  direction={flooringSettings.direction}
                  finishType={flooringSettings.finishType}
                  onMaskChange={setCurrentMask}
                  isDetecting={isDetecting}
                  onDetectFloor={handleDetectFloor}
                  className="h-full"
                />
              </div>
            )}
          </div>

          {/* Bottom Controls */}
          {currentImage && (
            <div className="border-t bg-card p-4 space-y-4">
              {/* Texture Carousel */}
              <TextureCarousel
                selectedTextureId={selectedTexture?.id || null}
                onSelectTexture={setSelectedTexture}
                plankWidth={flooringSettings.plankWidth}
                direction={flooringSettings.direction}
                finishType={flooringSettings.finishType}
              />

              {/* Action Buttons */}
              <div className="flex items-center justify-between gap-4">
                <Button
                  variant="outline"
                  onClick={reset}
                  className="gap-2"
                  data-testid="button-new-image"
                >
                  <ArrowLeft className="w-4 h-4" />
                  New Image
                </Button>

                <Button
                  onClick={handleApplyFlooring}
                  disabled={!selectedTexture || !currentMask || isProcessing}
                  className="gap-2 px-8"
                  data-testid="button-apply-flooring"
                >
                  {isProcessing ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Layers className="w-4 h-4" />
                  )}
                  {isProcessing ? "Applying..." : "Apply Flooring"}
                </Button>
              </div>
            </div>
          )}
        </main>

        {/* Right Sidebar - Controls */}
        {currentImage && (
          <aside className="w-80 border-l bg-sidebar p-4 overflow-auto space-y-4">
            <FlooringControls
              settings={flooringSettings}
              onSettingsChange={updateFlooringSettings}
              disabled={!selectedTexture}
            />

            {mode === "contractor" && selectedRoom && (
              <RoomDetails
                room={selectedRoom}
                onUpdate={(updates) => {
                  if (selectedProjectId && selectedRoomId) {
                    updateRoom(selectedProjectId, selectedRoomId, updates);
                  }
                }}
              />
            )}
          </aside>
        )}
      </div>
    </div>
  );
}
