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
