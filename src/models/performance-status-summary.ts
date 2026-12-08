import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAmazonElasticComputeCloudInstancesApiSchema,
  type StatusAmazonElasticComputeCloudInstancesApi,
} from "./status-amazon-elastic-compute-cloud-instances-api.js";

export type PerformanceStatusSummary = {
  /** The current status. */
  status?: StatusAmazonElasticComputeCloudInstancesApi;
  /** The date and time when the performance status became impaired. */
  impairedSince?: Date;
  /**
   * The recommended action to remediate the impaired instance, if one is available. This value is
   * returned only when the instance is impaired.
   */
  remediation?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const performanceStatusSummarySchema: Schema<PerformanceStatusSummary> =
  s.object<PerformanceStatusSummary>(
    {
      status: s.optional(s.lazy(() => statusAmazonElasticComputeCloudInstancesApiSchema)),
      impairedSince: s.optional(s.dateTime()),
      remediation: s.optional(s.string()),
      _keysMap: {
        status: "Status",
        impairedSince: "ImpairedSince",
        remediation: "Remediation",
      },
    },
    { additionalProperties: s.json() },
  );
