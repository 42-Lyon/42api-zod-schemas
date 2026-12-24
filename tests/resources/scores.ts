import { intraScoreSchema } from "../../src/index.js";
import { testSchemaWithFixtures } from "../lib/test-schema.js";

testSchemaWithFixtures({
	schema: intraScoreSchema,
	fixtureName: "scores",
	resourceName: "score",
	getItemLabel: (item) => `id ${item.id}`,
});
