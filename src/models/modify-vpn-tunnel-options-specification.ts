import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  ikeVersionsRequestListValueSchema,
  type IkeVersionsRequestListValue,
} from "./ike-versions-request-list-value.js";
import {
  phase1DhGroupNumbersRequestListValueSchema,
  type Phase1DhGroupNumbersRequestListValue,
} from "./phase1-dh-group-numbers-request-list-value.js";
import {
  phase1EncryptionAlgorithmsRequestListValueSchema,
  type Phase1EncryptionAlgorithmsRequestListValue,
} from "./phase1-encryption-algorithms-request-list-value.js";
import {
  phase1IntegrityAlgorithmsRequestListValueSchema,
  type Phase1IntegrityAlgorithmsRequestListValue,
} from "./phase1-integrity-algorithms-request-list-value.js";
import {
  phase2DhGroupNumbersRequestListValueSchema,
  type Phase2DhGroupNumbersRequestListValue,
} from "./phase2-dh-group-numbers-request-list-value.js";
import {
  phase2EncryptionAlgorithmsRequestListValueSchema,
  type Phase2EncryptionAlgorithmsRequestListValue,
} from "./phase2-encryption-algorithms-request-list-value.js";
import {
  phase2IntegrityAlgorithmsRequestListValueSchema,
  type Phase2IntegrityAlgorithmsRequestListValue,
} from "./phase2-integrity-algorithms-request-list-value.js";
import {
  vpnTunnelLogOptionsSpecificationSchema,
  type VpnTunnelLogOptionsSpecification,
} from "./vpn-tunnel-log-options-specification.js";

export type ModifyVpnTunnelOptionsSpecification = {
  /**
   * The range of inside IPv4 addresses for the tunnel. Any specified CIDR blocks must be unique
   * across all VPN connections that use the same virtual private gateway. Constraints: A size /30
   * CIDR block from the 169.254.0.0/16 range. The following CIDR blocks are reserved and cannot be
   * used: 169.254.0.0/30 169.254.1.0/30 169.254.2.0/30 169.254.3.0/30 169.254.4.0/30 169.254.5.0/30
   * 169.254.169.252/30
   */
  tunnelInsideCidr?: string;
  /**
   * The range of inside IPv6 addresses for the tunnel. Any specified CIDR blocks must be unique
   * across all VPN connections that use the same transit gateway. Constraints: A size /126 CIDR
   * block from the local fd00::/8 range.
   */
  tunnelInsideIpv6Cidr?: string;
  /**
   * The pre-shared key (PSK) to establish initial authentication between the virtual private
   * gateway and the customer gateway. Constraints: Allowed characters are alphanumeric characters,
   * periods (.), and underscores (_). Must be between 8 and 64 characters in length and cannot
   * start with zero (0).
   */
  preSharedKey?: string;
  /**
   * The lifetime for phase 1 of the IKE negotiation, in seconds. Constraints: A value between 900
   * and 28,800. Default: 28800
   */
  phase1LifetimeSeconds?: number;
  /**
   * The lifetime for phase 2 of the IKE negotiation, in seconds. Constraints: A value between 900
   * and 3,600. The value must be less than the value for Phase1LifetimeSeconds. Default: 3600
   */
  phase2LifetimeSeconds?: number;
  /**
   * The margin time, in seconds, before the phase 2 lifetime expires, during which the Amazon Web
   * Services side of the VPN connection performs an IKE rekey. The exact time of the rekey is
   * randomly selected based on the value for RekeyFuzzPercentage. Constraints: A value between 60
   * and half of Phase2LifetimeSeconds. Default: 270
   */
  rekeyMarginTimeSeconds?: number;
  /**
   * The percentage of the rekey window (determined by RekeyMarginTimeSeconds) during which the
   * rekey time is randomly selected. Constraints: A value between 0 and 100. Default: 100
   */
  rekeyFuzzPercentage?: number;
  /**
   * The number of packets in an IKE replay window. Constraints: A value between 64 and 2048.
   * Default: 1024
   */
  replayWindowSize?: number;
  /**
   * The number of seconds after which a DPD timeout occurs. A DPD timeout of 40 seconds means that
   * the VPN endpoint will consider the peer dead 30 seconds after the first failed keep-alive.
   * Constraints: A value greater than or equal to 30. Default: 40
   */
  dpdTimeoutSeconds?: number;
  /**
   * The action to take after DPD timeout occurs. Specify restart to restart the IKE initiation.
   * Specify clear to end the IKE session. Valid Values: clear | none | restart Default: clear
   */
  dpdTimeoutAction?: string;
  /**
   * One or more encryption algorithms that are permitted for the VPN tunnel for phase 1 IKE
   * negotiations. Valid values: AES128 | AES256 | AES128-GCM-16 | AES256-GCM-16
   */
  phase1EncryptionAlgorithms?: Phase1EncryptionAlgorithmsRequestListValue[];
  /**
   * One or more encryption algorithms that are permitted for the VPN tunnel for phase 2 IKE
   * negotiations. Valid values: AES128 | AES256 | AES128-GCM-16 | AES256-GCM-16
   */
  phase2EncryptionAlgorithms?: Phase2EncryptionAlgorithmsRequestListValue[];
  /**
   * One or more integrity algorithms that are permitted for the VPN tunnel for phase 1 IKE
   * negotiations. Valid values: SHA1 | SHA2-256 | SHA2-384 | SHA2-512
   */
  phase1IntegrityAlgorithms?: Phase1IntegrityAlgorithmsRequestListValue[];
  /**
   * One or more integrity algorithms that are permitted for the VPN tunnel for phase 2 IKE
   * negotiations. Valid values: SHA1 | SHA2-256 | SHA2-384 | SHA2-512
   */
  phase2IntegrityAlgorithms?: Phase2IntegrityAlgorithmsRequestListValue[];
  /**
   * One or more Diffie-Hellman group numbers that are permitted for the VPN tunnel for phase 1 IKE
   * negotiations. Valid values: 2 | 14 | 15 | 16 | 17 | 18 | 19 | 20 | 21 | 22 | 23 | 24
   */
  phase1DhGroupNumbers?: Phase1DhGroupNumbersRequestListValue[];
  /**
   * One or more Diffie-Hellman group numbers that are permitted for the VPN tunnel for phase 2 IKE
   * negotiations. Valid values: 2 | 5 | 14 | 15 | 16 | 17 | 18 | 19 | 20 | 21 | 22 | 23 | 24
   */
  phase2DhGroupNumbers?: Phase2DhGroupNumbersRequestListValue[];
  /** The IKE versions that are permitted for the VPN tunnel. Valid values: ikev1 | ikev2 */
  ikeVersions?: IkeVersionsRequestListValue[];
  /**
   * The action to take when the establishing the tunnel for the VPN connection. By default, your
   * customer gateway device must initiate the IKE negotiation and bring up the tunnel. Specify
   * start for Amazon Web Services to initiate the IKE negotiation. Valid Values: add | start
   * Default: add
   */
  startupAction?: string;
  logOptions?: VpnTunnelLogOptionsSpecification;
  /** Turn on or off tunnel endpoint lifecycle control feature. */
  enableTunnelLifecycleControl?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyVpnTunnelOptionsSpecificationSchema: Schema<ModifyVpnTunnelOptionsSpecification> =
  s.object<ModifyVpnTunnelOptionsSpecification>(
    {
      tunnelInsideCidr: s.optional(s.string()),
      tunnelInsideIpv6Cidr: s.optional(s.string()),
      preSharedKey: s.optional(s.string()),
      phase1LifetimeSeconds: s.optional(s.int()),
      phase2LifetimeSeconds: s.optional(s.int()),
      rekeyMarginTimeSeconds: s.optional(s.int()),
      rekeyFuzzPercentage: s.optional(s.int()),
      replayWindowSize: s.optional(s.int()),
      dpdTimeoutSeconds: s.optional(s.int()),
      dpdTimeoutAction: s.optional(s.string()),
      phase1EncryptionAlgorithms: s.optional(
        s.array(s.lazy(() => phase1EncryptionAlgorithmsRequestListValueSchema)),
      ),
      phase2EncryptionAlgorithms: s.optional(
        s.array(s.lazy(() => phase2EncryptionAlgorithmsRequestListValueSchema)),
      ),
      phase1IntegrityAlgorithms: s.optional(
        s.array(s.lazy(() => phase1IntegrityAlgorithmsRequestListValueSchema)),
      ),
      phase2IntegrityAlgorithms: s.optional(
        s.array(s.lazy(() => phase2IntegrityAlgorithmsRequestListValueSchema)),
      ),
      phase1DhGroupNumbers: s.optional(s.array(s.lazy(() => phase1DhGroupNumbersRequestListValueSchema))),
      phase2DhGroupNumbers: s.optional(s.array(s.lazy(() => phase2DhGroupNumbersRequestListValueSchema))),
      ikeVersions: s.optional(s.array(s.lazy(() => ikeVersionsRequestListValueSchema))),
      startupAction: s.optional(s.string()),
      logOptions: s.optional(s.lazy(() => vpnTunnelLogOptionsSpecificationSchema)),
      enableTunnelLifecycleControl: s.optional(s.boolean()),
      _keysMap: {
        tunnelInsideCidr: "TunnelInsideCidr",
        tunnelInsideIpv6Cidr: "TunnelInsideIpv6Cidr",
        preSharedKey: "PreSharedKey",
        phase1LifetimeSeconds: "Phase1LifetimeSeconds",
        phase2LifetimeSeconds: "Phase2LifetimeSeconds",
        rekeyMarginTimeSeconds: "RekeyMarginTimeSeconds",
        rekeyFuzzPercentage: "RekeyFuzzPercentage",
        replayWindowSize: "ReplayWindowSize",
        dpdTimeoutSeconds: "DPDTimeoutSeconds",
        dpdTimeoutAction: "DPDTimeoutAction",
        phase1EncryptionAlgorithms: "Phase1EncryptionAlgorithms",
        phase2EncryptionAlgorithms: "Phase2EncryptionAlgorithms",
        phase1IntegrityAlgorithms: "Phase1IntegrityAlgorithms",
        phase2IntegrityAlgorithms: "Phase2IntegrityAlgorithms",
        phase1DhGroupNumbers: "Phase1DHGroupNumbers",
        phase2DhGroupNumbers: "Phase2DHGroupNumbers",
        ikeVersions: "IKEVersions",
        startupAction: "StartupAction",
        logOptions: "LogOptions",
        enableTunnelLifecycleControl: "EnableTunnelLifecycleControl",
      },
    },
    { additionalProperties: s.json() },
  );
