import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionGetVpnConnectionDeviceSampleConfigurationRequest = {
  /** @default "GetVpnConnectionDeviceSampleConfiguration" */
  action?: "GetVpnConnectionDeviceSampleConfiguration";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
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

export const actionGetVpnConnectionDeviceSampleConfigurationRequestSchema: Schema<ActionGetVpnConnectionDeviceSampleConfigurationRequest> =
  s.object<ActionGetVpnConnectionDeviceSampleConfigurationRequest>(
    {
      action: s.defaulted(
        s.literal("GetVpnConnectionDeviceSampleConfiguration"),
        "GetVpnConnectionDeviceSampleConfiguration",
      ),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      vpnConnectionId: s.string(),
      vpnConnectionDeviceTypeId: s.string(),
      internetKeyExchangeVersion: s.optional(s.string()),
      sampleType: s.optional(s.string()),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        vpnConnectionId: "VpnConnectionId",
        vpnConnectionDeviceTypeId: "VpnConnectionDeviceTypeId",
        internetKeyExchangeVersion: "InternetKeyExchangeVersion",
        sampleType: "SampleType",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
