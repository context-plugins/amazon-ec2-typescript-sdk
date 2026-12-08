import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDeleteCapacityManagerDataExportRequest = {
  /** @default "DeleteCapacityManagerDataExport" */
  action?: "DeleteCapacityManagerDataExport";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The unique identifier of the data export configuration to delete. */
  capacityManagerDataExportId: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDeleteCapacityManagerDataExportRequestSchema: Schema<ActionDeleteCapacityManagerDataExportRequest> =
  s.object<ActionDeleteCapacityManagerDataExportRequest>(
    {
      action: s.defaulted(s.literal("DeleteCapacityManagerDataExport"), "DeleteCapacityManagerDataExport"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      capacityManagerDataExportId: s.string(),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        capacityManagerDataExportId: "CapacityManagerDataExportId",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
