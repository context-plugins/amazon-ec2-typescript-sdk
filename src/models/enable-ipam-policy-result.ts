import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EnableIpamPolicyResult = {
  /** The ID of the IPAM policy that was enabled. */
  ipamPolicyId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const enableIpamPolicyResultSchema: Schema<EnableIpamPolicyResult> = s.object<EnableIpamPolicyResult>(
  {
    ipamPolicyId: s.optional(s.string()),
    _keysMap: {
      ipamPolicyId: "IpamPolicyId",
    },
  },
  { additionalProperties: s.json() },
);
