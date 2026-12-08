import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DisassociateTransitGatewayRouteTableRequest = {
  /** The ID of the transit gateway route table. */
  transitGatewayRouteTableId: string;
  /** The ID of the attachment. */
  transitGatewayAttachmentId: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const disassociateTransitGatewayRouteTableRequestSchema: Schema<DisassociateTransitGatewayRouteTableRequest> =
  s.object<DisassociateTransitGatewayRouteTableRequest>(
    {
      transitGatewayRouteTableId: s.string(),
      transitGatewayAttachmentId: s.string(),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        transitGatewayRouteTableId: "TransitGatewayRouteTableId",
        transitGatewayAttachmentId: "TransitGatewayAttachmentId",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
