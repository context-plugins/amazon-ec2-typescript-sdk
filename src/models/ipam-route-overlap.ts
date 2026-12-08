import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IpamRouteOverlap = {
  /** The overlapping IP address prefix in CIDR notation. */
  prefix?: string;
  /** The ASN originating the overlapping route. */
  asn?: string;
  /** The time when the overlap was detected. */
  detectedAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ipamRouteOverlapSchema: Schema<IpamRouteOverlap> = s.object<IpamRouteOverlap>(
  {
    prefix: s.optional(s.string()),
    asn: s.optional(s.string()),
    detectedAt: s.optional(s.dateTime()),
    _keysMap: {
      prefix: "Prefix",
      asn: "Asn",
      detectedAt: "DetectedAt",
    },
  },
  { additionalProperties: s.json() },
);
