import z from "zod";
import { intraUserSchema } from "../users/user.js";
import { cursusUserBase } from "./lib/cursusUserBase.js";

export const intraCursusUserSchema = cursusUserBase.extend({
	user: intraUserSchema,
});

export type IntraCursusUser = z.infer<typeof intraCursusUserSchema>;
