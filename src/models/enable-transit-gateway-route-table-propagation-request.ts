import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EnableTransitGatewayRouteTablePropagationRequest = {
  /** The ID of the propagation route table. */
  transitGatewayRouteTableId: string;
  /** The ID of the attachment. */
  transitGatewayAttachmentId?: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The ID of the transit gateway route table announcement. */
  transitGatewayRouteTableAnnouncementId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const enableTransitGatewayRouteTablePropagationRequestSchema: Schema<EnableTransitGatewayRouteTablePropagationRequest> =
  s.object<EnableTransitGatewayRouteTablePropagationRequest>(
    {
      transitGatewayRouteTableId: s.string(),
      transitGatewayAttachmentId: s.optional(s.string()),
      dryRun: s.optional(s.boolean()),
      transitGatewayRouteTableAnnouncementId: s.optional(s.string()),
      _keysMap: {
        transitGatewayRouteTableId: "TransitGatewayRouteTableId",
        transitGatewayAttachmentId: "TransitGatewayAttachmentId",
        dryRun: "DryRun",
        transitGatewayRouteTableAnnouncementId: "TransitGatewayRouteTableAnnouncementId",
      },
    },
    { additionalProperties: s.json() },
  );
