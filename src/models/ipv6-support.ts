import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Indicates whether IPv6 support is disabled. */
export const Ipv6Support = {
  Enable: "enable",
  Disable: "disable",
} as const;
export type Ipv6Support = (typeof Ipv6Support)[keyof typeof Ipv6Support] | (string & {});

export const ipv6SupportSchema: EnumSchema<Ipv6Support> = s.enumOf<Ipv6Support>(Ipv6Support);
