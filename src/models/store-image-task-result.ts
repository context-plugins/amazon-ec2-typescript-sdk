import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StoreImageTaskResult = {
  /** The ID of the AMI that is being stored. */
  amiId?: string;
  /** The time the task started. */
  taskStartTime?: Date;
  /** The name of the Amazon S3 bucket that contains the stored AMI object. */
  bucket?: string;
  /** The name of the stored AMI object in the bucket. */
  s3ObjectKey?: string;
  /** The progress of the task as a percentage. */
  progressPercentage?: number;
  /** The state of the store task (InProgress, Completed, or Failed). */
  storeTaskState?: string;
  /**
   * If the tasks fails, the reason for the failure is returned. If the task succeeds, null is
   * returned.
   */
  storeTaskFailureReason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const storeImageTaskResultSchema: Schema<StoreImageTaskResult> = s.object<StoreImageTaskResult>(
  {
    amiId: s.optional(s.string()),
    taskStartTime: s.optional(s.dateTime()),
    bucket: s.optional(s.string()),
    s3ObjectKey: s.optional(s.string()),
    progressPercentage: s.optional(s.int()),
    storeTaskState: s.optional(s.string()),
    storeTaskFailureReason: s.optional(s.string()),
    _keysMap: {
      amiId: "AmiId",
      taskStartTime: "TaskStartTime",
      bucket: "Bucket",
      s3ObjectKey: "S3objectKey",
      progressPercentage: "ProgressPercentage",
      storeTaskState: "StoreTaskState",
      storeTaskFailureReason: "StoreTaskFailureReason",
    },
  },
  { additionalProperties: s.json() },
);
