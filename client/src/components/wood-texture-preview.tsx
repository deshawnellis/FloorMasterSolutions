import { cn } from "@/lib/utils";
import { woodColors } from "@/lib/flooring-textures";
import type { FlooringTexture } from "@shared/schema";

interface WoodTexturePreviewProps {
  texture: FlooringTexture;
  plankWidth?: number;
  direction?: 0 | 90;
  finishType?: "matte" | "satin" | "gloss";
  className?: string;
  size?: "sm" | "md" | "lg";
}

export function WoodTexturePreview({
  texture,
  plankWidth = 5,
  direction = 0,
  finishType = "satin",
  className,
  size = "md"
}: WoodTexturePreviewProps) {
  const colors = woodColors[texture.id] || { base: "#C4A67C", grain: "#B09068", highlight: "#D8BA90" };
  
  // Calculate plank size based on width setting
  const plankHeightPx = size === "sm" ? 8 : size === "md" ? 12 : 16;
  const plankGap = 1;
  
  // Create realistic wood grain pattern
  const grainPattern = `
    repeating-linear-gradient(
      ${direction}deg,
      ${colors.base} 0px,
      ${colors.grain} 2px,
      ${colors.base} 4px,
      ${colors.highlight} 6px,
      ${colors.base} 8px
    )
  `;
  
  // Add plank lines
  const plankLines = direction === 0 
    ? `repeating-linear-gradient(
        0deg,
        transparent 0px,
        transparent ${plankHeightPx - plankGap}px,
        rgba(0,0,0,0.15) ${plankHeightPx - plankGap}px,
        rgba(0,0,0,0.15) ${plankHeightPx}px
      )`
    : `repeating-linear-gradient(
        90deg,
        transparent 0px,
        transparent ${plankHeightPx * 3 - plankGap}px,
        rgba(0,0,0,0.15) ${plankHeightPx * 3 - plankGap}px,
        rgba(0,0,0,0.15) ${plankHeightPx * 3}px
      )`;
  
  // Add wood grain detail
  const grainDetail = `
    repeating-linear-gradient(
      ${direction + 3}deg,
      transparent 0px,
      transparent 20px,
      ${colors.grain}22 21px,
      transparent 22px
    )
  `;
  
  // Finish overlay
  const finishOverlay = finishType === "gloss" 
    ? "linear-gradient(135deg, rgba(255,255,255,0.15) 0%, transparent 50%, rgba(255,255,255,0.1) 100%)"
    : finishType === "satin"
    ? "linear-gradient(135deg, rgba(255,255,255,0.08) 0%, transparent 60%)"
    : "none";

  const sizeClasses = {
    sm: "w-16 h-16",
    md: "w-24 h-24",
    lg: "w-32 h-32"
  };

  return (
    <div 
      className={cn(
        "rounded-md overflow-hidden",
        sizeClasses[size],
        className
      )}
      style={{
        background: `${finishOverlay}, ${plankLines}, ${grainDetail}, ${grainPattern}`,
        backgroundSize: "100% 100%",
      }}
    />
  );
}

// Generate a larger texture for the floor overlay
export function generateFloorTexture(
  textureId: string,
  width: number,
  height: number,
  plankWidth: number = 5,
  direction: 0 | 90 = 0,
  finishType: "matte" | "satin" | "gloss" = "satin"
): string {
  const colors = woodColors[textureId] || { base: "#C4A67C", grain: "#B09068", highlight: "#D8BA90" };
  
  const plankHeightPx = Math.round(plankWidth * 8);
  const plankGap = 2;
  
  const grainPattern = `
    repeating-linear-gradient(
      ${direction}deg,
      ${colors.base} 0px,
      ${colors.grain} 3px,
      ${colors.base} 6px,
      ${colors.highlight} 9px,
      ${colors.base} 12px
    )
  `;
  
  const plankLines = direction === 0 
    ? `repeating-linear-gradient(
        0deg,
        transparent 0px,
        transparent ${plankHeightPx - plankGap}px,
        rgba(0,0,0,0.2) ${plankHeightPx - plankGap}px,
        rgba(0,0,0,0.2) ${plankHeightPx}px
      )`
    : `repeating-linear-gradient(
        90deg,
        transparent 0px,
        transparent ${plankHeightPx * 4 - plankGap}px,
        rgba(0,0,0,0.2) ${plankHeightPx * 4 - plankGap}px,
        rgba(0,0,0,0.2) ${plankHeightPx * 4}px
      )`;
  
  const grainDetail = `
    repeating-linear-gradient(
      ${direction + 5}deg,
      transparent 0px,
      transparent 30px,
      ${colors.grain}33 31px,
      transparent 32px
    )
  `;
  
  const finishOverlay = finishType === "gloss" 
    ? "linear-gradient(135deg, rgba(255,255,255,0.2) 0%, transparent 50%, rgba(255,255,255,0.15) 100%)"
    : finishType === "satin"
    ? "linear-gradient(135deg, rgba(255,255,255,0.1) 0%, transparent 60%)"
    : "none";

  return `${finishOverlay}, ${plankLines}, ${grainDetail}, ${grainPattern}`;
}
