import z from "zod";
import { intraDate } from "../../lib/date.js";

const intraAmendmentKindSchema = z.enum(["breach", "prolongation", "shortening", "other"]);
const intraAmendmentOriginSchema = z.enum(["company", "student"]);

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
export type IntraAmendmentKind = z.infer<typeof intraAmendmentKindSchema>;
export type IntraAmendmentOrigin = z.infer<typeof intraAmendmentOriginSchema>;
