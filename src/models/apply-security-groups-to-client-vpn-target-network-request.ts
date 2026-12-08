import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ApplySecurityGroupsToClientVpnTargetNetworkRequest = {
  /** The ID of the Client VPN endpoint. */
  clientVpnEndpointId: string;
  /** The ID of the VPC in which the associated target network is located. */
  vpcId: string;
  /**
   * The IDs of the security groups to apply to the associated target network. Up to 5 security
   * groups can be applied to an associated target network.
   */
  securityGroupIds: string[];
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const applySecurityGroupsToClientVpnTargetNetworkRequestSchema: Schema<ApplySecurityGroupsToClientVpnTargetNetworkRequest> =
  s.object<ApplySecurityGroupsToClientVpnTargetNetworkRequest>(
    {
      clientVpnEndpointId: s.string(),
      vpcId: s.string(),
      securityGroupIds: s.array(s.string()),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        clientVpnEndpointId: "ClientVpnEndpointId",
        vpcId: "VpcId",
        securityGroupIds: "SecurityGroupIds",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
