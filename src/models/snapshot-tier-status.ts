import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  lastTieringOperationStatusSchema,
  type LastTieringOperationStatus,
} from "./last-tiering-operation-status.js";
import {
  statusSnapshotTierStatusSchema,
  type StatusSnapshotTierStatus,
} from "./status-snapshot-tier-status.js";
import { storageTierSchema, type StorageTier } from "./storage-tier.js";
import { tagSchema, type Tag } from "./tag.js";

export type SnapshotTierStatus = {
  /** The ID of the snapshot. */
  snapshotId?: string;
  /** The ID of the volume from which the snapshot was created. */
  volumeId?: string;
  /** The state of the snapshot. */
  status?: StatusSnapshotTierStatus;
  /** The ID of the Amazon Web Services account that owns the snapshot. */
  ownerId?: string;
  /** The tags that are assigned to the snapshot. */
  tags?: Tag[];
  /**
   * The storage tier in which the snapshot is stored. standard indicates that the snapshot is
   * stored in the standard snapshot storage tier and that it is ready for use. archive indicates
   * that the snapshot is currently archived and that it must be restored before it can be used.
   */
  storageTier?: StorageTier;
  /** The date and time when the last archive or restore process was started. */
  lastTieringStartTime?: Date;
  /** The progress of the last archive or restore process, as a percentage. */
  lastTieringProgress?: number;
  /** The status of the last archive or restore process. */
  lastTieringOperationStatus?: LastTieringOperationStatus;
  /** A message describing the status of the last archive or restore process. */
  lastTieringOperationStatusDetail?: string;
  /** The date and time when the last archive process was completed. */
  archivalCompleteTime?: Date;
  /**
   * Only for archived snapshots that are temporarily restored. Indicates the date and time when a
   * temporarily restored snapshot will be automatically re-archived.
   */
  restoreExpiryTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const snapshotTierStatusSchema: Schema<SnapshotTierStatus> = s.object<SnapshotTierStatus>(
  {
    snapshotId: s.optional(s.string()),
    volumeId: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusSnapshotTierStatusSchema)),
    ownerId: s.optional(s.string()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    storageTier: s.optional(s.lazy(() => storageTierSchema)),
    lastTieringStartTime: s.optional(s.dateTime()),
    lastTieringProgress: s.optional(s.int()),
    lastTieringOperationStatus: s.optional(s.lazy(() => lastTieringOperationStatusSchema)),
    lastTieringOperationStatusDetail: s.optional(s.string()),
    archivalCompleteTime: s.optional(s.dateTime()),
    restoreExpiryTime: s.optional(s.dateTime()),
    _keysMap: {
      snapshotId: "SnapshotId",
      volumeId: "VolumeId",
      status: "Status",
      ownerId: "OwnerId",
      tags: "Tags",
      storageTier: "StorageTier",
      lastTieringStartTime: "LastTieringStartTime",
      lastTieringProgress: "LastTieringProgress",
      lastTieringOperationStatus: "LastTieringOperationStatus",
      lastTieringOperationStatusDetail: "LastTieringOperationStatusDetail",
      archivalCompleteTime: "ArchivalCompleteTime",
      restoreExpiryTime: "RestoreExpiryTime",
    },
  },
  { additionalProperties: s.json() },
);
