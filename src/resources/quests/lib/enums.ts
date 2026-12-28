import z from "zod";

// Quest kind
export const intraQuestKindSchema = z.enum([
	"cursus_version",
	"main",
	"mandatory",
	"optional",
	"repeatable",
]);

export const IntraQuestKind = intraQuestKindSchema.enum;
export type IntraQuestKind = z.infer<typeof intraQuestKindSchema>;
