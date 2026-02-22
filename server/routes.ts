import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import multer from "multer";
import path from "path";
import fs from "fs";
import express from "express";

// Ensure uploads directory exists
const uploadDir = path.join(process.cwd(), 'uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// For file uploads
const upload = multer({ dest: 'uploads/' });

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  // Serve uploaded files statically
  app.use('/uploads', express.static('uploads'));

  app.post('/api/upload', upload.single('photo'), (req, res) => {
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }
    const url = `/uploads/${req.file.filename}`;
    res.json({ url });
  });

  app.get(api.complaints.list.path, async (req, res) => {
    const complaints = await storage.getComplaints();
    res.json(complaints);
  });

  app.get(api.complaints.get.path, async (req, res) => {
    const id = Number(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ message: "Invalid ID" });
    }
    const complaint = await storage.getComplaint(id);
    if (!complaint) {
      return res.status(404).json({ message: "Complaint not found" });
    }
    res.json(complaint);
  });

  app.post(api.complaints.create.path, async (req, res) => {
    try {
      const input = api.complaints.create.input.parse(req.body);
      const complaint = await storage.createComplaint(input);
      res.status(201).json(complaint);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  app.patch(api.complaints.updateStatus.path, async (req, res) => {
    try {
      const id = Number(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ message: "Invalid ID" });
      }
      const input = api.complaints.updateStatus.input.parse(req.body);
      const complaint = await storage.updateComplaintStatus(id, input.status);
      res.json(complaint);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  // Basic seed function
  async function seedDatabase() {
    try {
      const existing = await storage.getComplaints();
      if (existing.length === 0) {
        await storage.createComplaint({
          name: "Ramesh Kumar",
          mobile: "9876543210",
          address: "Indore",
          problemType: "No Water Supply",
          description: "Water has not been supplied for 3 days in our area.",
          photoUrl: null
        });
      }
    } catch (err) {
      console.log("Database seed skipped. Table might not exist yet.");
    }
  }
  
  // Call seed
  seedDatabase();

  return httpServer;
}
