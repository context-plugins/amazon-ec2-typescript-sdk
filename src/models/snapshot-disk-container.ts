import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { userBucketSchema, type UserBucket } from "./user-bucket.js";

export type SnapshotDiskContainer = {
  /** The description of the disk image being imported. */
  description?: string;
  /** The format of the disk image being imported. Valid values: VHD | VMDK | RAW */
  format?: string;
  /**
   * The URL to the Amazon S3-based disk image being imported. It can either be a https URL
   * (https://..) or an Amazon S3 URL (s3://..).
   */
  url?: string;
  userBucket?: UserBucket;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const snapshotDiskContainerSchema: Schema<SnapshotDiskContainer> = s.object<SnapshotDiskContainer>(
  {
    description: s.optional(s.string()),
    format: s.optional(s.string()),
    url: s.optional(s.string()),
    userBucket: s.optional(s.lazy(() => userBucketSchema)),
    _keysMap: {
      description: "Description",
      format: "Format",
      url: "Url",
      userBucket: "UserBucket",
    },
  },
  { additionalProperties: s.json() },
);
