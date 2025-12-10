import { useRef, useState, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { 
  Paintbrush, 
  Eraser, 
  RotateCcw, 
  Wand2,
  ZoomIn,
  ZoomOut,
  Loader2
} from "lucide-react";
import { cn } from "@/lib/utils";
import { generateFloorTexture } from "./wood-texture-preview";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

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
  isDetecting,
  onDetectFloor,
  className
}: FloorCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const maskCanvasRef = useRef<HTMLCanvasElement>(null);
  const [tool, setTool] = useState<Tool>("none");
  const [brushSize, setBrushSize] = useState(30);
  const [zoom, setZoom] = useState(1);
  const [isDrawing, setIsDrawing] = useState(false);
  const [imageSize, setImageSize] = useState({ width: 0, height: 0 });
  const [lastPoint, setLastPoint] = useState<{ x: number; y: number } | null>(null);

  // Load and display the image
  useEffect(() => {
    const img = new Image();
    img.onload = () => {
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
    if (!canvas || !maskCanvas || !imageSize.width) return;

    const ctx = canvas.getContext("2d");
    const maskCtx = maskCanvas.getContext("2d");
    if (!ctx || !maskCtx) return;

    // Clear and redraw original image
    const img = new Image();
    img.onload = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0);

      // Apply floor texture if we have a mask and texture
      if (maskPath && textureId) {
        // Draw mask to mask canvas
        maskCtx.clearRect(0, 0, maskCanvas.width, maskCanvas.height);
        maskCtx.fillStyle = "black";
        maskCtx.fillRect(0, 0, maskCanvas.width, maskCanvas.height);
        maskCtx.fillStyle = "white";
        
        // Parse and draw the mask path
        const path = new Path2D(maskPath);
        maskCtx.fill(path);

        // Create texture pattern
        const textureCanvas = document.createElement("canvas");
        textureCanvas.width = 200;
        textureCanvas.height = 200;
        const textureCtx = textureCanvas.getContext("2d");
        if (textureCtx) {
          const gradient = generateFloorTexture(textureId, 200, 200, plankWidth, direction, finishType);
          textureCtx.fillStyle = gradient.split(",")[3]?.trim() || "#C4A67C";
          textureCtx.fillRect(0, 0, 200, 200);
        }

        // Apply texture with mask
        ctx.globalCompositeOperation = "source-over";
        
        // Save the mask data
        const maskData = maskCtx.getImageData(0, 0, maskCanvas.width, maskCanvas.height);
        
        // Create textured floor layer
        const floorCanvas = document.createElement("canvas");
        floorCanvas.width = canvas.width;
        floorCanvas.height = canvas.height;
        const floorCtx = floorCanvas.getContext("2d");
        if (floorCtx) {
          // Fill with wood color (simplified texture)
          const { woodColors } = require("@/lib/flooring-textures");
          const colors = woodColors[textureId] || { base: "#C4A67C" };
          
          // Create gradient pattern for planks
          const plankHeight = plankWidth * 8;
          for (let y = 0; y < canvas.height; y += plankHeight) {
            floorCtx.fillStyle = colors.base;
            floorCtx.fillRect(0, y, canvas.width, plankHeight - 2);
            floorCtx.fillStyle = colors.grain;
            floorCtx.fillRect(0, y + plankHeight - 2, canvas.width, 2);
          }
          
          // Apply mask to floor texture
          const floorData = floorCtx.getImageData(0, 0, canvas.width, canvas.height);
          for (let i = 0; i < maskData.data.length; i += 4) {
            const alpha = maskData.data[i] / 255;
            floorData.data[i + 3] = Math.round(floorData.data[i + 3] * alpha * 0.85);
          }
          floorCtx.putImageData(floorData, 0, 0);
          
          // Draw floor over original image
          ctx.drawImage(floorCanvas, 0, 0);
        }
      }
    };
    img.src = image;
  }, [image, maskPath, textureId, plankWidth, direction, finishType, imageSize]);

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
  };

  return (
    <div className={cn("flex flex-col gap-4", className)}>
      {/* Toolbar */}
      <div className="flex items-center justify-between gap-4 p-2 bg-card rounded-lg border border-card-border">
        <div className="flex items-center gap-2">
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
            <TooltipContent>Add to mask</TooltipContent>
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
            <TooltipContent>Remove from mask</TooltipContent>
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

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={onDetectFloor}
            disabled={isDetecting}
            className="gap-2"
            data-testid="button-detect-floor"
          >
            {isDetecting ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Wand2 className="w-4 h-4" />
            )}
            {isDetecting ? "Detecting..." : "AI Detect Floor"}
          </Button>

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
        className="relative flex-1 overflow-auto bg-muted/50 rounded-lg"
        style={{ 
          backgroundImage: "linear-gradient(45deg, hsl(var(--muted)) 25%, transparent 25%), linear-gradient(-45deg, hsl(var(--muted)) 25%, transparent 25%), linear-gradient(45deg, transparent 75%, hsl(var(--muted)) 75%), linear-gradient(-45deg, transparent 75%, hsl(var(--muted)) 75%)",
          backgroundSize: "20px 20px",
          backgroundPosition: "0 0, 0 10px, 10px -10px, -10px 0px"
        }}
      >
        <div 
          className="relative inline-block min-w-full min-h-full"
          style={{ transform: `scale(${zoom})`, transformOrigin: "center" }}
        >
          <canvas
            ref={canvasRef}
            className={cn(
              "block max-w-full max-h-full mx-auto",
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
    </div>
  );
}
