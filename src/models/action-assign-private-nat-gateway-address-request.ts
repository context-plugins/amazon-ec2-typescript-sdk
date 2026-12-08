import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionAssignPrivateNatGatewayAddressRequest = {
  /** @default "AssignPrivateNatGatewayAddress" */
  action?: "AssignPrivateNatGatewayAddress";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the NAT gateway. */
  natGatewayId: string;
  /** The private IPv4 addresses you want to assign to the private NAT gateway. */
  privateIpAddresses?: string[];
  /**
   * The number of private IP addresses to assign to the NAT gateway. You can't specify this
   * parameter when also specifying private IP addresses.
   */
  privateIpAddressCount?: number;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionAssignPrivateNatGatewayAddressRequestSchema: Schema<ActionAssignPrivateNatGatewayAddressRequest> =
  s.object<ActionAssignPrivateNatGatewayAddressRequest>(
    {
      action: s.defaulted(s.literal("AssignPrivateNatGatewayAddress"), "AssignPrivateNatGatewayAddress"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      natGatewayId: s.string(),
      privateIpAddresses: s.optional(s.array(s.string())),
      privateIpAddressCount: s.optional(s.int()),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        natGatewayId: "NatGatewayId",
        privateIpAddresses: "PrivateIpAddresses",
        privateIpAddressCount: "PrivateIpAddressCount",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
