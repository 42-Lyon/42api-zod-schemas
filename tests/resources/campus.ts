import { intraCampusSchema } from "../../src/index.js";
import { testSchemaWithFixtures } from "../lib/test-schema.js";

testSchemaWithFixtures({
	schema: intraCampusSchema,
	fixtureName: "campus",
	resourceName: "campus",
	getItemLabel: (item) => `"${item.name}" (id: ${item.id})`,
});
