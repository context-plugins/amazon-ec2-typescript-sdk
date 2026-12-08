import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The state of the snapshot lock. Valid states include: compliance-cooloff - The snapshot has been
 * locked in compliance mode but it is still within the cooling-off period. The snapshot can't be
 * deleted, but it can be unlocked and the lock settings can be modified by users with appropriate
 * permissions. governance - The snapshot is locked in governance mode. The snapshot can't be
 * deleted, but it can be unlocked and the lock settings can be modified by users with appropriate
 * permissions. compliance - The snapshot is locked in compliance mode and the cooling-off period
 * has expired. The snapshot can'
 */
export const LockState = {
  Compliance: "compliance",
  Governance: "governance",
  ComplianceCooloff: "compliance-cooloff",
  Expired: "expired",
} as const;
export type LockState = (typeof LockState)[keyof typeof LockState] | (string & {});

export const lockStateSchema: EnumSchema<LockState> = s.enumOf<LockState>(LockState);
