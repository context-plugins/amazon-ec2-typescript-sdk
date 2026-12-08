import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SecondaryInterfacePrivateIpAddressSpecificationRequest = {
  /** The private IPv4 address. */
  privateIpAddress?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const secondaryInterfacePrivateIpAddressSpecificationRequestSchema: Schema<SecondaryInterfacePrivateIpAddressSpecificationRequest> =
  s.object<SecondaryInterfacePrivateIpAddressSpecificationRequest>(
    {
      privateIpAddress: s.optional(s.string()),
      _keysMap: {
        privateIpAddress: "PrivateIpAddress",
      },
    },
    { additionalProperties: s.json() },
  );
