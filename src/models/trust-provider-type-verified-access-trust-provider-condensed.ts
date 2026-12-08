import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of trust provider (user- or device-based). */
export const TrustProviderTypeVerifiedAccessTrustProviderCondensed = {
  User: "user",
  Device: "device",
} as const;
export type TrustProviderTypeVerifiedAccessTrustProviderCondensed =
  | (typeof TrustProviderTypeVerifiedAccessTrustProviderCondensed)[keyof typeof TrustProviderTypeVerifiedAccessTrustProviderCondensed]
  | (string & {});

export const trustProviderTypeVerifiedAccessTrustProviderCondensedSchema: EnumSchema<TrustProviderTypeVerifiedAccessTrustProviderCondensed> =
  s.enumOf<TrustProviderTypeVerifiedAccessTrustProviderCondensed>(
    TrustProviderTypeVerifiedAccessTrustProviderCondensed,
  );
