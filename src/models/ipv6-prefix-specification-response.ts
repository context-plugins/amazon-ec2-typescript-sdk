import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Ipv6PrefixSpecificationResponse = {
  /** The IPv6 delegated prefixes assigned to the network interface. */
  ipv6Prefix?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ipv6PrefixSpecificationResponseSchema: Schema<Ipv6PrefixSpecificationResponse> =
  s.object<Ipv6PrefixSpecificationResponse>(
    {
      ipv6Prefix: s.optional(s.string()),
      _keysMap: {
        ipv6Prefix: "Ipv6Prefix",
      },
    },
    { additionalProperties: s.json() },
  );
