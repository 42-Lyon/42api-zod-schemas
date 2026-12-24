import z from "zod";
import { intraDate } from "../../lib/date.js";
import { intraUserCandidatureGenderSchema } from "./lib/enums.js";

export const intraUserCandidatureSchema = z.looseObject({
	id: z.number(),
	user_id: z.number(),
	birth_date: intraDate.nullable(),
	gender: intraUserCandidatureGenderSchema.nullable(),
	zip_code: z.string().nullable(),
	country: z.string().nullable(),
	birth_city: z.string().nullable(),
	birth_country: z.string().nullable(),
	postal_street: z.string().nullable(),
	postal_complement: z.string().nullable(),
	postal_city: z.string().nullable(),
	postal_zip_code: z.string().nullable(),
	postal_country: z.string().nullable(),
	contact_affiliation: z.string().nullable(),
	contact_last_name: z.string().nullable(),
	contact_first_name: z.string().nullable(),
	contact_phone1: z.string().nullable(),
	contact_phone2: z.string().nullable(),
	max_level_memory: z.number().nullable(),
	max_level_logic: z.number().nullable(),
	other_information: z.string().nullable(),
	language: z.string().nullable(),
	meeting_date: intraDate.nullable(),
	piscine_date: intraDate.nullable(),
	created_at: intraDate,
	updated_at: intraDate,
	phone: z.string().nullable(),
	email: z.string(),
	pin: z.string().nullable(),
	phone_country_code: z.string().nullable(),
	hidden_phone: z.boolean().nullable(),
});

export type IntraUserCandidature = z.infer<typeof intraUserCandidatureSchema>;
