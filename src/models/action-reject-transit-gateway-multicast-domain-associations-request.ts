import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionRejectTransitGatewayMulticastDomainAssociationsRequest = {
  /** @default "RejectTransitGatewayMulticastDomainAssociations" */
  action?: "RejectTransitGatewayMulticastDomainAssociations";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the transit gateway multicast domain. */
  transitGatewayMulticastDomainId?: string;
  /** The ID of the transit gateway attachment. */
  transitGatewayAttachmentId?: string;
  /** The IDs of the subnets to associate with the transit gateway multicast domain. */
  subnetIds?: string[];
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionRejectTransitGatewayMulticastDomainAssociationsRequestSchema: Schema<ActionRejectTransitGatewayMulticastDomainAssociationsRequest> =
  s.object<ActionRejectTransitGatewayMulticastDomainAssociationsRequest>(
    {
      action: s.defaulted(
        s.literal("RejectTransitGatewayMulticastDomainAssociations"),
        "RejectTransitGatewayMulticastDomainAssociations",
      ),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      transitGatewayMulticastDomainId: s.optional(s.string()),
      transitGatewayAttachmentId: s.optional(s.string()),
      subnetIds: s.optional(s.array(s.string())),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        transitGatewayMulticastDomainId: "TransitGatewayMulticastDomainId",
        transitGatewayAttachmentId: "TransitGatewayAttachmentId",
        subnetIds: "SubnetIds",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
