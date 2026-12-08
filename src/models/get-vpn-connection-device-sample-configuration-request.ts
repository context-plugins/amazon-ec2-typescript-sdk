import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetVpnConnectionDeviceSampleConfigurationRequest = {
  /**
   * The VpnConnectionId specifies the Site-to-Site VPN connection used for the sample
   * configuration.
   */
  vpnConnectionId: string;
  /** Device identifier provided by the GetVpnConnectionDeviceTypes API. */
  vpnConnectionDeviceTypeId: string;
  /**
   * The IKE version to be used in the sample configuration file for your customer gateway device.
   * You can specify one of the following versions: ikev1 or ikev2.
   */
  internetKeyExchangeVersion?: string;
  /**
   * The type of sample configuration to generate. Valid values are "compatibility" (includes IKEv1)
   * or "recommended" (throws UnsupportedOperationException for IKEv1).
   */
  sampleType?: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getVpnConnectionDeviceSampleConfigurationRequestSchema: Schema<GetVpnConnectionDeviceSampleConfigurationRequest> =
  s.object<GetVpnConnectionDeviceSampleConfigurationRequest>(
    {
      vpnConnectionId: s.string(),
      vpnConnectionDeviceTypeId: s.string(),
      internetKeyExchangeVersion: s.optional(s.string()),
      sampleType: s.optional(s.string()),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        vpnConnectionId: "VpnConnectionId",
        vpnConnectionDeviceTypeId: "VpnConnectionDeviceTypeId",
        internetKeyExchangeVersion: "InternetKeyExchangeVersion",
        sampleType: "SampleType",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
