import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  stateTransitGatewayRouteSchema,
  type StateTransitGatewayRoute,
} from "./state-transit-gateway-route.js";
import {
  transitGatewayRouteAttachmentSchema,
  type TransitGatewayRouteAttachment,
} from "./transit-gateway-route-attachment.js";
import { typeTransitGatewayRouteSchema, type TypeTransitGatewayRoute } from "./type-transit-gateway-route.js";

export type TransitGatewayRoute = {
  /** The CIDR block used for destination matches. */
  destinationCidrBlock?: string;
  /** The ID of the prefix list used for destination matches. */
  prefixListId?: string;
  /** The ID of the transit gateway route table announcement. */
  transitGatewayRouteTableAnnouncementId?: string;
  /** The attachments. */
  transitGatewayAttachments?: TransitGatewayRouteAttachment[];
  /** The route type. */
  type?: TypeTransitGatewayRoute;
  /** The state of the route. */
  state?: StateTransitGatewayRoute;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const transitGatewayRouteSchema: Schema<TransitGatewayRoute> = s.object<TransitGatewayRoute>(
  {
    destinationCidrBlock: s.optional(s.string()),
    prefixListId: s.optional(s.string()),
    transitGatewayRouteTableAnnouncementId: s.optional(s.string()),
    transitGatewayAttachments: s.optional(s.array(s.lazy(() => transitGatewayRouteAttachmentSchema))),
    type: s.optional(s.lazy(() => typeTransitGatewayRouteSchema)),
    state: s.optional(s.lazy(() => stateTransitGatewayRouteSchema)),
    _keysMap: {
      destinationCidrBlock: "DestinationCidrBlock",
      prefixListId: "PrefixListId",
      transitGatewayRouteTableAnnouncementId: "TransitGatewayRouteTableAnnouncementId",
      transitGatewayAttachments: "TransitGatewayAttachments",
      type: "Type",
      state: "State",
    },
  },
  { additionalProperties: s.json() },
);
