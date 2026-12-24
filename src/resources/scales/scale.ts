import z from "zod";
import {
	intraScaleEvaluationKindSchema,
	intraScaleQuestionKindSchema,
	intraScaleQuestionRatingSchema,
} from "./lib/enums.js";
import { intraDate } from "../../lib/date.js";
import { flagBase } from "../flags/lib/flagBase.js";

export const intraScaleSchema = z.looseObject({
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
	languages: z.array(
		z.looseObject({
			id: z.number(),
			name: z.string(),
			identifier: z.string(),
			created_at: intraDate,
			updated_at: intraDate,
		}),
	),
	flags: z.array(flagBase),
	free: z.boolean().nullable(),
	sections: z.array(
		z.looseObject({
			id: z.number(),
			name: z.string(),
			description: z.string(),
			questions: z.array(
				z.looseObject({
					id: z.number(),
					name: z.string(),
					guidelines: z.string(),
					rating: intraScaleQuestionRatingSchema,
					kind: intraScaleQuestionKindSchema,
					questions_skills: z.array(
						z.looseObject({
							id: z.number(),
							question_id: z.number(),
							skill_id: z.number(),
							percentage: z.number(),
							created_at: intraDate,
							updated_at: intraDate,
						}),
					),
					position: z.number().nullable(),
					created_at: intraDate,
					updated_at: intraDate,
				}),
			),
		}),
	),
	evaluation: z
		.looseObject({
			id: z.number(),
			kind: intraScaleEvaluationKindSchema,
		})
		.nullable(),
});

export type IntraScale = z.infer<typeof intraScaleSchema>;
