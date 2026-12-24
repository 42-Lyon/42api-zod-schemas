import { existsSync, readFileSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";
import type z from "zod";
import { fixtureCommands } from "../../scripts/fixtures.js";

const fixturesDir = join(dirname(fileURLToPath(import.meta.url)), "../resources/fixtures");

/** The items of tests/resources/fixtures/<name>.json. Throws, with the command to run, if missing. */
export function loadFixture(name: string): unknown[] {
	const path = join(fixturesDir, `${name}.json`);
	if (!existsSync(path)) {
		throw new Error(
			`Missing fixture "${name}": run ${fixtureCommands[name] ?? "npm run fetch-fixtures"}`,
		);
	}
	const items: unknown = JSON.parse(readFileSync(path, "utf-8"));
	if (!Array.isArray(items) || items.length === 0) {
		throw new Error(`Fixture "${name}" has no items`);
	}
	return items;
}

/** `cursus_users[].cursus.kind` for ["cursus_users", 3, "cursus", "kind"]. */
function formatPath(path: PropertyKey[]): string {
	const text = path
		.map((key) => (typeof key === "number" ? "[]" : `.${String(key)}`))
		.join("")
		.replace(/^\./, "");
	return text || "(root)";
}

function formatValue(value: unknown): string {
	if (value === undefined) return "nothing";
	if (Array.isArray(value)) return "an array";
	if (typeof value === "object" && value !== null) return "an object";
	const text = JSON.stringify(value);
	return text.length > 40 ? `${text.slice(0, 40)}…` : text;
}

interface Group {
	items: Set<number>;
	ids: unknown[];
	received: Set<string>;
}

const EXAMPLES = 3;

/**
 * Every distinct way the items of a fixture fail to match `schema`, as one line per path and
 * message, with how many items fail that way, the values received and a few item ids.
 * An empty array means every item matches.
 */
export function fixtureIssues(name: string, schema: z.ZodType): string[] {
	const groups = new Map<string, Group>();

	loadFixture(name).forEach((item, index) => {
		const result = schema.safeParse(item, { reportInput: true });
		if (result.success) return;
		const id = (item as { id?: unknown }).id ?? `#${index}`;
		for (const issue of result.error.issues) {
			const key = `${formatPath(issue.path)}: ${issue.message}`;
			const group = groups.get(key) ?? { items: new Set(), ids: [], received: new Set() };
			group.items.add(index);
			if (group.ids.length < EXAMPLES && !group.ids.includes(id)) group.ids.push(id);
			if (group.received.size < EXAMPLES) group.received.add(formatValue(issue.input));
			groups.set(key, group);
		}
	});

	return [...groups]
		.sort(([a], [b]) => a.localeCompare(b))
		.map(([key, { items, ids, received }]) => {
			const details = [`${items.size} item${items.size === 1 ? "" : "s"}`];
			// Zod's message already says what was received for a wrong type
			if (!key.includes("received")) details.push(`received ${[...received].join(" | ")}`);
			details.push(`e.g. id ${ids.join(", ")}`);
			return `${key} (${details.join(", ")})`;
		});
}
