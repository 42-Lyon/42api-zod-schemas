import z from "zod";
import { intraDate } from "../../lib/date.js";
import { scaleBase } from "../scales/lib/scaleBase.js";
import { teamBase } from "../teams/lib/teamBase.js";
import { microUser } from "../users/lib/microUser.js";
import { scaleTeamBase } from "./lib/scaleTeamBase.js";

export const intraScaleTeamSchema = scaleTeamBase.extend({
	scale: scaleBase,
	team: teamBase,
	feedbacks: z.array(
		z.looseObject({
			id: z.number(),
			user: microUser,
			feedbackable_type: z.string(),
			feedbackable_id: z.number(),
			comment: z.string(),
			rating: z.number(),
			created_at: intraDate,
		}),
	),
});

export type IntraScaleTeam = z.infer<typeof intraScaleTeamSchema>;
