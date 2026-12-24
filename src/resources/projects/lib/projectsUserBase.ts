import z from "zod";
import { intraDate } from "../../../lib/date.js";
import { intraProjectsUserStatusSchema } from "./enums.js";

export const projectsUserBase = z.looseObject({
	id: z.number(),
	occurrence: z.number(),
	final_mark: z.number().nullable(),
	status: intraProjectsUserStatusSchema,
	"validated?": z.boolean().nullable(),
	current_team_id: z.number().nullable(),
	project: z.looseObject({
		id: z.number(),
		name: z.string(),
		slug: z.string(),
		parent_id: z.number().nullable(),
	}),
	cursus_ids: z.array(z.number()),
	marked_at: intraDate.nullable(),
	marked: z.boolean(),
	retriable_at: intraDate.nullable(),
	created_at: intraDate,
	updated_at: intraDate,
});
