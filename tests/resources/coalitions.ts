import { intraCoalitionSchema } from "../../src/index.js";
import { testSchemaWithFixtures } from "../lib/test-schema.js";

testSchemaWithFixtures({
	schema: intraCoalitionSchema,
	fixtureName: "coalitions",
	resourceName: "coalition",
	getItemLabel: (item) => `"${item.name}" (id: ${item.id})`,
});
