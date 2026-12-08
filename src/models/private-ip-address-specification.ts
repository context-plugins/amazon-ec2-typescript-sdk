import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PrivateIpAddressSpecification = {
  /**
   * Indicates whether the private IPv4 address is the primary private IPv4 address. Only one IPv4
   * address can be designated as primary.
   */
  primary?: boolean;
  /** The private IPv4 address. */
  privateIpAddress?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const privateIpAddressSpecificationSchema: Schema<PrivateIpAddressSpecification> =
  s.object<PrivateIpAddressSpecification>(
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
