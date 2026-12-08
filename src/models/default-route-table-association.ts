import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Enable or disable automatic association with the default association route table. Enabled by
 * default.
 */
export const DefaultRouteTableAssociation = {
  Enable: "enable",
  Disable: "disable",
} as const;
export type DefaultRouteTableAssociation =
  | (typeof DefaultRouteTableAssociation)[keyof typeof DefaultRouteTableAssociation]
  | (string & {});

export const defaultRouteTableAssociationSchema: EnumSchema<DefaultRouteTableAssociation> =
  s.enumOf<DefaultRouteTableAssociation>(DefaultRouteTableAssociation);
