import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

async function seedDatabase() {
  const existingMessages = await storage.getContactMessages();
  if (existingMessages.length === 0) {
    // Add realistic seed data so it's not empty
    await storage.createContactMessage({
      name: "John Doe",
      email: "john.doe@example.com",
      phone: "555-0198",
      service: "Emergency Plumbing",
      message: "My pipe burst in the basement and I need someone ASAP!"
    });
    await storage.createContactMessage({
      name: "Jane Smith",
      email: "jane.smith@example.com",
      phone: "555-0245",
      service: "Water Heater Installation",
      message: "Looking for a quote to replace my old 40-gallon water heater."
    });
  }
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Try to seed the database
  try {
    await seedDatabase();
  } catch (e) {
    console.error("Failed to seed database:", e);
  }

  app.post(api.contact.create.path, async (req, res) => {
    try {
      const input = api.contact.create.input.parse(req.body);
      const message = await storage.createContactMessage(input);
      res.status(201).json(message);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      res.status(500).json({ message: "Internal server error" });
    }
  });

  return httpServer;
}
