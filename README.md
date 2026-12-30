# 42API-zod-schemas

Zod schemas and TypeScript types for the responses of the [42 API](https://api.intra.42.fr/apidoc), so your project can validate and type what the API sends back.

## Installation

```bash
npm install @42-lyon/42api-zod-schemas zod
# or
pnpm add @42-lyon/42api-zod-schemas zod
# or
yarn add @42-lyon/42api-zod-schemas zod
```

`zod` (4.1.12 or later 4.x) is a peer dependency: the schemas use your project's copy of Zod, so they work with your own schemas and Zod tools. The package is ESM-only and ships its `.d.ts` files.

## Usage

```ts
import z from "zod";
import { intraFullUserSchema, type IntraFullUser } from "@42-lyon/42api-zod-schemas";

const response = await fetch("https://api.intra.42.fr/v2/users/cameo", {
	headers: { Authorization: `Bearer ${accessToken}` },
});
const payload = await response.json();

// Throws if the payload does not match
const user: IntraFullUser = intraFullUserSchema.parse(payload);

// Or handle the error yourself
const result = intraFullUserSchema.safeParse(payload);
if (!result.success) {
	console.error(z.prettifyError(result.error));
}
```

What parsing gives you:

- **Dates** are parsed into `Date` objects. Fields the API can return as `null` are typed `Date | null`.
- **Enums**: fields with a fixed set of values are typed as a union of those values. An unknown value fails the parse: if the API adds one, please open an issue.
- **Only declared fields are kept**: like any `z.object`, fields a schema does not list are dropped from the result. To keep one, `.extend()` the schema with it.

### Enums

Each enum is exported as a Zod schema, a const object and a type:

```ts
import { intraCursusKindSchema, IntraCursusKind } from "@42-lyon/42api-zod-schemas";

intraCursusKindSchema.parse("main"); // the Zod schema
IntraCursusKind.main; // "main": the values, as a const object
const kind: IntraCursusKind = "piscine"; // the union type

intraCursusKindSchema.options; // every value, as an array
intraCursusKindSchema.extract(["main", "piscine"]); // a schema for some of the values
intraCursusKindSchema.exclude(["main_deprecated", "piscine_deprecated"]); // or for all but some
```

## Schemas

Everything is exported from the package root. Each enum `IntraX` below is exported along with its schema `intraXSchema`.

| Route                    | Schema                        | Type                    | Enums                                                                            |
| ------------------------ | ----------------------------- | ----------------------- | -------------------------------------------------------------------------------- |
| `/v2/achievements`       | `intraAchievementSchema`      | `IntraAchievement`      | `IntraAchievementTier`, `IntraAchievementKind`                                   |
| `/v2/achievements_users` | `intraAchievementsUserSchema` | `IntraAchievementsUser` |                                                                                  |
| `/v2/amendments`         | `intraAmendmentSchema`        | `IntraAmendment`        | `IntraAmendmentKind`, `IntraAmendmentOrigin`                                     |
| `/v2/blocs`              | `intraBlocSchema`             | `IntraBloc`             |                                                                                  |
| `/v2/campus`             | `intraCampusSchema`           | `IntraCampus`           |                                                                                  |
| `/v2/closes`             | `intraCloseSchema`            | `IntraClose`            | `IntraCloseKind`, `IntraCloseState`                                              |
| `/v2/coalitions`         | `intraCoalitionSchema`        | `IntraCoalition`        |                                                                                  |
| `/v2/coalitions_users`   | `intraCoalitionsUserSchema`   | `IntraCoalitionsUser`   |                                                                                  |
| `/v2/community_services` | `intraCommunityServiceSchema` | `IntraCommunityService` | `IntraCommunityServiceState`                                                     |
| `/v2/cursus_users`       | `intraCursusUserSchema`       | `IntraCursusUser`       | `IntraCursusKind`                                                                |
| `/v2/events`             | `intraEventSchema`            | `IntraEvent`            | `IntraEventKind`                                                                 |
| `/v2/events_users`       | `intraEventsUserSchema`       | `IntraEventsUser`       |                                                                                  |
| `/v2/experiences`        | `intraExperienceSchema`       | `IntraExperience`       |                                                                                  |
| `/v2/flags`              | `intraFlagSchema`             | `IntraFlag`             |                                                                                  |
| `/v2/internships`        | `intraInternshipSchema`       | `IntraInternship`       | `IntraInternshipState`                                                           |
| `/v2/pools`              | `intraPoolSchema`             | `IntraPool`             |                                                                                  |
| `/v2/projects`           | `intraProjectSchema`          | `IntraProject`          | `IntraProjectSessionTeamBehaviour`                                               |
| `/v2/projects_users`     | `intraProjectsUserSchema`     | `IntraProjectsUser`     | `IntraProjectsUserStatus`                                                        |
| `/v2/quests`             | `intraQuestSchema`            | `IntraQuest`            | `IntraQuestKind`                                                                 |
| `/v2/quests_users`       | `intraQuestsUserSchema`       | `IntraQuestsUser`       |                                                                                  |
| `/v2/scale_teams`        | `intraScaleTeamSchema`        | `IntraScaleTeam`        |                                                                                  |
| `/v2/scales`             | `intraScaleSchema`            | `IntraScale`            | `IntraScaleQuestionKind`, `IntraScaleQuestionRating`, `IntraScaleEvaluationKind` |
| `/v2/scores`             | `intraScoreSchema`            | `IntraScore`            |                                                                                  |
| `/v2/teams`              | `intraTeamSchema`             | `IntraTeam`             | `IntraTeamStatus`                                                                |
| `/v2/teams_uploads`      | `intraTeamsUploadSchema`      | `IntraTeamsUpload`      |                                                                                  |
| `/v2/teams_users`        | `intraTeamsUserSchema`        | `IntraTeamsUser`        |                                                                                  |
| `/v2/transactions`       | `intraTransactionSchema`      | `IntraTransaction`      |                                                                                  |
| `/v2/user_candidatures`  | `intraUserCandidatureSchema`  | `IntraUserCandidature`  | `IntraUserCandidatureGender`                                                     |
| `/v2/users`              | `intraUserSchema`             | `IntraUser`             | `IntraUserKind`                                                                  |
| `/v2/users/:id`          | `intraFullUserSchema`         | `IntraFullUser`         |                                                                                  |

## Using the Zod API

The exported schemas are plain Zod 4 schemas, so everything Zod offers works on them. Each method returns a new schema and leaves the exported one unchanged. The examples below import `z` from `zod` and the schemas from this package.

### Lists

List endpoints return arrays: wrap the schema in `z.array()`.

```ts
const users = z.array(intraUserSchema).parse(await response.json());
```

### Types

```ts
type User = z.infer<typeof intraUserSchema>; // what parsing returns: the same as IntraUser
type UserInput = z.input<typeof intraUserSchema>; // what parsing accepts: dates as string | Date
```

### Picking, omitting and adding fields

```ts
// Only the fields you need
const userSummary = intraUserSchema.pick({ id: true, login: true, image: true });

// Every field but these
const publicUser = intraUserSchema.omit({ email: true, phone: true });

// A field the schema does not declare is dropped, unless you add it
const userWithField = intraUserSchema.extend({ some_field: z.string() });
```

### Nested schemas

Every nested schema can be reached from its parent: `.shape` gives an object's fields, `.element` an array's items, and `.unwrap()` what a nullable wraps.

```ts
const cursusUserSchema = intraFullUserSchema.shape.cursus_users.element;
const cursusSchema = cursusUserSchema.shape.cursus;
const parentProjectSchema = intraProjectSchema.shape.parent.unwrap();
```

### Unknown fields

Schemas drop the fields they don't declare. `.strict()` rejects them instead, and `.loose()` keeps them, typed `unknown`. Both only apply to the object you call them on: nested objects still drop their unknown fields. To change a nested object too, replace it with `.extend()`:

```ts
const strictUser = intraUserSchema.strict(); // fails on an unknown top-level field
const looseUser = intraUserSchema.loose(); // keeps unknown top-level fields

// Also fails on an unknown field inside image
const strictImageUser = intraUserSchema
	.extend({ image: intraUserSchema.shape.image.strict() })
	.strict();
```

### Refining and transforming

```ts
// Fail on inactive users
const activeUserSchema = intraUserSchema.refine((user) => user["active?"], "inactive user");

// Parse straight into your own shape
const userCardSchema = intraUserSchema.transform((user) => ({
	login: user.login,
	avatar: user.image.versions.small,
}));
```

### Errors

```ts
const result = intraUserSchema.safeParse(payload);
if (!result.success) {
	z.prettifyError(result.error); // readable text, one line per issue
	z.treeifyError(result.error); // the same errors as a tree, by field
}
```

### JSON Schema

`z.toJSONSchema()` turns a schema into a JSON Schema, for an OpenAPI document for example. Dates are parsed into `Date` objects, which JSON Schema cannot describe, so describe them as the date strings the API sends:

```ts
const userJsonSchema = z.toJSONSchema(intraUserSchema, {
	unrepresentable: "any",
	override: (ctx) => {
		if (ctx.zodSchema._zod.def.type === "date") {
			ctx.jsonSchema.type = "string";
			ctx.jsonSchema.format = "date-time";
		}
	},
});
```

## Upgrading from 1.x

2.0 contains breaking changes.

**Renamed exports** (the old names are removed):

| 1.x                                                    | 2.0                                                              |
| ------------------------------------------------------ | ---------------------------------------------------------------- |
| `scaleTeamSchema`, `ScaleTeam`                         | `intraScaleTeamSchema`, `IntraScaleTeam`                         |
| `intraUserCandidaturesSchema`, `IntraUserCandidatures` | `intraUserCandidatureSchema`, `IntraUserCandidature`             |
| `intraGenderSchema`, `IntraGender`                     | `intraUserCandidatureGenderSchema`, `IntraUserCandidatureGender` |
| `intraQuestBaseSchema`                                 | removed: use the type `IntraQuestsUser["quest"]`                 |
| `scaleTeamScaleSchema`                                 | removed: use the type `IntraScaleTeam["scale"]`                  |

**Null dates.** 1.x parsed a `null` date as 1970-01-01. These fields are now typed `Date | null`:

- amendments: `old_end_at`
- projects: `project_sessions[].begin_at`
- scale_teams: `begin_at`
- teams: `scale_teams[].begin_at`, `scale_teams[].filled_at`
- teams_users: `created_at`
- full user: `projects_users[].marked_at`, `projects_users[].retriable_at`

**Other nullable fields:** `scale.disclaimer_md` in scale_teams, and `teams[]["locked?"]`, `teams[]["closed?"]` and `teams[].users[].projects_user_id` in projects_users.

**New enums.** These fields were typed `string` and are now enums: quest `kind`, team `status`, project session `team_behaviour`, scale question `kind` and `rating`, scale `evaluation.kind`, cursus `kind` in projects and quests, and achievement `tier` and `kind` and projects_user `status` in the full user.

**Undeclared fields are dropped.** 1.x schemas were loose: fields they did not declare stayed in the result, untyped, and every inferred type allowed any key. 2.0 schemas are plain `z.object`s: those fields are removed and the types only have the declared keys. To keep a field, `.extend()` the schema with it.

**Stricter URLs:** team `url` and team users `url` must be http(s) URLs, and the full user's `achievements[].users_url` must be a URL.

## Contributing

### Conventions

- One directory per API route: `/v2/<route>` lives in `src/resources/<route>/`. Join resources (`events_users`, `projects_users`…) live in the directory of their first resource.
- Files, schemas and types are named after the API model, in the singular: `ProjectsUser` gives `projects_user.ts`, `intraProjectsUserSchema` and `IntraProjectsUser`.
- Enums go in `lib/enums.ts`, as `intra<Model><Field>Schema` plus an `Intra<Model><Field>` const and type, all exported from `src/index.ts`.
- Shapes shared between schemas go in `lib/<model>Base.ts` and are not exported.
- Objects use `z.object`, and dates use `intraDate` from `src/lib/date.ts` (with `.nullable()` where the API can return `null`), never `z.coerce.date()`, which turns `null` into 1970-01-01.

### Development

Requires Node 22.18 or later: the scripts in `scripts/` run as TypeScript directly, and the tests use Vitest.

```bash
cp .env.example .env    # then fill in your 42 API app credentials
npm run fetch-fixtures  # saves API responses to tests/fixtures (git-ignored)
npm test
npm run format
```

`npm run fetch-fixtures` only fetches what is missing: new fixtures, and new `ids` of the fixtures fetched by id. To fetch some again, name them: `npm run fetch-fixtures -- user_by_id teams`. Naming `scale_teams_random` adds 100 random scale teams to the saved ones.

`npm test` checks every item of every fixture against its schema. A failing fixture lists each distinct problem once, with how many items have it and a few of their ids.

To add a schema: export it from `src/index.ts`, add its fixture to `scripts/fixtures.ts`, and map the fixture to the schema in `tests/fixtures.test.ts`. The test fails if a fixture has no schema.

## Links

- npm: https://www.npmjs.com/package/@42-lyon/42api-zod-schemas
- Repository: https://github.com/42-Lyon/42API-zod-schemas
- Issues: https://github.com/42-Lyon/42API-zod-schemas/issues
