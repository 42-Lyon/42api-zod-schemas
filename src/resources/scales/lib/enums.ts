import z from "zod";

// Scale question kind
export const intraScaleQuestionKindSchema = z.enum(["bonus", "standard"]);

export const IntraScaleQuestionKind = intraScaleQuestionKindSchema.enum;
export type IntraScaleQuestionKind = z.infer<typeof intraScaleQuestionKindSchema>;

// Scale question rating
export const intraScaleQuestionRatingSchema = z.enum(["bool", "multi", "text"]);

export const IntraScaleQuestionRating = intraScaleQuestionRatingSchema.enum;
export type IntraScaleQuestionRating = z.infer<typeof intraScaleQuestionRatingSchema>;

// Scale evaluation kind
export const intraScaleEvaluationKindSchema = z.enum(["scale", "upload"]);

export const IntraScaleEvaluationKind = intraScaleEvaluationKindSchema.enum;
export type IntraScaleEvaluationKind = z.infer<typeof intraScaleEvaluationKindSchema>;
