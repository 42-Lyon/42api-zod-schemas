import z from "zod";

const kinds = [
	"external",
	"external_deprecated",
	"main",
	"main_deprecated",
	"piscine",
	"piscine_community",
	"piscine_deprecated",
	"professional_training",
	"professional_training_deprecated",
] as const;

export const intraCursusKindSchema = z.enum(kinds);

export const IntraCursusKind = intraCursusKindSchema.enum;

export type IntraCursusKind = z.infer<typeof intraCursusKindSchema>;
