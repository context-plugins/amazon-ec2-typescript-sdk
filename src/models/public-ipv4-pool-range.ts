import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PublicIpv4PoolRange = {
  /** The first IP address in the range. */
  firstAddress?: string;
  /** The last IP address in the range. */
  lastAddress?: string;
  /** The number of addresses in the range. */
  addressCount?: number;
  /** The number of available addresses in the range. */
  availableAddressCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const publicIpv4PoolRangeSchema: Schema<PublicIpv4PoolRange> = s.object<PublicIpv4PoolRange>(
  {
    firstAddress: s.optional(s.string()),
    lastAddress: s.optional(s.string()),
    addressCount: s.optional(s.int()),
    availableAddressCount: s.optional(s.int()),
    _keysMap: {
      firstAddress: "FirstAddress",
      lastAddress: "LastAddress",
      addressCount: "AddressCount",
      availableAddressCount: "AvailableAddressCount",
    },
  },
  { additionalProperties: s.json() },
);
