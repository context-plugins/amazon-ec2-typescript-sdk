import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The method for verifying control of a public IP address range. Defaults to remarks-x509 if not
 * specified. This option only applies to IPv4 and IPv6 pools in the public scope.
 */
export const VerificationMethod = {
  RemarksX509: "remarks-x509",
  DnsToken: "dns-token",
} as const;
export type VerificationMethod = (typeof VerificationMethod)[keyof typeof VerificationMethod] | (string & {});

export const verificationMethodSchema: EnumSchema<VerificationMethod> =
  s.enumOf<VerificationMethod>(VerificationMethod);
