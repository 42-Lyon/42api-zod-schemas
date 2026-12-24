import z from "zod";
import { intraDate } from "../../../lib/date.js";
import { intraEventKindSchema } from "./enums.js";

export const eventBase = z.looseObject({
	id: z.number(),
	name: z.string(),
	description: z.string(),
	location: z.string(),
	kind: intraEventKindSchema,
	max_people: z.number().nullable(),
	nbr_subscribers: z.number(),
	begin_at: intraDate,
	end_at: intraDate,
	campus_ids: z.array(z.number()),
	cursus_ids: z.array(z.number()),
	created_at: intraDate,
	updated_at: intraDate,
	prohibition_of_cancellation: z.number().nullable(),
	waitlist: z
		.looseObject({
			id: z.number(),
			waitlistable_id: z.number(),
			waitlistable_type: z.string(),
			created_at: intraDate,
			updated_at: intraDate,
		})
		.nullable(),
});
