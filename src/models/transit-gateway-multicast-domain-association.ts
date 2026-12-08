import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  resourceTypeTransitGatewayMulticastGroupSchema,
  type ResourceTypeTransitGatewayMulticastGroup,
} from "./resource-type-transit-gateway-multicast-group.js";
import { subnetAssociationSchema, type SubnetAssociation } from "./subnet-association.js";

export type TransitGatewayMulticastDomainAssociation = {
  /** The ID of the transit gateway attachment. */
  transitGatewayAttachmentId?: string;
  /** The ID of the resource. */
  resourceId?: string;
  /** The type of resource, for example a VPC attachment. */
  resourceType?: ResourceTypeTransitGatewayMulticastGroup;
  /**
   * The ID of the Amazon Web Services account that owns the transit gateway multicast domain
   * association resource.
   */
  resourceOwnerId?: string;
  subnet?: SubnetAssociation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const transitGatewayMulticastDomainAssociationSchema: Schema<TransitGatewayMulticastDomainAssociation> =
  s.object<TransitGatewayMulticastDomainAssociation>(
    {
      transitGatewayAttachmentId: s.optional(s.string()),
      resourceId: s.optional(s.string()),
      resourceType: s.optional(s.lazy(() => resourceTypeTransitGatewayMulticastGroupSchema)),
      resourceOwnerId: s.optional(s.string()),
      subnet: s.optional(s.lazy(() => subnetAssociationSchema)),
      _keysMap: {
        transitGatewayAttachmentId: "TransitGatewayAttachmentId",
        resourceId: "ResourceId",
        resourceType: "ResourceType",
        resourceOwnerId: "ResourceOwnerId",
        subnet: "Subnet",
      },
    },
    { additionalProperties: s.json() },
  );
