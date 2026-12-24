import z from "zod";
import { intraDate } from "../../lib/date.js";
import { microUser } from "../users/lib/microUser.js";
import { questionWithAnswer } from "./lib/questionWithAnswer.js";
import { flagBase } from "../flags/lib/flagBase.js";
import { teamBase } from "../teams/lib/teamBase.js";

const scaleTeamScaleSchema = z.looseObject({
	id: z.number(),
	evaluation_id: z.number(),
	name: z.string(),
	is_primary: z.boolean(),
	comment: z.string(),
	introduction_md: z.string(),
	disclaimer_md: z.string(),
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
});

export const intraScaleTeamSchema = z.looseObject({
	id: z.number(),
	scale_id: z.number(),
	comment: z.string().nullable(),
	created_at: intraDate,
	updated_at: intraDate,
	feedback: z.string().nullable(),
	final_mark: z.number().nullable(),
	flag: flagBase,
	begin_at: intraDate.nullable(),
	correcteds: z.array(microUser),
	corrector: microUser.partial(),
	truant: microUser.partial(),
	filled_at: intraDate.nullable(),
	questions_with_answers: z.array(questionWithAnswer),
	scale: scaleTeamScaleSchema,
	team: teamBase,
	feedbacks: z.array(
		z.looseObject({
			id: z.number(),
			user: z.looseObject({
				login: z.string(),
				id: z.number(),
				url: z.string(),
			}),
			feedbackable_type: z.string(),
			feedbackable_id: z.number(),
			comment: z.string(),
			rating: z.number(),
			created_at: intraDate,
		}),
	),
});

export type IntraScaleTeam = z.infer<typeof intraScaleTeamSchema>;
