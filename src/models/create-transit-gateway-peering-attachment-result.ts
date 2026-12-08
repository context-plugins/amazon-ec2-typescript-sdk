import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  transitGatewayPeeringAttachmentSchema,
  type TransitGatewayPeeringAttachment,
} from "./transit-gateway-peering-attachment.js";

export type CreateTransitGatewayPeeringAttachmentResult = {
  transitGatewayPeeringAttachment?: TransitGatewayPeeringAttachment;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createTransitGatewayPeeringAttachmentResultSchema: Schema<CreateTransitGatewayPeeringAttachmentResult> =
  s.object<CreateTransitGatewayPeeringAttachmentResult>(
    {
      transitGatewayPeeringAttachment: s.optional(s.lazy(() => transitGatewayPeeringAttachmentSchema)),
      _keysMap: {
        transitGatewayPeeringAttachment: "TransitGatewayPeeringAttachment",
      },
    },
    { additionalProperties: s.json() },
  );
