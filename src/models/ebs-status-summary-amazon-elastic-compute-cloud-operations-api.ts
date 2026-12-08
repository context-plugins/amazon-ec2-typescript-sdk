import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ebsStatusDetailsSchema, type EbsStatusDetails } from "./ebs-status-details.js";
import { statusWithoutSuppressedSchema, type StatusWithoutSuppressed } from "./status-without-suppressed.js";

export type EbsStatusSummaryAmazonElasticComputeCloudOperationsApi = {
  /** Details about the attached EBS status check for an instance. */
  details?: EbsStatusDetails[];
  /** The current status. */
  status?: StatusWithoutSuppressed;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ebsStatusSummaryAmazonElasticComputeCloudOperationsApiSchema: Schema<EbsStatusSummaryAmazonElasticComputeCloudOperationsApi> =
  s.object<EbsStatusSummaryAmazonElasticComputeCloudOperationsApi>(
    {
      details: s.optional(s.array(s.lazy(() => ebsStatusDetailsSchema))),
      status: s.optional(s.lazy(() => statusWithoutSuppressedSchema)),
      _keysMap: {
        details: "Details",
        status: "Status",
      },
    },
    { additionalProperties: s.json() },
  );
