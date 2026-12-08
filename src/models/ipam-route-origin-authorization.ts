import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IpamRouteOriginAuthorization = {
  /** The Autonomous System Number (ASN) authorized by the ROA. */
  asn?: string;
  /** The IP address prefix authorized by the ROA in CIDR notation. */
  prefix?: string;
  /** The maximum prefix length that the ASN is authorized to announce. */
  maxLength?: number;
  /** Specifies whether the ROA matches the route announcement. */
  match?: boolean;
  /** The expiration date of the ROA. */
  expiration?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ipamRouteOriginAuthorizationSchema: Schema<IpamRouteOriginAuthorization> =
  s.object<IpamRouteOriginAuthorization>(
    {
      asn: s.optional(s.string()),
      prefix: s.optional(s.string()),
      maxLength: s.optional(s.int()),
      match: s.optional(s.boolean()),
      expiration: s.optional(s.dateTime()),
      _keysMap: {
        asn: "Asn",
        prefix: "Prefix",
        maxLength: "MaxLength",
        match: "Match",
        expiration: "Expiration",
      },
    },
    { additionalProperties: s.json() },
  );
