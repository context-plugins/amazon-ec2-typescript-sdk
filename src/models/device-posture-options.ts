import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  clientVpnTrustProviderRequestSchema,
  type ClientVpnTrustProviderRequest,
} from "./client-vpn-trust-provider-request.js";

export type DevicePostureOptions = {
  /** The device trust providers to configure for the Client VPN endpoint. */
  trustProviders?: ClientVpnTrustProviderRequest[];
  /**
   * Indicates whether device posture evaluation is enabled for the Client VPN endpoint. Specify
   * false to disable device posture, which clears the configured device trust providers.
   */
  enabled?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const devicePostureOptionsSchema: Schema<DevicePostureOptions> = s.object<DevicePostureOptions>(
  {
    trustProviders: s.optional(s.array(s.lazy(() => clientVpnTrustProviderRequestSchema))),
    enabled: s.optional(s.boolean()),
    _keysMap: {
      trustProviders: "TrustProviders",
      enabled: "Enabled",
    },
  },
  { additionalProperties: s.json() },
);
