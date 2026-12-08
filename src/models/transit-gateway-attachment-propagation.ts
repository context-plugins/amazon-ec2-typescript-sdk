import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  stateTransitGatewayAttachmentPropagationSchema,
  type StateTransitGatewayAttachmentPropagation,
} from "./state-transit-gateway-attachment-propagation.js";

export type TransitGatewayAttachmentPropagation = {
  /** The ID of the propagation route table. */
  transitGatewayRouteTableId?: string;
  /** The state of the propagation route table. */
  state?: StateTransitGatewayAttachmentPropagation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const transitGatewayAttachmentPropagationSchema: Schema<TransitGatewayAttachmentPropagation> =
  s.object<TransitGatewayAttachmentPropagation>(
    {
      transitGatewayRouteTableId: s.optional(s.string()),
      state: s.optional(s.lazy(() => stateTransitGatewayAttachmentPropagationSchema)),
      _keysMap: {
        transitGatewayRouteTableId: "TransitGatewayRouteTableId",
        state: "State",
      },
    },
    { additionalProperties: s.json() },
  );
