import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  transitGatewayRouteTableAnnouncementSchema,
  type TransitGatewayRouteTableAnnouncement,
} from "./transit-gateway-route-table-announcement.js";

export type DeleteTransitGatewayRouteTableAnnouncementResult = {
  transitGatewayRouteTableAnnouncement?: TransitGatewayRouteTableAnnouncement;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteTransitGatewayRouteTableAnnouncementResultSchema: Schema<DeleteTransitGatewayRouteTableAnnouncementResult> =
  s.object<DeleteTransitGatewayRouteTableAnnouncementResult>(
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
