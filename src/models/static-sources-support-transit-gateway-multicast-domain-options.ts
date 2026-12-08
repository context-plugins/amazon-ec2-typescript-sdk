import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates whether support for statically configuring transit gateway multicast group sources is
 * turned on.
 */
export const StaticSourcesSupportTransitGatewayMulticastDomainOptions = {
  Enable: "enable",
  Disable: "disable",
} as const;
export type StaticSourcesSupportTransitGatewayMulticastDomainOptions =
  | (typeof StaticSourcesSupportTransitGatewayMulticastDomainOptions)[keyof typeof StaticSourcesSupportTransitGatewayMulticastDomainOptions]
  | (string & {});

export const staticSourcesSupportTransitGatewayMulticastDomainOptionsSchema: EnumSchema<StaticSourcesSupportTransitGatewayMulticastDomainOptions> =
  s.enumOf<StaticSourcesSupportTransitGatewayMulticastDomainOptions>(
    StaticSourcesSupportTransitGatewayMulticastDomainOptions,
  );
