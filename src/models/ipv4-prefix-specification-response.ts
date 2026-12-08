import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Ipv4PrefixSpecificationResponse = {
  /** The IPv4 delegated prefixes assigned to the network interface. */
  ipv4Prefix?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ipv4PrefixSpecificationResponseSchema: Schema<Ipv4PrefixSpecificationResponse> =
  s.object<Ipv4PrefixSpecificationResponse>(
    {
      ipv4Prefix: s.optional(s.string()),
      _keysMap: {
        ipv4Prefix: "Ipv4Prefix",
      },
    },
    { additionalProperties: s.json() },
  );
