import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetVpnConnectionDeviceSampleConfigurationResult = {
  /** Sample configuration file for the specified customer gateway device. */
  vpnConnectionDeviceSampleConfiguration?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getVpnConnectionDeviceSampleConfigurationResultSchema: Schema<GetVpnConnectionDeviceSampleConfigurationResult> =
  s.object<GetVpnConnectionDeviceSampleConfigurationResult>(
    {
      vpnConnectionDeviceSampleConfiguration: s.optional(s.string()),
      _keysMap: {
        vpnConnectionDeviceSampleConfiguration: "VpnConnectionDeviceSampleConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
