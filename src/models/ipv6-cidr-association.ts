import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Ipv6CidrAssociation = {
  /** The IPv6 CIDR block. */
  ipv6Cidr?: string;
  /** The resource that's associated with the IPv6 CIDR block. */
  associatedResource?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ipv6CidrAssociationSchema: Schema<Ipv6CidrAssociation> = s.object<Ipv6CidrAssociation>(
  {
    ipv6Cidr: s.optional(s.string()),
    associatedResource: s.optional(s.string()),
    _keysMap: {
      ipv6Cidr: "Ipv6Cidr",
      associatedResource: "AssociatedResource",
    },
  },
  { additionalProperties: s.json() },
);
