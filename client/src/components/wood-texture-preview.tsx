import { cn } from "@/lib/utils";
import { textureColors } from "@/lib/flooring-textures";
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
  const colors = textureColors[texture.id] || { base: "#C4A67C", secondary: "#B09068", accent: "#D8BA90" };
  
  const sizeClasses = {
    sm: "w-16 h-16",
    md: "w-24 h-24",
    lg: "w-32 h-32"
  };

  let backgroundStyle = "";

  if (texture.type === "wood") {
    backgroundStyle = generateWoodPattern(colors, direction, finishType, size);
  } else if (texture.type === "tile") {
    backgroundStyle = generateTilePattern(colors, finishType, size);
  } else if (texture.type === "carpet") {
    backgroundStyle = generateCarpetPattern(colors, finishType, size);
  }

  return (
    <div 
      className={cn(
        "rounded-md overflow-hidden",
        sizeClasses[size],
        className
      )}
      style={{
        background: backgroundStyle,
        backgroundSize: "100% 100%",
      }}
    />
  );
}

function generateWoodPattern(
  colors: { base: string; secondary: string; accent: string },
  direction: 0 | 90,
  finishType: string,
  size: "sm" | "md" | "lg"
): string {
  const plankHeightPx = size === "sm" ? 8 : size === "md" ? 12 : 16;
  const plankGap = 1;
  
  const grainPattern = `
    repeating-linear-gradient(
      ${direction}deg,
      ${colors.base} 0px,
      ${colors.secondary} 2px,
      ${colors.base} 4px,
      ${colors.accent} 6px,
      ${colors.base} 8px
    )
  `;
  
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
  
  const grainDetail = `
    repeating-linear-gradient(
      ${direction + 3}deg,
      transparent 0px,
      transparent 20px,
      ${colors.secondary}22 21px,
      transparent 22px
    )
  `;
  
  const finishOverlay = finishType === "gloss" 
    ? "linear-gradient(135deg, rgba(255,255,255,0.15) 0%, transparent 50%, rgba(255,255,255,0.1) 100%)"
    : finishType === "satin"
    ? "linear-gradient(135deg, rgba(255,255,255,0.08) 0%, transparent 60%)"
    : "none";

  return `${finishOverlay}, ${plankLines}, ${grainDetail}, ${grainPattern}`;
}

function generateTilePattern(
  colors: { base: string; secondary: string; accent: string },
  finishType: string,
  size: "sm" | "md" | "lg"
): string {
  const tileSize = size === "sm" ? 16 : size === "md" ? 24 : 32;
  const groutWidth = 2;
  const groutColor = "rgba(120, 120, 120, 0.4)";
  
  const tileGrid = `
    repeating-linear-gradient(
      0deg,
      ${groutColor} 0px,
      ${groutColor} ${groutWidth}px,
      transparent ${groutWidth}px,
      transparent ${tileSize}px
    ),
    repeating-linear-gradient(
      90deg,
      ${groutColor} 0px,
      ${groutColor} ${groutWidth}px,
      transparent ${groutWidth}px,
      transparent ${tileSize}px
    )
  `;
  
  const marbleVeins = colors.secondary !== colors.base ? `
    repeating-linear-gradient(
      45deg,
      transparent 0px,
      transparent 15px,
      ${colors.secondary}40 16px,
      transparent 17px
    ),
    repeating-linear-gradient(
      -45deg,
      transparent 0px,
      transparent 20px,
      ${colors.secondary}30 21px,
      transparent 22px
    )
  ` : "";
  
  const finishOverlay = finishType === "gloss" 
    ? "linear-gradient(135deg, rgba(255,255,255,0.25) 0%, transparent 50%, rgba(255,255,255,0.2) 100%)"
    : finishType === "satin"
    ? "linear-gradient(135deg, rgba(255,255,255,0.12) 0%, transparent 60%)"
    : "none";

  const baseColor = `linear-gradient(0deg, ${colors.base}, ${colors.base})`;
  
  return marbleVeins 
    ? `${finishOverlay}, ${tileGrid}, ${marbleVeins}, ${baseColor}`
    : `${finishOverlay}, ${tileGrid}, ${baseColor}`;
}

function generateCarpetPattern(
  colors: { base: string; secondary: string; accent: string },
  finishType: string,
  size: "sm" | "md" | "lg"
): string {
  const dotSize = size === "sm" ? 2 : size === "md" ? 3 : 4;
  const spacing = size === "sm" ? 4 : size === "md" ? 6 : 8;
  
  const carpetTexture = `
    radial-gradient(
      circle at ${spacing / 2}px ${spacing / 2}px,
      ${colors.secondary}40 0px,
      ${colors.secondary}40 ${dotSize / 2}px,
      transparent ${dotSize / 2}px
    )
  `;
  
  const noiseTexture = `
    repeating-linear-gradient(
      45deg,
      transparent 0px,
      transparent 2px,
      ${colors.secondary}15 2px,
      ${colors.secondary}15 3px
    ),
    repeating-linear-gradient(
      -45deg,
      transparent 0px,
      transparent 2px,
      ${colors.secondary}10 2px,
      ${colors.secondary}10 3px
    )
  `;
  
  const baseColor = `linear-gradient(0deg, ${colors.base}, ${colors.base})`;
  
  return `${carpetTexture}, ${noiseTexture}, ${baseColor}`;
}

export function generateFloorTexture(
  textureId: string,
  width: number,
  height: number,
  plankWidth: number = 5,
  direction: 0 | 90 = 0,
  finishType: "matte" | "satin" | "gloss" = "satin",
  flooringType: "wood" | "tile" | "carpet" = "wood"
): string {
  const colors = textureColors[textureId] || { base: "#C4A67C", secondary: "#B09068", accent: "#D8BA90" };
  
  if (flooringType === "tile") {
    return generateTileFloorPattern(colors, finishType);
  } else if (flooringType === "carpet") {
    return generateCarpetFloorPattern(colors);
  }
  
  return generateWoodFloorPattern(colors, plankWidth, direction, finishType);
}

function generateWoodFloorPattern(
  colors: { base: string; secondary: string; accent: string },
  plankWidth: number,
  direction: 0 | 90,
  finishType: string
): string {
  const plankHeightPx = Math.round(plankWidth * 8);
  const plankGap = 2;
  
  const grainPattern = `
    repeating-linear-gradient(
      ${direction}deg,
      ${colors.base} 0px,
      ${colors.secondary} 3px,
      ${colors.base} 6px,
      ${colors.accent} 9px,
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
      ${colors.secondary}33 31px,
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

function generateTileFloorPattern(
  colors: { base: string; secondary: string; accent: string },
  finishType: string
): string {
  const tileSize = 48;
  const groutWidth = 3;
  const groutColor = "rgba(100, 100, 100, 0.5)";
  
  const tileGrid = `
    repeating-linear-gradient(
      0deg,
      ${groutColor} 0px,
      ${groutColor} ${groutWidth}px,
      transparent ${groutWidth}px,
      transparent ${tileSize}px
    ),
    repeating-linear-gradient(
      90deg,
      ${groutColor} 0px,
      ${groutColor} ${groutWidth}px,
      transparent ${groutWidth}px,
      transparent ${tileSize}px
    )
  `;
  
  const marbleVeins = colors.secondary !== colors.base ? `
    repeating-linear-gradient(
      35deg,
      transparent 0px,
      transparent 25px,
      ${colors.secondary}35 26px,
      transparent 27px
    ),
    repeating-linear-gradient(
      -35deg,
      transparent 0px,
      transparent 30px,
      ${colors.secondary}25 31px,
      transparent 32px
    )
  ` : "";
  
  const finishOverlay = finishType === "gloss" 
    ? "linear-gradient(135deg, rgba(255,255,255,0.3) 0%, transparent 50%, rgba(255,255,255,0.25) 100%)"
    : finishType === "satin"
    ? "linear-gradient(135deg, rgba(255,255,255,0.15) 0%, transparent 60%)"
    : "none";

  const baseColor = `linear-gradient(0deg, ${colors.base}, ${colors.base})`;
  
  return marbleVeins 
    ? `${finishOverlay}, ${tileGrid}, ${marbleVeins}, ${baseColor}`
    : `${finishOverlay}, ${tileGrid}, ${baseColor}`;
}

function generateCarpetFloorPattern(
  colors: { base: string; secondary: string; accent: string }
): string {
  const carpetTexture = `
    radial-gradient(
      circle at 4px 4px,
      ${colors.secondary}35 0px,
      ${colors.secondary}35 2px,
      transparent 2px
    )
  `;
  
  const noiseTexture = `
    repeating-linear-gradient(
      45deg,
      transparent 0px,
      transparent 3px,
      ${colors.secondary}12 3px,
      ${colors.secondary}12 4px
    ),
    repeating-linear-gradient(
      -45deg,
      transparent 0px,
      transparent 3px,
      ${colors.secondary}08 3px,
      ${colors.secondary}08 4px
    )
  `;
  
  const baseColor = `linear-gradient(0deg, ${colors.base}, ${colors.base})`;
  
  return `${carpetTexture}, ${noiseTexture}, ${baseColor}`;
}
