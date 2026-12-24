import z from "zod";
import { teamBase } from "../teams/lib/teamBase.js";
import { intraUserSchema } from "../users/user.js";
import { projectsUserBase } from "./lib/projectsUserBase.js";

export const intraProjectsUserSchema = projectsUserBase.extend({
	user: intraUserSchema,
	teams: z.array(teamBase),
});

export type IntraProjectsUser = z.infer<typeof intraProjectsUserSchema>;
