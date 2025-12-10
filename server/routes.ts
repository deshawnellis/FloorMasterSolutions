import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import OpenAI from "openai";
import { woodColors } from "../client/src/lib/flooring-textures";

// the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user
// Initialize OpenAI client only if API key is available
const openai = process.env.OPENAI_API_KEY 
  ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
  : null;

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  // Floor detection using OpenAI Vision API
  app.post("/api/detect-floor", async (req, res) => {
    try {
      const { image } = req.body;
      
      if (!image) {
        return res.status(400).json({ success: false, error: "No image provided" });
      }

      // Check if OpenAI is configured
      if (!openai) {
        // Return a default floor mask when AI is not available
        const defaultMask = "M 50,350 L 750,350 L 780,580 L 20,580 Z";
        return res.json({
          success: true,
          maskPath: defaultMask,
          confidence: 0.5,
          error: "AI detection requires OpenAI API key. Using estimated floor area.",
        });
      }

      // Extract base64 data if it includes the data URL prefix
      const base64Image = image.includes("base64,") 
        ? image.split("base64,")[1] 
        : image;

      try {
        // Use OpenAI Vision to analyze the image and identify floor boundaries
        const response = await openai.chat.completions.create({
          model: "gpt-5",
          messages: [
            {
              role: "system",
              content: `You are an expert at analyzing room photographs to identify floor areas. 
              When given an image, analyze it and return a JSON object with floor boundary coordinates.
              The coordinates should be normalized (0-1 range) for the SVG viewBox.
              Focus on identifying the actual floor surface, excluding furniture, rugs, and walls.
              Return in this JSON format: { "points": [{"x": 0.1, "y": 0.6}, {"x": 0.9, "y": 0.6}, {"x": 0.95, "y": 1}, {"x": 0.05, "y": 1}], "confidence": 0.85 }`
            },
            {
              role: "user",
              content: [
                {
                  type: "text",
                  text: "Analyze this room image and identify the floor boundaries. Return the coordinates as a JSON object with points array representing the floor polygon vertices (normalized 0-1 coordinates) and a confidence score."
                },
                {
                  type: "image_url",
                  image_url: {
                    url: `data:image/jpeg;base64,${base64Image}`
                  }
                }
              ]
            }
          ],
          response_format: { type: "json_object" },
          max_completion_tokens: 1024,
        });

        const content = response.choices[0].message.content;
        if (!content) {
          throw new Error("No response from AI");
        }

        const result = JSON.parse(content);
        
        // Convert normalized coordinates to SVG path
        // Assuming 800x600 viewBox for the canvas
        const width = 800;
        const height = 600;
        
        if (result.points && result.points.length >= 3) {
          const pathPoints = result.points.map((p: { x: number; y: number }, i: number) => {
            const x = Math.round(p.x * width);
            const y = Math.round(p.y * height);
            return i === 0 ? `M ${x},${y}` : `L ${x},${y}`;
          });
          
          const maskPath = pathPoints.join(" ") + " Z";
          
          return res.json({
            success: true,
            maskPath,
            maskPoints: result.points,
            confidence: result.confidence || 0.7,
          });
        }

        // Fallback if points are invalid
        throw new Error("Invalid floor detection result");

      } catch (aiError: any) {
        console.error("AI floor detection error:", aiError);
        
        // Provide a reasonable default floor mask (bottom half of image)
        const defaultMask = "M 50,350 L 750,350 L 780,580 L 20,580 Z";
        
        return res.json({
          success: true,
          maskPath: defaultMask,
          confidence: 0.5,
          error: "Using estimated floor area. You can refine it with the brush tools.",
        });
      }

    } catch (error: any) {
      console.error("Floor detection error:", error);
      return res.status(500).json({ 
        success: false, 
        error: error.message || "Failed to detect floor" 
      });
    }
  });

  // Apply flooring texture to image
  app.post("/api/apply-flooring", async (req, res) => {
    try {
      const { image, mask, textureId, settings } = req.body;
      
      if (!image || !mask || !textureId) {
        return res.status(400).json({ 
          success: false, 
          error: "Missing required parameters" 
        });
      }

      // For now, return the original image as the processed image
      // In a full implementation, this would use Canvas or Sharp to:
      // 1. Parse the mask SVG path
      // 2. Generate the wood texture pattern
      // 3. Apply perspective transformation
      // 4. Blend with original image preserving shadows
      
      // Get wood colors for the selected texture
      const colors = woodColors[textureId] || { 
        base: "#C4A67C", 
        grain: "#B09068", 
        highlight: "#D8BA90" 
      };

      // For demo purposes, we'll enhance the image with overlay info
      // A production version would do actual image processing
      return res.json({
        success: true,
        processedImage: image, // Would be the actually processed image
        textureApplied: textureId,
        settings,
        colors,
      });

    } catch (error: any) {
      console.error("Apply flooring error:", error);
      return res.status(500).json({ 
        success: false, 
        error: error.message || "Failed to apply flooring" 
      });
    }
  });

  // Generate PDF proposal
  app.post("/api/generate-pdf", async (req, res) => {
    try {
      const { project } = req.body;
      
      if (!project) {
        return res.status(400).json({ 
          success: false, 
          error: "No project data provided" 
        });
      }

      // Generate a simple PDF
      // In production, you would use a proper PDF library like pdfkit or puppeteer
      const { jsPDF } = await import("jspdf");
      const doc = new jsPDF();
      
      // Header
      doc.setFontSize(24);
      doc.text("Flooring Proposal", 20, 30);
      
      doc.setFontSize(12);
      doc.text(`Project: ${project.name}`, 20, 45);
      
      if (project.customerName) {
        doc.text(`Customer: ${project.customerName}`, 20, 55);
      }
      if (project.address) {
        doc.text(`Address: ${project.address}`, 20, 65);
      }
      
      doc.text(`Date: ${new Date().toLocaleDateString()}`, 20, 75);
      
      // Rooms
      let yPos = 95;
      doc.setFontSize(16);
      doc.text("Room Details", 20, yPos);
      yPos += 15;
      
      doc.setFontSize(11);
      let totalCost = 0;
      
      for (const room of project.rooms || []) {
        doc.text(`${room.name}`, 20, yPos);
        yPos += 8;
        
        if (room.squareFeet) {
          doc.text(`  Area: ${room.squareFeet} sq ft`, 25, yPos);
          yPos += 6;
        }
        
        if (room.pricePerSqFt && room.squareFeet) {
          const roomCost = room.squareFeet * room.pricePerSqFt;
          totalCost += roomCost;
          doc.text(`  Price: $${room.pricePerSqFt}/sq ft = $${roomCost.toFixed(2)}`, 25, yPos);
          yPos += 6;
        }
        
        if (room.notes) {
          doc.text(`  Notes: ${room.notes.substring(0, 50)}...`, 25, yPos);
          yPos += 6;
        }
        
        yPos += 8;
        
        if (yPos > 270) {
          doc.addPage();
          yPos = 20;
        }
      }
      
      // Total
      if (totalCost > 0) {
        yPos += 10;
        doc.setFontSize(14);
        doc.text(`Total Estimated Cost: $${totalCost.toFixed(2)}`, 20, yPos);
      }
      
      // Footer
      doc.setFontSize(10);
      doc.text("Generated by FloorVision", 20, 285);
      
      // Send PDF as response
      const pdfBuffer = Buffer.from(doc.output("arraybuffer"));
      
      res.setHeader("Content-Type", "application/pdf");
      res.setHeader("Content-Disposition", `attachment; filename="${project.name}-proposal.pdf"`);
      res.send(pdfBuffer);

    } catch (error: any) {
      console.error("PDF generation error:", error);
      return res.status(500).json({ 
        success: false, 
        error: error.message || "Failed to generate PDF" 
      });
    }
  });

  // Project management endpoints
  app.get("/api/projects", async (req, res) => {
    try {
      const projects = await storage.getProjects();
      res.json(projects);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/projects", async (req, res) => {
    try {
      const project = await storage.createProject(req.body);
      res.json(project);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/projects/:id", async (req, res) => {
    try {
      const project = await storage.getProject(req.params.id);
      if (!project) {
        return res.status(404).json({ error: "Project not found" });
      }
      res.json(project);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.patch("/api/projects/:id", async (req, res) => {
    try {
      const project = await storage.updateProject(req.params.id, req.body);
      if (!project) {
        return res.status(404).json({ error: "Project not found" });
      }
      res.json(project);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.delete("/api/projects/:id", async (req, res) => {
    try {
      const deleted = await storage.deleteProject(req.params.id);
      if (!deleted) {
        return res.status(404).json({ error: "Project not found" });
      }
      res.json({ success: true });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Room endpoints
  app.post("/api/projects/:projectId/rooms", async (req, res) => {
    try {
      const room = await storage.addRoom(req.params.projectId, req.body);
      if (!room) {
        return res.status(404).json({ error: "Project not found" });
      }
      res.json(room);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.patch("/api/projects/:projectId/rooms/:roomId", async (req, res) => {
    try {
      const room = await storage.updateRoom(req.params.projectId, req.params.roomId, req.body);
      if (!room) {
        return res.status(404).json({ error: "Room not found" });
      }
      res.json(room);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.delete("/api/projects/:projectId/rooms/:roomId", async (req, res) => {
    try {
      const deleted = await storage.deleteRoom(req.params.projectId, req.params.roomId);
      if (!deleted) {
        return res.status(404).json({ error: "Room not found" });
      }
      res.json({ success: true });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  return httpServer;
}
