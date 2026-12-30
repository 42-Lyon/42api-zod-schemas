import { expect, test } from "vitest";
import type z from "zod";
import { fixtures } from "../scripts/fixtures.js";
import * as S from "../src/index.js";
import { fixtureIssues } from "./lib/fixture-issues.js";

// Every fixture of scripts/fixtures.ts, and the schema all its items must match.
const schemas: Record<string, z.ZodType> = {
	achievements: S.intraAchievementSchema,
	achievements_users: S.intraAchievementsUserSchema,
	amendments: S.intraAmendmentSchema,
	blocs: S.intraBlocSchema,
	campus: S.intraCampusSchema,
	closes: S.intraCloseSchema,
	coalitions: S.intraCoalitionSchema,
	coalitions_users: S.intraCoalitionsUserSchema,
	community_services: S.intraCommunityServiceSchema,
	cursus_users: S.intraCursusUserSchema,
	events: S.intraEventSchema,
	events_users: S.intraEventsUserSchema,
	flags: S.intraFlagSchema,
	internships: S.intraInternshipSchema,
	projects: S.intraProjectSchema,
	projects_users: S.intraProjectsUserSchema,
	quests: S.intraQuestSchema,
	quests_users: S.intraQuestsUserSchema,
	scale_team_by_id: S.intraScaleTeamSchema,
	scale_teams_future: S.intraScaleTeamSchema,
	scale_teams_random: S.intraScaleTeamSchema,
	scales: S.intraScaleSchema,
	scores: S.intraScoreSchema,
	team_by_id: S.intraTeamSchema,
	teams: S.intraTeamSchema,
	teams_in_evaluation: S.intraTeamSchema,
	teams_uploads: S.intraTeamsUploadSchema,
	teams_users: S.intraTeamsUserSchema,
	transactions: S.intraTransactionSchema,
	user_by_id: S.intraFullUserSchema,
	user_candidatures: S.intraUserCandidatureSchema,
	users: S.intraUserSchema,
};

test("every fixture has a schema, and every schema a fixture", () => {
	expect(Object.keys(schemas).sort()).toEqual(fixtures.map((f) => f.name).sort());
});

test.each(Object.entries(schemas))("%s", (name, schema) => {
	expect(fixtureIssues(name, schema)).toEqual([]);
});
