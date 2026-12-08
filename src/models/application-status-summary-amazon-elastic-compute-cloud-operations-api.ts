import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusWithoutSuppressedSchema, type StatusWithoutSuppressed } from "./status-without-suppressed.js";

export type ApplicationStatusSummaryAmazonElasticComputeCloudOperationsApi = {
  /** The current status. */
  status?: StatusWithoutSuppressed;
  /** The date and time when the application status became impaired. */
  impairedSince?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const applicationStatusSummaryAmazonElasticComputeCloudOperationsApiSchema: Schema<ApplicationStatusSummaryAmazonElasticComputeCloudOperationsApi> =
  s.object<ApplicationStatusSummaryAmazonElasticComputeCloudOperationsApi>(
    {
      status: s.optional(s.lazy(() => statusWithoutSuppressedSchema)),
      impairedSince: s.optional(s.dateTime()),
      _keysMap: {
        status: "Status",
        impairedSince: "ImpairedSince",
      },
    },
    { additionalProperties: s.json() },
  );
