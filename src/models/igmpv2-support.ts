import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specify whether to enable Internet Group Management Protocol (IGMP) version 2 for the transit
 * gateway multicast domain.
 */
export const Igmpv2Support = {
  Enable: "enable",
  Disable: "disable",
} as const;
export type Igmpv2Support = (typeof Igmpv2Support)[keyof typeof Igmpv2Support] | (string & {});

export const igmpv2SupportSchema: EnumSchema<Igmpv2Support> = s.enumOf<Igmpv2Support>(Igmpv2Support);
