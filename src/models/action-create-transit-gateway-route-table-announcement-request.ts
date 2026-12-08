import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSpecificationSchema, type TagSpecification } from "./tag-specification.js";

export type ActionCreateTransitGatewayRouteTableAnnouncementRequest = {
  /** @default "CreateTransitGatewayRouteTableAnnouncement" */
  action?: "CreateTransitGatewayRouteTableAnnouncement";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the transit gateway route table. */
  transitGatewayRouteTableId: string;
  /** The ID of the peering attachment. */
  peeringAttachmentId: string;
  /** The tags specifications applied to the transit gateway route table announcement. */
  tagSpecifications?: TagSpecification[];
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCreateTransitGatewayRouteTableAnnouncementRequestSchema: Schema<ActionCreateTransitGatewayRouteTableAnnouncementRequest> =
  s.object<ActionCreateTransitGatewayRouteTableAnnouncementRequest>(
    {
      action: s.defaulted(
        s.literal("CreateTransitGatewayRouteTableAnnouncement"),
        "CreateTransitGatewayRouteTableAnnouncement",
      ),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      transitGatewayRouteTableId: s.string(),
      peeringAttachmentId: s.string(),
      tagSpecifications: s.optional(s.array(s.lazy(() => tagSpecificationSchema))),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        transitGatewayRouteTableId: "TransitGatewayRouteTableId",
        peeringAttachmentId: "PeeringAttachmentId",
        tagSpecifications: "TagSpecifications",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
