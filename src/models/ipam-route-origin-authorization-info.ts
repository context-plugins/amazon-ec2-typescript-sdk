import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IpamRouteOriginAuthorizationInfo = {
  /** The IP address prefix in CIDR notation authorized by the ROA. */
  cidr?: string;
  /** The Autonomous System Number (ASN) authorized to originate the prefix. */
  asn?: string;
  /** The maximum prefix length that the ASN is authorized to announce. */
  maxLength?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ipamRouteOriginAuthorizationInfoSchema: Schema<IpamRouteOriginAuthorizationInfo> =
  s.object<IpamRouteOriginAuthorizationInfo>(
    {
      cidr: s.optional(s.string()),
      asn: s.optional(s.string()),
      maxLength: s.optional(s.int()),
      _keysMap: {
        cidr: "Cidr",
        asn: "Asn",
        maxLength: "MaxLength",
      },
    },
    { additionalProperties: s.json() },
  );
