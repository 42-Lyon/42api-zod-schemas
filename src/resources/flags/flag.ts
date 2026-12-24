import z from "zod";

export const intraFlagSchema = z.object({
	id: z.number(),
	name: z.string(),
});

export type IntraFlag = z.infer<typeof intraFlagSchema>;
