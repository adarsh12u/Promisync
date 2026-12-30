import { z } from "zod";
import { isBookableSlot } from "@/lib/booking-slots";
import {
  focusAreas,
  productTopics,
  teamSizes,
} from "@/lib/validation/contact-options";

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
  email: z.string().email("Please enter a valid email"),
  company: z.string().max(100, "Company name is too long").optional(),
  teamSize: z.enum(teamSizes, "Please choose a team size").optional(),
  brief: z.string().max(2000, "Brief is too long").optional(),
  website: z.string().max(0, "Invalid submission").optional(),
}).refine((data) => data.teamSize || productTopics.includes(data.topic), {
  path: ["teamSize"],
  message: "Please choose a team size",
});

export type ContactFormData = z.infer<typeof contactFormSchema>;
