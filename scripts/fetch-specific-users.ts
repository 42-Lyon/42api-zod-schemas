import { FortytwoIntraClient } from "@ibertran/fortytwo-intra-client";
import dotenv from "dotenv";
import { writeFileSync, mkdirSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";
import { byIdFixtures, type ByIdFixture } from "./fixtures.ts";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

dotenv.config();

const CLIENT_ID = process.env.INTRA_CLIENT_ID || "";
const CLIENT_SECRET = process.env.INTRA_CLIENT_SECRET || "";
const RATE = Number(process.env.INTRA_CLIENT_REQ_PER_SEC) || 2;

async function fetchItemsById(ic: FortytwoIntraClient, resource: ByIdFixture, fixturesDir: string) {
	const { ids, endpoint } = resource;
	if (!ids.length) return;
	console.log(`Fetching ${resource.name} by id: ${ids.join(", ")}`);
	const results: any[] = [];
	for (const id of ids) {
		try {
			const data = await ic.get(`${endpoint}/${id}`);
			results.push(data);
			console.log(`✓ Fetched ${resource.name} ${id}`);
		} catch (error) {
			console.error(`✗ Failed to fetch ${resource.name} ${id}:`, error);
		}
	}
	const outputPath = join(fixturesDir, `${resource.name}.json`);
	writeFileSync(outputPath, JSON.stringify(results, null, 2));
	console.log(`✓ Saved ${results.length} ${resource.name} to: ${outputPath}\n`);
}

async function fetchSpecificFixtures() {
	if (!CLIENT_ID || !CLIENT_SECRET) {
		console.error("Error: INTRA_CLIENT_ID and INTRA_CLIENT_SECRET must be set");
		process.exit(1);
	}

	const ic = new FortytwoIntraClient(CLIENT_ID, CLIENT_SECRET, {
		rateLimitMaxRequests: RATE,
	});

	const fixturesDir = join(__dirname, "../tests/resources/fixtures");
	mkdirSync(fixturesDir, { recursive: true });

	for (const resource of byIdFixtures) {
		await fetchItemsById(ic, resource, fixturesDir);
	}

	console.log("✓ Specific fixture generation complete!");
}

fetchSpecificFixtures().catch((error) => {
	console.error("Fatal error:", error);
	process.exit(1);
});
