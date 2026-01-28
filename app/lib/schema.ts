import { z } from "zod";

export const step1Schema = z.object({
  fullName: z.string().min(2, "Full name is required"),
  email: z.email("Invalid email address"),
  requestType: z.string().min(1, "Please select a request type"),
});

export const step2Schema = z.object({
  subject: z.string().min(3, "Subject is required"),
  description: z.string().min(10, "Description must be at least 10 characters"),
  priority: z.enum(["low", "medium", "high"]),
});

export const fullFormSchema = step1Schema.extend(step2Schema.shape);

export type FormDataType = z.infer<typeof fullFormSchema>;
