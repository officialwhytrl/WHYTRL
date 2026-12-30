import { z } from "zod";

/** Enquiry types accepted by the public contact / course enquiry form. */
export const ENQUIRY_TYPES = [
  "Website for my shop / business",
  "Website Development",
  "Landing Page Development",
  "Portfolio website",
  "Frontend Development",
  "Responsive Web Design",
  "UI/UX Design",
  "Software Development / web tool",
  "Research & Prototyping",
  "Social Media Marketing",
  "Cyberlocked — security platform enquiry",
  "FIDARAR AI enquiry",
  "FIDARAR Business enquiry",
  "Course enquiry",
  "Something else",
] as const;

export const ENQUIRY_TIMELINES = [
  "No fixed deadline",
  "Within 1 week",
  "Within 2–4 weeks",
  "Within 1–2 months",
] as const;

const trimmed = (min: number, max: number) =>
  z.string().trim().min(min).max(max);

/**
 * Public enquiry submission. `website` is a honeypot: real users never see
 * or fill it, so any value means a bot and the submission is rejected.
 */
export const enquirySchema = z.object({
  name: trimmed(2, 80),
  email: z.string().trim().email().max(160).optional().or(z.literal("")),
  phone: trimmed(0, 32).optional().or(z.literal("")),
  type: z.enum(ENQUIRY_TYPES),
  timeline: z.enum(ENQUIRY_TIMELINES).default("No fixed deadline"),
  message: trimmed(5, 4000),
  courseName: trimmed(0, 120).optional().or(z.literal("")),
  lang: z.enum(["en", "bn"]).default("en"),
  website: z.string().max(0, "Bot detected").optional().or(z.literal("")),
  turnstileToken: z.string().min(1, "Human verification is required"),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;

export const roleUpdateSchema = z.object({
  userId: z.string().min(1),
  role: z.enum(["USER", "ADMIN", "SUPER_ADMIN"]),
});

export const enquiryStatusSchema = z.object({
  id: z.string().min(1),
  status: z.enum(["NEW", "IN_PROGRESS", "REPLIED", "CLOSED", "SPAM"]),
});

/** Newsletter signup (footer / newsroom). Honeypot + Turnstile like enquiries. */
export const newsletterSchema = z.object({
  email: z.string().trim().email().max(160),
  lang: z.enum(["en", "bn"]).default("en"),
  source: z.enum(["footer", "newsroom", "other"]).default("other"),
  website: z.string().max(0, "Bot detected").optional().or(z.literal("")),
  turnstileToken: z.string().min(1, "Human verification is required"),
});
export type NewsletterInput = z.infer<typeof newsletterSchema>;

/** "Was this page helpful?" feedback. No Turnstile (low friction), but
 *  honeypot + rate limit + strict length caps apply server-side. */
export const feedbackSchema = z.object({
  path: z.string().trim().min(1).max(200).regex(/^\//, "Path must be site-relative"),
  helpful: z.boolean(),
  comment: trimmed(0, 1000).optional().or(z.literal("")),
  lang: z.enum(["en", "bn"]).default("en"),
  website: z.string().max(0, "Bot detected").optional().or(z.literal("")),
});
export type FeedbackInput = z.infer<typeof feedbackSchema>;

// ---- Phase 3 ----

export const TICKET_CATEGORIES = [
  "General question",
  "Product support",
  "Course question",
  "Account & login",
  "Website / project",
  "Something else",
] as const;

export const ticketSchema = z.object({
  name: trimmed(2, 80),
  email: z.string().trim().email().max(160),
  category: z.enum(TICKET_CATEGORIES),
  subject: trimmed(3, 140),
  message: trimmed(10, 4000),
  lang: z.enum(["en", "bn"]).default("en"),
  website: z.string().max(0, "Bot detected").optional().or(z.literal("")),
  turnstileToken: z.string().min(1, "Human verification is required"),
});
export type TicketInput = z.infer<typeof ticketSchema>;

export const ticketLookupSchema = z.object({
  reference: z.string().trim().min(6).max(24),
  email: z.string().trim().email().max(160),
});

export const BOOKING_TOPICS = [
  "New website / project",
  "Product enquiry (Cyberlocked / FIDARAR)",
  "Course guidance",
  "Partnership",
  "Something else",
] as const;

export const bookingSchema = z.object({
  name: trimmed(2, 80),
  email: z.string().trim().email().max(160),
  topic: z.enum(BOOKING_TOPICS),
  preferredAt: trimmed(3, 120),
  message: trimmed(5, 2000),
  lang: z.enum(["en", "bn"]).default("en"),
  website: z.string().max(0, "Bot detected").optional().or(z.literal("")),
  turnstileToken: z.string().min(1, "Human verification is required"),
});
export type BookingInput = z.infer<typeof bookingSchema>;

export const contentPostSchema = z.object({
  id: z.string().min(1).optional(),
  kind: z.enum(["NEWS", "INSIGHT"]).default("NEWS"),
  slug: z
    .string()
    .trim()
    .toLowerCase()
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Slug: lowercase letters, numbers and hyphens")
    .max(120),
  titleEn: trimmed(3, 200),
  titleBn: trimmed(0, 200).default(""),
  summaryEn: trimmed(0, 500).default(""),
  summaryBn: trimmed(0, 500).default(""),
  bodyEn: trimmed(0, 20000).default(""),
  bodyBn: trimmed(0, 20000).default(""),
  status: z.enum(["DRAFT", "PUBLISHED"]).default("DRAFT"),
  publishAt: z.string().trim().max(40).optional().or(z.literal("")),
});
export type ContentPostInput = z.infer<typeof contentPostSchema>;

export const searchLogSchema = z.object({
  query: z.string().trim().min(2).max(80),
  zeroResult: z.boolean().default(false),
});
