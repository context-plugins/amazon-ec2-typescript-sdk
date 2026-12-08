import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stateAssociatingSchema, type StateAssociating } from "./state-associating.js";

export type TransitGatewayAttachmentAssociation = {
  /** The ID of the route table for the transit gateway. */
  transitGatewayRouteTableId?: string;
  /** The ID of the transit gateway policy table associated with the attachment. */
  transitGatewayPolicyTableId?: string;
  /** The state of the association. */
  state?: StateAssociating;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const transitGatewayAttachmentAssociationSchema: Schema<TransitGatewayAttachmentAssociation> =
  s.object<TransitGatewayAttachmentAssociation>(
    {
      transitGatewayRouteTableId: s.optional(s.string()),
      transitGatewayPolicyTableId: s.optional(s.string()),
      state: s.optional(s.lazy(() => stateAssociatingSchema)),
      _keysMap: {
        transitGatewayRouteTableId: "TransitGatewayRouteTableId",
        transitGatewayPolicyTableId: "TransitGatewayPolicyTableId",
        state: "State",
      },
    },
    { additionalProperties: s.json() },
  );
