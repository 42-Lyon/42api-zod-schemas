import { intraScaleTeamSchema } from "../../src/index.js";
import { testSchemaWithFixtures } from "../lib/test-schema.js";

testSchemaWithFixtures({
	schema: intraScaleTeamSchema,
	fixtureName: "scale_teams_random",
	resourceName: "scale_team",
	getItemLabel: (item) => `id: ${item.id}`,
});

testSchemaWithFixtures({
	schema: intraScaleTeamSchema,
	fixtureName: "scale_teams_future",
	resourceName: "scale_team",
	getItemLabel: (item) => `id: ${item.id}`,
});
