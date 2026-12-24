import z from "zod";

// Team status: the projects user statuses a team can have (all but "parent")
export const intraTeamStatusSchema = z.enum([
	"creating_group",
	"finished",
	"in_progress",
	"searching_a_group",
	"waiting_for_correction",
	"waiting_to_start",
]);

export const IntraTeamStatus = intraTeamStatusSchema.enum;
export type IntraTeamStatus = z.infer<typeof intraTeamStatusSchema>;
