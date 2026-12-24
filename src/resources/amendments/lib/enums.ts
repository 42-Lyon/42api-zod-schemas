import z from "zod";

// Amendment kind
export const intraAmendmentKindSchema = z.enum(["breach", "prolongation", "shortening", "other"]);

export const IntraAmendmentKind = intraAmendmentKindSchema.enum;
export type IntraAmendmentKind = z.infer<typeof intraAmendmentKindSchema>;

// Amendment origin
export const intraAmendmentOriginSchema = z.enum(["company", "student"]);

export const IntraAmendmentOrigin = intraAmendmentOriginSchema.enum;
export type IntraAmendmentOrigin = z.infer<typeof intraAmendmentOriginSchema>;
