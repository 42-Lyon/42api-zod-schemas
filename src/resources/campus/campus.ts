import z from "zod";
import { intraDate } from "../../lib/date.js";
import { languageBase } from "../languages/lib/languageBase.js";
import { campusBase } from "./lib/campusBase.js";

export const intraCampusSchema = campusBase.extend({
	// /v2/campus returns the language without its timestamps
	language: languageBase.pick({ id: true, name: true, identifier: true }),
	endpoint: z
		.looseObject({
			id: z.number(),
			url: z.string(),
			description: z.string(),
			created_at: intraDate,
			updated_at: intraDate,
		})
		.nullable(),
});

export type IntraCampus = z.infer<typeof intraCampusSchema>;
