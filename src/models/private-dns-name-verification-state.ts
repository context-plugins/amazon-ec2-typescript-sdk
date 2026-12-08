import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The verification state of the VPC endpoint service. Consumers of the endpoint service cannot use
 * the private name when the state is not verified.
 */
export const PrivateDnsNameVerificationState = {
  PendingVerification: "pendingVerification",
  Verified: "verified",
  Failed: "failed",
} as const;
export type PrivateDnsNameVerificationState =
  | (typeof PrivateDnsNameVerificationState)[keyof typeof PrivateDnsNameVerificationState]
  | (string & {});

export const privateDnsNameVerificationStateSchema: EnumSchema<PrivateDnsNameVerificationState> =
  s.enumOf<PrivateDnsNameVerificationState>(PrivateDnsNameVerificationState);
