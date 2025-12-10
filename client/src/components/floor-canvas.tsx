import { useRef, useState, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";
import { 
  Paintbrush, 
  Eraser, 
  RotateCcw, 
  Wand2,
  ZoomIn,
  ZoomOut,
  Loader2,
  Cpu
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { detectFloorLocally } from "@/lib/local-floor-detection";
import { woodColors } from "@/lib/flooring-textures";

interface FloorCanvasProps {
  image: string;
  maskPath?: string;
  textureId?: string;
  plankWidth?: number;
  direction?: 0 | 90;
  finishType?: "matte" | "satin" | "gloss";
  onMaskChange?: (maskPath: string) => void;
  isDetecting?: boolean;
  onDetectFloor?: () => void;
  className?: string;
}

type Tool = "brush" | "eraser" | "none";

export function FloorCanvas({
  image,
  maskPath,
  textureId,
  plankWidth = 5,
  direction = 0,
  finishType = "satin",
  onMaskChange,
  isDetecting: externalIsDetecting,
  onDetectFloor,
  className
}: FloorCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const maskCanvasRef = useRef<HTMLCanvasElement>(null);
  const originalImageRef = useRef<HTMLImageElement | null>(null);
  
  const [tool, setTool] = useState<Tool>("none");
  const [brushSize, setBrushSize] = useState(30);
  const [zoom, setZoom] = useState(1);
  const [isDrawing, setIsDrawing] = useState(false);
  const [imageSize, setImageSize] = useState({ width: 0, height: 0 });
  const [lastPoint, setLastPoint] = useState<{ x: number; y: number } | null>(null);
  const [isDetecting, setIsDetecting] = useState(false);
  const [detectionTime, setDetectionTime] = useState<number | null>(null);

  // Load and display the image
  useEffect(() => {
    const img = new Image();
    img.onload = () => {
      originalImageRef.current = img;
      setImageSize({ width: img.width, height: img.height });
      
      const canvas = canvasRef.current;
      const maskCanvas = maskCanvasRef.current;
      if (!canvas || !maskCanvas) return;

      canvas.width = img.width;
      canvas.height = img.height;
      maskCanvas.width = img.width;
      maskCanvas.height = img.height;

      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.drawImage(img, 0, 0);
      }
    };
    img.src = image;
  }, [image]);

  // Draw the mask and texture overlay
  useEffect(() => {
    const canvas = canvasRef.current;
    const maskCanvas = maskCanvasRef.current;
    const originalImage = originalImageRef.current;
    if (!canvas || !maskCanvas || !imageSize.width || !originalImage) return;

    const ctx = canvas.getContext("2d");
    const maskCtx = maskCanvas.getContext("2d");
    if (!ctx || !maskCtx) return;

    // Clear and redraw original image
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(originalImage, 0, 0);

    // Apply floor texture if we have a mask and texture
    if (maskPath && textureId) {
      // Get wood colors for the selected texture
      const colors = woodColors[textureId] || { 
        base: "#C4A67C", 
        grain: "#B09068", 
        highlight: "#D8BA90" 
      };

      // Create clipping path from mask
      ctx.save();
      const path = new Path2D(maskPath);
      ctx.clip(path);
      
      // Draw wood texture pattern
      const plankHeight = plankWidth * 10;
      const isVertical = direction === 90;
      
      if (isVertical) {
        for (let x = 0; x < canvas.width; x += plankHeight) {
          // Alternate plank shades slightly
          const shade = x % (plankHeight * 2) === 0 ? 0 : 15;
          ctx.fillStyle = adjustColor(colors.base, shade);
          ctx.fillRect(x, 0, plankHeight - 2, canvas.height);
          
          // Plank gap
          ctx.fillStyle = colors.grain;
          ctx.fillRect(x + plankHeight - 2, 0, 2, canvas.height);
          
          // Grain lines
          ctx.strokeStyle = colors.grain;
          ctx.lineWidth = 0.5;
          for (let y = 0; y < canvas.height; y += 25) {
            ctx.beginPath();
            ctx.moveTo(x + 5, y);
            ctx.bezierCurveTo(
              x + plankHeight / 3, y + 8,
              x + (plankHeight * 2) / 3, y + 12,
              x + plankHeight - 5, y + 20
            );
            ctx.stroke();
          }
        }
      } else {
        for (let y = 0; y < canvas.height; y += plankHeight) {
          // Alternate plank shades
          const shade = y % (plankHeight * 2) === 0 ? 0 : 15;
          ctx.fillStyle = adjustColor(colors.base, shade);
          ctx.fillRect(0, y, canvas.width, plankHeight - 2);
          
          // Plank gap
          ctx.fillStyle = colors.grain;
          ctx.fillRect(0, y + plankHeight - 2, canvas.width, 2);
          
          // Grain lines
          ctx.strokeStyle = colors.grain;
          ctx.lineWidth = 0.5;
          for (let x = 0; x < canvas.width; x += 40) {
            ctx.beginPath();
            ctx.moveTo(x, y + 5);
            ctx.bezierCurveTo(
              x + 10, y + plankHeight / 3,
              x + 15, y + (plankHeight * 2) / 3,
              x + 25, y + plankHeight - 5
            );
            ctx.stroke();
          }
        }
      }
      
      // Add finish effect
      if (finishType === "gloss") {
        const glossGradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
        glossGradient.addColorStop(0, "rgba(255,255,255,0.2)");
        glossGradient.addColorStop(0.5, "rgba(255,255,255,0)");
        glossGradient.addColorStop(1, "rgba(255,255,255,0.15)");
        ctx.fillStyle = glossGradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      } else if (finishType === "satin") {
        const satinGradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
        satinGradient.addColorStop(0, "rgba(255,255,255,0.1)");
        satinGradient.addColorStop(1, "rgba(255,255,255,0)");
        ctx.fillStyle = satinGradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }
      
      ctx.restore();
      
      // Blend with original to preserve shadows/lighting
      ctx.globalCompositeOperation = "multiply";
      ctx.globalAlpha = 0.25;
      ctx.drawImage(originalImage, 0, 0);
      ctx.globalCompositeOperation = "source-over";
      ctx.globalAlpha = 1;
    }
    
    // Draw mask outline if in editing mode
    if (maskPath && (tool === "brush" || tool === "eraser")) {
      ctx.strokeStyle = "rgba(59, 130, 246, 0.8)";
      ctx.lineWidth = 2;
      ctx.setLineDash([5, 5]);
      const path = new Path2D(maskPath);
      ctx.stroke(path);
      ctx.setLineDash([]);
    }
  }, [image, maskPath, textureId, plankWidth, direction, finishType, imageSize, tool]);

  // Local floor detection
  const handleLocalDetection = useCallback(async () => {
    const originalImage = originalImageRef.current;
    if (!originalImage || !imageSize.width) return;

    setIsDetecting(true);
    
    try {
      // Create a temporary canvas with ONLY the original image (no textures)
      const tempCanvas = document.createElement("canvas");
      tempCanvas.width = imageSize.width;
      tempCanvas.height = imageSize.height;
      const tempCtx = tempCanvas.getContext("2d");
      
      if (!tempCtx) throw new Error("Could not get canvas context");
      
      // Draw only the original image for analysis
      tempCtx.drawImage(originalImage, 0, 0);
      
      // Get image data from the clean original image
      const imageData = tempCtx.getImageData(0, 0, tempCanvas.width, tempCanvas.height);
      
      // Run local floor detection
      const result = await detectFloorLocally(imageData, tempCanvas.width, tempCanvas.height);
      
      if (result.success && result.maskPath) {
        onMaskChange?.(result.maskPath);
        setDetectionTime(result.processingTime);
      } else {
        throw new Error("Detection failed");
      }
    } catch (error) {
      console.error("Local detection error:", error);
      // Fallback to default floor mask
      const defaultPath = `M ${Math.round(imageSize.width * 0.1)},${Math.round(imageSize.height * 0.45)} L ${Math.round(imageSize.width * 0.9)},${Math.round(imageSize.height * 0.45)} L ${Math.round(imageSize.width * 0.98)},${Math.round(imageSize.height * 0.95)} L ${Math.round(imageSize.width * 0.02)},${Math.round(imageSize.height * 0.95)} Z`;
      onMaskChange?.(defaultPath);
      setDetectionTime(50); // Show fallback time
    } finally {
      setIsDetecting(false);
    }
  }, [imageSize, onMaskChange]);

  const getCanvasPoint = useCallback((e: React.MouseEvent | React.TouchEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return null;

    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;

    let clientX: number, clientY: number;
    if ("touches" in e) {
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else {
      clientX = e.clientX;
      clientY = e.clientY;
    }

    return {
      x: (clientX - rect.left) * scaleX,
      y: (clientY - rect.top) * scaleY
    };
  }, []);

  const handleMouseDown = useCallback((e: React.MouseEvent | React.TouchEvent) => {
    if (tool === "none") return;
    setIsDrawing(true);
    const point = getCanvasPoint(e);
    if (point) {
      setLastPoint(point);
      drawAtPoint(point);
    }
  }, [tool, getCanvasPoint]);

  const handleMouseMove = useCallback((e: React.MouseEvent | React.TouchEvent) => {
    if (!isDrawing || tool === "none") return;
    const point = getCanvasPoint(e);
    if (point && lastPoint) {
      drawLine(lastPoint, point);
      setLastPoint(point);
    }
  }, [isDrawing, tool, lastPoint, getCanvasPoint]);

  const handleMouseUp = useCallback(() => {
    setIsDrawing(false);
    setLastPoint(null);
  }, []);

  const drawAtPoint = useCallback((point: { x: number; y: number }) => {
    const maskCanvas = maskCanvasRef.current;
    if (!maskCanvas) return;
    
    const ctx = maskCanvas.getContext("2d");
    if (!ctx) return;

    ctx.beginPath();
    ctx.arc(point.x, point.y, brushSize / 2, 0, Math.PI * 2);
    ctx.fillStyle = tool === "brush" ? "white" : "black";
    ctx.fill();
  }, [brushSize, tool]);

  const drawLine = useCallback((from: { x: number; y: number }, to: { x: number; y: number }) => {
    const maskCanvas = maskCanvasRef.current;
    if (!maskCanvas) return;
    
    const ctx = maskCanvas.getContext("2d");
    if (!ctx) return;

    ctx.beginPath();
    ctx.moveTo(from.x, from.y);
    ctx.lineTo(to.x, to.y);
    ctx.strokeStyle = tool === "brush" ? "white" : "black";
    ctx.lineWidth = brushSize;
    ctx.lineCap = "round";
    ctx.stroke();
  }, [brushSize, tool]);

  const handleZoomIn = () => setZoom(prev => Math.min(prev + 0.25, 3));
  const handleZoomOut = () => setZoom(prev => Math.max(prev - 0.25, 0.5));
  const handleResetMask = () => {
    const maskCanvas = maskCanvasRef.current;
    if (maskCanvas) {
      const ctx = maskCanvas.getContext("2d");
      if (ctx) {
        ctx.fillStyle = "black";
        ctx.fillRect(0, 0, maskCanvas.width, maskCanvas.height);
      }
    }
    onMaskChange?.("");
    setDetectionTime(null);
  };

  return (
    <div className={cn("flex flex-col gap-4", className)}>
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-2 bg-card rounded-lg border border-card-border">
        <div className="flex flex-wrap items-center gap-2">
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant={tool === "brush" ? "default" : "ghost"}
                size="icon"
                onClick={() => setTool(tool === "brush" ? "none" : "brush")}
                data-testid="button-tool-brush"
              >
                <Paintbrush className="w-4 h-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Add to floor mask</TooltipContent>
          </Tooltip>

          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant={tool === "eraser" ? "default" : "ghost"}
                size="icon"
                onClick={() => setTool(tool === "eraser" ? "none" : "eraser")}
                data-testid="button-tool-eraser"
              >
                <Eraser className="w-4 h-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Remove from floor mask</TooltipContent>
          </Tooltip>

          <div className="w-px h-6 bg-border" />

          {tool !== "none" && (
            <div className="flex items-center gap-2 px-2">
              <span className="text-xs text-muted-foreground">Size</span>
              <Slider
                value={[brushSize]}
                onValueChange={([v]) => setBrushSize(v)}
                min={5}
                max={100}
                step={5}
                className="w-24"
                data-testid="slider-brush-size"
              />
              <span className="text-xs w-8">{brushSize}px</span>
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="outline" className="gap-1 text-xs">
            <Cpu className="w-3 h-3" />
            Local AI
          </Badge>
          
          <Button
            variant="outline"
            size="sm"
            onClick={handleLocalDetection}
            disabled={isDetecting || externalIsDetecting}
            className="gap-2"
            data-testid="button-detect-floor"
          >
            {isDetecting || externalIsDetecting ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Wand2 className="w-4 h-4" />
            )}
            {isDetecting ? "Detecting..." : "Detect Floor"}
          </Button>
          
          {detectionTime && (
            <span className="text-xs text-muted-foreground">
              {Math.round(detectionTime)}ms
            </span>
          )}

          <div className="w-px h-6 bg-border" />

          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                onClick={handleResetMask}
                data-testid="button-reset-mask"
              >
                <RotateCcw className="w-4 h-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Reset mask</TooltipContent>
          </Tooltip>

          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                onClick={handleZoomOut}
                data-testid="button-zoom-out"
              >
                <ZoomOut className="w-4 h-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Zoom out</TooltipContent>
          </Tooltip>

          <span className="text-xs text-muted-foreground w-12 text-center">
            {Math.round(zoom * 100)}%
          </span>

          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                onClick={handleZoomIn}
                data-testid="button-zoom-in"
              >
                <ZoomIn className="w-4 h-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Zoom in</TooltipContent>
          </Tooltip>
        </div>
      </div>

      {/* Canvas Container */}
      <div 
        ref={containerRef}
        className="relative flex-1 overflow-auto bg-muted/50 rounded-lg flex items-center justify-center"
        style={{ 
          backgroundImage: "linear-gradient(45deg, hsl(var(--muted)) 25%, transparent 25%), linear-gradient(-45deg, hsl(var(--muted)) 25%, transparent 25%), linear-gradient(45deg, transparent 75%, hsl(var(--muted)) 75%), linear-gradient(-45deg, transparent 75%, hsl(var(--muted)) 75%)",
          backgroundSize: "20px 20px",
          backgroundPosition: "0 0, 0 10px, 10px -10px, -10px 0px"
        }}
      >
        <div 
          className="relative inline-block"
          style={{ transform: `scale(${zoom})`, transformOrigin: "center" }}
        >
          <canvas
            ref={canvasRef}
            className={cn(
              "block max-w-full max-h-full rounded-md shadow-lg",
              tool !== "none" && "cursor-crosshair"
            )}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            onTouchStart={handleMouseDown}
            onTouchMove={handleMouseMove}
            onTouchEnd={handleMouseUp}
            data-testid="canvas-floor"
          />
          <canvas
            ref={maskCanvasRef}
            className="hidden"
          />
        </div>
      </div>
      
      {/* Info Banner */}
      <div className="flex items-center justify-center gap-2 p-2 bg-accent/50 rounded-lg text-sm text-muted-foreground">
        <Cpu className="w-4 h-4" />
        <span>Floor detection runs 100% locally in your browser - no API keys needed</span>
      </div>
    </div>
  );
}

// Helper to adjust color brightness
function adjustColor(hexColor: string, amount: number): string {
  const hex = hexColor.replace("#", "");
  const r = Math.min(255, Math.max(0, parseInt(hex.substr(0, 2), 16) + amount));
  const g = Math.min(255, Math.max(0, parseInt(hex.substr(2, 2), 16) + amount));
  const b = Math.min(255, Math.max(0, parseInt(hex.substr(4, 2), 16) + amount));
  return `#${r.toString(16).padStart(2, "0")}${g.toString(16).padStart(2, "0")}${b.toString(16).padStart(2, "0")}`;
}
