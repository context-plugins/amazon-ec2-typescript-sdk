import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InstanceIpv6Address = {
  /** The IPv6 address. */
  ipv6Address?: string;
  /**
   * Determines if an IPv6 address associated with a network interface is the primary IPv6 address.
   * When you enable an IPv6 GUA address to be a primary IPv6, the first IPv6 GUA will be made the
   * primary IPv6 address until the instance is terminated or the network interface is detached. For
   * more information, see RunInstances.
   */
  isPrimaryIpv6?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceIpv6AddressSchema: Schema<InstanceIpv6Address> = s.object<InstanceIpv6Address>(
  {
    ipv6Address: s.optional(s.string()),
    isPrimaryIpv6: s.optional(s.boolean()),
    _keysMap: {
      ipv6Address: "Ipv6Address",
      isPrimaryIpv6: "IsPrimaryIpv6",
    },
  },
  { additionalProperties: s.json() },
);
