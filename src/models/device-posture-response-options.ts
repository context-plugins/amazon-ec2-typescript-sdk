import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { clientVpnTrustProviderSchema, type ClientVpnTrustProvider } from "./client-vpn-trust-provider.js";

export type DevicePostureResponseOptions = {
  /** The device trust providers configured for the Client VPN endpoint. */
  trustProviders?: ClientVpnTrustProvider[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const devicePostureResponseOptionsSchema: Schema<DevicePostureResponseOptions> =
  s.object<DevicePostureResponseOptions>(
    {
      trustProviders: s.optional(s.array(s.lazy(() => clientVpnTrustProviderSchema))),
      _keysMap: {
        trustProviders: "TrustProviders",
      },
    },
    { additionalProperties: s.json() },
  );
