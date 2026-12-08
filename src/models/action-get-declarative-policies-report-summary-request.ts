import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionGetDeclarativePoliciesReportSummaryRequest = {
  /** @default "GetDeclarativePoliciesReportSummary" */
  action?: "GetDeclarativePoliciesReportSummary";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The ID of the report. */
  reportId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionGetDeclarativePoliciesReportSummaryRequestSchema: Schema<ActionGetDeclarativePoliciesReportSummaryRequest> =
  s.object<ActionGetDeclarativePoliciesReportSummaryRequest>(
    {
      action: s.defaulted(
        s.literal("GetDeclarativePoliciesReportSummary"),
        "GetDeclarativePoliciesReportSummary",
      ),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      reportId: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        reportId: "ReportId",
      },
    },
    { additionalProperties: s.json() },
  );
