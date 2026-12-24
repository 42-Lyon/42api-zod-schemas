import z from "zod";
import { intraDate } from "../../lib/date.js";
import { campusBase } from "../campus/lib/campusBase.js";
import { intraCursusKindSchema } from "../cursus/lib/enums.js";
import { questBase } from "./lib/questBase.js";

export const intraQuestSchema = questBase.extend({
	grade: z
		.looseObject({
			id: z.number(),
			name: z.string(),
			created_at: intraDate,
			updated_at: intraDate,
			cursus_id: z.number(),
			is_primary: z.boolean().nullable(),
			position: z.number(),
			description: z.string(),
		})
		.nullable(),
	cursus: z.looseObject({
		id: z.number(),
		created_at: intraDate,
		name: z.string(),
		slug: z.string(),
		kind: intraCursusKindSchema,
	}),
	campus: campusBase.nullable(),
});

export type IntraQuest = z.infer<typeof intraQuestSchema>;
