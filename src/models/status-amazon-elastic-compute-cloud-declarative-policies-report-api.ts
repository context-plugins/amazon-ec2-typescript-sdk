import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the report. */
export const StatusAmazonElasticComputeCloudDeclarativePoliciesReportApi = {
  Running: "running",
  Cancelled: "cancelled",
  Complete: "complete",
  Error: "error",
} as const;
export type StatusAmazonElasticComputeCloudDeclarativePoliciesReportApi =
  | (typeof StatusAmazonElasticComputeCloudDeclarativePoliciesReportApi)[keyof typeof StatusAmazonElasticComputeCloudDeclarativePoliciesReportApi]
  | (string & {});

export const statusAmazonElasticComputeCloudDeclarativePoliciesReportApiSchema: EnumSchema<StatusAmazonElasticComputeCloudDeclarativePoliciesReportApi> =
  s.enumOf<StatusAmazonElasticComputeCloudDeclarativePoliciesReportApi>(
    StatusAmazonElasticComputeCloudDeclarativePoliciesReportApi,
  );
