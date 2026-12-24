import z from "zod";
import { achievementBase } from "./lib/achievementBase.js";

export const intraAchievementSchema = achievementBase.extend({
	campus: z.array(z.string()),
	achievements: z.array(z.string()),
	parent: achievementBase.nullable(),
	title: z
		.looseObject({
			id: z.number(),
			name: z.string(),
		})
		.nullable(),
});

export type IntraAchievement = z.infer<typeof intraAchievementSchema>;
