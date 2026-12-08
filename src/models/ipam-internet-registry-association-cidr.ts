import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IpamInternetRegistryAssociationCidr = {
  /** The IP address prefix in CIDR notation. */
  cidr?: string;
  /** The time when the CIDR was last observed at the internet registry. */
  lastObservedAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ipamInternetRegistryAssociationCidrSchema: Schema<IpamInternetRegistryAssociationCidr> =
  s.object<IpamInternetRegistryAssociationCidr>(
    {
      cidr: s.optional(s.string()),
      lastObservedAt: s.optional(s.dateTime()),
      _keysMap: {
        cidr: "Cidr",
        lastObservedAt: "LastObservedAt",
      },
    },
    { additionalProperties: s.json() },
  );
