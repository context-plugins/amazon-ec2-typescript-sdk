import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  codeClientCertificateRevocationListStatusSchema,
  type CodeClientCertificateRevocationListStatus,
} from "./code-client-certificate-revocation-list-status.js";

export type ClientCertificateRevocationListStatus = {
  /** The state of the client certificate revocation list. */
  code?: CodeClientCertificateRevocationListStatus;
  /** A message about the status of the client certificate revocation list, if applicable. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const clientCertificateRevocationListStatusSchema: Schema<ClientCertificateRevocationListStatus> =
  s.object<ClientCertificateRevocationListStatus>(
    {
      code: s.optional(s.lazy(() => codeClientCertificateRevocationListStatusSchema)),
      message: s.optional(s.string()),
      _keysMap: {
        code: "Code",
        message: "Message",
      },
    },
    { additionalProperties: s.json() },
  );
