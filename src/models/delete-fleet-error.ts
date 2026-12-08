import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  codeAmazonElasticComputeCloudFleetApiSchema,
  type CodeAmazonElasticComputeCloudFleetApi,
} from "./code-amazon-elastic-compute-cloud-fleet-api.js";

export type DeleteFleetError = {
  /** The error code. */
  code?: CodeAmazonElasticComputeCloudFleetApi;
  /** The description for the error code. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteFleetErrorSchema: Schema<DeleteFleetError> = s.object<DeleteFleetError>(
  {
    code: s.optional(s.lazy(() => codeAmazonElasticComputeCloudFleetApiSchema)),
    message: s.optional(s.string()),
    _keysMap: {
      code: "Code",
      message: "Message",
    },
  },
  { additionalProperties: s.json() },
);
