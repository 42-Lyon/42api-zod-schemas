/**
 * Every fixture saved in tests/fixtures/<name>.json, grouped by the script that
 * fetches it. tests/fixtures.test.ts checks that each one has a schema and matches it.
 *
 * Data only: imported by the scripts (run by Node) and by the tests (run by Vitest).
 */

export interface PagedFixture {
	name: string;
	endpoint: string;
	maxPage?: number;
	perPage?: number;
}

export interface ByIdFixture {
	name: string;
	/** Each item is fetched from `${endpoint}/${id}`. */
	endpoint: string;
	ids: (number | string)[];
}

/** Fetched page by page by `npm run fetch-fixtures` (scripts/fetch-fixtures.ts). */
export const pagedFixtures: PagedFixture[] = [
	{ name: "achievements", endpoint: "/v2/achievements" },
	{ name: "achievements_users", endpoint: "/v2/achievements_users", maxPage: 10 },
	{ name: "users", endpoint: "/v2/users", maxPage: 50 },
	{ name: "transactions", endpoint: "/v2/transactions", maxPage: 50 },
	{ name: "campus", endpoint: "/v2/campus" },
	{ name: "projects", endpoint: "/v2/projects", maxPage: 50 },
	{ name: "projects_users", endpoint: "/v2/projects_users", maxPage: 50 },
	{ name: "quests", endpoint: "/v2/quests" },
	{ name: "quests_users", endpoint: "/v2/quests_users", maxPage: 50 },
	{ name: "teams", endpoint: "/v2/teams", maxPage: 50 },
	{ name: "teams_users", endpoint: "/v2/teams_users?sort=-updated_at", maxPage: 50 },
	{ name: "teams_uploads", endpoint: "/v2/teams_uploads", maxPage: 50 },
	{ name: "flags", endpoint: "/v2/flags" },
	{ name: "scales", endpoint: "/v2/scales", maxPage: 50, perPage: 30 },
	{
		name: "scale_teams_future",
		endpoint: "scale_teams?filter[future]=true",
		maxPage: 10,
		perPage: 30,
	},
	{
		name: "teams_in_evaluation",
		endpoint: "teams?filter[status]=waiting_for_correction",
		maxPage: 7,
	},
	{ name: "blocs", endpoint: "/v2/blocs" },
	{ name: "coalitions", endpoint: "/v2/coalitions" },
	{ name: "coalitions_users", endpoint: "/v2/coalitions_users", maxPage: 50 },
	{ name: "cursus_users", endpoint: "/v2/cursus_users?filter[campus_id]=9" },
	{ name: "scores", endpoint: "/v2/scores?sort=-updated_at", maxPage: 50 },
	{ name: "internships", endpoint: "/v2/internships" },
	{ name: "amendments", endpoint: "/v2/amendments" },
	{ name: "closes", endpoint: "/v2/closes", maxPage: 50 },
	{ name: "community_services", endpoint: "/v2/community_services", maxPage: 50 },
	{ name: "user_candidatures", endpoint: "/v2/user_candidatures", maxPage: 50 },
	{ name: "events", endpoint: "/v2/campus/9/events", maxPage: 50 },
	{ name: "events_users", endpoint: "/v2/events_users?filter[campus_id]=9", maxPage: 50 },
];

/** Fetched one item at a time by `node scripts/fetch-specific-users.ts`. */
export const byIdFixtures: ByIdFixture[] = [
	{
		name: "user_by_id",
		endpoint: "/v2/users",
		ids: [
			"chmaubla",
			"ibertran",
			"cameo",
			"cdomet-d",
			"ohrete",
			"adegas",
			"nguez",
			"gcaixeta",
			"ibouabda",
		],
	},
];

/** Random scale teams, fetched by `node scripts/fetch-random-scale-teams.ts`. */
export const randomScaleTeamsFixture = "scale_teams_random";

/** Every fixture name, with the command that fetches it. */
export const fixtureCommands: Record<string, string> = {
	...Object.fromEntries(pagedFixtures.map((f) => [f.name, "npm run fetch-fixtures"])),
	...Object.fromEntries(byIdFixtures.map((f) => [f.name, "node scripts/fetch-specific-users.ts"])),
	[randomScaleTeamsFixture]: "node scripts/fetch-random-scale-teams.ts",
};
