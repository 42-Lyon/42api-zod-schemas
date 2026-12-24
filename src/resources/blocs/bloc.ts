import z from "zod";
import { intraDate } from "../../lib/date.js";
import { intraCoalitionSchema } from "../coalitions/coalition.js";

export const intraBlocSchema = z.looseObject({
	id: z.number(),
	campus_id: z.number(),
	cursus_id: z.number(),
	squad_size: z.number().nullable(),
	created_at: intraDate,
	updated_at: intraDate,
	coalitions: z.array(intraCoalitionSchema),
});

export type IntraBloc = z.infer<typeof intraBlocSchema>;
