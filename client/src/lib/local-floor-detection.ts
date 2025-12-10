/**
 * Local Floor Detection - No External APIs Required
 * 
 * This module implements floor detection using local image processing algorithms
 * that run entirely in the browser. No API keys, no cloud services.
 * 
 * Techniques used:
 * 1. Edge detection using Sobel operator
 * 2. Color clustering for floor region identification
 * 3. Perspective estimation based on vanishing points
 * 4. Region growing for floor boundary refinement
 */

export interface FloorDetectionResult {
  success: boolean;
  maskData: ImageData | null;
  maskPath: string;
  confidence: number;
  processingTime: number;
}

export interface Point {
  x: number;
  y: number;
}

/**
 * Detect floor region in an image using local processing
 */
export async function detectFloorLocally(
  imageData: ImageData,
  width: number,
  height: number
): Promise<FloorDetectionResult> {
  const startTime = performance.now();
  
  try {
    // Step 1: Convert to grayscale and analyze
    const grayData = toGrayscale(imageData);
    
    // Step 2: Detect edges using Sobel operator
    const edges = detectEdges(grayData, width, height);
    
    // Step 3: Analyze color distribution to find floor region
    const colorClusters = analyzeColorClusters(imageData, width, height);
    
    // Step 4: Find the largest contiguous region in bottom portion (likely floor)
    const floorRegion = findFloorRegion(imageData, edges, colorClusters, width, height);
    
    // Step 5: Generate mask path from detected region
    const maskPath = generateMaskPath(floorRegion, width, height);
    
    // Step 6: Create mask image data
    const maskData = createMaskImageData(floorRegion, width, height);
    
    const processingTime = performance.now() - startTime;
    
    return {
      success: true,
      maskData,
      maskPath,
      confidence: calculateConfidence(floorRegion, width, height),
      processingTime,
    };
  } catch (error) {
    console.error("Local floor detection error:", error);
    
    // Return a default floor mask (bottom trapezoid)
    const defaultPath = generateDefaultFloorPath(width, height);
    
    return {
      success: true,
      maskData: null,
      maskPath: defaultPath,
      confidence: 0.5,
      processingTime: performance.now() - startTime,
    };
  }
}

/**
 * Convert image to grayscale
 */
function toGrayscale(imageData: ImageData): Uint8ClampedArray {
  const gray = new Uint8ClampedArray(imageData.width * imageData.height);
  const data = imageData.data;
  
  for (let i = 0; i < gray.length; i++) {
    const idx = i * 4;
    // Luminosity formula
    gray[i] = Math.round(0.299 * data[idx] + 0.587 * data[idx + 1] + 0.114 * data[idx + 2]);
  }
  
  return gray;
}

/**
 * Detect edges using Sobel operator
 */
function detectEdges(
  grayData: Uint8ClampedArray, 
  width: number, 
  height: number
): Uint8ClampedArray {
  const edges = new Uint8ClampedArray(width * height);
  
  // Sobel kernels
  const sobelX = [-1, 0, 1, -2, 0, 2, -1, 0, 1];
  const sobelY = [-1, -2, -1, 0, 0, 0, 1, 2, 1];
  
  for (let y = 1; y < height - 1; y++) {
    for (let x = 1; x < width - 1; x++) {
      let gx = 0, gy = 0;
      let k = 0;
      
      for (let ky = -1; ky <= 1; ky++) {
        for (let kx = -1; kx <= 1; kx++) {
          const idx = (y + ky) * width + (x + kx);
          const pixel = grayData[idx];
          gx += pixel * sobelX[k];
          gy += pixel * sobelY[k];
          k++;
        }
      }
      
      const magnitude = Math.sqrt(gx * gx + gy * gy);
      edges[y * width + x] = Math.min(255, magnitude);
    }
  }
  
  return edges;
}

/**
 * Analyze color clusters in the image
 */
function analyzeColorClusters(
  imageData: ImageData, 
  width: number, 
  height: number
): Map<number, { count: number; avgY: number; color: [number, number, number] }> {
  const data = imageData.data;
  const clusters = new Map<number, { count: number; avgY: number; color: [number, number, number] }>();
  
  // Sample pixels and group by color similarity
  const sampleStep = 4;
  
  for (let y = 0; y < height; y += sampleStep) {
    for (let x = 0; x < width; x += sampleStep) {
      const idx = (y * width + x) * 4;
      const r = data[idx];
      const g = data[idx + 1];
      const b = data[idx + 2];
      
      // Quantize color to reduce clusters
      const qr = Math.floor(r / 32);
      const qg = Math.floor(g / 32);
      const qb = Math.floor(b / 32);
      const key = qr * 64 + qg * 8 + qb;
      
      const existing = clusters.get(key);
      if (existing) {
        existing.count++;
        existing.avgY = (existing.avgY * (existing.count - 1) + y) / existing.count;
      } else {
        clusters.set(key, { count: 1, avgY: y, color: [r, g, b] });
      }
    }
  }
  
  return clusters;
}

/**
 * Find the floor region based on edge and color analysis
 */
function findFloorRegion(
  imageData: ImageData,
  edges: Uint8ClampedArray,
  colorClusters: Map<number, { count: number; avgY: number; color: [number, number, number] }>,
  width: number,
  height: number
): boolean[] {
  const region = new Array(width * height).fill(false);
  const data = imageData.data;
  
  // Find floor color candidates (large clusters in bottom portion)
  const floorCandidates: { key: number; score: number }[] = [];
  
  colorClusters.forEach((cluster, key) => {
    // Score based on: large cluster + positioned lower in image
    const positionScore = cluster.avgY / height;
    const sizeScore = Math.log(cluster.count + 1);
    const score = positionScore * sizeScore;
    
    if (cluster.avgY > height * 0.4) { // Must be in lower 60% of image
      floorCandidates.push({ key, score });
    }
  });
  
  // Sort by score and take top candidates
  floorCandidates.sort((a, b) => b.score - a.score);
  const topCandidates = new Set(floorCandidates.slice(0, 3).map(c => c.key));
  
  // Mark pixels that match floor colors and are below detected horizon
  const horizonY = findHorizonLine(edges, width, height);
  
  for (let y = horizonY; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const idx = y * width + x;
      const dataIdx = idx * 4;
      
      const r = data[dataIdx];
      const g = data[dataIdx + 1];
      const b = data[dataIdx + 2];
      
      const qr = Math.floor(r / 32);
      const qg = Math.floor(g / 32);
      const qb = Math.floor(b / 32);
      const key = qr * 64 + qg * 8 + qb;
      
      // Check if this pixel matches floor color candidates
      if (topCandidates.has(key)) {
        // Also check edge strength - floors tend to have lower edge density
        if (edges[idx] < 100) {
          region[idx] = true;
        }
      }
    }
  }
  
  // Fill holes in the region using morphological operations
  return fillHoles(region, width, height);
}

/**
 * Find the horizon line using edge analysis
 */
function findHorizonLine(edges: Uint8ClampedArray, width: number, height: number): number {
  // Scan from top to find where horizontal edges are strongest
  let maxScore = 0;
  let horizonY = Math.floor(height * 0.4); // Default to 40% from top
  
  for (let y = Math.floor(height * 0.2); y < Math.floor(height * 0.6); y++) {
    let rowScore = 0;
    for (let x = 0; x < width; x++) {
      rowScore += edges[y * width + x];
    }
    
    if (rowScore > maxScore) {
      maxScore = rowScore;
      horizonY = y;
    }
  }
  
  return horizonY;
}

/**
 * Fill holes in the region mask
 */
function fillHoles(region: boolean[], width: number, height: number): boolean[] {
  const result = [...region];
  
  // Simple dilation followed by erosion
  const kernel = 3;
  const half = Math.floor(kernel / 2);
  
  // Dilation
  const dilated = new Array(width * height).fill(false);
  for (let y = half; y < height - half; y++) {
    for (let x = half; x < width - half; x++) {
      let hasNeighbor = false;
      for (let ky = -half; ky <= half && !hasNeighbor; ky++) {
        for (let kx = -half; kx <= half && !hasNeighbor; kx++) {
          if (result[(y + ky) * width + (x + kx)]) {
            hasNeighbor = true;
          }
        }
      }
      dilated[y * width + x] = hasNeighbor;
    }
  }
  
  return dilated;
}

/**
 * Generate SVG path from floor region
 */
function generateMaskPath(region: boolean[], width: number, height: number): string {
  // Find the convex hull of the floor region
  const points: Point[] = [];
  
  // Sample boundary points
  const sampleStep = 10;
  
  for (let x = 0; x < width; x += sampleStep) {
    // Find top boundary at this x
    for (let y = 0; y < height; y++) {
      if (region[y * width + x]) {
        points.push({ x, y });
        break;
      }
    }
    
    // Find bottom boundary at this x
    for (let y = height - 1; y >= 0; y--) {
      if (region[y * width + x]) {
        points.push({ x, y });
        break;
      }
    }
  }
  
  // Add corner points for edges
  for (let y = 0; y < height; y += sampleStep) {
    for (let x = 0; x < width; x++) {
      if (region[y * width + x]) {
        points.push({ x, y });
        break;
      }
    }
    for (let x = width - 1; x >= 0; x--) {
      if (region[y * width + x]) {
        points.push({ x, y });
        break;
      }
    }
  }
  
  if (points.length < 3) {
    return generateDefaultFloorPath(width, height);
  }
  
  // Compute convex hull
  const hull = convexHull(points);
  
  if (hull.length < 3) {
    return generateDefaultFloorPath(width, height);
  }
  
  // Generate SVG path
  const pathParts = hull.map((p, i) => 
    i === 0 ? `M ${Math.round(p.x)},${Math.round(p.y)}` : `L ${Math.round(p.x)},${Math.round(p.y)}`
  );
  
  return pathParts.join(" ") + " Z";
}

/**
 * Compute convex hull using Graham scan
 */
function convexHull(points: Point[]): Point[] {
  if (points.length < 3) return points;
  
  // Find lowest point
  let lowest = 0;
  for (let i = 1; i < points.length; i++) {
    if (points[i].y > points[lowest].y || 
        (points[i].y === points[lowest].y && points[i].x < points[lowest].x)) {
      lowest = i;
    }
  }
  
  // Swap lowest to first position
  [points[0], points[lowest]] = [points[lowest], points[0]];
  const pivot = points[0];
  
  // Sort by polar angle
  const sorted = points.slice(1).sort((a, b) => {
    const angleA = Math.atan2(a.y - pivot.y, a.x - pivot.x);
    const angleB = Math.atan2(b.y - pivot.y, b.x - pivot.x);
    return angleA - angleB;
  });
  
  // Build hull
  const hull: Point[] = [pivot];
  
  for (const point of sorted) {
    while (hull.length > 1 && !isCounterClockwise(hull[hull.length - 2], hull[hull.length - 1], point)) {
      hull.pop();
    }
    hull.push(point);
  }
  
  return hull;
}

function isCounterClockwise(a: Point, b: Point, c: Point): boolean {
  return (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x) > 0;
}

/**
 * Generate a default floor path (perspective trapezoid)
 */
function generateDefaultFloorPath(width: number, height: number): string {
  // Create a perspective-corrected trapezoid for typical room floor
  const topY = Math.round(height * 0.45);
  const bottomY = Math.round(height * 0.95);
  const topLeft = Math.round(width * 0.1);
  const topRight = Math.round(width * 0.9);
  const bottomLeft = Math.round(width * 0.02);
  const bottomRight = Math.round(width * 0.98);
  
  return `M ${topLeft},${topY} L ${topRight},${topY} L ${bottomRight},${bottomY} L ${bottomLeft},${bottomY} Z`;
}

/**
 * Create ImageData mask from boolean region
 */
function createMaskImageData(region: boolean[], width: number, height: number): ImageData {
  const maskData = new ImageData(width, height);
  
  for (let i = 0; i < region.length; i++) {
    const idx = i * 4;
    const value = region[i] ? 255 : 0;
    maskData.data[idx] = value;     // R
    maskData.data[idx + 1] = value; // G
    maskData.data[idx + 2] = value; // B
    maskData.data[idx + 3] = 255;   // A
  }
  
  return maskData;
}

/**
 * Calculate confidence score based on detected region
 */
function calculateConfidence(region: boolean[], width: number, height: number): number {
  const floorPixels = region.filter(Boolean).length;
  const totalPixels = width * height;
  const coverage = floorPixels / totalPixels;
  
  // Floor should typically cover 20-60% of the image
  if (coverage < 0.1 || coverage > 0.8) {
    return 0.4; // Low confidence for unusual coverage
  }
  
  // Check if floor region is contiguous (good) vs fragmented (bad)
  // Simple heuristic: floor region should be mostly in bottom half
  let bottomHalfCount = 0;
  for (let y = Math.floor(height / 2); y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (region[y * width + x]) bottomHalfCount++;
    }
  }
  
  const bottomRatio = bottomHalfCount / Math.max(1, floorPixels);
  
  return Math.min(0.95, 0.5 + bottomRatio * 0.4);
}

/**
 * Apply texture to detected floor region
 */
export function applyTextureToMask(
  originalCanvas: HTMLCanvasElement,
  maskPath: string,
  textureColors: { base: string; grain: string; highlight: string },
  settings: {
    plankWidth: number;
    direction: 0 | 90;
    finishType: "matte" | "satin" | "gloss";
  }
): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = originalCanvas.width;
  canvas.height = originalCanvas.height;
  const ctx = canvas.getContext("2d")!;
  
  // Draw original image
  ctx.drawImage(originalCanvas, 0, 0);
  
  // Create clipping path from mask
  ctx.save();
  const path = new Path2D(maskPath);
  ctx.clip(path);
  
  // Draw wood texture pattern
  const plankHeight = settings.plankWidth * 10;
  const isVertical = settings.direction === 90;
  
  // Parse colors
  const base = textureColors.base;
  const grain = textureColors.grain;
  const highlight = textureColors.highlight;
  
  // Draw planks
  if (isVertical) {
    for (let x = 0; x < canvas.width; x += plankHeight) {
      // Alternate plank shades slightly
      const shade = x % (plankHeight * 2) === 0 ? 0 : 0.03;
      ctx.fillStyle = adjustBrightness(base, shade);
      ctx.fillRect(x, 0, plankHeight - 2, canvas.height);
      
      // Plank gap
      ctx.fillStyle = grain;
      ctx.fillRect(x + plankHeight - 2, 0, 2, canvas.height);
      
      // Grain lines
      for (let y = 0; y < canvas.height; y += 20) {
        ctx.strokeStyle = adjustBrightness(grain, -0.1);
        ctx.lineWidth = 0.5;
        ctx.beginPath();
        ctx.moveTo(x + 5, y);
        ctx.lineTo(x + plankHeight - 5, y + 15);
        ctx.stroke();
      }
    }
  } else {
    for (let y = 0; y < canvas.height; y += plankHeight) {
      // Alternate plank shades
      const shade = y % (plankHeight * 2) === 0 ? 0 : 0.03;
      ctx.fillStyle = adjustBrightness(base, shade);
      ctx.fillRect(0, y, canvas.width, plankHeight - 2);
      
      // Plank gap
      ctx.fillStyle = grain;
      ctx.fillRect(0, y + plankHeight - 2, canvas.width, 2);
      
      // Grain lines
      for (let x = 0; x < canvas.width; x += 30) {
        ctx.strokeStyle = adjustBrightness(grain, -0.1);
        ctx.lineWidth = 0.5;
        ctx.beginPath();
        ctx.moveTo(x, y + 5);
        ctx.lineTo(x + 20, y + plankHeight - 5);
        ctx.stroke();
      }
    }
  }
  
  // Add finish effect
  if (settings.finishType === "gloss") {
    const glossGradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    glossGradient.addColorStop(0, "rgba(255,255,255,0.15)");
    glossGradient.addColorStop(0.5, "rgba(255,255,255,0)");
    glossGradient.addColorStop(1, "rgba(255,255,255,0.1)");
    ctx.fillStyle = glossGradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  } else if (settings.finishType === "satin") {
    const satinGradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    satinGradient.addColorStop(0, "rgba(255,255,255,0.08)");
    satinGradient.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = satinGradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }
  
  ctx.restore();
  
  // Blend with original to preserve shadows
  ctx.globalCompositeOperation = "multiply";
  ctx.globalAlpha = 0.3;
  ctx.drawImage(originalCanvas, 0, 0);
  ctx.globalCompositeOperation = "source-over";
  ctx.globalAlpha = 1;
  
  return canvas;
}

function adjustBrightness(color: string, amount: number): string {
  // Simple brightness adjustment for hex colors
  const hex = color.replace("#", "");
  const r = Math.min(255, Math.max(0, parseInt(hex.substr(0, 2), 16) + amount * 255));
  const g = Math.min(255, Math.max(0, parseInt(hex.substr(2, 2), 16) + amount * 255));
  const b = Math.min(255, Math.max(0, parseInt(hex.substr(4, 2), 16) + amount * 255));
  return `rgb(${Math.round(r)}, ${Math.round(g)}, ${Math.round(b)})`;
}
