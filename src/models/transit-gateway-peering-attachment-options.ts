import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dynamicRoutingSchema, type DynamicRouting } from "./dynamic-routing.js";

export type TransitGatewayPeeringAttachmentOptions = {
  /**
   * Describes whether dynamic routing is enabled or disabled for the transit gateway peering
   * attachment.
   */
  dynamicRouting?: DynamicRouting;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const transitGatewayPeeringAttachmentOptionsSchema: Schema<TransitGatewayPeeringAttachmentOptions> =
  s.object<TransitGatewayPeeringAttachmentOptions>(
    {
      dynamicRouting: s.optional(s.lazy(() => dynamicRoutingSchema)),
      _keysMap: {
        dynamicRouting: "DynamicRouting",
      },
    },
    { additionalProperties: s.json() },
  );
