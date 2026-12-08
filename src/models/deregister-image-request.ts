import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeregisterImageRequest = {
  /** The ID of the AMI. */
  imageId: string;
  /**
   * Specifies whether to delete the snapshots associated with the AMI during deregistration. If a
   * snapshot is associated with multiple AMIs, it is not deleted, regardless of this setting.
   * Default: The snapshots are not deleted.
   */
  deleteAssociatedSnapshots?: boolean;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deregisterImageRequestSchema: Schema<DeregisterImageRequest> = s.object<DeregisterImageRequest>(
  {
    imageId: s.string(),
    deleteAssociatedSnapshots: s.optional(s.boolean()),
    dryRun: s.optional(s.boolean()),
    _keysMap: {
      imageId: "ImageId",
      deleteAssociatedSnapshots: "DeleteAssociatedSnapshots",
      dryRun: "DryRun",
    },
  },
  { additionalProperties: s.json() },
);
