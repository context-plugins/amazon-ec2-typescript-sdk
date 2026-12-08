import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  resourceTypeTransitGatewayMulticastGroupSchema,
  type ResourceTypeTransitGatewayMulticastGroup,
} from "./resource-type-transit-gateway-multicast-group.js";
import { subnetAssociationSchema, type SubnetAssociation } from "./subnet-association.js";

export type TransitGatewayMulticastDomainAssociations = {
  /** The ID of the transit gateway multicast domain. */
  transitGatewayMulticastDomainId?: string;
  /** The ID of the transit gateway attachment. */
  transitGatewayAttachmentId?: string;
  /** The ID of the resource. */
  resourceId?: string;
  /** The type of resource, for example a VPC attachment. */
  resourceType?: ResourceTypeTransitGatewayMulticastGroup;
  /** The ID of the Amazon Web Services account that owns the resource. */
  resourceOwnerId?: string;
  /** The subnets associated with the multicast domain. */
  subnets?: SubnetAssociation[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const transitGatewayMulticastDomainAssociationsSchema: Schema<TransitGatewayMulticastDomainAssociations> =
  s.object<TransitGatewayMulticastDomainAssociations>(
    {
      transitGatewayMulticastDomainId: s.optional(s.string()),
      transitGatewayAttachmentId: s.optional(s.string()),
      resourceId: s.optional(s.string()),
      resourceType: s.optional(s.lazy(() => resourceTypeTransitGatewayMulticastGroupSchema)),
      resourceOwnerId: s.optional(s.string()),
      subnets: s.optional(s.array(s.lazy(() => subnetAssociationSchema))),
      _keysMap: {
        transitGatewayMulticastDomainId: "TransitGatewayMulticastDomainId",
        transitGatewayAttachmentId: "TransitGatewayAttachmentId",
        resourceId: "ResourceId",
        resourceType: "ResourceType",
        resourceOwnerId: "ResourceOwnerId",
        subnets: "Subnets",
      },
    },
    { additionalProperties: s.json() },
  );
