import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CertificateAuthenticationRequest = {
  /**
   * The ARN of the client certificate. The certificate must be signed by a certificate authority
   * (CA) and it must be provisioned in Certificate Manager (ACM).
   */
  clientRootCertificateChainArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const certificateAuthenticationRequestSchema: Schema<CertificateAuthenticationRequest> =
  s.object<CertificateAuthenticationRequest>(
    {
      clientRootCertificateChainArn: s.optional(s.string()),
      _keysMap: {
        clientRootCertificateChainArn: "ClientRootCertificateChainArn",
      },
    },
    { additionalProperties: s.json() },
  );
