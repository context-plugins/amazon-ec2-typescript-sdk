import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether the transit gateway installs routes for the NAT CIDRs in the route tables to
 * which the attachment propagates.
 */
export const NatSystemRouteSupport = {
  Enable: "enable",
  Disable: "disable",
} as const;
export type NatSystemRouteSupport =
  | (typeof NatSystemRouteSupport)[keyof typeof NatSystemRouteSupport]
  | (string & {});

export const natSystemRouteSupportSchema: EnumSchema<NatSystemRouteSupport> =
  s.enumOf<NatSystemRouteSupport>(NatSystemRouteSupport);
