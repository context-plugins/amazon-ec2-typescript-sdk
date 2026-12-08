import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { userBucketDetailsSchema, type UserBucketDetails } from "./user-bucket-details.js";

export type SnapshotDetail = {
  /** A description for the snapshot. */
  description?: string;
  /** The block device mapping for the snapshot. */
  deviceName?: string;
  /** The size of the disk in the snapshot, in GiB. */
  diskImageSize?: number;
  /** The format of the disk image from which the snapshot is created. */
  format?: string;
  /** The percentage of progress for the task. */
  progress?: string;
  /** The snapshot ID of the disk being imported. */
  snapshotId?: string;
  /** A brief status of the snapshot creation. */
  status?: string;
  /** A detailed status message for the snapshot creation. */
  statusMessage?: string;
  /** The URL used to access the disk image. */
  url?: string;
  userBucket?: UserBucketDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const snapshotDetailSchema: Schema<SnapshotDetail> = s.object<SnapshotDetail>(
  {
    description: s.optional(s.string()),
    deviceName: s.optional(s.string()),
    diskImageSize: s.optional(s.float64()),
    format: s.optional(s.string()),
    progress: s.optional(s.string()),
    snapshotId: s.optional(s.string()),
    status: s.optional(s.string()),
    statusMessage: s.optional(s.string()),
    url: s.optional(s.string()),
    userBucket: s.optional(s.lazy(() => userBucketDetailsSchema)),
    _keysMap: {
      description: "Description",
      deviceName: "DeviceName",
      diskImageSize: "DiskImageSize",
      format: "Format",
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
