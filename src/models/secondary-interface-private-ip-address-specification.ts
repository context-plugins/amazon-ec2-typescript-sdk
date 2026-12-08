import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SecondaryInterfacePrivateIpAddressSpecification = {
  /** The private IPv4 address. */
  privateIpAddress?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const secondaryInterfacePrivateIpAddressSpecificationSchema: Schema<SecondaryInterfacePrivateIpAddressSpecification> =
  s.object<SecondaryInterfacePrivateIpAddressSpecification>(
    {
      privateIpAddress: s.optional(s.string()),
      _keysMap: {
        privateIpAddress: "PrivateIpAddress",
      },
    },
    { additionalProperties: s.json() },
  );
