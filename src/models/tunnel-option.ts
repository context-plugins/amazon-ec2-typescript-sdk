import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ikeVersionsListValueSchema, type IkeVersionsListValue } from "./ike-versions-list-value.js";
import {
  phase1DhGroupNumbersListValueSchema,
  type Phase1DhGroupNumbersListValue,
} from "./phase1-dh-group-numbers-list-value.js";
import {
  phase1EncryptionAlgorithmsListValueSchema,
  type Phase1EncryptionAlgorithmsListValue,
} from "./phase1-encryption-algorithms-list-value.js";
import {
  phase1IntegrityAlgorithmsListValueSchema,
  type Phase1IntegrityAlgorithmsListValue,
} from "./phase1-integrity-algorithms-list-value.js";
import {
  phase2DhGroupNumbersListValueSchema,
  type Phase2DhGroupNumbersListValue,
} from "./phase2-dh-group-numbers-list-value.js";
import {
  phase2EncryptionAlgorithmsListValueSchema,
  type Phase2EncryptionAlgorithmsListValue,
} from "./phase2-encryption-algorithms-list-value.js";
import {
  phase2IntegrityAlgorithmsListValueSchema,
  type Phase2IntegrityAlgorithmsListValue,
} from "./phase2-integrity-algorithms-list-value.js";
import { vpnTunnelLogOptionsSchema, type VpnTunnelLogOptions } from "./vpn-tunnel-log-options.js";

export type TunnelOption = {
  /** The external IP address of the VPN tunnel. */
  outsideIpAddress?: string;
  /** The range of inside IPv4 addresses for the tunnel. */
  tunnelInsideCidr?: string;
  /** The range of inside IPv6 addresses for the tunnel. */
  tunnelInsideIpv6Cidr?: string;
  /**
   * The pre-shared key (PSK) to establish initial authentication between the virtual private
   * gateway and the customer gateway.
   */
  preSharedKey?: string;
  /** The lifetime for phase 1 of the IKE negotiation, in seconds. */
  phase1LifetimeSeconds?: number;
  /** The lifetime for phase 2 of the IKE negotiation, in seconds. */
  phase2LifetimeSeconds?: number;
  /**
   * The margin time, in seconds, before the phase 2 lifetime expires, during which the Amazon Web
   * Services side of the VPN connection performs an IKE rekey.
   */
  rekeyMarginTimeSeconds?: number;
  /**
   * The percentage of the rekey window determined by RekeyMarginTimeSeconds during which the rekey
   * time is randomly selected.
   */
  rekeyFuzzPercentage?: number;
  /** The number of packets in an IKE replay window. */
  replayWindowSize?: number;
  /** The number of seconds after which a DPD timeout occurs. */
  dpdTimeoutSeconds?: number;
  /** The action to take after a DPD timeout occurs. */
  dpdTimeoutAction?: string;
  /** The permitted encryption algorithms for the VPN tunnel for phase 1 IKE negotiations. */
  phase1EncryptionAlgorithms?: Phase1EncryptionAlgorithmsListValue[];
  /** The permitted encryption algorithms for the VPN tunnel for phase 2 IKE negotiations. */
  phase2EncryptionAlgorithms?: Phase2EncryptionAlgorithmsListValue[];
  /** The permitted integrity algorithms for the VPN tunnel for phase 1 IKE negotiations. */
  phase1IntegrityAlgorithms?: Phase1IntegrityAlgorithmsListValue[];
  /** The permitted integrity algorithms for the VPN tunnel for phase 2 IKE negotiations. */
  phase2IntegrityAlgorithms?: Phase2IntegrityAlgorithmsListValue[];
  /** The permitted Diffie-Hellman group numbers for the VPN tunnel for phase 1 IKE negotiations. */
  phase1DhGroupNumbers?: Phase1DhGroupNumbersListValue[];
  /** The permitted Diffie-Hellman group numbers for the VPN tunnel for phase 2 IKE negotiations. */
  phase2DhGroupNumbers?: Phase2DhGroupNumbersListValue[];
  /** The IKE versions that are permitted for the VPN tunnel. */
  ikeVersions?: IkeVersionsListValue[];
  /** The action to take when the establishing the VPN tunnels for a VPN connection. */
  startupAction?: string;
  logOptions?: VpnTunnelLogOptions;
  /** Status of tunnel endpoint lifecycle control feature. */
  enableTunnelLifecycleControl?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tunnelOptionSchema: Schema<TunnelOption> = s.object<TunnelOption>(
  {
    outsideIpAddress: s.optional(s.string()),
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
    phase1EncryptionAlgorithms: s.optional(s.array(s.lazy(() => phase1EncryptionAlgorithmsListValueSchema))),
    phase2EncryptionAlgorithms: s.optional(s.array(s.lazy(() => phase2EncryptionAlgorithmsListValueSchema))),
    phase1IntegrityAlgorithms: s.optional(s.array(s.lazy(() => phase1IntegrityAlgorithmsListValueSchema))),
    phase2IntegrityAlgorithms: s.optional(s.array(s.lazy(() => phase2IntegrityAlgorithmsListValueSchema))),
    phase1DhGroupNumbers: s.optional(s.array(s.lazy(() => phase1DhGroupNumbersListValueSchema))),
    phase2DhGroupNumbers: s.optional(s.array(s.lazy(() => phase2DhGroupNumbersListValueSchema))),
    ikeVersions: s.optional(s.array(s.lazy(() => ikeVersionsListValueSchema))),
    startupAction: s.optional(s.string()),
    logOptions: s.optional(s.lazy(() => vpnTunnelLogOptionsSchema)),
    enableTunnelLifecycleControl: s.optional(s.boolean()),
    _keysMap: {
      outsideIpAddress: "OutsideIpAddress",
      tunnelInsideCidr: "TunnelInsideCidr",
      tunnelInsideIpv6Cidr: "TunnelInsideIpv6Cidr",
      preSharedKey: "PreSharedKey",
      phase1LifetimeSeconds: "Phase1LifetimeSeconds",
      phase2LifetimeSeconds: "Phase2LifetimeSeconds",
      rekeyMarginTimeSeconds: "RekeyMarginTimeSeconds",
      rekeyFuzzPercentage: "RekeyFuzzPercentage",
      replayWindowSize: "ReplayWindowSize",
      dpdTimeoutSeconds: "DpdTimeoutSeconds",
      dpdTimeoutAction: "DpdTimeoutAction",
      phase1EncryptionAlgorithms: "Phase1EncryptionAlgorithms",
      phase2EncryptionAlgorithms: "Phase2EncryptionAlgorithms",
      phase1IntegrityAlgorithms: "Phase1IntegrityAlgorithms",
      phase2IntegrityAlgorithms: "Phase2IntegrityAlgorithms",
      phase1DhGroupNumbers: "Phase1DHGroupNumbers",
      phase2DhGroupNumbers: "Phase2DHGroupNumbers",
      ikeVersions: "IkeVersions",
      startupAction: "StartupAction",
      logOptions: "LogOptions",
      enableTunnelLifecycleControl: "EnableTunnelLifecycleControl",
    },
  },
  { additionalProperties: s.json() },
);
