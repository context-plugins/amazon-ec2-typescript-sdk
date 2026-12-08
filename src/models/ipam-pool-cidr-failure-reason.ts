import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  codeIpamPoolCidrFailureReasonSchema,
  type CodeIpamPoolCidrFailureReason,
} from "./code-ipam-pool-cidr-failure-reason.js";

export type IpamPoolCidrFailureReason = {
  /** An error code related to why an IPAM pool CIDR failed to be provisioned. */
  code?: CodeIpamPoolCidrFailureReason;
  /** A message related to why an IPAM pool CIDR failed to be provisioned. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ipamPoolCidrFailureReasonSchema: Schema<IpamPoolCidrFailureReason> =
  s.object<IpamPoolCidrFailureReason>(
    {
      code: s.optional(s.lazy(() => codeIpamPoolCidrFailureReasonSchema)),
      message: s.optional(s.string()),
      _keysMap: {
        code: "Code",
        message: "Message",
      },
    },
    { additionalProperties: s.json() },
  );
