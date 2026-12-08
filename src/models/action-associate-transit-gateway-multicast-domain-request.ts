import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionAssociateTransitGatewayMulticastDomainRequest = {
  /** @default "AssociateTransitGatewayMulticastDomain" */
  action?: "AssociateTransitGatewayMulticastDomain";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the transit gateway multicast domain. */
  transitGatewayMulticastDomainId: string;
  /**
   * The ID of the transit gateway attachment to associate with the transit gateway multicast
   * domain.
   */
  transitGatewayAttachmentId: string;
  /** The IDs of the subnets to associate with the transit gateway multicast domain. */
  subnetIds: string[];
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionAssociateTransitGatewayMulticastDomainRequestSchema: Schema<ActionAssociateTransitGatewayMulticastDomainRequest> =
  s.object<ActionAssociateTransitGatewayMulticastDomainRequest>(
    {
      action: s.defaulted(
        s.literal("AssociateTransitGatewayMulticastDomain"),
        "AssociateTransitGatewayMulticastDomain",
      ),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      transitGatewayMulticastDomainId: s.string(),
      transitGatewayAttachmentId: s.string(),
      subnetIds: s.array(s.string()),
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
