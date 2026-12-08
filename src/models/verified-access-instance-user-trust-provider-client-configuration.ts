import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  typeVerifiedAccessInstanceUserTrustProviderClientConfigurationSchema,
  type TypeVerifiedAccessInstanceUserTrustProviderClientConfiguration,
} from "./type-verified-access-instance-user-trust-provider-client-configuration.js";

export type VerifiedAccessInstanceUserTrustProviderClientConfiguration = {
  /** The trust provider type. */
  type?: TypeVerifiedAccessInstanceUserTrustProviderClientConfiguration;
  /** The set of user claims to be requested from the IdP. */
  scopes?: string;
  /** The OIDC issuer identifier of the IdP. */
  issuer?: string;
  /** The authorization endpoint of the IdP. */
  authorizationEndpoint?: string;
  /** The public signing key endpoint. */
  publicSigningKeyEndpoint?: string;
  /** The token endpoint of the IdP. */
  tokenEndpoint?: string;
  /** The user info endpoint of the IdP. */
  userInfoEndpoint?: string;
  /** The OAuth 2.0 client identifier. */
  clientId?: string;
  /** The OAuth 2.0 client secret. */
  clientSecret?: string;
  /** Indicates whether Proof of Key Code Exchange (PKCE) is enabled. */
  pkceEnabled?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const verifiedAccessInstanceUserTrustProviderClientConfigurationSchema: Schema<VerifiedAccessInstanceUserTrustProviderClientConfiguration> =
  s.object<VerifiedAccessInstanceUserTrustProviderClientConfiguration>(
    {
      type: s.optional(s.lazy(() => typeVerifiedAccessInstanceUserTrustProviderClientConfigurationSchema)),
      scopes: s.optional(s.string()),
      issuer: s.optional(s.string()),
      authorizationEndpoint: s.optional(s.string()),
      publicSigningKeyEndpoint: s.optional(s.string()),
      tokenEndpoint: s.optional(s.string()),
      userInfoEndpoint: s.optional(s.string()),
      clientId: s.optional(s.string()),
      clientSecret: s.optional(s.string()),
      pkceEnabled: s.optional(s.boolean()),
      _keysMap: {
        type: "Type",
        scopes: "Scopes",
        issuer: "Issuer",
        authorizationEndpoint: "AuthorizationEndpoint",
        publicSigningKeyEndpoint: "PublicSigningKeyEndpoint",
        tokenEndpoint: "TokenEndpoint",
        userInfoEndpoint: "UserInfoEndpoint",
        clientId: "ClientId",
        clientSecret: "ClientSecret",
        pkceEnabled: "PkceEnabled",
      },
    },
    { additionalProperties: s.json() },
  );
