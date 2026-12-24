import z from "zod";
import { intraTeamStatusSchema } from "./enums.js";
import { intraDate } from "../../../lib/date.js";

export const teamBase = z.looseObject({
	id: z.number(),
	name: z.string(),
	url: z.httpUrl(),
	final_mark: z.number().nullable(),
	project_id: z.number(),
	created_at: intraDate,
	updated_at: intraDate,
	status: intraTeamStatusSchema,
	terminating_at: intraDate.nullable(),
	users: z.array(
		z.looseObject({
			id: z.number(),
			login: z.string(),
			url: z.httpUrl(),
			leader: z.boolean(),
			occurrence: z.number(),
			validated: z.boolean(),
			projects_user_id: z.number().nullable(),
		}),
	),
	"locked?": z.boolean().nullable(),
	"validated?": z.boolean().nullable(),
	"closed?": z.boolean().nullable(),
	repo_url: z.string().nullable(),
	repo_uuid: z.string(),
	locked_at: intraDate.nullable(),
	closed_at: intraDate.nullable(),
	project_session_id: z.number(),
	project_gitlab_path: z.string().nullable(),
});
