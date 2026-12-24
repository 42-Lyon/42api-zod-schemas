import z from "zod";

// Internship state
export const intraInternshipStateSchema = z.enum([
	"generated",
	"invalidated",
	"need_validation",
	"uploaded",
]);

export const IntraInternshipState = intraInternshipStateSchema.enum;
export type IntraInternshipState = z.infer<typeof intraInternshipStateSchema>;
