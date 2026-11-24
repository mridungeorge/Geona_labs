import { z } from "zod";
import { ENGAGEMENTS } from "@/src/config/site";

export const ENGAGEMENT_OPTIONS = [
  ...ENGAGEMENTS.map((item) => item.title),
  "Something else",
] as const;

const trimmed = (max: number) => z.string().trim().max(max);

/** Server-side contract for POST /api/contact. `website` is the honeypot. */
export const contactSchema = z.object({
  name: trimmed(100).min(2, "Add the name we should reply to."),
  email: trimmed(254).pipe(
    z.email("Add an email address in the form name@domain.com."),
  ),
  organisation: trimmed(120).optional().default(""),
  engagement: z
    .union([z.literal(""), z.enum(ENGAGEMENT_OPTIONS)])
    .optional()
    .default(""),
  message: trimmed(5000).min(20, "Give us at least a sentence: 20 characters or more."),
  website: z.string().max(200).optional().default(""),
});

export type ContactInput = z.infer<typeof contactSchema>;
