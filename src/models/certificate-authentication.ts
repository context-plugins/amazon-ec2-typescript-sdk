import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CertificateAuthentication = {
  /** The ARN of the client certificate. */
  clientRootCertificateChain?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const certificateAuthenticationSchema: Schema<CertificateAuthentication> =
  s.object<CertificateAuthentication>(
    {
      clientRootCertificateChain: s.optional(s.string()),
      _keysMap: {
        clientRootCertificateChain: "ClientRootCertificateChain",
      },
    },
    { additionalProperties: s.json() },
  );
