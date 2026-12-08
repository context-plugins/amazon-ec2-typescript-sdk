import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAmazonElasticComputeCloudDeclarativePoliciesReportApiSchema,
  type StatusAmazonElasticComputeCloudDeclarativePoliciesReportApi,
} from "./status-amazon-elastic-compute-cloud-declarative-policies-report-api.js";
import { tagSchema, type Tag } from "./tag.js";

export type DeclarativePoliciesReport = {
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
  /** The current status of the report. */
  status?: StatusAmazonElasticComputeCloudDeclarativePoliciesReportApi;
  /** Any tags assigned to the report. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const declarativePoliciesReportSchema: Schema<DeclarativePoliciesReport> =
  s.object<DeclarativePoliciesReport>(
    {
      reportId: s.optional(s.string()),
      s3Bucket: s.optional(s.string()),
      s3Prefix: s.optional(s.string()),
      targetId: s.optional(s.string()),
      startTime: s.optional(s.dateTime()),
      endTime: s.optional(s.dateTime()),
      status: s.optional(s.lazy(() => statusAmazonElasticComputeCloudDeclarativePoliciesReportApiSchema)),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      _keysMap: {
        reportId: "ReportId",
        s3Bucket: "S3Bucket",
        s3Prefix: "S3Prefix",
        targetId: "TargetId",
        startTime: "StartTime",
        endTime: "EndTime",
        status: "Status",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
