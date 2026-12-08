import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { clientVpnRouteStatusSchema, type ClientVpnRouteStatus } from "./client-vpn-route-status.js";

export type ClientVpnRoute = {
  /** The ID of the Client VPN endpoint with which the route is associated. */
  clientVpnEndpointId?: string;
  /** The IPv4 address range, in CIDR notation, of the route destination. */
  destinationCidr?: string;
  /** The ID of the subnet through which traffic is routed. */
  targetSubnet?: string;
  /** The route type. */
  type?: string;
  /**
   * Indicates how the route was associated with the Client VPN endpoint. associate indicates that
   * the route was automatically added when the target network was associated with the Client VPN
   * endpoint. add-route indicates that the route was manually added using the CreateClientVpnRoute
   * action.
   */
  origin?: string;
  status?: ClientVpnRouteStatus;
  /** A brief description of the route. */
  description?: string;
  /** The ID of the Transit Gateway attachment, if the route targets a Transit Gateway. */
  transitGatewayAttachmentId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const clientVpnRouteSchema: Schema<ClientVpnRoute> = s.object<ClientVpnRoute>(
  {
    clientVpnEndpointId: s.optional(s.string()),
    destinationCidr: s.optional(s.string()),
    targetSubnet: s.optional(s.string()),
    type: s.optional(s.string()),
    origin: s.optional(s.string()),
    status: s.optional(s.lazy(() => clientVpnRouteStatusSchema)),
    description: s.optional(s.string()),
    transitGatewayAttachmentId: s.optional(s.string()),
    _keysMap: {
      clientVpnEndpointId: "ClientVpnEndpointId",
      destinationCidr: "DestinationCidr",
      targetSubnet: "TargetSubnet",
      type: "Type",
      origin: "Origin",
      status: "Status",
      description: "Description",
      transitGatewayAttachmentId: "TransitGatewayAttachmentId",
    },
  },
  { additionalProperties: s.json() },
);
