import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionUnassignPrivateNatGatewayAddressRequest = {
  /** @default "UnassignPrivateNatGatewayAddress" */
  action?: "UnassignPrivateNatGatewayAddress";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the NAT gateway. */
  natGatewayId: string;
  /** The private IPv4 addresses you want to unassign. */
  privateIpAddresses: string[];
  /**
   * The maximum amount of time to wait (in seconds) before forcibly releasing the IP addresses if
   * connections are still in progress. Default value is 350 seconds.
   */
  maxDrainDurationSeconds?: number;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionUnassignPrivateNatGatewayAddressRequestSchema: Schema<ActionUnassignPrivateNatGatewayAddressRequest> =
  s.object<ActionUnassignPrivateNatGatewayAddressRequest>(
    {
      action: s.defaulted(s.literal("UnassignPrivateNatGatewayAddress"), "UnassignPrivateNatGatewayAddress"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      natGatewayId: s.string(),
      privateIpAddresses: s.array(s.string()),
      maxDrainDurationSeconds: s.optional(s.int()),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        natGatewayId: "NatGatewayId",
        privateIpAddresses: "PrivateIpAddresses",
        maxDrainDurationSeconds: "MaxDrainDurationSeconds",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
