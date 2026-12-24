import z from "zod";
import { intraDate } from "../../../lib/date.js";
import { intraCursusKindSchema } from "./enums.js";

export const cursusBase = z.object({
	id: z.number(),
	created_at: intraDate,
	name: z.string(),
	slug: z.string(),
	kind: intraCursusKindSchema,
});
