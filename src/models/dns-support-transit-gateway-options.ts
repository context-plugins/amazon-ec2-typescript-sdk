import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Indicates whether DNS support is enabled. */
export const DnsSupportTransitGatewayOptions = {
  Enable: "enable",
  Disable: "disable",
} as const;
export type DnsSupportTransitGatewayOptions =
  | (typeof DnsSupportTransitGatewayOptions)[keyof typeof DnsSupportTransitGatewayOptions]
  | (string & {});

export const dnsSupportTransitGatewayOptionsSchema: EnumSchema<DnsSupportTransitGatewayOptions> =
  s.enumOf<DnsSupportTransitGatewayOptions>(DnsSupportTransitGatewayOptions);
