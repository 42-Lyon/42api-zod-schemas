import z from "zod";
import { intraDate } from "../../../lib/date.js";

export const innerFlag = z.looseObject({
	id: z.number(),
	name: z.string(),
	positive: z.boolean(),
	icon: z.string(),
	created_at: intraDate,
	updated_at: intraDate,
});
