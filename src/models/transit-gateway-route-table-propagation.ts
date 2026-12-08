import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  resourceTypeTransitGatewayRouteTablePropagationSchema,
  type ResourceTypeTransitGatewayRouteTablePropagation,
} from "./resource-type-transit-gateway-route-table-propagation.js";
import {
  stateTransitGatewayRouteTablePropagationSchema,
  type StateTransitGatewayRouteTablePropagation,
} from "./state-transit-gateway-route-table-propagation.js";

export type TransitGatewayRouteTablePropagation = {
  /** The ID of the attachment. */
  transitGatewayAttachmentId?: string;
  /** The ID of the resource. */
  resourceId?: string;
  /** The type of resource. Note that the tgw-peering resource type has been deprecated. */
  resourceType?: ResourceTypeTransitGatewayRouteTablePropagation;
  /** The state of the resource. */
  state?: StateTransitGatewayRouteTablePropagation;
  /** The ID of the transit gateway route table announcement. */
  transitGatewayRouteTableAnnouncementId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const transitGatewayRouteTablePropagationSchema: Schema<TransitGatewayRouteTablePropagation> =
  s.object<TransitGatewayRouteTablePropagation>(
    {
      transitGatewayAttachmentId: s.optional(s.string()),
      resourceId: s.optional(s.string()),
      resourceType: s.optional(s.lazy(() => resourceTypeTransitGatewayRouteTablePropagationSchema)),
      state: s.optional(s.lazy(() => stateTransitGatewayRouteTablePropagationSchema)),
      transitGatewayRouteTableAnnouncementId: s.optional(s.string()),
      _keysMap: {
        transitGatewayAttachmentId: "TransitGatewayAttachmentId",
        resourceId: "ResourceId",
        resourceType: "ResourceType",
        state: "State",
        transitGatewayRouteTableAnnouncementId: "TransitGatewayRouteTableAnnouncementId",
      },
    },
    { additionalProperties: s.json() },
  );
