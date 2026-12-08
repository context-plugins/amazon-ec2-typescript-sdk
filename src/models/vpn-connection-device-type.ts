import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type VpnConnectionDeviceType = {
  /** Customer gateway device identifier. */
  vpnConnectionDeviceTypeId?: string;
  /** Customer gateway device vendor. */
  vendor?: string;
  /** Customer gateway device platform. */
  platform?: string;
  /** Customer gateway device software version. */
  software?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vpnConnectionDeviceTypeSchema: Schema<VpnConnectionDeviceType> =
  s.object<VpnConnectionDeviceType>(
    {
      vpnConnectionDeviceTypeId: s.optional(s.string()),
      vendor: s.optional(s.string()),
      platform: s.optional(s.string()),
      software: s.optional(s.string()),
      _keysMap: {
        vpnConnectionDeviceTypeId: "VpnConnectionDeviceTypeId",
        vendor: "Vendor",
        platform: "Platform",
        software: "Software",
      },
    },
    { additionalProperties: s.json() },
  );
