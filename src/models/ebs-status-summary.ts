import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ebsStatusDetailsSchema, type EbsStatusDetails } from "./ebs-status-details.js";
import {
  statusAmazonElasticComputeCloudInstancesApiSchema,
  type StatusAmazonElasticComputeCloudInstancesApi,
} from "./status-amazon-elastic-compute-cloud-instances-api.js";

export type EbsStatusSummary = {
  /** Details about the attached EBS status check for an instance. */
  details?: EbsStatusDetails[];
  /** The current status. */
  status?: StatusAmazonElasticComputeCloudInstancesApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ebsStatusSummarySchema: Schema<EbsStatusSummary> = s.object<EbsStatusSummary>(
  {
    details: s.optional(s.array(s.lazy(() => ebsStatusDetailsSchema))),
    status: s.optional(s.lazy(() => statusAmazonElasticComputeCloudInstancesApiSchema)),
    _keysMap: {
      details: "Details",
      status: "Status",
    },
  },
  { additionalProperties: s.json() },
);
