import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteSnapshotRequest = {
  /** The ID of the EBS snapshot. */
  snapshotId: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteSnapshotRequestSchema: Schema<DeleteSnapshotRequest> = s.object<DeleteSnapshotRequest>(
  {
    snapshotId: s.string(),
    dryRun: s.optional(s.boolean()),
    _keysMap: {
      snapshotId: "SnapshotId",
      dryRun: "DryRun",
    },
  },
  { additionalProperties: s.json() },
);
