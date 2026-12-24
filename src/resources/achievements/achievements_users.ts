import z from "zod";
import { intraDate } from "../../lib/date.js";

export const intraAchievementsUserSchema = z.looseObject({
	id: z.number(),
	achievement_id: z.number(),
	user_id: z.number(),
	login: z.string(),
	nbr_of_success: z.number().nullable(),
	url: z.url(),
	created_at: intraDate,
	updated_at: intraDate,
});

export type IntraAchievementsUser = z.infer<typeof intraAchievementsUserSchema>;
