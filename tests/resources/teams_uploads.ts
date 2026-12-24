import { intraTeamsUploadSchema } from "../../src/index.js";
import { testSchemaWithFixtures } from "../lib/test-schema.js";

testSchemaWithFixtures({
	schema: intraTeamsUploadSchema,
	fixtureName: "teams_uploads",
	resourceName: "teams_uploads",
	getItemLabel: (item) => `id: ${item.id}`,
});
