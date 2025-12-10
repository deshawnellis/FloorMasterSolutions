import { useState, useCallback } from "react";
import { useLocation } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, ArrowRight, Upload, Camera, Image as ImageIcon, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { useAppStore } from "@/lib/project-store";
import { useToast } from "@/hooks/use-toast";

export default function UploadPhoto() {
  const [, navigate] = useLocation();
  const { toast } = useToast();
  const { selectedTexture, uploadedImage, setUploadedImage } = useAppStore();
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

  return (
    <div className="min-h-screen bg-background p-4 sm:p-8">
      <div className="max-w-2xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between gap-4">
          <Button variant="ghost" onClick={handleBack} className="gap-2">
            <ArrowLeft className="w-4 h-4" />
            Back
          </Button>
          <Badge variant="secondary">
            Selected: {selectedTexture.name}
          </Badge>
        </div>

        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold">Upload Your Room Photo</h1>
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
        <div className="flex justify-center">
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
    </div>
  );
}
