import z from "zod";

// User candidature gender
export const intraGenderSchema = z.enum(["male", "female", "other"]);

export const IntraGender = intraGenderSchema.enum;
export type IntraGender = z.infer<typeof intraGenderSchema>;
