import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Describes how the route was created. CreateRouteTable - The route was automatically created when
 * the route table was created. CreateRoute - The route was manually added to the route table.
 * EnableVgwRoutePropagation - The route was propagated by route propagation. Advertisement - The
 * route was created dynamically by Amazon VPC Route Server.
 */
export const Origin = {
  CreateRouteTable: "CreateRouteTable",
  CreateRoute: "CreateRoute",
  EnableVgwRoutePropagation: "EnableVgwRoutePropagation",
  Advertisement: "Advertisement",
} as const;
export type Origin = (typeof Origin)[keyof typeof Origin] | (string & {});

export const originSchema: EnumSchema<Origin> = s.enumOf<Origin>(Origin);
