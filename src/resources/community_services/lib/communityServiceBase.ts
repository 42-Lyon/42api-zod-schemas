import z from "zod";
import { intraDate } from "../../../lib/date.js";
import { intraCommunityServiceStateSchema } from "./enums.js";

export const communityServiceBase = z.looseObject({
	id: z.number(),
	duration: z.number(),
	schedule_at: intraDate.nullable(),
	occupation: z.string().nullable(),
	state: intraCommunityServiceStateSchema,
	created_at: intraDate,
	updated_at: intraDate,
});
