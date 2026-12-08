import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceTypeVpnSchema, type ResourceTypeVpn } from "./resource-type-vpn.js";
import { stateAssociatingSchema, type StateAssociating } from "./state-associating.js";

export type TransitGatewayRouteTableAssociation = {
  /** The ID of the attachment. */
  transitGatewayAttachmentId?: string;
  /** The ID of the resource. */
  resourceId?: string;
  /** The resource type. Note that the tgw-peering resource type has been deprecated. */
  resourceType?: ResourceTypeVpn;
  /** The state of the association. */
  state?: StateAssociating;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const transitGatewayRouteTableAssociationSchema: Schema<TransitGatewayRouteTableAssociation> =
  s.object<TransitGatewayRouteTableAssociation>(
    {
      transitGatewayAttachmentId: s.optional(s.string()),
      resourceId: s.optional(s.string()),
      resourceType: s.optional(s.lazy(() => resourceTypeVpnSchema)),
      state: s.optional(s.lazy(() => stateAssociatingSchema)),
      _keysMap: {
        transitGatewayAttachmentId: "TransitGatewayAttachmentId",
        resourceId: "ResourceId",
        resourceType: "ResourceType",
        state: "State",
      },
    },
    { additionalProperties: s.json() },
  );
