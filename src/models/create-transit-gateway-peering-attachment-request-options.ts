import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dynamicRoutingCreateTransitGatewayPeeringAttachmentRequestOptionsSchema,
  type DynamicRoutingCreateTransitGatewayPeeringAttachmentRequestOptions,
} from "./dynamic-routing-create-transit-gateway-peering-attachment-request-options.js";

export type CreateTransitGatewayPeeringAttachmentRequestOptions = {
  /** Indicates whether dynamic routing is enabled or disabled. */
  dynamicRouting?: DynamicRoutingCreateTransitGatewayPeeringAttachmentRequestOptions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createTransitGatewayPeeringAttachmentRequestOptionsSchema: Schema<CreateTransitGatewayPeeringAttachmentRequestOptions> =
  s.object<CreateTransitGatewayPeeringAttachmentRequestOptions>(
    {
      dynamicRouting: s.optional(
        s.lazy(() => dynamicRoutingCreateTransitGatewayPeeringAttachmentRequestOptionsSchema),
      ),
      _keysMap: {
        dynamicRouting: "DynamicRouting",
      },
    },
    { additionalProperties: s.json() },
  );
