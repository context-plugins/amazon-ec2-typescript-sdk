import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  transitGatewayPeeringAttachmentSchema,
  type TransitGatewayPeeringAttachment,
} from "./transit-gateway-peering-attachment.js";

export type AcceptTransitGatewayPeeringAttachmentResult = {
  transitGatewayPeeringAttachment?: TransitGatewayPeeringAttachment;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const acceptTransitGatewayPeeringAttachmentResultSchema: Schema<AcceptTransitGatewayPeeringAttachmentResult> =
  s.object<AcceptTransitGatewayPeeringAttachmentResult>(
    {
      transitGatewayPeeringAttachment: s.optional(s.lazy(() => transitGatewayPeeringAttachmentSchema)),
      _keysMap: {
        transitGatewayPeeringAttachment: "TransitGatewayPeeringAttachment",
      },
    },
    { additionalProperties: s.json() },
  );
