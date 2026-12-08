import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { lockStateSchema, type LockState } from "./lock-state.js";

export type LockedSnapshotsInfo = {
  /** The account ID of the Amazon Web Services account that owns the snapshot. */
  ownerId?: string;
  /** The ID of the snapshot. */
  snapshotId?: string;
  /**
   * The state of the snapshot lock. Valid states include: compliance-cooloff - The snapshot has
   * been locked in compliance mode but it is still within the cooling-off period. The snapshot
   * can't be deleted, but it can be unlocked and the lock settings can be modified by users with
   * appropriate permissions. governance - The snapshot is locked in governance mode. The snapshot
   * can't be deleted, but it can be unlocked and the lock settings can be modified by users with
   * appropriate permissions. compliance - The snapshot is locked in compliance mode and the
   * cooling-off period has expired. The snapshot can'
   */
  lockState?: LockState;
  /** The period of time for which the snapshot is locked, in days. */
  lockDuration?: number;
  /** The compliance mode cooling-off period, in hours. */
  coolOffPeriod?: number;
  /**
   * The date and time at which the compliance mode cooling-off period expires, in the UTC time zone
   * (YYYY-MM-DDThh:mm:ss.sssZ).
   */
  coolOffPeriodExpiresOn?: Date;
  /**
   * The date and time at which the snapshot was locked, in the UTC time zone
   * (YYYY-MM-DDThh:mm:ss.sssZ).
   */
  lockCreatedOn?: Date;
  /**
   * The date and time at which the lock duration started, in the UTC time zone
   * (YYYY-MM-DDThh:mm:ss.sssZ). If you lock a snapshot that is in the pending state, the lock
   * duration starts only once the snapshot enters the completed state.
   */
  lockDurationStartTime?: Date;
  /**
   * The date and time at which the lock will expire, in the UTC time zone
   * (YYYY-MM-DDThh:mm:ss.sssZ).
   */
  lockExpiresOn?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lockedSnapshotsInfoSchema: Schema<LockedSnapshotsInfo> = s.object<LockedSnapshotsInfo>(
  {
    ownerId: s.optional(s.string()),
    snapshotId: s.optional(s.string()),
    lockState: s.optional(s.lazy(() => lockStateSchema)),
    lockDuration: s.optional(s.int()),
    coolOffPeriod: s.optional(s.int()),
    coolOffPeriodExpiresOn: s.optional(s.dateTime()),
    lockCreatedOn: s.optional(s.dateTime()),
    lockDurationStartTime: s.optional(s.dateTime()),
    lockExpiresOn: s.optional(s.dateTime()),
    _keysMap: {
      ownerId: "OwnerId",
      snapshotId: "SnapshotId",
      lockState: "LockState",
      lockDuration: "LockDuration",
      coolOffPeriod: "CoolOffPeriod",
      coolOffPeriodExpiresOn: "CoolOffPeriodExpiresOn",
      lockCreatedOn: "LockCreatedOn",
      lockDurationStartTime: "LockDurationStartTime",
      lockExpiresOn: "LockExpiresOn",
    },
  },
  { additionalProperties: s.json() },
);
