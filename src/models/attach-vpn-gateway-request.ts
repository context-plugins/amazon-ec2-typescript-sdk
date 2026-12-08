import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AttachVpnGatewayRequest = {
  /** The ID of the VPC. */
  vpcId: string;
  /** The ID of the virtual private gateway. */
  vpnGatewayId: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const attachVpnGatewayRequestSchema: Schema<AttachVpnGatewayRequest> =
  s.object<AttachVpnGatewayRequest>(
    {
      vpcId: s.string(),
      vpnGatewayId: s.string(),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        vpcId: "VpcId",
        vpnGatewayId: "VpnGatewayId",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
