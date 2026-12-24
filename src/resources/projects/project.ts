import z from "zod";
import { intraDate } from "../../lib/date.js";
import { campusBase } from "../campus/lib/campusBase.js";
import { cursusBase } from "../cursus/lib/cursusBase.js";
import { intraProjectSessionTeamBehaviourSchema } from "./lib/enums.js";

const intraProjectSessionSchema = z.looseObject({
	id: z.number(),
	solo: z.boolean().nullable(),
	begin_at: intraDate.nullable(),
	end_at: intraDate.nullable(),
	estimate_time: z.string().nullable(),
	difficulty: z.number().nullable(),
	objectives: z.array(z.string()).nullable(),
	description: z.string().nullable(),
	duration_days: z.number().nullable(),
	terminating_after: z.number().nullable(),
	project_id: z.number(),
	campus_id: z.number().nullable(),
	cursus_id: z.number().nullable(),
	created_at: intraDate,
	updated_at: intraDate,
	max_people: z.number().nullable(),
	is_subscriptable: z.boolean().nullable(),
	scales: z.array(
		z.looseObject({
			id: z.number(),
			correction_number: z.number(),
			is_primary: z.boolean(),
		}),
	),
	uploads: z.array(
		z.looseObject({
			id: z.number(),
			name: z.string(),
		}),
	),
	team_behaviour: intraProjectSessionTeamBehaviourSchema,
	commit: z.string().nullable(),
	minimum_mark: z.number(),
});

const intraProjectReferenceSchema = z.looseObject({
	id: z.number(),
	name: z.string(),
	slug: z.string(),
	url: z.httpUrl(),
});

export const intraProjectSchema = z.looseObject({
	id: z.number(),
	name: z.string(),
	slug: z.string(),
	difficulty: z.number().nullable(),
	parent: intraProjectReferenceSchema.nullable(),
	children: z.array(intraProjectReferenceSchema),
	attachments: z.array(z.unknown()),
	created_at: intraDate,
	updated_at: intraDate,
	exam: z.boolean(),
	git_id: z.number().nullable(),
	repository: z.string().nullable(),
	cursus: z.array(cursusBase),
	campus: z.array(campusBase),
	videos: z.array(z.unknown()),
	project_sessions: z.array(intraProjectSessionSchema),
});

export type IntraProject = z.infer<typeof intraProjectSchema>;
