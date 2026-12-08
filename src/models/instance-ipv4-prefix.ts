import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InstanceIpv4Prefix = {
  /** One or more IPv4 prefixes assigned to the network interface. */
  ipv4Prefix?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceIpv4PrefixSchema: Schema<InstanceIpv4Prefix> = s.object<InstanceIpv4Prefix>(
  {
    ipv4Prefix: s.optional(s.string()),
    _keysMap: {
      ipv4Prefix: "Ipv4Prefix",
    },
  },
  { additionalProperties: s.json() },
);
