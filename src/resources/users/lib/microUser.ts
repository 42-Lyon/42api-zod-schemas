import z from "zod";

export const microUser = z.object({
	id: z.number(),
	login: z.string(),
	url: z.string(),
});
