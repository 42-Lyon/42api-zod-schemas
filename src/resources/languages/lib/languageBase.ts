import z from "zod";
import { intraDate } from "../../../lib/date.js";

export const languageBase = z.looseObject({
	id: z.number(),
	name: z.string(),
	identifier: z.string(),
	created_at: intraDate,
	updated_at: intraDate,
});
