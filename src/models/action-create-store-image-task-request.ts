import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { s3ObjectTagSchema, type S3ObjectTag } from "./s3-object-tag.js";

export type ActionCreateStoreImageTaskRequest = {
  /** @default "CreateStoreImageTask" */
  action?: "CreateStoreImageTask";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the AMI. */
  imageId: string;
  /**
   * The name of the Amazon S3 bucket in which the AMI object will be stored. The bucket must be in
   * the Region in which the request is being made. The AMI object appears in the bucket only after
   * the upload task has completed.
   */
  bucket: string;
  /** The tags to apply to the AMI object that will be stored in the Amazon S3 bucket. */
  s3ObjectTags?: S3ObjectTag[];
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCreateStoreImageTaskRequestSchema: Schema<ActionCreateStoreImageTaskRequest> =
  s.object<ActionCreateStoreImageTaskRequest>(
    {
      action: s.defaulted(s.literal("CreateStoreImageTask"), "CreateStoreImageTask"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      imageId: s.string(),
      bucket: s.string(),
      s3ObjectTags: s.optional(s.array(s.lazy(() => s3ObjectTagSchema))),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        imageId: "ImageId",
        bucket: "Bucket",
        s3ObjectTags: "S3ObjectTags",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
