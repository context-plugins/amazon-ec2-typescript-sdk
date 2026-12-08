import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates whether resource attachments automatically propagate routes to the default propagation
 * route table. Enabled by default. If defaultRouteTablePropagation is set to enable, Amazon Web
 * Services Transit Gateway will create the default transit gateway route table.
 */
export const DefaultRouteTablePropagationModifyTransitGatewayOptions = {
  Enable: "enable",
  Disable: "disable",
} as const;
export type DefaultRouteTablePropagationModifyTransitGatewayOptions =
  | (typeof DefaultRouteTablePropagationModifyTransitGatewayOptions)[keyof typeof DefaultRouteTablePropagationModifyTransitGatewayOptions]
  | (string & {});

export const defaultRouteTablePropagationModifyTransitGatewayOptionsSchema: EnumSchema<DefaultRouteTablePropagationModifyTransitGatewayOptions> =
  s.enumOf<DefaultRouteTablePropagationModifyTransitGatewayOptions>(
    DefaultRouteTablePropagationModifyTransitGatewayOptions,
  );
