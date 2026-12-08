import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Enable or disable DNS support. */
export const DnsSupportModifyTransitGatewayOptions = {
  Enable: "enable",
  Disable: "disable",
} as const;
export type DnsSupportModifyTransitGatewayOptions =
  | (typeof DnsSupportModifyTransitGatewayOptions)[keyof typeof DnsSupportModifyTransitGatewayOptions]
  | (string & {});

export const dnsSupportModifyTransitGatewayOptionsSchema: EnumSchema<DnsSupportModifyTransitGatewayOptions> =
  s.enumOf<DnsSupportModifyTransitGatewayOptions>(DnsSupportModifyTransitGatewayOptions);
