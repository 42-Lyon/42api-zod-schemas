import z from "zod";
import { intraDate } from "../../lib/date.js";
import { intraAmendmentKindSchema, intraAmendmentOriginSchema } from "./lib/enums.js";

export const intraAmendmentSchema = z.looseObject({
	id: z.number(),
	internship_id: z.number(),
	kind: intraAmendmentKindSchema,
	old_end_at: intraDate.nullable(),
	old_salary: z.number().nullable(),
	old_currency: z.string().nullable(),
	effective_date: intraDate.nullable(),
	convention_url: z.httpUrl(),
	origin: intraAmendmentOriginSchema.nullable(),
	created_at: intraDate,
});

export type IntraAmendment = z.infer<typeof intraAmendmentSchema>;
