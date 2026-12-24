import z from "zod";

/**
 * Date field from the 42 API: an ISO string (or an already parsed Date), coerced to a Date.
 *
 * Unlike `z.coerce.date()`, it rejects `null` instead of turning it into 1970-01-01:
 * use `intraDate.nullable()` for fields the API can return as `null`.
 */
export const intraDate = z.union([z.string(), z.date()]).pipe(z.coerce.date());
