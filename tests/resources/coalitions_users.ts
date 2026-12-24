import { intraCoalitionsUserSchema } from "../../src/index.js";
import { testSchemaWithFixtures } from "../lib/test-schema.js";

testSchemaWithFixtures({
	schema: intraCoalitionsUserSchema,
	fixtureName: "coalitions_users",
	resourceName: "coalitions_user",
	getItemLabel: (item) => `id ${item.id}`,
});
