import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SecondaryInterfaceIpv4Address = {
  /** The private IPv4 address. */
  privateIpAddress?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const secondaryInterfaceIpv4AddressSchema: Schema<SecondaryInterfaceIpv4Address> =
  s.object<SecondaryInterfaceIpv4Address>(
    {
      privateIpAddress: s.optional(s.string()),
      _keysMap: {
        privateIpAddress: "PrivateIpAddress",
      },
    },
    { additionalProperties: s.json() },
  );
