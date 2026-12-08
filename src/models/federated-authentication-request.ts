import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FederatedAuthenticationRequest = {
  /** The Amazon Resource Name (ARN) of the IAM SAML identity provider. */
  samlProviderArn?: string;
  /**
   * The Amazon Resource Name (ARN) of the IAM SAML identity provider for the self-service portal.
   */
  selfServiceSamlProviderArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const federatedAuthenticationRequestSchema: Schema<FederatedAuthenticationRequest> =
  s.object<FederatedAuthenticationRequest>(
    {
      samlProviderArn: s.optional(s.string()),
      selfServiceSamlProviderArn: s.optional(s.string()),
      _keysMap: {
        samlProviderArn: "SAMLProviderArn",
        selfServiceSamlProviderArn: "SelfServiceSAMLProviderArn",
      },
    },
    { additionalProperties: s.json() },
  );
