import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { natGatewaySupportSchema, type NatGatewaySupport } from "./nat-gateway-support.js";
import { resourceTypeVpnSchema, type ResourceTypeVpn } from "./resource-type-vpn.js";
import {
  stateTransitGatewayAttachmentSchema,
  type StateTransitGatewayAttachment,
} from "./state-transit-gateway-attachment.js";
import { tagSchema, type Tag } from "./tag.js";
import {
  transitGatewayAttachmentAssociationSchema,
  type TransitGatewayAttachmentAssociation,
} from "./transit-gateway-attachment-association.js";

export type TransitGatewayAttachment = {
  /** The ID of the attachment. */
  transitGatewayAttachmentId?: string;
  /** The ID of the transit gateway. */
  transitGatewayId?: string;
  /** The ID of the Amazon Web Services account that owns the transit gateway. */
  transitGatewayOwnerId?: string;
  /** The ID of the Amazon Web Services account that owns the resource. */
  resourceOwnerId?: string;
  /** The resource type. Note that the tgw-peering resource type has been deprecated. */
  resourceType?: ResourceTypeVpn;
  /** The ID of the resource. */
  resourceId?: string;
  /** The attachment state. Note that the initiating state has been deprecated. */
  state?: StateTransitGatewayAttachment;
  association?: TransitGatewayAttachmentAssociation;
  /** The creation time. */
  creationTime?: Date;
  /** The tags for the attachment. */
  tags?: Tag[];
  /**
   * The state of NAT gateway support for the attachment. Only the owner of the transit gateway
   * receives this parameter.
   */
  natGatewaySupport?: NatGatewaySupport;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const transitGatewayAttachmentSchema: Schema<TransitGatewayAttachment> =
  s.object<TransitGatewayAttachment>(
    {
      transitGatewayAttachmentId: s.optional(s.string()),
      transitGatewayId: s.optional(s.string()),
      transitGatewayOwnerId: s.optional(s.string()),
      resourceOwnerId: s.optional(s.string()),
      resourceType: s.optional(s.lazy(() => resourceTypeVpnSchema)),
      resourceId: s.optional(s.string()),
      state: s.optional(s.lazy(() => stateTransitGatewayAttachmentSchema)),
      association: s.optional(s.lazy(() => transitGatewayAttachmentAssociationSchema)),
      creationTime: s.optional(s.dateTime()),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      natGatewaySupport: s.optional(s.lazy(() => natGatewaySupportSchema)),
      _keysMap: {
        transitGatewayAttachmentId: "TransitGatewayAttachmentId",
        transitGatewayId: "TransitGatewayId",
        transitGatewayOwnerId: "TransitGatewayOwnerId",
        resourceOwnerId: "ResourceOwnerId",
        resourceType: "ResourceType",
        resourceId: "ResourceId",
        state: "State",
        association: "Association",
        creationTime: "CreationTime",
        tags: "Tags",
        natGatewaySupport: "NatGatewaySupport",
      },
    },
    { additionalProperties: s.json() },
  );
