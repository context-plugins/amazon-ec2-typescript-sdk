import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { instanceStatusDetailsSchema, type InstanceStatusDetails } from "./instance-status-details.js";
import {
  statusInstanceStatusSummarySchema,
  type StatusInstanceStatusSummary,
} from "./status-instance-status-summary.js";

export type InstanceStatusSummary = {
  /** The system instance health or application instance health. */
  details?: InstanceStatusDetails[];
  /** The status. */
  status?: StatusInstanceStatusSummary;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceStatusSummarySchema: Schema<InstanceStatusSummary> = s.object<InstanceStatusSummary>(
  {
    details: s.optional(s.array(s.lazy(() => instanceStatusDetailsSchema))),
    status: s.optional(s.lazy(() => statusInstanceStatusSummarySchema)),
    _keysMap: {
      details: "Details",
      status: "Status",
    },
  },
  { additionalProperties: s.json() },
);
