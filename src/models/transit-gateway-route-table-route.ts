import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TransitGatewayRouteTableRoute = {
  /** The CIDR block used for destination matches. */
  destinationCidr?: string;
  /** The state of the route. */
  state?: string;
  /** The route origin. The following are the possible values: static propagated */
  routeOrigin?: string;
  /** The ID of the prefix list. */
  prefixListId?: string;
  /** The ID of the route attachment. */
  attachmentId?: string;
  /** The ID of the resource for the route attachment. */
  resourceId?: string;
  /** The resource type for the route attachment. */
  resourceType?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const transitGatewayRouteTableRouteSchema: Schema<TransitGatewayRouteTableRoute> =
  s.object<TransitGatewayRouteTableRoute>(
    {
      destinationCidr: s.optional(s.string()),
      state: s.optional(s.string()),
      routeOrigin: s.optional(s.string()),
      prefixListId: s.optional(s.string()),
      attachmentId: s.optional(s.string()),
      resourceId: s.optional(s.string()),
      resourceType: s.optional(s.string()),
      _keysMap: {
        destinationCidr: "DestinationCidr",
        state: "State",
        routeOrigin: "RouteOrigin",
        prefixListId: "PrefixListId",
        attachmentId: "AttachmentId",
        resourceId: "ResourceId",
        resourceType: "ResourceType",
      },
    },
    { additionalProperties: s.json() },
  );
