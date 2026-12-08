import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TransitGatewayMulticastRegisteredGroupSources = {
  /** The ID of the transit gateway multicast domain. */
  transitGatewayMulticastDomainId?: string;
  /**
   * The IDs of the network interfaces members registered with the transit gateway multicast group.
   */
  registeredNetworkInterfaceIds?: string[];
  /** The IP address assigned to the transit gateway multicast group. */
  groupIpAddress?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const transitGatewayMulticastRegisteredGroupSourcesSchema: Schema<TransitGatewayMulticastRegisteredGroupSources> =
  s.object<TransitGatewayMulticastRegisteredGroupSources>(
    {
      transitGatewayMulticastDomainId: s.optional(s.string()),
      registeredNetworkInterfaceIds: s.optional(s.array(s.string())),
      groupIpAddress: s.optional(s.string()),
      _keysMap: {
        transitGatewayMulticastDomainId: "TransitGatewayMulticastDomainId",
        registeredNetworkInterfaceIds: "RegisteredNetworkInterfaceIds",
        groupIpAddress: "GroupIpAddress",
      },
    },
    { additionalProperties: s.json() },
  );
