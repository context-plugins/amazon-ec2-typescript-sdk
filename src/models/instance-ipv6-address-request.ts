import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InstanceIpv6AddressRequest = {
  /** The IPv6 address. */
  ipv6Address?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceIpv6AddressRequestSchema: Schema<InstanceIpv6AddressRequest> =
  s.object<InstanceIpv6AddressRequest>(
    {
      ipv6Address: s.optional(s.string()),
      _keysMap: {
        ipv6Address: "Ipv6Address",
      },
    },
    { additionalProperties: s.json() },
  );
