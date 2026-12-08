import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ApplySecurityGroupsToClientVpnTargetNetworkResult = {
  /** The IDs of the applied security groups. */
  securityGroupIds?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const applySecurityGroupsToClientVpnTargetNetworkResultSchema: Schema<ApplySecurityGroupsToClientVpnTargetNetworkResult> =
  s.object<ApplySecurityGroupsToClientVpnTargetNetworkResult>(
    {
      securityGroupIds: s.optional(s.array(s.string())),
      _keysMap: {
        securityGroupIds: "SecurityGroupIds",
      },
    },
    { additionalProperties: s.json() },
  );
