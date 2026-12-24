import z from "zod";
import { intraDate } from "../../lib/date.js";

export const intraCoalitionsUserSchema = z.looseObject({
	id: z.number(),
	coalition_id: z.number(),
	user_id: z.number(),
	score: z.number(),
	rank: z.number(),
	created_at: intraDate,
	updated_at: intraDate,
});

export type IntraCoalitionsUser = z.infer<typeof intraCoalitionsUserSchema>;
