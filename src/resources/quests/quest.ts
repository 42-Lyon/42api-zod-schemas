import z from "zod";
import { intraDate } from "../../lib/date.js";
import { campusBase } from "../campus/lib/campusBase.js";

export const intraQuestBaseSchema = z.looseObject({
	id: z.number(),
	name: z.string(),
	slug: z.string(),
	kind: z.string(),
	internal_name: z.string().nullable(),
	description: z.string(),
	cursus_id: z.number(),
	campus_id: z.number().nullable(),
	created_at: intraDate,
	updated_at: intraDate,
	grade_id: z.number().nullable(),
	position: z.number(),
	guild_size: z.unknown().optional(),
	guild_prct: z.unknown().optional(),
	mails: z.array(z.never()).optional(),
	duration: z.unknown().optional(),
	ancestry: z.string().nullable().optional(),
});

export const intraQuestSchema = intraQuestBaseSchema.extend({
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
		kind: z.string(),
	}),
	campus: campusBase.nullable(),
});

export type IntraQuest = z.infer<typeof intraQuestSchema>;
