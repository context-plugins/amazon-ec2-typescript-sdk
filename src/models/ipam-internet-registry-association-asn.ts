import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IpamInternetRegistryAssociationAsn = {
  /** The Autonomous System Number. */
  asn?: string;
  /** The time when the ASN was last observed at the internet registry. */
  lastObservedAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ipamInternetRegistryAssociationAsnSchema: Schema<IpamInternetRegistryAssociationAsn> =
  s.object<IpamInternetRegistryAssociationAsn>(
    {
      asn: s.optional(s.string()),
      lastObservedAt: s.optional(s.dateTime()),
      _keysMap: {
        asn: "Asn",
        lastObservedAt: "LastObservedAt",
      },
    },
    { additionalProperties: s.json() },
  );
