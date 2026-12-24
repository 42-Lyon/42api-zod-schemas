import z from "zod";
import { intraDate } from "../../../lib/date.js";
import { microUser } from "../../users/lib/microUser.js";
import { intraCloseKindSchema, intraCloseStateSchema } from "./enums.js";

export const closeBase = z.looseObject({
	id: z.number(),
	reason: z.string(),
	state: intraCloseStateSchema,
	kind: intraCloseKindSchema,
	end_at: intraDate.nullable(),
	primary_campus_id: z.number(),
	created_at: intraDate,
	updated_at: intraDate,
	user: microUser,
	closer: microUser,
});
