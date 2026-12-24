import { intraBlocSchema } from "../../src/index.js";
import { testSchemaWithFixtures } from "../lib/test-schema.js";

testSchemaWithFixtures({
	schema: intraBlocSchema,
	fixtureName: "blocs",
	resourceName: "bloc",
	getItemLabel: (item) => `id ${item.id}`,
});
