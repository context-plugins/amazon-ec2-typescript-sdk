import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Enable or disable DNS support. Enabled by default. */
export const DnsSupport = {
  Enable: "enable",
  Disable: "disable",
} as const;
export type DnsSupport = (typeof DnsSupport)[keyof typeof DnsSupport] | (string & {});

export const dnsSupportSchema: EnumSchema<DnsSupport> = s.enumOf<DnsSupport>(DnsSupport);
