import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Ipv6PrefixSpecification = {
  /** The IPv6 prefix. */
  ipv6Prefix?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ipv6PrefixSpecificationSchema: Schema<Ipv6PrefixSpecification> =
  s.object<Ipv6PrefixSpecification>(
    {
      ipv6Prefix: s.optional(s.string()),
      _keysMap: {
        ipv6Prefix: "Ipv6Prefix",
      },
    },
    { additionalProperties: s.json() },
  );
