import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDetachVpnGatewayRequest = {
  /** @default "DetachVpnGateway" */
  action?: "DetachVpnGateway";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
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

export const actionDetachVpnGatewayRequestSchema: Schema<ActionDetachVpnGatewayRequest> =
  s.object<ActionDetachVpnGatewayRequest>(
    {
      action: s.defaulted(s.literal("DetachVpnGateway"), "DetachVpnGateway"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      vpcId: s.string(),
      vpnGatewayId: s.string(),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        vpcId: "VpcId",
        vpnGatewayId: "VpnGatewayId",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
