import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates whether Internet Group Management Protocol (IGMP) version 2 is turned on for the
 * transit gateway multicast domain.
 */
export const Igmpv2SupportTransitGatewayMulticastDomainOptions = {
  Enable: "enable",
  Disable: "disable",
} as const;
export type Igmpv2SupportTransitGatewayMulticastDomainOptions =
  | (typeof Igmpv2SupportTransitGatewayMulticastDomainOptions)[keyof typeof Igmpv2SupportTransitGatewayMulticastDomainOptions]
  | (string & {});

export const igmpv2SupportTransitGatewayMulticastDomainOptionsSchema: EnumSchema<Igmpv2SupportTransitGatewayMulticastDomainOptions> =
  s.enumOf<Igmpv2SupportTransitGatewayMulticastDomainOptions>(
    Igmpv2SupportTransitGatewayMulticastDomainOptions,
  );
