import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates whether resource attachments are automatically associated with the default association
 * route table. Enabled by default. Either defaultRouteTableAssociation or
 * defaultRouteTablePropagation must be set to enable for Amazon Web Services Transit Gateway to
 * create the default transit gateway route table.
 */
export const DefaultRouteTableAssociationTransitGatewayOptions = {
  Enable: "enable",
  Disable: "disable",
} as const;
export type DefaultRouteTableAssociationTransitGatewayOptions =
  | (typeof DefaultRouteTableAssociationTransitGatewayOptions)[keyof typeof DefaultRouteTableAssociationTransitGatewayOptions]
  | (string & {});

export const defaultRouteTableAssociationTransitGatewayOptionsSchema: EnumSchema<DefaultRouteTableAssociationTransitGatewayOptions> =
  s.enumOf<DefaultRouteTableAssociationTransitGatewayOptions>(
    DefaultRouteTableAssociationTransitGatewayOptions,
  );
