import { db } from "./db";
import { inquiries, type CreateInquiryRequest, type InquiryResponse } from "@shared/schema";

export interface IStorage {
  createInquiry(inquiry: CreateInquiryRequest): Promise<InquiryResponse>;
  getInquiries(): Promise<InquiryResponse[]>;
}

export class DatabaseStorage implements IStorage {
  async createInquiry(insertInquiry: CreateInquiryRequest): Promise<InquiryResponse> {
    const [inquiry] = await db.insert(inquiries).values(insertInquiry).returning();
    return inquiry;
  }
  
  async getInquiries(): Promise<InquiryResponse[]> {
    return await db.select().from(inquiries);
  }
}

export const storage = new DatabaseStorage();