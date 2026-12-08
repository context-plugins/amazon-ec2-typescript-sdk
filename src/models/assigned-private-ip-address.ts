import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AssignedPrivateIpAddress = {
  /** The private IP address assigned to the network interface. */
  privateIpAddress?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assignedPrivateIpAddressSchema: Schema<AssignedPrivateIpAddress> =
  s.object<AssignedPrivateIpAddress>(
    {
      privateIpAddress: s.optional(s.string()),
      _keysMap: {
        privateIpAddress: "PrivateIpAddress",
      },
    },
    { additionalProperties: s.json() },
  );
