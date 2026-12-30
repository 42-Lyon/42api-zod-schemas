import z from "zod";

// Projects user status
export const intraProjectsUserStatusSchema = z.enum([
	"creating_group",
	"finished",
	"in_progress",
	"parent",
	"searching_a_group",
	"unknown",
	"waiting_for_correction",
	"waiting_to_start",
]);

export const IntraProjectsUserStatus = intraProjectsUserStatusSchema.enum;
export type IntraProjectsUserStatus = z.infer<typeof intraProjectsUserStatusSchema>;

// Project session team behaviour
export const intraProjectSessionTeamBehaviourSchema = z.enum(["by_rule", "none", "upload", "user"]);

export const IntraProjectSessionTeamBehaviour = intraProjectSessionTeamBehaviourSchema.enum;
export type IntraProjectSessionTeamBehaviour = z.infer<
	typeof intraProjectSessionTeamBehaviourSchema
>;
