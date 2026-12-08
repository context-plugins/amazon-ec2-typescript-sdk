import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ScheduledInstancesPrivateIpAddressConfig = {
  /**
   * Indicates whether this is a primary IPv4 address. Otherwise, this is a secondary IPv4 address.
   */
  primary?: boolean;
  /** The IPv4 address. */
  privateIpAddress?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scheduledInstancesPrivateIpAddressConfigSchema: Schema<ScheduledInstancesPrivateIpAddressConfig> =
  s.object<ScheduledInstancesPrivateIpAddressConfig>(
    {
      primary: s.optional(s.boolean()),
      privateIpAddress: s.optional(s.string()),
      _keysMap: {
        primary: "Primary",
        privateIpAddress: "PrivateIpAddress",
      },
    },
    { additionalProperties: s.json() },
  );
