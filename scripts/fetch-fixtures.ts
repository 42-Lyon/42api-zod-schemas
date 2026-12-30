/**
 * Saves the fixtures of scripts/fixtures.ts to tests/fixtures/<name>.json.
 *
 *   npm run fetch-fixtures                       fetch what is missing
 *   npm run fetch-fixtures -- user_by_id teams   fetch these again
 */
import { FortytwoIntraClient } from "@ibertran/fortytwo-intra-client";
import dotenv from "dotenv";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";
import {
	fixtures,
	type ByIdFixture,
	type Fixture,
	type PagedFixture,
	type RandomFixture,
} from "./fixtures.ts";

dotenv.config({ quiet: true });

const CLIENT_ID = process.env.INTRA_CLIENT_ID || "";
const CLIENT_SECRET = process.env.INTRA_CLIENT_SECRET || "";
const RATE = Number(process.env.INTRA_CLIENT_REQ_PER_SEC) || 2;
const SCOPES = ["public", "projects", "tig"];

const fixturesDir = join(dirname(fileURLToPath(import.meta.url)), "../tests/fixtures");

type Item = { id?: number; login?: string };

function fixturePath(name: string): string {
	return join(fixturesDir, `${name}.json`);
}

function readItems(name: string): Item[] {
	const path = fixturePath(name);
	return existsSync(path) ? JSON.parse(readFileSync(path, "utf-8")) : [];
}

function saveItems(name: string, items: unknown[]) {
	// An empty fixture would count as fetched, and would not be tried again
	if (!items.length) throw new Error(`Nothing to save for ${name}`);
	writeFileSync(fixturePath(name), JSON.stringify(items, null, 2));
	console.log(`✓ Saved ${items.length} ${name}\n`);
}

async function fetchPaged(ic: FortytwoIntraClient, fixture: PagedFixture) {
	const { name, endpoint, maxPage, perPage = 100 } = fixture;
	console.log(`Fetching ${name}...`);
	saveItems(name, await ic.getAll(endpoint, maxPage ? { maxPages: maxPage, perPage } : {}));
}

/** Fetches the missing ids, or all of them if `refetch`. An id that fails keeps its saved item. */
async function fetchByIds(ic: FortytwoIntraClient, fixture: ByIdFixture, refetch: boolean) {
	const { name, endpoint, ids } = fixture;
	const saved = readItems(name);
	const items: Item[] = [];
	const failed: (number | string)[] = [];
	for (const id of ids) {
		let item = saved.find((x) => x.id === id || x.login === id);
		if (!item || refetch) {
			console.log(`Fetching ${name} ${id}...`);
			try {
				item = (await ic.get(`${endpoint}/${id}`)) as Item;
			} catch (error) {
				console.error(`✗ Failed to fetch ${name} ${id}:`, error);
				failed.push(id);
			}
		}
		if (item) items.push(item);
	}
	saveItems(name, items);
	if (failed.length) throw new Error(`Failed ids: ${failed.join(", ")}`);
}

/** Adds the items of `count` random ids to the saved ones. Many ids do not exist: 404s are normal. */
async function fetchRandom(ic: FortytwoIntraClient, fixture: RandomFixture) {
	const { name, endpoint } = fixture;
	const { count, maxId } = fixture.random;
	const items = readItems(name);
	const savedIds = new Set(items.map((x) => x.id));
	const ids = new Set<number>();
	while (ids.size < count) ids.add(1 + Math.floor(Math.random() * maxId));

	console.log(`Fetching ${name}: ${count} random ids...`);
	for (const id of ids) {
		if (savedIds.has(id)) continue;
		try {
			items.push((await ic.get(`${endpoint}/${id}`)) as Item);
		} catch (error) {
			if ((error as { statusCode?: number }).statusCode === 404) continue;
			console.error(`✗ Failed to fetch ${name} ${id}:`, error);
		}
	}
	saveItems(name, items);
}

function isMissing(fixture: Fixture): boolean {
	if (!existsSync(fixturePath(fixture.name))) return true;
	if (!("ids" in fixture)) return false;
	const saved = readItems(fixture.name);
	return fixture.ids.some((id) => !saved.some((x) => x.id === id || x.login === id));
}

async function main() {
	const names = process.argv.slice(2);
	const unknown = names.filter((name) => !fixtures.some((f) => f.name === name));
	if (unknown.length) {
		console.error(`Unknown fixture: ${unknown.join(", ")}`);
		console.error(`Fixtures: ${fixtures.map((f) => f.name).join(", ")}`);
		process.exit(1);
	}

	const refetch = names.length > 0;
	const selected = fixtures.filter((f) => (refetch ? names.includes(f.name) : isMissing(f)));
	if (!selected.length) {
		console.log("✓ No missing fixture. To fetch one again: npm run fetch-fixtures -- <name>");
		return;
	}

	if (!CLIENT_ID || !CLIENT_SECRET) {
		console.error("Error: INTRA_CLIENT_ID and INTRA_CLIENT_SECRET must be set");
		process.exit(1);
	}
	const ic = new FortytwoIntraClient(CLIENT_ID, CLIENT_SECRET, {
		rateLimitMaxRequests: RATE,
		scopes: SCOPES,
	});
	mkdirSync(fixturesDir, { recursive: true });

	const failed: string[] = [];
	for (const fixture of selected) {
		try {
			if ("ids" in fixture) await fetchByIds(ic, fixture, refetch);
			else if ("random" in fixture) await fetchRandom(ic, fixture);
			else await fetchPaged(ic, fixture);
		} catch (error) {
			console.error(`✗ Failed to fetch ${fixture.name}:`, error, "\n");
			failed.push(fixture.name);
		}
	}

	if (failed.length) {
		console.error(`✗ Failed: ${failed.join(", ")}`);
		process.exitCode = 1;
	} else {
		console.log("✓ Fixture generation complete!");
	}
}

main().catch((error) => {
	console.error("Fatal error:", error);
	process.exit(1);
});
