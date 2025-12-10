import { useCallback, useState, useRef } from "react";
import { Upload, Camera, ImageIcon, X, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface ImageUploadProps {
  onImageSelect: (imageData: string) => void;
  className?: string;
}

export function ImageUpload({ onImageSelect, className }: ImageUploadProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);

  const validateAndProcessFile = useCallback((file: File) => {
    setError(null);
    
    // Validate file type
    if (!file.type.match(/^image\/(jpeg|png)$/)) {
      setError("Please upload a JPG or PNG image");
      return;
    }
    
    // Validate file size (10MB max)
    if (file.size > 10 * 1024 * 1024) {
      setError("Image must be less than 10MB");
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      onImageSelect(result);
    };
    reader.onerror = () => {
      setError("Failed to read file");
    };
    reader.readAsDataURL(file);
  }, [onImageSelect]);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const files = e.dataTransfer.files;
    if (files.length > 0) {
      validateAndProcessFile(files[0]);
    }
  }, [validateAndProcessFile]);

  const handleFileChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      validateAndProcessFile(files[0]);
    }
  }, [validateAndProcessFile]);

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleCameraClick = () => {
    cameraInputRef.current?.click();
  };

  return (
    <div
      className={cn(
        "relative flex flex-col items-center justify-center min-h-96 rounded-lg border-2 border-dashed transition-all duration-200",
        isDragging 
          ? "border-primary bg-primary/5" 
          : "border-muted-foreground/25 hover:border-muted-foreground/50",
        className
      )}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      data-testid="dropzone-image-upload"
    >
      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/png"
        className="hidden"
        onChange={handleFileChange}
        data-testid="input-file-upload"
      />
      <input
        ref={cameraInputRef}
        type="file"
        accept="image/jpeg,image/png"
        capture="environment"
        className="hidden"
        onChange={handleFileChange}
        data-testid="input-camera-capture"
      />

      <div className="flex flex-col items-center gap-6 p-8 text-center">
        <div className="flex items-center justify-center w-24 h-24 rounded-full bg-muted">
          <ImageIcon className="w-12 h-12 text-muted-foreground" />
        </div>

        <div className="space-y-2">
          <h3 className="text-xl font-semibold">Upload a Room Photo</h3>
          <p className="text-sm text-muted-foreground max-w-sm">
            Drag and drop your image here, or use the buttons below to upload or take a photo
          </p>
        </div>

        {error && (
          <div className="flex items-center gap-2 text-destructive text-sm" role="alert">
            <AlertCircle className="w-4 h-4" />
            <span>{error}</span>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-center gap-4">
          <Button 
            onClick={handleUploadClick}
            className="gap-2"
            data-testid="button-upload-image"
          >
            <Upload className="w-4 h-4" />
            Upload Image
          </Button>
          <Button 
            variant="outline" 
            onClick={handleCameraClick}
            className="gap-2"
            data-testid="button-camera-capture"
          >
            <Camera className="w-4 h-4" />
            Take Photo
          </Button>
        </div>

        <p className="text-xs text-muted-foreground">
          Supports JPG, PNG up to 10MB
        </p>
      </div>

      {isDragging && (
        <div className="absolute inset-0 flex items-center justify-center bg-primary/10 rounded-lg">
          <div className="flex flex-col items-center gap-2">
            <Upload className="w-12 h-12 text-primary animate-bounce" />
            <span className="font-medium text-primary">Drop your image here</span>
          </div>
        </div>
      )}
    </div>
  );
}
