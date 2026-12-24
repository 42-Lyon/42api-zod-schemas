import z from "zod";
import {
	intraScaleQuestionKindSchema,
	intraScaleQuestionRatingSchema,
} from "../../scales/lib/enums.js";

export const questionWithAnswer = z.looseObject({
	id: z.number(),
	name: z.string(),
	guidelines: z.string(),
	rating: intraScaleQuestionRatingSchema,
	kind: intraScaleQuestionKindSchema,
	position: z.number().nullable(),
	answers: z.array(
		z.looseObject({
			id: z.number(),
			value: z.number().nullable(),
			answer: z.string().nullable(),
		}),
	),
});
