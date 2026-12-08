import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { userBucketSchema, type UserBucket } from "./user-bucket.js";

export type ImageDiskContainer = {
  /** The description of the disk image. */
  description?: string;
  /** The block device mapping for the disk. */
  deviceName?: string;
  /** The format of the disk image being imported. Valid values: OVA | VHD | VHDX | VMDK | RAW */
  format?: string;
  /** The ID of the EBS snapshot to be used for importing the snapshot. */
  snapshotId?: string;
  /**
   * The URL to the Amazon S3-based disk image being imported. The URL can either be a https URL
   * (https://..) or an Amazon S3 URL (s3://..)
   */
  url?: string;
  userBucket?: UserBucket;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const imageDiskContainerSchema: Schema<ImageDiskContainer> = s.object<ImageDiskContainer>(
  {
    description: s.optional(s.string()),
    deviceName: s.optional(s.string()),
    format: s.optional(s.string()),
    snapshotId: s.optional(s.string()),
    url: s.optional(s.string()),
    userBucket: s.optional(s.lazy(() => userBucketSchema)),
    _keysMap: {
      description: "Description",
      deviceName: "DeviceName",
      format: "Format",
      snapshotId: "SnapshotId",
      url: "Url",
      userBucket: "UserBucket",
    },
  },
  { additionalProperties: s.json() },
);
