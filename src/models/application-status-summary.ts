import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAmazonElasticComputeCloudInstancesApiSchema,
  type StatusAmazonElasticComputeCloudInstancesApi,
} from "./status-amazon-elastic-compute-cloud-instances-api.js";

export type ApplicationStatusSummary = {
  /** The current status. */
  status?: StatusAmazonElasticComputeCloudInstancesApi;
  /** The date and time when the application status became impaired. */
  impairedSince?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const applicationStatusSummarySchema: Schema<ApplicationStatusSummary> =
  s.object<ApplicationStatusSummary>(
    {
      status: s.optional(s.lazy(() => statusAmazonElasticComputeCloudInstancesApiSchema)),
      impairedSince: s.optional(s.dateTime()),
      _keysMap: {
        status: "Status",
        impairedSince: "ImpairedSince",
      },
    },
    { additionalProperties: s.json() },
  );
