import z from "zod";
import { intraDate } from "../../../lib/date.js";

export const teamUploadBase = z.looseObject({
	id: z.number(),
	final_mark: z.number().nullable(),
	comment: z.string(),
	created_at: intraDate,
	upload_id: z.number(),
});
