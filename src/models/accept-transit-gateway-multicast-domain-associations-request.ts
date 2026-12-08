import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AcceptTransitGatewayMulticastDomainAssociationsRequest = {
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

export const acceptTransitGatewayMulticastDomainAssociationsRequestSchema: Schema<AcceptTransitGatewayMulticastDomainAssociationsRequest> =
  s.object<AcceptTransitGatewayMulticastDomainAssociationsRequest>(
    {
      transitGatewayMulticastDomainId: s.optional(s.string()),
      transitGatewayAttachmentId: s.optional(s.string()),
      subnetIds: s.optional(s.array(s.string())),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        transitGatewayMulticastDomainId: "TransitGatewayMulticastDomainId",
        transitGatewayAttachmentId: "TransitGatewayAttachmentId",
        subnetIds: "SubnetIds",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
