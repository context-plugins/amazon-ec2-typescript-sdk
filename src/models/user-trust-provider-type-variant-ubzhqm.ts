import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of user-based trust provider. This parameter is required when the provider type is user.
 */
export const UserTrustProviderTypeVariantUbzhqm = {
  IamIdentityCenter: "iam-identity-center",
  Oidc: "oidc",
} as const;
export type UserTrustProviderTypeVariantUbzhqm =
  | (typeof UserTrustProviderTypeVariantUbzhqm)[keyof typeof UserTrustProviderTypeVariantUbzhqm]
  | (string & {});

export const userTrustProviderTypeVariantUbzhqmSchema: EnumSchema<UserTrustProviderTypeVariantUbzhqm> =
  s.enumOf<UserTrustProviderTypeVariantUbzhqm>(UserTrustProviderTypeVariantUbzhqm);
