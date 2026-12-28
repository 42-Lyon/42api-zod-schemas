import z from "zod";
import { scaleTeamBase } from "../scale_teams/lib/scaleTeamBase.js";
import { teamBase } from "./lib/teamBase.js";
import { teamUploadBase } from "./lib/teamUploadBase.js";

export const intraTeamSchema = teamBase.extend({
	scale_teams: z.array(scaleTeamBase),
	teams_uploads: z.array(teamUploadBase),
});

export type IntraTeam = z.infer<typeof intraTeamSchema>;
