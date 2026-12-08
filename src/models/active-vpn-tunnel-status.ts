import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { provisioningStatusSchema, type ProvisioningStatus } from "./provisioning-status.js";

export type ActiveVpnTunnelStatus = {
  /** The encryption algorithm negotiated in Phase 1 IKE negotiations. */
  phase1EncryptionAlgorithm?: string;
  /** The encryption algorithm negotiated in Phase 2 IKE negotiations. */
  phase2EncryptionAlgorithm?: string;
  /** The integrity algorithm negotiated in Phase 1 IKE negotiations. */
  phase1IntegrityAlgorithm?: string;
  /** The integrity algorithm negotiated in Phase 2 IKE negotiations. */
  phase2IntegrityAlgorithm?: string;
  /** The Diffie-Hellman group number being used in Phase 1 IKE negotiations. */
  phase1DhGroup?: number;
  /** The Diffie-Hellman group number being used in Phase 2 IKE negotiations. */
  phase2DhGroup?: number;
  /** The version of the Internet Key Exchange (IKE) protocol being used. */
  ikeVersion?: string;
  /** The current provisioning status of the VPN tunnel. */
  provisioningStatus?: ProvisioningStatus;
  /** The reason for the current provisioning status. */
  provisioningStatusReason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const activeVpnTunnelStatusSchema: Schema<ActiveVpnTunnelStatus> = s.object<ActiveVpnTunnelStatus>(
  {
    phase1EncryptionAlgorithm: s.optional(s.string()),
    phase2EncryptionAlgorithm: s.optional(s.string()),
    phase1IntegrityAlgorithm: s.optional(s.string()),
    phase2IntegrityAlgorithm: s.optional(s.string()),
    phase1DhGroup: s.optional(s.int()),
    phase2DhGroup: s.optional(s.int()),
    ikeVersion: s.optional(s.string()),
    provisioningStatus: s.optional(s.lazy(() => provisioningStatusSchema)),
    provisioningStatusReason: s.optional(s.string()),
    _keysMap: {
      phase1EncryptionAlgorithm: "Phase1EncryptionAlgorithm",
      phase2EncryptionAlgorithm: "Phase2EncryptionAlgorithm",
      phase1IntegrityAlgorithm: "Phase1IntegrityAlgorithm",
      phase2IntegrityAlgorithm: "Phase2IntegrityAlgorithm",
      phase1DhGroup: "Phase1DHGroup",
      phase2DhGroup: "Phase2DHGroup",
      ikeVersion: "IkeVersion",
      provisioningStatus: "ProvisioningStatus",
      provisioningStatusReason: "ProvisioningStatusReason",
    },
  },
  { additionalProperties: s.json() },
);
