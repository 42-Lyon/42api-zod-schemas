import { intraQuestsUserSchema } from "../../src/index.js";
import { testSchemaWithFixtures } from "../lib/test-schema.js";

testSchemaWithFixtures({
	schema: intraQuestsUserSchema,
	fixtureName: "quests_users",
	resourceName: "quests_user",
	getItemLabel: (item) => `id ${item.id}`,
});
