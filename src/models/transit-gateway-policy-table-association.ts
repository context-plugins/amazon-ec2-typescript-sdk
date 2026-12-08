import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  resourceTypeTransitGatewayPolicyTableAssociationSchema,
  type ResourceTypeTransitGatewayPolicyTableAssociation,
} from "./resource-type-transit-gateway-policy-table-association.js";
import {
  stateTransitGatewayPolicyTableAssociationSchema,
  type StateTransitGatewayPolicyTableAssociation,
} from "./state-transit-gateway-policy-table-association.js";

export type TransitGatewayPolicyTableAssociation = {
  /** The ID of the transit gateway policy table. */
  transitGatewayPolicyTableId?: string;
  /** The ID of the transit gateway attachment. */
  transitGatewayAttachmentId?: string;
  /** The resource ID of the transit gateway attachment. */
  resourceId?: string;
  /** The resource type for the transit gateway policy table association. */
  resourceType?: ResourceTypeTransitGatewayPolicyTableAssociation;
  /** The state of the transit gateway policy table association. */
  state?: StateTransitGatewayPolicyTableAssociation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const transitGatewayPolicyTableAssociationSchema: Schema<TransitGatewayPolicyTableAssociation> =
  s.object<TransitGatewayPolicyTableAssociation>(
    {
      transitGatewayPolicyTableId: s.optional(s.string()),
      transitGatewayAttachmentId: s.optional(s.string()),
      resourceId: s.optional(s.string()),
      resourceType: s.optional(s.lazy(() => resourceTypeTransitGatewayPolicyTableAssociationSchema)),
      state: s.optional(s.lazy(() => stateTransitGatewayPolicyTableAssociationSchema)),
      _keysMap: {
        transitGatewayPolicyTableId: "TransitGatewayPolicyTableId",
        transitGatewayAttachmentId: "TransitGatewayAttachmentId",
        resourceId: "ResourceId",
        resourceType: "ResourceType",
        state: "State",
      },
    },
    { additionalProperties: s.json() },
  );
