import { z } from "zod";

/**
 * Validates the metadata for a new legal matter.
 */
export const inquiryMetadataSchema = z.object({
  topic: z.string().trim().min(2, "Subject is too brief").max(180),
  description: z.string().trim().min(12, "Detailed context is required"),
});

/**
 * Validates an individual exchange entry.
 */
export const dialogueEntrySchema = z.object({
  body: z.string().trim().min(1, "Empty responses are not permitted"),
});

/**
 * Contextual validation for generating AI follow-up questions.
 */
export const followUpContextSchema = z.object({
  matterId: z.string().uuid().optional(), // Or whatever ID format is expected
  history: z.array(
    z.object({
      sender: z.enum(["user", "assistant"]),
      text: z.string(),
    })
  ),
});

/**
 * Validation for synthesizing a final legal perspective.
 */
export const perspectiveSynthesisSchema = z.object({
  id: z.string(),
  logs: z.array(
    z.object({
      sender: z.enum(["user", "assistant"]),
      text: z.string(),
    })
  ),
});

export type InquiryInput = z.infer<typeof inquiryMetadataSchema>;
export type DialogueInput = z.infer<typeof dialogueEntrySchema>;
export type FollowUpInput = z.infer<typeof followUpContextSchema>;
export type SynthesisInput = z.infer<typeof perspectiveSynthesisSchema>;
