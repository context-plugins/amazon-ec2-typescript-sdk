import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  transitGatewayVpcAttachmentSchema,
  type TransitGatewayVpcAttachment,
} from "./transit-gateway-vpc-attachment.js";

export type CreateTransitGatewayVpcAttachmentResult = {
  transitGatewayVpcAttachment?: TransitGatewayVpcAttachment;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createTransitGatewayVpcAttachmentResultSchema: Schema<CreateTransitGatewayVpcAttachmentResult> =
  s.object<CreateTransitGatewayVpcAttachmentResult>(
    {
      transitGatewayVpcAttachment: s.optional(s.lazy(() => transitGatewayVpcAttachmentSchema)),
      _keysMap: {
        transitGatewayVpcAttachment: "TransitGatewayVpcAttachment",
      },
    },
    { additionalProperties: s.json() },
  );
