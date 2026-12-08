import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The IP scope to use for the health check. Valid value: private. */
export const IpScopeVariantVbewfq = {
  Private: "private",
} as const;
export type IpScopeVariantVbewfq =
  | (typeof IpScopeVariantVbewfq)[keyof typeof IpScopeVariantVbewfq]
  | (string & {});

export const ipScopeVariantVbewfqSchema: EnumSchema<IpScopeVariantVbewfq> =
  s.enumOf<IpScopeVariantVbewfq>(IpScopeVariantVbewfq);
