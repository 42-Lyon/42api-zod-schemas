import z from "zod";
import { intraDate } from "../../../lib/date.js";
import { flagBase } from "../../flags/lib/flagBase.js";
import { microUser } from "../../users/lib/microUser.js";
import { questionWithAnswer } from "./questionWithAnswer.js";

export const scaleTeamBase = z.looseObject({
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
});
