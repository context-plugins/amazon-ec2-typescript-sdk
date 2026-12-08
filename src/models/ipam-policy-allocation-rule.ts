import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IpamPolicyAllocationRule = {
  /**
   * The ID of the source IPAM pool for the allocation rule. An IPAM pool is a collection of IP
   * addresses in IPAM that can be allocated to Amazon Web Services resources.
   */
  sourceIpamPoolId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ipamPolicyAllocationRuleSchema: Schema<IpamPolicyAllocationRule> =
  s.object<IpamPolicyAllocationRule>(
    {
      sourceIpamPoolId: s.optional(s.string()),
      _keysMap: {
        sourceIpamPoolId: "SourceIpamPoolId",
      },
    },
    { additionalProperties: s.json() },
  );
