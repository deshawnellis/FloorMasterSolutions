import { useState, useCallback } from "react";
import { useLocation } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ArrowLeft, ArrowRight, Upload, Camera, Image as ImageIcon, X, Layers, FileText, LogOut } from "lucide-react";
import { cn } from "@/lib/utils";
import { useAppStore } from "@/lib/project-store";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";

export default function UploadPhoto() {
  const [, navigate] = useLocation();
  const { toast } = useToast();
  const { user } = useAuth();
  const { selectedTexture, uploadedImage, setUploadedImage, projects } = useAppStore();
  const [isDragging, setIsDragging] = useState(false);

  // Redirect if no texture selected
  if (!selectedTexture) {
    navigate("/flow/features");
    return null;
  }

  const handleFile = useCallback((file: File) => {
    if (!file.type.startsWith("image/")) {
      toast({
        title: "Invalid file type",
        description: "Please upload an image file (JPG, PNG, etc.)",
        variant: "destructive",
      });
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      toast({
        title: "File too large",
        description: "Please upload an image under 10MB",
        variant: "destructive",
      });
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      setUploadedImage(e.target?.result as string);
    };
    reader.readAsDataURL(file);
  }, [setUploadedImage, toast]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  }, [handleFile]);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleFileInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  }, [handleFile]);

  const handleBack = () => {
    navigate("/flow/features");
  };

  const handleContinue = () => {
    if (!uploadedImage) return;
    navigate("/visualizer");
  };

  const handleClearImage = () => {
    setUploadedImage(null);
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
          <div className="flex items-center gap-4">
            <Button variant="ghost" onClick={handleBack} className="gap-2">
              <ArrowLeft className="w-4 h-4" />
              Back
            </Button>
            <h1 className="text-2xl font-bold">LET'S DESIGN</h1>
          </div>
          <div className="flex items-center gap-3">
            <Badge variant="secondary">
              Selected: {selectedTexture.name}
            </Badge>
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
              <h2 className="text-3xl font-bold">UPLOAD YOUR ROOM PHOTO</h2>
              <p className="text-muted-foreground">
                Take a photo or upload an existing image of your room
              </p>
            </div>

            {/* Upload Area */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <ImageIcon className="w-5 h-5 text-primary" />
                  Room Photo
                </CardTitle>
              </CardHeader>
              <CardContent>
                {uploadedImage ? (
                  <div className="relative">
                    <img 
                      src={uploadedImage} 
                      alt="Uploaded room" 
                      className="w-full rounded-lg border"
                    />
                    <Button
                      variant="destructive"
                      size="icon"
                      className="absolute top-2 right-2"
                      onClick={handleClearImage}
                      data-testid="button-clear-image"
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                ) : (
                  <div
                    onDrop={handleDrop}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    className={cn(
                      "border-2 border-dashed rounded-lg p-12 text-center transition-colors",
                      isDragging 
                        ? "border-primary bg-primary/5" 
                        : "border-muted-foreground/25"
                    )}
                  >
                    <div className="space-y-4">
                      <div className="mx-auto w-16 h-16 rounded-full bg-muted flex items-center justify-center">
                        <Upload className="w-8 h-8 text-muted-foreground" />
                      </div>
                      <div>
                        <p className="font-medium">Drag and drop your image here</p>
                        <p className="text-sm text-muted-foreground mt-1">
                          or use the buttons below
                        </p>
                      </div>
                      <div className="flex flex-wrap justify-center gap-3">
                        <label>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handleFileInput}
                            className="hidden"
                            data-testid="input-file"
                          />
                          <Button variant="outline" className="gap-2" asChild>
                            <span>
                              <Upload className="w-4 h-4" />
                              Upload File
                            </span>
                          </Button>
                        </label>
                        <label>
                          <input
                            type="file"
                            accept="image/*"
                            capture="environment"
                            onChange={handleFileInput}
                            className="hidden"
                            data-testid="input-camera"
                          />
                          <Button variant="outline" className="gap-2" asChild>
                            <span>
                              <Camera className="w-4 h-4" />
                              Take Photo
                            </span>
                          </Button>
                        </label>
                      </div>
                      <p className="text-xs text-muted-foreground">
                        Supports JPG, PNG up to 10MB
                      </p>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Continue Button */}
            <div className="flex justify-center pt-4">
              <Button 
                size="lg" 
                className="gap-2 min-w-48"
                disabled={!uploadedImage}
                onClick={handleContinue}
                data-testid="button-continue"
              >
                Continue to Visualizer
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </ScrollArea>
      </div>
    </div>
  );
}
