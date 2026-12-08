import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The route type. */
export const TypeTransitGatewayRoute = {
  Static: "static",
  Propagated: "propagated",
  System: "system",
} as const;
export type TypeTransitGatewayRoute =
  | (typeof TypeTransitGatewayRoute)[keyof typeof TypeTransitGatewayRoute]
  | (string & {});

export const typeTransitGatewayRouteSchema: EnumSchema<TypeTransitGatewayRoute> =
  s.enumOf<TypeTransitGatewayRoute>(TypeTransitGatewayRoute);
