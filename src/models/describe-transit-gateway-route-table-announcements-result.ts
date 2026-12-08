import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  transitGatewayRouteTableAnnouncementSchema,
  type TransitGatewayRouteTableAnnouncement,
} from "./transit-gateway-route-table-announcement.js";

export type DescribeTransitGatewayRouteTableAnnouncementsResult = {
  /** Describes the transit gateway route table announcement. */
  transitGatewayRouteTableAnnouncements?: TransitGatewayRouteTableAnnouncement[];
  /** The token for the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeTransitGatewayRouteTableAnnouncementsResultSchema: Schema<DescribeTransitGatewayRouteTableAnnouncementsResult> =
  s.object<DescribeTransitGatewayRouteTableAnnouncementsResult>(
    {
      transitGatewayRouteTableAnnouncements: s.optional(
        s.array(s.lazy(() => transitGatewayRouteTableAnnouncementSchema)),
      ),
      nextToken: s.optional(s.string()),
      _keysMap: {
        transitGatewayRouteTableAnnouncements: "TransitGatewayRouteTableAnnouncements",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
