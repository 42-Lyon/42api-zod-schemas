import { intraUserSchema } from "../../src/index.js";
import { testSchemaWithFixtures } from "../lib/test-schema.js";

testSchemaWithFixtures({
	schema: intraUserSchema,
	fixtureName: "users",
	resourceName: "user",
	getItemLabel: (item) => item.login ?? `id ${item.id}`,
});
