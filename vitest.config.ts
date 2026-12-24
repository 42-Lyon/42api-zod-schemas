import { defineConfig } from "vitest/config";

export default defineConfig({
	test: {
		// one test file per API route, named after it (tests/resources/<route>.ts)
		include: ["tests/resources/*.ts"],
	},
});
