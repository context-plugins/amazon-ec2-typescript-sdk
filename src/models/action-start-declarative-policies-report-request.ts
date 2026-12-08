import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSpecificationSchema, type TagSpecification } from "./tag-specification.js";

export type ActionStartDeclarativePoliciesReportRequest = {
  /** @default "StartDeclarativePoliciesReport" */
  action?: "StartDeclarativePoliciesReport";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /**
   * The name of the S3 bucket where the report will be saved. The bucket must be in the same Region
   * where the report generation request is made.
   */
  s3Bucket: string;
  /** The prefix for your S3 object. */
  s3Prefix?: string;
  /**
   * The root ID, organizational unit ID, or account ID. Format: For root: r-ab12 For OU:
   * ou-ab12-cdef1234 For account: 123456789012
   */
  targetId: string;
  /** The tags to apply. */
  tagSpecifications?: TagSpecification[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionStartDeclarativePoliciesReportRequestSchema: Schema<ActionStartDeclarativePoliciesReportRequest> =
  s.object<ActionStartDeclarativePoliciesReportRequest>(
    {
      action: s.defaulted(s.literal("StartDeclarativePoliciesReport"), "StartDeclarativePoliciesReport"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      s3Bucket: s.string(),
      s3Prefix: s.optional(s.string()),
      targetId: s.string(),
      tagSpecifications: s.optional(s.array(s.lazy(() => tagSpecificationSchema))),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        s3Bucket: "S3Bucket",
        s3Prefix: "S3Prefix",
        targetId: "TargetId",
        tagSpecifications: "TagSpecifications",
      },
    },
    { additionalProperties: s.json() },
  );
