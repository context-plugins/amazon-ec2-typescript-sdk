import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDeleteImageUsageReportRequest = {
  /** @default "DeleteImageUsageReport" */
  action?: "DeleteImageUsageReport";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the report to delete. */
  reportId: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDeleteImageUsageReportRequestSchema: Schema<ActionDeleteImageUsageReportRequest> =
  s.object<ActionDeleteImageUsageReportRequest>(
    {
      action: s.defaulted(s.literal("DeleteImageUsageReport"), "DeleteImageUsageReport"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      reportId: s.string(),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        reportId: "ReportId",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
