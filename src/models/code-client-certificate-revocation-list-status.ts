import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the client certificate revocation list. */
export const CodeClientCertificateRevocationListStatus = {
  Pending: "pending",
  Active: "active",
} as const;
export type CodeClientCertificateRevocationListStatus =
  | (typeof CodeClientCertificateRevocationListStatus)[keyof typeof CodeClientCertificateRevocationListStatus]
  | (string & {});

export const codeClientCertificateRevocationListStatusSchema: EnumSchema<CodeClientCertificateRevocationListStatus> =
  s.enumOf<CodeClientCertificateRevocationListStatus>(CodeClientCertificateRevocationListStatus);
