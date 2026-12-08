import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TransitGatewayMulticastDeregisteredGroupSources = {
  /** The ID of the transit gateway multicast domain. */
  transitGatewayMulticastDomainId?: string;
  /** The network interface IDs of the non-registered members. */
  deregisteredNetworkInterfaceIds?: string[];
  /** The IP address assigned to the transit gateway multicast group. */
  groupIpAddress?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const transitGatewayMulticastDeregisteredGroupSourcesSchema: Schema<TransitGatewayMulticastDeregisteredGroupSources> =
  s.object<TransitGatewayMulticastDeregisteredGroupSources>(
    {
      transitGatewayMulticastDomainId: s.optional(s.string()),
      deregisteredNetworkInterfaceIds: s.optional(s.array(s.string())),
      groupIpAddress: s.optional(s.string()),
      _keysMap: {
        transitGatewayMulticastDomainId: "TransitGatewayMulticastDomainId",
        deregisteredNetworkInterfaceIds: "DeregisteredNetworkInterfaceIds",
        groupIpAddress: "GroupIpAddress",
      },
    },
    { additionalProperties: s.json() },
  );
