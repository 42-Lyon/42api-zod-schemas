import z from "zod";
import { languageBase } from "../../languages/lib/languageBase.js";

export const campusBase = z.looseObject({
	id: z.number(),
	name: z.string(),
	time_zone: z.string(),
	language: languageBase,
	users_count: z.number(),
	vogsphere_id: z.number().nullable(),
	country: z.string(),
	address: z.string(),
	zip: z.string(),
	city: z.string(),
	website: z.string(),
	facebook: z.string(),
	twitter: z.string(),
	active: z.boolean(),
	public: z.boolean(),
	email_extension: z.string().nullable(),
	default_hidden_phone: z.boolean(),
});
