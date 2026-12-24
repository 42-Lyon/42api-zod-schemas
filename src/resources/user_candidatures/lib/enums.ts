import z from "zod";

// User candidature gender
export const intraUserCandidatureGenderSchema = z.enum(["male", "female", "other"]);

export const IntraUserCandidatureGender = intraUserCandidatureGenderSchema.enum;
export type IntraUserCandidatureGender = z.infer<typeof intraUserCandidatureGenderSchema>;
