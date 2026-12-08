import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StartDeclarativePoliciesReportResult = {
  /** The ID of the report. */
  reportId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startDeclarativePoliciesReportResultSchema: Schema<StartDeclarativePoliciesReportResult> =
  s.object<StartDeclarativePoliciesReportResult>(
    {
      reportId: s.optional(s.string()),
      _keysMap: {
        reportId: "ReportId",
      },
    },
    { additionalProperties: s.json() },
  );
