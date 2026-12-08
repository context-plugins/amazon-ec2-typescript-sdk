import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InstanceIpv6Prefix = {
  /** One or more IPv6 prefixes assigned to the network interface. */
  ipv6Prefix?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceIpv6PrefixSchema: Schema<InstanceIpv6Prefix> = s.object<InstanceIpv6Prefix>(
  {
    ipv6Prefix: s.optional(s.string()),
    _keysMap: {
      ipv6Prefix: "Ipv6Prefix",
    },
  },
  { additionalProperties: s.json() },
);
