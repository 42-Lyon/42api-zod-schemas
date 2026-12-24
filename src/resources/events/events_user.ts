import z from "zod";
import { intraUserSchema } from "../users/user.js";
import { eventBase } from "./lib/eventBase.js";

export const intraEventsUserSchema = z.looseObject({
	id: z.number(),
	event_id: z.number(),
	user_id: z.number(),
	user: intraUserSchema,
	event: eventBase,
});

export type IntraEventsUser = z.infer<typeof intraEventsUserSchema>;
