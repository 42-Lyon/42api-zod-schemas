import z from "zod";
import { intraDate } from "../../../lib/date.js";
import { intraQuestKindSchema } from "./enums.js";

export const questBase = z.looseObject({
	id: z.number(),
	name: z.string(),
	slug: z.string(),
	kind: intraQuestKindSchema,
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
