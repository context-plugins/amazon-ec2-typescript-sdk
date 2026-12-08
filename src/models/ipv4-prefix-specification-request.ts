import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Ipv4PrefixSpecificationRequest = {
  /**
   * The IPv4 prefix. For information, see Assigning prefixes to network interfaces in the Amazon
   * EC2 User Guide.
   */
  ipv4Prefix?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ipv4PrefixSpecificationRequestSchema: Schema<Ipv4PrefixSpecificationRequest> =
  s.object<Ipv4PrefixSpecificationRequest>(
    {
      ipv4Prefix: s.optional(s.string()),
      _keysMap: {
        ipv4Prefix: "Ipv4Prefix",
      },
    },
    { additionalProperties: s.json() },
  );
