import { z } from "zod";

export const STORAGE_VERSION = 2;
export const APP_PREFIX = "aquavocab:";

const reviewSchema = z.object({
  seen: z.number().int().nonnegative(),
  correct: z.number().int().nonnegative(),
  incorrect: z.number().int().nonnegative(),
  mastery: z.number().min(0).max(100),
  easeFactor: z.number().min(1.3),
  interval: z.number().int().nonnegative(),
  dueDate: z.string(),
  lastReviewed: z.string().optional(),
  mistakeTypes: z.array(z.string()),
  lastResponseMs: z.number().nonnegative().optional(),
});

export const appStateSchema = z.object({
  version: z.literal(STORAGE_VERSION),
  onboardingComplete: z.boolean(),
  dailyGoal: z.number().int().min(5).max(60),
  theme: z.enum(["light", "dark", "system"]),
  savedWords: z.array(z.string()),
  reviews: z.record(z.string(), reviewSchema),
  drafts: z.record(z.string(), z.string()),
  activeDays: z.array(z.string()),
  recentWords: z.array(z.string()),
  lastRoute: z.string(),
  muted: z.boolean(),
});

export type AppState = z.infer<typeof appStateSchema>;

export const defaultAppState: AppState = {
  version: STORAGE_VERSION,
  onboardingComplete: false,
  dailyGoal: 10,
  theme: "system",
  savedWords: [],
  reviews: {},
  drafts: {},
  activeDays: [],
  recentWords: [],
  lastRoute: "/learn",
  muted: false,
};
