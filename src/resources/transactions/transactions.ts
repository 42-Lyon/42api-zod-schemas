import z from "zod";
import { intraDate } from "../../lib/date.js";

export const intraTransactionSchema = z.looseObject({
	id: z.number(),
	value: z.number(),
	user_id: z.number(),
	transactable_id: z.number().nullable(),
	transactable_type: z.string(),
	reason: z.string(),
	user: z.looseObject({
		id: z.number(),
		login: z.string(),
		url: z.string(),
	}),
	options: z
		.array(
			z.looseObject({
				id: z.number(),
				name: z.string(),
				created_at: intraDate,
				updated_at: intraDate,
				option_values: z.array(
					z.looseObject({
						id: z.number(),
						value: z.string(),
						created_at: intraDate,
						updated_at: intraDate,
					}),
				),
			}),
		)
		.nullable(),
});

export type IntraTransaction = z.infer<typeof intraTransactionSchema>;
