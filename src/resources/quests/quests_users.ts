import z from "zod";
import { intraDate } from "../../lib/date.js";
import { intraUserSchema } from "../users/users.js";
import { intraQuestBaseSchema } from "./quest.js";

export const intraQuestsUserSchema = z.looseObject({
	id: z.number(),
	end_at: intraDate.nullable(),
	quest_id: z.number(),
	validated_at: intraDate.nullable(),
	prct: z.number().nullable(),
	advancement: z.string().nullable(),
	created_at: intraDate,
	updated_at: intraDate,
	user: intraUserSchema,
	quest: intraQuestBaseSchema,
});

export type IntraQuestsUser = z.infer<typeof intraQuestsUserSchema>;
