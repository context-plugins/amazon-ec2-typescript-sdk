import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeSummarySchema, type AttributeSummary } from "./attribute-summary.js";

export type GetDeclarativePoliciesReportSummaryResult = {
  /** The ID of the report. */
  reportId?: string;
  /** The name of the Amazon S3 bucket where the report is located. */
  s3Bucket?: string;
  /** The prefix for your S3 object. */
  s3Prefix?: string;
  /**
   * The root ID, organizational unit ID, or account ID. Format: For root: r-ab12 For OU:
   * ou-ab12-cdef1234 For account: 123456789012
   */
  targetId?: string;
  /** The time when the report generation started. */
  startTime?: Date;
  /** The time when the report generation ended. */
  endTime?: Date;
  /** The total number of accounts associated with the specified targetId. */
  numberOfAccounts?: number;
  /** The number of accounts where attributes could not be retrieved in any Region. */
  numberOfFailedAccounts?: number;
  /** The attributes described in the report. */
  attributeSummaries?: AttributeSummary[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getDeclarativePoliciesReportSummaryResultSchema: Schema<GetDeclarativePoliciesReportSummaryResult> =
  s.object<GetDeclarativePoliciesReportSummaryResult>(
    {
      reportId: s.optional(s.string()),
      s3Bucket: s.optional(s.string()),
      s3Prefix: s.optional(s.string()),
      targetId: s.optional(s.string()),
      startTime: s.optional(s.dateTime()),
      endTime: s.optional(s.dateTime()),
      numberOfAccounts: s.optional(s.int()),
      numberOfFailedAccounts: s.optional(s.int()),
      attributeSummaries: s.optional(s.array(s.lazy(() => attributeSummarySchema))),
      _keysMap: {
        reportId: "ReportId",
        s3Bucket: "S3Bucket",
        s3Prefix: "S3Prefix",
        targetId: "TargetId",
        startTime: "StartTime",
        endTime: "EndTime",
        numberOfAccounts: "NumberOfAccounts",
        numberOfFailedAccounts: "NumberOfFailedAccounts",
        attributeSummaries: "AttributeSummaries",
      },
    },
    { additionalProperties: s.json() },
  );
