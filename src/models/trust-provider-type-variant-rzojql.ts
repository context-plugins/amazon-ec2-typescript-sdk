import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of trust provider. */
export const TrustProviderTypeVariantRzojql = {
  User: "user",
  Device: "device",
} as const;
export type TrustProviderTypeVariantRzojql =
  | (typeof TrustProviderTypeVariantRzojql)[keyof typeof TrustProviderTypeVariantRzojql]
  | (string & {});

export const trustProviderTypeVariantRzojqlSchema: EnumSchema<TrustProviderTypeVariantRzojql> =
  s.enumOf<TrustProviderTypeVariantRzojql>(TrustProviderTypeVariantRzojql);
