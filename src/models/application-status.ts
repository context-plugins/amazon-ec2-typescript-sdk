import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { applicationStatusDetailSchema, type ApplicationStatusDetail } from "./application-status-detail.js";
import {
  statusAmazonElasticComputeCloudOperationsApiSchema,
  type StatusAmazonElasticComputeCloudOperationsApi,
} from "./status-amazon-elastic-compute-cloud-operations-api.js";

export type ApplicationStatus = {
  /**
   * The current instance-level application status. This status is derived from application status
   * checks with Aggregation set to included. Possible values: ok – All included checks passed.
   * impaired – At least one included check failed. initializing – At least one included check is
   * initializing, and no included check is impaired. insufficient-data – At least one included
   * check has insufficient data, and no included check is impaired or initializing. not-applicable
   * – No checks with Aggregation set to included apply to the instance. suppressed – Application
   * status reporting is suppressed for the inst
   */
  status?: StatusAmazonElasticComputeCloudOperationsApi;
  /** The date and time of the last status update. */
  statusTimeStamp?: Date;
  /** The date and time when the current status started. */
  statusSince?: Date;
  /** The date and time when application status reporting resumes after suppression. */
  resumeAt?: Date;
  /** Details about the application status checks for the instance. */
  details?: ApplicationStatusDetail[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const applicationStatusSchema: Schema<ApplicationStatus> = s.object<ApplicationStatus>(
  {
    status: s.optional(s.lazy(() => statusAmazonElasticComputeCloudOperationsApiSchema)),
    statusTimeStamp: s.optional(s.dateTime()),
    statusSince: s.optional(s.dateTime()),
    resumeAt: s.optional(s.dateTime()),
    details: s.optional(s.array(s.lazy(() => applicationStatusDetailSchema))),
    _keysMap: {
      status: "Status",
      statusTimeStamp: "StatusTimeStamp",
      statusSince: "StatusSince",
      resumeAt: "ResumeAt",
      details: "Details",
    },
  },
  { additionalProperties: s.json() },
);
