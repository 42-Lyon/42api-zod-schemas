import z from "zod";
import { intraDate } from "../../lib/date.js";
import {
	intraScaleEvaluationKindSchema,
	intraScaleQuestionKindSchema,
	intraScaleQuestionRatingSchema,
} from "./lib/enums.js";
import { scaleBase } from "./lib/scaleBase.js";

export const intraScaleSchema = scaleBase.extend({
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
