import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The IP version to use for the health check. Valid values: ipv4 and ipv6. */
export const IpVersionVariantVkwvrt = {
  Ipv4: "ipv4",
  Ipv6: "ipv6",
} as const;
export type IpVersionVariantVkwvrt =
  | (typeof IpVersionVariantVkwvrt)[keyof typeof IpVersionVariantVkwvrt]
  | (string & {});

export const ipVersionVariantVkwvrtSchema: EnumSchema<IpVersionVariantVkwvrt> =
  s.enumOf<IpVersionVariantVkwvrt>(IpVersionVariantVkwvrt);
