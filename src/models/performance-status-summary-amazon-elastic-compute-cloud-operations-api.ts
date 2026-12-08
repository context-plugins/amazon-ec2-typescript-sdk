import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusWithoutSuppressedSchema, type StatusWithoutSuppressed } from "./status-without-suppressed.js";

export type PerformanceStatusSummaryAmazonElasticComputeCloudOperationsApi = {
  /** The current status. */
  status?: StatusWithoutSuppressed;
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

export const performanceStatusSummaryAmazonElasticComputeCloudOperationsApiSchema: Schema<PerformanceStatusSummaryAmazonElasticComputeCloudOperationsApi> =
  s.object<PerformanceStatusSummaryAmazonElasticComputeCloudOperationsApi>(
    {
      status: s.optional(s.lazy(() => statusWithoutSuppressedSchema)),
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
