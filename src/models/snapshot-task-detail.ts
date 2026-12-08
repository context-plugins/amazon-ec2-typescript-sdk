import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { userBucketDetailsSchema, type UserBucketDetails } from "./user-bucket-details.js";

export type SnapshotTaskDetail = {
  /** The description of the disk image being imported. */
  description?: string;
  /** The size of the disk in the snapshot, in GiB. */
  diskImageSize?: number;
  /** Indicates whether the snapshot is encrypted. */
  encrypted?: boolean;
  /** The format of the disk image from which the snapshot is created. */
  format?: string;
  /** The identifier for the KMS key that was used to create the encrypted snapshot. */
  kmsKeyId?: string;
  /** The percentage of completion for the import snapshot task. */
  progress?: string;
  /** The snapshot ID of the disk being imported. */
  snapshotId?: string;
  /** A brief status for the import snapshot task. */
  status?: string;
  /** A detailed status message for the import snapshot task. */
  statusMessage?: string;
  /** The URL of the disk image from which the snapshot is created. */
  url?: string;
  userBucket?: UserBucketDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const snapshotTaskDetailSchema: Schema<SnapshotTaskDetail> = s.object<SnapshotTaskDetail>(
  {
    description: s.optional(s.string()),
    diskImageSize: s.optional(s.float64()),
    encrypted: s.optional(s.boolean()),
    format: s.optional(s.string()),
    kmsKeyId: s.optional(s.string()),
    progress: s.optional(s.string()),
    snapshotId: s.optional(s.string()),
    status: s.optional(s.string()),
    statusMessage: s.optional(s.string()),
    url: s.optional(s.string()),
    userBucket: s.optional(s.lazy(() => userBucketDetailsSchema)),
    _keysMap: {
      description: "Description",
      diskImageSize: "DiskImageSize",
      encrypted: "Encrypted",
      format: "Format",
      kmsKeyId: "KmsKeyId",
      progress: "Progress",
      snapshotId: "SnapshotId",
      status: "Status",
      statusMessage: "StatusMessage",
      url: "Url",
      userBucket: "UserBucket",
    },
  },
  { additionalProperties: s.json() },
);
