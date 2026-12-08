import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  managedByGetEnabledIpamPolicyResultSchema,
  type ManagedByGetEnabledIpamPolicyResult,
} from "./managed-by-get-enabled-ipam-policy-result.js";

export type GetEnabledIpamPolicyResult = {
  /** Indicates whether the IPAM policy is enabled. */
  ipamPolicyEnabled?: boolean;
  /** The ID of the enabled IPAM policy. */
  ipamPolicyId?: string;
  /** The entity that manages the IPAM policy. */
  managedBy?: ManagedByGetEnabledIpamPolicyResult;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getEnabledIpamPolicyResultSchema: Schema<GetEnabledIpamPolicyResult> =
  s.object<GetEnabledIpamPolicyResult>(
    {
      ipamPolicyEnabled: s.optional(s.boolean()),
      ipamPolicyId: s.optional(s.string()),
      managedBy: s.optional(s.lazy(() => managedByGetEnabledIpamPolicyResultSchema)),
      _keysMap: {
        ipamPolicyEnabled: "IpamPolicyEnabled",
        ipamPolicyId: "IpamPolicyId",
        managedBy: "ManagedBy",
      },
    },
    { additionalProperties: s.json() },
  );
