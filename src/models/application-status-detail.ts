import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { aggregationSchema, type Aggregation } from "./aggregation.js";
import { applicationStatusReasonSchema, type ApplicationStatusReason } from "./application-status-reason.js";
import {
  statusApplicationStatusDetailSchema,
  type StatusApplicationStatusDetail,
} from "./status-application-status-detail.js";

export type ApplicationStatusDetail = {
  /** The ID of the application status check. */
  applicationStatusCheckId?: string;
  /** The date and time when the check was last updated. */
  checkUpdateTime?: Date;
  /**
   * The aggregation setting for the application status check. When set to included, the result of
   * this check contributes to the instance-level application status. When set to excluded, the
   * check runs independently and does not affect the instance-level status.
   */
  aggregation?: Aggregation;
  /**
   * The status of the individual application status check. Possible values: passed – The check
   * reached its success threshold. failed – The check reached its failure threshold. initializing –
   * The check is initializing or has not reached a success or failure threshold. insufficient-data
   * – The check does not have enough data to determine a result. not-applicable – The check does
   * not apply to the instance. This value reflects the check result and is not affected by
   * aggregation or suppression.
   */
  status?: StatusApplicationStatusDetail;
  /** The date and time of the last status update for this check. */
  statusTimeStamp?: Date;
  /** The date and time when the current status started for this check. */
  statusSince?: Date;
  reason?: ApplicationStatusReason;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const applicationStatusDetailSchema: Schema<ApplicationStatusDetail> =
  s.object<ApplicationStatusDetail>(
    {
      applicationStatusCheckId: s.optional(s.string()),
      checkUpdateTime: s.optional(s.dateTime()),
      aggregation: s.optional(s.lazy(() => aggregationSchema)),
      status: s.optional(s.lazy(() => statusApplicationStatusDetailSchema)),
      statusTimeStamp: s.optional(s.dateTime()),
      statusSince: s.optional(s.dateTime()),
      reason: s.optional(s.lazy(() => applicationStatusReasonSchema)),
      _keysMap: {
        applicationStatusCheckId: "ApplicationStatusCheckId",
        checkUpdateTime: "CheckUpdateTime",
        aggregation: "Aggregation",
        status: "Status",
        statusTimeStamp: "StatusTimeStamp",
        statusSince: "StatusSince",
        reason: "Reason",
      },
    },
    { additionalProperties: s.json() },
  );
