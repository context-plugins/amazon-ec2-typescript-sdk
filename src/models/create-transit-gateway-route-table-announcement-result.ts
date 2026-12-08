import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  transitGatewayRouteTableAnnouncementSchema,
  type TransitGatewayRouteTableAnnouncement,
} from "./transit-gateway-route-table-announcement.js";

export type CreateTransitGatewayRouteTableAnnouncementResult = {
  transitGatewayRouteTableAnnouncement?: TransitGatewayRouteTableAnnouncement;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createTransitGatewayRouteTableAnnouncementResultSchema: Schema<CreateTransitGatewayRouteTableAnnouncementResult> =
  s.object<CreateTransitGatewayRouteTableAnnouncementResult>(
    {
      transitGatewayRouteTableAnnouncement: s.optional(
        s.lazy(() => transitGatewayRouteTableAnnouncementSchema),
      ),
      _keysMap: {
        transitGatewayRouteTableAnnouncement: "TransitGatewayRouteTableAnnouncement",
      },
    },
    { additionalProperties: s.json() },
  );
