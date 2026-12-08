import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The discovery failure code. assume-role-failure - IPAM could not assume the Amazon Web Services
 * IAM service-linked role. This could be because of any of the following: SLR has not been created
 * yet and IPAM is still creating it. You have opted-out of the IPAM home Region. Account you are
 * using as your IPAM account has been suspended. throttling-failure - IPAM account is already using
 * the allotted transactions per second and IPAM is receiving a throttling error when assuming the
 * Amazon Web Services IAM SLR. unauthorized-failure - Amazon Web Services account making the
 * request is not authorized.
 */
export const CodeIpamDiscoveryFailureReason = {
  AssumeRoleFailure: "assume-role-failure",
  ThrottlingFailure: "throttling-failure",
  UnauthorizedFailure: "unauthorized-failure",
} as const;
export type CodeIpamDiscoveryFailureReason =
  | (typeof CodeIpamDiscoveryFailureReason)[keyof typeof CodeIpamDiscoveryFailureReason]
  | (string & {});

export const codeIpamDiscoveryFailureReasonSchema: EnumSchema<CodeIpamDiscoveryFailureReason> =
  s.enumOf<CodeIpamDiscoveryFailureReason>(CodeIpamDiscoveryFailureReason);
