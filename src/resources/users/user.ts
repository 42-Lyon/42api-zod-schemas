import z from "zod";
import { intraDate } from "../../lib/date.js";
import { achievementBase } from "../achievements/lib/achievementBase.js";
import { campusBase } from "../campus/lib/campusBase.js";
import { cursusUserBase } from "../cursus/lib/cursusUserBase.js";
import { projectsUserBase } from "../projects/lib/projectsUserBase.js";
import { intraUserKindSchema } from "./lib/enums.js";

export const intraUserImageSchema = z.looseObject({
	link: z.string().nullable(),
	versions: z.looseObject({
		large: z.string().nullable(),
		medium: z.string().nullable(),
		small: z.string().nullable(),
		micro: z.string().nullable(),
	}),
});

export const intraUserSchema = z.looseObject({
	id: z.number(),
	email: z.string(),
	login: z.string(),
	first_name: z.string(),
	last_name: z.string(),
	usual_full_name: z.string(),
	usual_first_name: z.string(),
	url: z.string(),
	phone: z.string(),
	displayname: z.string(),
	kind: intraUserKindSchema,
	image: intraUserImageSchema,
	"staff?": z.boolean(),
	correction_point: z.number(),
	pool_month: z.string().nullable(),
	pool_year: z.string().nullable(),
	location: z.string().nullable(),
	wallet: z.number(),
	anonymize_date: intraDate.nullable(),
	data_erasure_date: intraDate.nullable(),
	created_at: intraDate,
	updated_at: intraDate,
	alumnized_at: intraDate.nullable(),
	"alumni?": z.boolean(),
	"active?": z.boolean(),
});

const intraUserLanguageUserSchema = z.looseObject({
	id: z.number(),
	language_id: z.number(),
	user_id: z.number(),
	position: z.number(),
	created_at: intraDate,
});

const intraUserCampusUserSchema = z.looseObject({
	id: z.number(),
	user_id: z.number(),
	campus_id: z.number(),
	is_primary: z.boolean(),
	created_at: intraDate,
	updated_at: intraDate,
});

const intraUserGroupSchema = z.looseObject({
	id: z.number(),
	name: z.string(),
});

const intraUserTitleSchema = z.looseObject({
	id: z.number(),
	name: z.string(),
});

const intraUserTitleUserSchema = z.looseObject({
	id: z.number(),
	user_id: z.number(),
	title_id: z.number(),
	selected: z.boolean(),
	created_at: intraDate,
	updated_at: intraDate,
});

const intraUserPartnershipSchema = z.looseObject({
	id: z.number(),
	name: z.string(),
	slug: z.string(),
	difficulty: z.number(),
	url: z.string(),
	partnerships_users_url: z.string(),
	partnerships_skills: z.array(
		z.looseObject({
			id: z.number(),
			partnership_id: z.number(),
			skill_id: z.number(),
			value: z.number(),
			created_at: intraDate,
			updated_at: intraDate,
		}),
	),
});

const intraUserPatronageSchema = z.looseObject({
	id: z.number(),
	user_id: z.number(),
	godfather_id: z.number(),
	ongoing: z.boolean(),
	created_at: intraDate,
	updated_at: intraDate,
});

const intraUserExpertiseUserSchema = z.looseObject({
	id: z.number(),
	expertise_id: z.number(),
	interested: z.boolean(),
	value: z.number(),
	contact_me: z.boolean(),
	created_at: intraDate,
	user_id: z.number(),
});

const intraUserRoleSchema = z.looseObject({
	id: z.number(),
	name: z.string(),
});

export const intraFullUserSchema = intraUserSchema.extend({
	groups: z.array(intraUserGroupSchema),
	cursus_users: z.array(cursusUserBase.extend({ user: intraUserSchema })),
	projects_users: z.array(projectsUserBase),
	languages_users: z.array(intraUserLanguageUserSchema),
	achievements: z.array(achievementBase),
	titles: z.array(intraUserTitleSchema),
	titles_users: z.array(intraUserTitleUserSchema),
	partnerships: z.array(intraUserPartnershipSchema),
	patroned: z.array(intraUserPatronageSchema),
	patroning: z.array(intraUserPatronageSchema),
	expertises_users: z.array(intraUserExpertiseUserSchema),
	roles: z.array(intraUserRoleSchema),
	campus: z.array(campusBase),
	campus_users: z.array(intraUserCampusUserSchema),
});

export type IntraUser = z.infer<typeof intraUserSchema>;
export type IntraFullUser = z.infer<typeof intraFullUserSchema>;
