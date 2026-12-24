import z from "zod";
import { intraDate } from "../../lib/date.js";
import { teamUploadBase } from "./lib/teamUploadBase.js";

export const intraTeamsUploadSchema = teamUploadBase.extend({
	upload: z.looseObject({
		id: z.number(),
		evaluation_id: z.number(),
		name: z.string(),
		description: z.string(),
		created_at: intraDate,
		updated_at: intraDate,
	}),
});

export type IntraTeamsUpload = z.infer<typeof intraTeamsUploadSchema>;
