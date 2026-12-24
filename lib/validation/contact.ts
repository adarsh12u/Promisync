import { z } from "zod";
import { isBookableSlot } from "@/lib/booking-slots";

export const focusAreas = [
  "Managed Cloud & SRE",
  "E-Commerce & Retail",
  "Healthcare / LMS",
  "RAG & AI Extensions",
  "SaaS & Mobile Apps",
] as const;

export const teamSizes = [
  "1–15 engineers",
  "16–50 engineers",
  "51–200 engineers",
  "200+ engineers",
] as const;

export const contactFormSchema = z.object({
  topic: z.enum(focusAreas, "Please choose a focus area"),
  slot: z
    .string()
    .refine(
      (slot) => isBookableSlot(slot, Date.now()),
      "Please choose a date and time"
    ),
  name: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name is too long"),
  email: z.string().email("Please enter a valid work email"),
  company: z.string().max(100, "Company name is too long").optional(),
  teamSize: z.enum(teamSizes, "Please choose a team size"),
  brief: z.string().max(2000, "Brief is too long").optional(),
  website: z.string().max(0, "Invalid submission").optional(),
});

export type ContactFormData = z.infer<typeof contactFormSchema>;
