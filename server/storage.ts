import { db } from "./db";
import { complaints, type InsertComplaint, type Complaint } from "@shared/schema";
import { eq, desc } from "drizzle-orm";

export interface IStorage {
  getComplaints(): Promise<Complaint[]>;
  getComplaint(id: number): Promise<Complaint | undefined>;
  createComplaint(complaint: InsertComplaint): Promise<Complaint>;
  updateComplaintStatus(id: number, status: string): Promise<Complaint>;
}

export class DatabaseStorage implements IStorage {
  async getComplaints(): Promise<Complaint[]> {
    return await db.select().from(complaints).orderBy(desc(complaints.createdAt));
  }

  async getComplaint(id: number): Promise<Complaint | undefined> {
    const [complaint] = await db.select().from(complaints).where(eq(complaints.id, id));
    return complaint;
  }

  async createComplaint(complaint: InsertComplaint): Promise<Complaint> {
    const [newComplaint] = await db.insert(complaints).values(complaint).returning();
    return newComplaint;
  }

  async updateComplaintStatus(id: number, status: string): Promise<Complaint> {
    const [updated] = await db.update(complaints)
      .set({ status })
      .where(eq(complaints.id, id))
      .returning();
    return updated;
  }
}

export const storage = new DatabaseStorage();
