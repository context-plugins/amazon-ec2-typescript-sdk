import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSpecificationSchema, type TagSpecification } from "./tag-specification.js";

export type ActionCreateRestoreImageTaskRequest = {
  /** @default "CreateRestoreImageTask" */
  action?: "CreateRestoreImageTask";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The name of the Amazon S3 bucket that contains the stored AMI object. */
  bucket: string;
  /** The name of the stored AMI object in the bucket. */
  objectKey: string;
  /**
   * The name for the restored AMI. The name must be unique for AMIs in the Region for this account.
   * If you do not provide a name, the new AMI gets the same name as the original AMI.
   */
  name?: string;
  /**
   * The tags to apply to the AMI and snapshots on restoration. You can tag the AMI, the snapshots,
   * or both. To tag the AMI, the value for ResourceType must be image. To tag the snapshots, the
   * value for ResourceType must be snapshot. The same tag is applied to all of the snapshots that
   * are created.
   */
  tagSpecifications?: TagSpecification[];
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCreateRestoreImageTaskRequestSchema: Schema<ActionCreateRestoreImageTaskRequest> =
  s.object<ActionCreateRestoreImageTaskRequest>(
    {
      action: s.defaulted(s.literal("CreateRestoreImageTask"), "CreateRestoreImageTask"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      bucket: s.string(),
      objectKey: s.string(),
      name: s.optional(s.string()),
      tagSpecifications: s.optional(s.array(s.lazy(() => tagSpecificationSchema))),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        bucket: "Bucket",
        objectKey: "ObjectKey",
        name: "Name",
        tagSpecifications: "TagSpecifications",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
