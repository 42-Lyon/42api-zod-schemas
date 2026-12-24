import z from "zod";

// Cursus kind
export const intraCursusKindSchema = z.enum([
	"external",
	"external_deprecated",
	"main",
	"main_deprecated",
	"piscine",
	"piscine_community",
	"piscine_deprecated",
	"professional_training",
	"professional_training_deprecated",
	"test",
]);

export const IntraCursusKind = intraCursusKindSchema.enum;
export type IntraCursusKind = z.infer<typeof intraCursusKindSchema>;
