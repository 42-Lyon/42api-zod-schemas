import { defineConfig } from "vitest/config";

export default defineConfig({
	test: {
		// tests/fixtures.test.ts checks every fixture against its schema
		include: ["tests/**/*.test.ts"],
	},
});
