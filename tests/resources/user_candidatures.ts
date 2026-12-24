import { testSchemaWithFixtures } from "../lib/test-schema.js";
import { intraUserCandidaturesSchema } from "../../src/index.js";

testSchemaWithFixtures({
	schema: intraUserCandidaturesSchema,
	fixtureName: "user_candidatures",
	resourceName: "user_candidature",
	getItemLabel: (item) => `id ${item.id} (user_id: ${item.user_id})`,
});
