import { z } from "zod";

export const getApplicationsSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(25),
  search: z.preprocess((val) => {
    const trimmed = typeof val === "string" ? val.trim() : val;
    return trimmed === "" ? undefined : trimmed;
  }, z.string().max(100).optional()),
});

export const addApplicationSchema = z.object({
  companyName: z.string().trim().min(1, "Company name is required."),
  jobTitle: z.string().trim().min(1, "Job title is required."),
  status: z
    .enum(["applied", "interview", "offer", "rejected", "accepted"])
    .optional()
    .default("applied"),
  jobURL: z.preprocess((val) => {
    const trimmed = typeof val === "string" ? val.trim() : val;
    return trimmed === "" ? undefined : trimmed;
  }, z.url().optional()),
});

export const deleteApplicationSchema = z.object({
  id: z.uuid(),
});

export const editApplicationSchema = z
  .object({
    status: z
      .enum(["applied", "interview", "offer", "rejected", "accepted"])
      .optional(),
    jobURL: z.url().nullable().optional(),
  })
  .refine((data) => data.status !== undefined || data.jobURL !== undefined, {
    message: "At least one field must be provided.",
  });
