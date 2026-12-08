import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The IP scope used for the health check. */
export const IpScope = {
  Private: "private",
} as const;
export type IpScope = (typeof IpScope)[keyof typeof IpScope] | (string & {});

export const ipScopeSchema: EnumSchema<IpScope> = s.enumOf<IpScope>(IpScope);
