import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InstanceSecondaryInterfacePrivateIpAddressRequest = {
  /** The private IPv4 address. */
  privateIpAddress: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceSecondaryInterfacePrivateIpAddressRequestSchema: Schema<InstanceSecondaryInterfacePrivateIpAddressRequest> =
  s.object<InstanceSecondaryInterfacePrivateIpAddressRequest>(
    {
      privateIpAddress: s.string(),
      _keysMap: {
        privateIpAddress: "PrivateIpAddress",
      },
    },
    { additionalProperties: s.json() },
  );
