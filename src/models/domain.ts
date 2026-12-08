import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The network (vpc). */
export const Domain = {
  Vpc: "vpc",
  Standard: "standard",
} as const;
export type Domain = (typeof Domain)[keyof typeof Domain] | (string & {});

export const domainSchema: EnumSchema<Domain> = s.enumOf<Domain>(Domain);
