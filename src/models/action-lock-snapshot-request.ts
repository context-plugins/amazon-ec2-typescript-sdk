import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { lockModeSchema, type LockMode } from "./lock-mode.js";

export type ActionLockSnapshotRequest = {
  /** @default "LockSnapshot" */
  action?: "LockSnapshot";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the snapshot to lock. */
  snapshotId: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /**
   * The mode in which to lock the snapshot. Specify one of the following: governance - Locks the
   * snapshot in governance mode. Snapshots locked in governance mode can't be deleted until one of
   * the following conditions are met: The lock duration expires. The snapshot is unlocked by a user
   * with the appropriate permissions. Users with the appropriate IAM permissions can unlock the
   * snapshot, increase or decrease the lock duration, and change the lock mode to compliance at any
   * time. If you lock a snapshot in governance mode, omit CoolOffPeriod. compliance - Locks the
   * snapshot in compliance mode. Snapsho
   */
  lockMode: LockMode;
  /**
   * The cooling-off period during which you can unlock the snapshot or modify the lock settings
   * after locking the snapshot in compliance mode, in hours. After the cooling-off period expires,
   * you can't unlock or delete the snapshot, decrease the lock duration, or change the lock mode.
   * You can increase the lock duration after the cooling-off period expires. The cooling-off period
   * is optional when locking a snapshot in compliance mode. If you are locking the snapshot in
   * governance mode, omit this parameter. To lock the snapshot in compliance mode immediately
   * without a cooling-off period, omit this pa
   */
  coolOffPeriod?: number;
  /**
   * The period of time for which to lock the snapshot, in days. The snapshot lock will
   * automatically expire after this period lapses. You must specify either this parameter or
   * ExpirationDate, but not both. Allowed values: Min: 1, max 36500
   */
  lockDuration?: number;
  /**
   * The date and time at which the snapshot lock is to automatically expire, in the UTC time zone
   * (YYYY-MM-DDThh:mm:ss.sssZ). You must specify either this parameter or LockDuration, but not
   * both.
   */
  expirationDate?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionLockSnapshotRequestSchema: Schema<ActionLockSnapshotRequest> =
  s.object<ActionLockSnapshotRequest>(
    {
      action: s.defaulted(s.literal("LockSnapshot"), "LockSnapshot"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      snapshotId: s.string(),
      dryRun: s.optional(s.boolean()),
      lockMode: lockModeSchema,
      coolOffPeriod: s.optional(s.int()),
      lockDuration: s.optional(s.int()),
      expirationDate: s.optional(s.dateTime()),
      _keysMap: {
        action: "Action",
        version: "Version",
        snapshotId: "SnapshotId",
        dryRun: "DryRun",
        lockMode: "LockMode",
        coolOffPeriod: "CoolOffPeriod",
        lockDuration: "LockDuration",
        expirationDate: "ExpirationDate",
      },
    },
    { additionalProperties: s.json() },
  );
