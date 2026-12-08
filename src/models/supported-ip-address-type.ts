import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const SupportedIpAddressType = {
  Ipv4: "ipv4",
  Ipv6: "ipv6",
} as const;
export type SupportedIpAddressType =
  | (typeof SupportedIpAddressType)[keyof typeof SupportedIpAddressType]
  | (string & {});

export const supportedIpAddressTypeSchema: EnumSchema<SupportedIpAddressType> =
  s.enumOf<SupportedIpAddressType>(SupportedIpAddressType);
