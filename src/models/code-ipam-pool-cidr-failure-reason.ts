import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** An error code related to why an IPAM pool CIDR failed to be provisioned. */
export const CodeIpamPoolCidrFailureReason = {
  CidrNotAvailable: "cidr-not-available",
  LimitExceeded: "limit-exceeded",
} as const;
export type CodeIpamPoolCidrFailureReason =
  | (typeof CodeIpamPoolCidrFailureReason)[keyof typeof CodeIpamPoolCidrFailureReason]
  | (string & {});

export const codeIpamPoolCidrFailureReasonSchema: EnumSchema<CodeIpamPoolCidrFailureReason> =
  s.enumOf<CodeIpamPoolCidrFailureReason>(CodeIpamPoolCidrFailureReason);
