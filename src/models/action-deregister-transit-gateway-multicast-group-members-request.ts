import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDeregisterTransitGatewayMulticastGroupMembersRequest = {
  /** @default "DeregisterTransitGatewayMulticastGroupMembers" */
  action?: "DeregisterTransitGatewayMulticastGroupMembers";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the transit gateway multicast domain. */
  transitGatewayMulticastDomainId?: string;
  /** The IP address assigned to the transit gateway multicast group. */
  groupIpAddress?: string;
  /** The IDs of the group members' network interfaces. */
  networkInterfaceIds?: string[];
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDeregisterTransitGatewayMulticastGroupMembersRequestSchema: Schema<ActionDeregisterTransitGatewayMulticastGroupMembersRequest> =
  s.object<ActionDeregisterTransitGatewayMulticastGroupMembersRequest>(
    {
      action: s.defaulted(
        s.literal("DeregisterTransitGatewayMulticastGroupMembers"),
        "DeregisterTransitGatewayMulticastGroupMembers",
      ),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      transitGatewayMulticastDomainId: s.optional(s.string()),
      groupIpAddress: s.optional(s.string()),
      networkInterfaceIds: s.optional(s.array(s.string())),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        transitGatewayMulticastDomainId: "TransitGatewayMulticastDomainId",
        groupIpAddress: "GroupIpAddress",
        networkInterfaceIds: "NetworkInterfaceIds",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
