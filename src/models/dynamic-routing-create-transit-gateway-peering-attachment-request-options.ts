import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Indicates whether dynamic routing is enabled or disabled. */
export const DynamicRoutingCreateTransitGatewayPeeringAttachmentRequestOptions = {
  Enable: "enable",
  Disable: "disable",
} as const;
export type DynamicRoutingCreateTransitGatewayPeeringAttachmentRequestOptions =
  | (typeof DynamicRoutingCreateTransitGatewayPeeringAttachmentRequestOptions)[keyof typeof DynamicRoutingCreateTransitGatewayPeeringAttachmentRequestOptions]
  | (string & {});

export const dynamicRoutingCreateTransitGatewayPeeringAttachmentRequestOptionsSchema: EnumSchema<DynamicRoutingCreateTransitGatewayPeeringAttachmentRequestOptions> =
  s.enumOf<DynamicRoutingCreateTransitGatewayPeeringAttachmentRequestOptions>(
    DynamicRoutingCreateTransitGatewayPeeringAttachmentRequestOptions,
  );
