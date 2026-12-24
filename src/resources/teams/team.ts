import z from "zod";
import { intraDate } from "../../lib/date.js";
import { microUser } from "../users/lib/microUser.js";
import { questionWithAnswer } from "../scale_teams/lib/questionWithAnswer.js";
import { flagBase } from "../flags/lib/flagBase.js";
import { teamBase } from "./lib/teamBase.js";
import { teamUploadBase } from "./lib/teamUploadBase.js";

export const intraTeamSchema = teamBase.extend({
	scale_teams: z.array(
		z.looseObject({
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
		}),
	),
	teams_uploads: z.array(teamUploadBase),
});

export type IntraTeam = z.infer<typeof intraTeamSchema>;
