import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Ipv6CidrBlock = {
  /** The IPv6 CIDR block. */
  ipv6CidrBlock?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ipv6CidrBlockSchema: Schema<Ipv6CidrBlock> = s.object<Ipv6CidrBlock>(
  {
    ipv6CidrBlock: s.optional(s.string()),
    _keysMap: {
      ipv6CidrBlock: "Ipv6CidrBlock",
    },
  },
  { additionalProperties: s.json() },
);
