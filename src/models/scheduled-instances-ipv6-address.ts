import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ScheduledInstancesIpv6Address = {
  /** The IPv6 address. */
  ipv6Address?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scheduledInstancesIpv6AddressSchema: Schema<ScheduledInstancesIpv6Address> =
  s.object<ScheduledInstancesIpv6Address>(
    {
      ipv6Address: s.optional(s.string()),
      _keysMap: {
        ipv6Address: "Ipv6Address",
      },
    },
    { additionalProperties: s.json() },
  );
