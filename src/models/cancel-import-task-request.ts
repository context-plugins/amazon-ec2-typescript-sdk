import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CancelImportTaskRequest = {
  /** The reason for canceling the task. */
  cancelReason?: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The ID of the import image or import snapshot task to be canceled. */
  importTaskId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cancelImportTaskRequestSchema: Schema<CancelImportTaskRequest> =
  s.object<CancelImportTaskRequest>(
    {
      cancelReason: s.optional(s.string()),
      dryRun: s.optional(s.boolean()),
      importTaskId: s.optional(s.string()),
      _keysMap: {
        cancelReason: "CancelReason",
        dryRun: "DryRun",
        importTaskId: "ImportTaskId",
      },
    },
    { additionalProperties: s.json() },
  );
