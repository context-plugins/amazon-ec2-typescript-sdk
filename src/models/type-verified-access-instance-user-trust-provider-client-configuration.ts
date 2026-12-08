import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The trust provider type. */
export const TypeVerifiedAccessInstanceUserTrustProviderClientConfiguration = {
  IamIdentityCenter: "iam-identity-center",
  Oidc: "oidc",
} as const;
export type TypeVerifiedAccessInstanceUserTrustProviderClientConfiguration =
  | (typeof TypeVerifiedAccessInstanceUserTrustProviderClientConfiguration)[keyof typeof TypeVerifiedAccessInstanceUserTrustProviderClientConfiguration]
  | (string & {});

export const typeVerifiedAccessInstanceUserTrustProviderClientConfigurationSchema: EnumSchema<TypeVerifiedAccessInstanceUserTrustProviderClientConfiguration> =
  s.enumOf<TypeVerifiedAccessInstanceUserTrustProviderClientConfiguration>(
    TypeVerifiedAccessInstanceUserTrustProviderClientConfiguration,
  );
