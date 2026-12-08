import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The IP version used for the health check. */
export const IpVersion = {
  Ipv4: "ipv4",
  Ipv6: "ipv6",
} as const;
export type IpVersion = (typeof IpVersion)[keyof typeof IpVersion] | (string & {});

export const ipVersionSchema: EnumSchema<IpVersion> = s.enumOf<IpVersion>(IpVersion);
