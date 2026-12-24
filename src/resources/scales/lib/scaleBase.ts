import z from "zod";
import { intraDate } from "../../../lib/date.js";
import { flagBase } from "../../flags/lib/flagBase.js";
import { languageBase } from "../../languages/lib/languageBase.js";

export const scaleBase = z.looseObject({
	id: z.number(),
	evaluation_id: z.number(),
	name: z.string(),
	is_primary: z.boolean(),
	comment: z.string(),
	introduction_md: z.string(),
	disclaimer_md: z.string().nullable(),
	guidelines_md: z.string(),
	created_at: intraDate,
	correction_number: z.number(),
	duration: z.number(),
	manual_subscription: z.boolean(),
	languages: z.array(languageBase),
	flags: z.array(flagBase),
	free: z.boolean().nullable(),
});
