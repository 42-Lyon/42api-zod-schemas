import { testSchemaWithFixtures } from "../lib/test-schema.js";
import { intraUserCandidatureSchema } from "../../src/index.js";

testSchemaWithFixtures({
	schema: intraUserCandidatureSchema,
	fixtureName: "user_candidatures",
	resourceName: "user_candidature",
	getItemLabel: (item) => `id ${item.id} (user_id: ${item.user_id})`,
});
