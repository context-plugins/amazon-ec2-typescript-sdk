import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OidcOptions = {
  /** The OIDC issuer. */
  issuer?: string;
  /** The OIDC authorization endpoint. */
  authorizationEndpoint?: string;
  /** The OIDC token endpoint. */
  tokenEndpoint?: string;
  /** The OIDC user info endpoint. */
  userInfoEndpoint?: string;
  /** The client identifier. */
  clientId?: string;
  /** The client secret. */
  clientSecret?: string;
  /** The OpenID Connect (OIDC) scope specified. */
  scope?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const oidcOptionsSchema: Schema<OidcOptions> = s.object<OidcOptions>(
  {
    issuer: s.optional(s.string()),
    authorizationEndpoint: s.optional(s.string()),
    tokenEndpoint: s.optional(s.string()),
    userInfoEndpoint: s.optional(s.string()),
    clientId: s.optional(s.string()),
    clientSecret: s.optional(s.string()),
    scope: s.optional(s.string()),
    _keysMap: {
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
