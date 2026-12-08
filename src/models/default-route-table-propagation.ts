import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Enable or disable automatic propagation of routes to the default propagation route table. Enabled
 * by default.
 */
export const DefaultRouteTablePropagation = {
  Enable: "enable",
  Disable: "disable",
} as const;
export type DefaultRouteTablePropagation =
  | (typeof DefaultRouteTablePropagation)[keyof typeof DefaultRouteTablePropagation]
  | (string & {});

export const defaultRouteTablePropagationSchema: EnumSchema<DefaultRouteTablePropagation> =
  s.enumOf<DefaultRouteTablePropagation>(DefaultRouteTablePropagation);
