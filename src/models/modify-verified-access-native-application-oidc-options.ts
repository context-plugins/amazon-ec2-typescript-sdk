import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ModifyVerifiedAccessNativeApplicationOidcOptions = {
  /** The public signing key endpoint. */
  publicSigningKeyEndpoint?: string;
  /** The OIDC issuer identifier of the IdP. */
  issuer?: string;
  /** The authorization endpoint of the IdP. */
  authorizationEndpoint?: string;
  /** The token endpoint of the IdP. */
  tokenEndpoint?: string;
  /** The user info endpoint of the IdP. */
  userInfoEndpoint?: string;
  /** The OAuth 2.0 client identifier. */
  clientId?: string;
  /** The OAuth 2.0 client secret. */
  clientSecret?: string;
  /** The set of user claims to be requested from the IdP. */
  scope?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyVerifiedAccessNativeApplicationOidcOptionsSchema: Schema<ModifyVerifiedAccessNativeApplicationOidcOptions> =
  s.object<ModifyVerifiedAccessNativeApplicationOidcOptions>(
    {
      publicSigningKeyEndpoint: s.optional(s.string()),
      issuer: s.optional(s.string()),
      authorizationEndpoint: s.optional(s.string()),
      tokenEndpoint: s.optional(s.string()),
      userInfoEndpoint: s.optional(s.string()),
      clientId: s.optional(s.string()),
      clientSecret: s.optional(s.string()),
      scope: s.optional(s.string()),
      _keysMap: {
        publicSigningKeyEndpoint: "PublicSigningKeyEndpoint",
        issuer: "Issuer",
        authorizationEndpoint: "AuthorizationEndpoint",
        tokenEndpoint: "TokenEndpoint",
        userInfoEndpoint: "UserInfoEndpoint",
        clientId: "ClientId",
        clientSecret: "ClientSecret",
        scope: "Scope",
      },
    },
    { additionalProperties: s.json() },
  );
