import z from "zod";

// User kind
export const intraUserKindSchema = z.enum(["external", "student", "admin"]);

export const IntraUserKind = intraUserKindSchema.enum;
export type IntraUserKind = z.infer<typeof intraUserKindSchema>;
