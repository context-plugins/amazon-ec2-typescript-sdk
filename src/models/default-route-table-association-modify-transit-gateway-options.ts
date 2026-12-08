import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Enable or disable automatic association with the default association route table. */
export const DefaultRouteTableAssociationModifyTransitGatewayOptions = {
  Enable: "enable",
  Disable: "disable",
} as const;
export type DefaultRouteTableAssociationModifyTransitGatewayOptions =
  | (typeof DefaultRouteTableAssociationModifyTransitGatewayOptions)[keyof typeof DefaultRouteTableAssociationModifyTransitGatewayOptions]
  | (string & {});

export const defaultRouteTableAssociationModifyTransitGatewayOptionsSchema: EnumSchema<DefaultRouteTableAssociationModifyTransitGatewayOptions> =
  s.enumOf<DefaultRouteTableAssociationModifyTransitGatewayOptions>(
    DefaultRouteTableAssociationModifyTransitGatewayOptions,
  );
