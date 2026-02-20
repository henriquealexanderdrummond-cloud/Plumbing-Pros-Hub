import { db } from "./db";
import { contactMessages, type InsertContactMessage } from "@shared/schema";

export interface IStorage {
  createContactMessage(message: InsertContactMessage): Promise<typeof contactMessages.$inferSelect>;
  getContactMessages(): Promise<(typeof contactMessages.$inferSelect)[]>;
}

export class DatabaseStorage implements IStorage {
  async createContactMessage(message: InsertContactMessage): Promise<typeof contactMessages.$inferSelect> {
    const [newMessage] = await db
      .insert(contactMessages)
      .values(message)
      .returning();
    return newMessage;
  }

  async getContactMessages(): Promise<(typeof contactMessages.$inferSelect)[]> {
    return await db.select().from(contactMessages);
  }
}

export const storage = new DatabaseStorage();
