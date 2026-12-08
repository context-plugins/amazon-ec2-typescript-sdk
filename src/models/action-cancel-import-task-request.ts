import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionCancelImportTaskRequest = {
  /** @default "CancelImportTask" */
  action?: "CancelImportTask";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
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

export const actionCancelImportTaskRequestSchema: Schema<ActionCancelImportTaskRequest> =
  s.object<ActionCancelImportTaskRequest>(
    {
      action: s.defaulted(s.literal("CancelImportTask"), "CancelImportTask"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      cancelReason: s.optional(s.string()),
      dryRun: s.optional(s.boolean()),
      importTaskId: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        cancelReason: "CancelReason",
        dryRun: "DryRun",
        importTaskId: "ImportTaskId",
      },
    },
    { additionalProperties: s.json() },
  );
