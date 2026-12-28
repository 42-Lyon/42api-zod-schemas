import z from "zod";

// Achievement tier
export const intraAchievementTierSchema = z.enum(["none", "easy", "medium", "hard", "challenge"]);

export const IntraAchievementTier = intraAchievementTierSchema.enum;
export type IntraAchievementTier = z.infer<typeof intraAchievementTierSchema>;

// Achievement kind
export const intraAchievementKindSchema = z.enum(["project", "social", "pedagogy", "scolarity"]);

export const IntraAchievementKind = intraAchievementKindSchema.enum;
export type IntraAchievementKind = z.infer<typeof intraAchievementKindSchema>;
