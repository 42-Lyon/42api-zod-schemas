import { intraTeamsUserSchema } from "../../src/index.js";
import { testSchemaWithFixtures } from "../lib/test-schema.js";

testSchemaWithFixtures({
	schema: intraTeamsUserSchema,
	fixtureName: "teams_users",
	resourceName: "teams_user",
	getItemLabel: (item) => `"${item.name}" (id: ${item.id})`,
});
