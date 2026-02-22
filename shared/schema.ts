import { pgTable, text, serial, timestamp, varchar } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const complaints = pgTable("complaints", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  mobile: varchar("mobile", { length: 15 }).notNull(),
  address: text("address").notNull(),
  problemType: text("problem_type").notNull(),
  description: text("description").notNull(),
  photoUrl: text("photo_url"),
  status: text("status").notNull().default("Pending"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertComplaintSchema = createInsertSchema(complaints).omit({
  id: true,
  status: true,
  createdAt: true,
});

export type Complaint = typeof complaints.$inferSelect;
export type InsertComplaint = z.infer<typeof insertComplaintSchema>;

export type CreateComplaintRequest = InsertComplaint;
export type UpdateComplaintStatusRequest = { status: string };

export type ComplaintResponse = Complaint;
export type ComplaintsListResponse = Complaint[];
