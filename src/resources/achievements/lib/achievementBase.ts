import z from "zod";
import { intraAchievementKindSchema, intraAchievementTierSchema } from "./enums.js";

export const achievementBase = z.looseObject({
	id: z.number(),
	name: z.string(),
	description: z.string(),
	tier: intraAchievementTierSchema,
	kind: intraAchievementKindSchema,
	visible: z.boolean(),
	image: z.string().nullable(),
	nbr_of_success: z.number().nullable(),
	users_url: z.url(),
});
