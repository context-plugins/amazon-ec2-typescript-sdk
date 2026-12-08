import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  codeAmazonElasticComputeCloudSpotFleetRequestApiSchema,
  type CodeAmazonElasticComputeCloudSpotFleetRequestApi,
} from "./code-amazon-elastic-compute-cloud-spot-fleet-request-api.js";

export type CancelSpotFleetRequestsError = {
  /** The error code. */
  code?: CodeAmazonElasticComputeCloudSpotFleetRequestApi;
  /** The description for the error code. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cancelSpotFleetRequestsErrorSchema: Schema<CancelSpotFleetRequestsError> =
  s.object<CancelSpotFleetRequestsError>(
    {
      code: s.optional(s.lazy(() => codeAmazonElasticComputeCloudSpotFleetRequestApiSchema)),
      message: s.optional(s.string()),
      _keysMap: {
        code: "Code",
        message: "Message",
      },
    },
    { additionalProperties: s.json() },
  );
