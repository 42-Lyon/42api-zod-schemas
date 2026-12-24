import z from "zod";
import { intraAchievementKindSchema, intraAchievementTierSchema } from "./lib/enums.js";

export const intraAchievementSchema = z.looseObject({
	id: z.number(),
	name: z.string(),
	description: z.string(),
	tier: intraAchievementTierSchema,
	kind: intraAchievementKindSchema,
	visible: z.boolean(),
	image: z.string().nullable(),
	nbr_of_success: z.number().nullable(),
	users_url: z.url(),
	campus: z.array(z.string()),
	achievements: z.array(z.string()),
	parent: z
		.looseObject({
			id: z.number(),
			name: z.string(),
			description: z.string(),
			tier: intraAchievementTierSchema,
			kind: intraAchievementKindSchema,
			visible: z.boolean(),
			image: z.string().nullable(),
			nbr_of_success: z.number().nullable(),
			users_url: z.url(),
		})
		.nullable(),
	title: z
		.looseObject({
			id: z.number(),
			name: z.string(),
		})
		.nullable(),
});

export type IntraAchievement = z.infer<typeof intraAchievementSchema>;
