import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  modifyVpnTunnelOptionsSpecificationSchema,
  type ModifyVpnTunnelOptionsSpecification,
} from "./modify-vpn-tunnel-options-specification.js";

export type ActionModifyVpnTunnelOptionsRequest = {
  /** @default "ModifyVpnTunnelOptions" */
  action?: "ModifyVpnTunnelOptions";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the Amazon Web Services Site-to-Site VPN connection. */
  vpnConnectionId: string;
  /** The external IP address of the VPN tunnel. */
  vpnTunnelOutsideIpAddress: string;
  tunnelOptions: ModifyVpnTunnelOptionsSpecification;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /**
   * Choose whether or not to trigger immediate tunnel replacement. This is only applicable when
   * turning on or off EnableTunnelLifecycleControl. Valid values: True | False
   */
  skipTunnelReplacement?: boolean;
  /**
   * Specifies the storage mode for the pre-shared key (PSK). Valid values are Standard (stored in
   * Site-to-Site VPN service) or SecretsManager (stored in Amazon Web Services Secrets Manager).
   */
  preSharedKeyStorage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionModifyVpnTunnelOptionsRequestSchema: Schema<ActionModifyVpnTunnelOptionsRequest> =
  s.object<ActionModifyVpnTunnelOptionsRequest>(
    {
      action: s.defaulted(s.literal("ModifyVpnTunnelOptions"), "ModifyVpnTunnelOptions"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      vpnConnectionId: s.string(),
      vpnTunnelOutsideIpAddress: s.string(),
      tunnelOptions: modifyVpnTunnelOptionsSpecificationSchema,
      dryRun: s.optional(s.boolean()),
      skipTunnelReplacement: s.optional(s.boolean()),
      preSharedKeyStorage: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        vpnConnectionId: "VpnConnectionId",
        vpnTunnelOutsideIpAddress: "VpnTunnelOutsideIpAddress",
        tunnelOptions: "TunnelOptions",
        dryRun: "DryRun",
        skipTunnelReplacement: "SkipTunnelReplacement",
        preSharedKeyStorage: "PreSharedKeyStorage",
      },
    },
    { additionalProperties: s.json() },
  );
