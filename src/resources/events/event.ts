import z from "zod";
import { intraDate } from "../../lib/date.js";
import { eventBase } from "./lib/eventBase.js";

export const intraEventSchema = eventBase.extend({
	themes: z.array(
		z.looseObject({
			id: z.number(),
			name: z.string(),
			created_at: intraDate,
			updated_at: intraDate,
		}),
	),
});

export type IntraEvent = z.infer<typeof intraEventSchema>;
