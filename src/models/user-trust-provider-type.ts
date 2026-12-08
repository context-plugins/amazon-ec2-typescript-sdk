import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of user-based trust provider. */
export const UserTrustProviderType = {
  IamIdentityCenter: "iam-identity-center",
  Oidc: "oidc",
} as const;
export type UserTrustProviderType =
  | (typeof UserTrustProviderType)[keyof typeof UserTrustProviderType]
  | (string & {});

export const userTrustProviderTypeSchema: EnumSchema<UserTrustProviderType> =
  s.enumOf<UserTrustProviderType>(UserTrustProviderType);
