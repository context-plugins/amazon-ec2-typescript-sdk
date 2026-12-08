import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { announcementDirectionSchema, type AnnouncementDirection } from "./announcement-direction.js";
import {
  stateAmazonElasticComputeCloudTransitGatewayRouteTableAnnouncementApiSchema,
  type StateAmazonElasticComputeCloudTransitGatewayRouteTableAnnouncementApi,
} from "./state-amazon-elastic-compute-cloud-transit-gateway-route-table-announcement-api.js";
import { tagSchema, type Tag } from "./tag.js";

export type TransitGatewayRouteTableAnnouncement = {
  /** The ID of the transit gateway route table announcement. */
  transitGatewayRouteTableAnnouncementId?: string;
  /** The ID of the transit gateway. */
  transitGatewayId?: string;
  /** The ID of the core network for the transit gateway route table announcement. */
  coreNetworkId?: string;
  /** The ID of the peer transit gateway. */
  peerTransitGatewayId?: string;
  /** The ID of the core network ID for the peer. */
  peerCoreNetworkId?: string;
  /** The ID of the peering attachment. */
  peeringAttachmentId?: string;
  /** The direction for the route table announcement. */
  announcementDirection?: AnnouncementDirection;
  /** The ID of the transit gateway route table. */
  transitGatewayRouteTableId?: string;
  /** The state of the transit gateway announcement. */
  state?: StateAmazonElasticComputeCloudTransitGatewayRouteTableAnnouncementApi;
  /** The timestamp when the transit gateway route table announcement was created. */
  creationTime?: Date;
  /** The key-value pairs associated with the route table announcement. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const transitGatewayRouteTableAnnouncementSchema: Schema<TransitGatewayRouteTableAnnouncement> =
  s.object<TransitGatewayRouteTableAnnouncement>(
    {
      transitGatewayRouteTableAnnouncementId: s.optional(s.string()),
      transitGatewayId: s.optional(s.string()),
      coreNetworkId: s.optional(s.string()),
      peerTransitGatewayId: s.optional(s.string()),
      peerCoreNetworkId: s.optional(s.string()),
      peeringAttachmentId: s.optional(s.string()),
      announcementDirection: s.optional(s.lazy(() => announcementDirectionSchema)),
      transitGatewayRouteTableId: s.optional(s.string()),
      state: s.optional(
        s.lazy(() => stateAmazonElasticComputeCloudTransitGatewayRouteTableAnnouncementApiSchema),
      ),
      creationTime: s.optional(s.dateTime()),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      _keysMap: {
        transitGatewayRouteTableAnnouncementId: "TransitGatewayRouteTableAnnouncementId",
        transitGatewayId: "TransitGatewayId",
        coreNetworkId: "CoreNetworkId",
        peerTransitGatewayId: "PeerTransitGatewayId",
        peerCoreNetworkId: "PeerCoreNetworkId",
        peeringAttachmentId: "PeeringAttachmentId",
        announcementDirection: "AnnouncementDirection",
        transitGatewayRouteTableId: "TransitGatewayRouteTableId",
        state: "State",
        creationTime: "CreationTime",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
