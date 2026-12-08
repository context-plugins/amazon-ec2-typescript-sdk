import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sseTypeSchema, type SseType } from "./sse-type.js";
import { stateSnapshotSchema, type StateSnapshot } from "./state-snapshot.js";
import { storageTierSchema, type StorageTier } from "./storage-tier.js";
import { tagSchema, type Tag } from "./tag.js";
import { transferTypeSchema, type TransferType } from "./transfer-type.js";

export type Snapshot = {
  /**
   * The Amazon Web Services owner alias, from an Amazon-maintained list (amazon). This is not the
   * user-configured Amazon Web Services account alias set using the IAM console.
   */
  ownerAlias?: string;
  /**
   * The ARN of the Outpost on which the snapshot is stored. For more information, see Amazon EBS
   * local snapshots on Outposts in the Amazon EBS User Guide.
   */
  outpostArn?: string;
  /** Any tags assigned to the snapshot. */
  tags?: Tag[];
  /**
   * The storage tier in which the snapshot is stored. standard indicates that the snapshot is
   * stored in the standard snapshot storage tier and that it is ready for use. archive indicates
   * that the snapshot is currently archived and that it must be restored before it can be used.
   */
  storageTier?: StorageTier;
  /**
   * Only for archived snapshots that are temporarily restored. Indicates the date and time when a
   * temporarily restored snapshot will be automatically re-archived.
   */
  restoreExpiryTime?: Date;
  /** Reserved for future use. */
  sseType?: SseType;
  /**
   * The Availability Zone or Local Zone of the snapshot. For example, us-west-1a (Availability
   * Zone) or us-west-2-lax-1a (Local Zone).
   */
  availabilityZone?: string;
  /**
   * Only for snapshot copies. Indicates whether the snapshot copy was created with a standard or
   * time-based snapshot copy operation. Time-based snapshot copy operations complete within the
   * completion duration specified in the request. Standard snapshot copy operations are completed
   * on a best-effort basis. standard - The snapshot copy was created with a standard snapshot copy
   * operation. time-based - The snapshot copy was created with a time-based snapshot copy
   * operation.
   */
  transferType?: TransferType;
  /**
   * Only for snapshot copies created with time-based snapshot copy operations. The completion
   * duration requested for the time-based snapshot copy operation.
   */
  completionDurationMinutes?: number;
  /** The time stamp when the snapshot was completed. */
  completionTime?: Date;
  /**
   * The full size of the snapshot, in bytes. This is not the incremental size of the snapshot. This
   * is the full snapshot size and represents the size of all the blocks that were written to the
   * source volume at the time the snapshot was created.
   */
  fullSnapshotSizeInBytes?: number;
  /** The ID of the snapshot. Each snapshot receives a unique identifier when it is created. */
  snapshotId?: string;
  /**
   * The ID of the volume that was used to create the snapshot. Snapshots created by a copy snapshot
   * operation have an arbitrary volume ID that you should not use for any purpose.
   */
  volumeId?: string;
  /** The snapshot state. */
  state?: StateSnapshot;
  /**
   * Encrypted Amazon EBS snapshots are copied asynchronously. If a snapshot copy operation fails
   * (for example, if the proper KMS permissions are not obtained) this field displays error state
   * details to help you diagnose why the error occurred. This parameter is only returned by
   * DescribeSnapshots.
   */
  stateMessage?: string;
  /** The time stamp when the snapshot was initiated. */
  startTime?: Date;
  /** The progress of the snapshot, as a percentage. */
  progress?: string;
  /** The ID of the Amazon Web Services account that owns the EBS snapshot. */
  ownerId?: string;
  /** The description for the snapshot. */
  description?: string;
  /** The size of the volume, in GiB. */
  volumeSize?: number;
  /** Indicates whether the snapshot is encrypted. */
  encrypted?: boolean;
  /**
   * The Amazon Resource Name (ARN) of the KMS key that was used to protect the volume encryption
   * key for the parent volume.
   */
  kmsKeyId?: string;
  /**
   * The data encryption key identifier for the snapshot. This value is a unique identifier that
   * corresponds to the data encryption key that was used to encrypt the original volume or snapshot
   * copy. Because data encryption keys are inherited by volumes created from snapshots, and vice
   * versa, if snapshots share the same data encryption key identifier, then they belong to the same
   * volume/snapshot lineage. This parameter is only returned by DescribeSnapshots.
   */
  dataEncryptionKeyId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const snapshotSchema: Schema<Snapshot> = s.object<Snapshot>(
  {
    ownerAlias: s.optional(s.string()),
    outpostArn: s.optional(s.string()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    storageTier: s.optional(s.lazy(() => storageTierSchema)),
    restoreExpiryTime: s.optional(s.dateTime()),
    sseType: s.optional(s.lazy(() => sseTypeSchema)),
    availabilityZone: s.optional(s.string()),
    transferType: s.optional(s.lazy(() => transferTypeSchema)),
    completionDurationMinutes: s.optional(s.int()),
    completionTime: s.optional(s.dateTime()),
    fullSnapshotSizeInBytes: s.optional(s.int()),
    snapshotId: s.optional(s.string()),
    volumeId: s.optional(s.string()),
    state: s.optional(s.lazy(() => stateSnapshotSchema)),
    stateMessage: s.optional(s.string()),
    startTime: s.optional(s.dateTime()),
    progress: s.optional(s.string()),
    ownerId: s.optional(s.string()),
    description: s.optional(s.string()),
    volumeSize: s.optional(s.int()),
    encrypted: s.optional(s.boolean()),
    kmsKeyId: s.optional(s.string()),
    dataEncryptionKeyId: s.optional(s.string()),
    _keysMap: {
      ownerAlias: "OwnerAlias",
      outpostArn: "OutpostArn",
      tags: "Tags",
      storageTier: "StorageTier",
      restoreExpiryTime: "RestoreExpiryTime",
      sseType: "SseType",
      availabilityZone: "AvailabilityZone",
      transferType: "TransferType",
      completionDurationMinutes: "CompletionDurationMinutes",
      completionTime: "CompletionTime",
      fullSnapshotSizeInBytes: "FullSnapshotSizeInBytes",
      snapshotId: "SnapshotId",
      volumeId: "VolumeId",
      state: "State",
      stateMessage: "StateMessage",
      startTime: "StartTime",
      progress: "Progress",
      ownerId: "OwnerId",
      description: "Description",
      volumeSize: "VolumeSize",
      encrypted: "Encrypted",
      kmsKeyId: "KmsKeyId",
      dataEncryptionKeyId: "DataEncryptionKeyId",
    },
  },
  { additionalProperties: s.json() },
);
