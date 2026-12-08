import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates whether resource attachments automatically propagate routes to the default propagation
 * route table. Enabled by default. If defaultRouteTablePropagation is set to enable, Amazon Web
 * Services Transit Gateway creates the default transit gateway route table.
 */
export const DefaultRouteTablePropagationTransitGatewayOptions = {
  Enable: "enable",
  Disable: "disable",
} as const;
export type DefaultRouteTablePropagationTransitGatewayOptions =
  | (typeof DefaultRouteTablePropagationTransitGatewayOptions)[keyof typeof DefaultRouteTablePropagationTransitGatewayOptions]
  | (string & {});

export const defaultRouteTablePropagationTransitGatewayOptionsSchema: EnumSchema<DefaultRouteTablePropagationTransitGatewayOptions> =
  s.enumOf<DefaultRouteTablePropagationTransitGatewayOptions>(
    DefaultRouteTablePropagationTransitGatewayOptions,
  );
