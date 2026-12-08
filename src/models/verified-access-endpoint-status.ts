import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  codeAmazonElasticComputeCloudVerifiedAccessEndpointApiSchema,
  type CodeAmazonElasticComputeCloudVerifiedAccessEndpointApi,
} from "./code-amazon-elastic-compute-cloud-verified-access-endpoint-api.js";

export type VerifiedAccessEndpointStatus = {
  /** The status code of the Verified Access endpoint. */
  code?: CodeAmazonElasticComputeCloudVerifiedAccessEndpointApi;
  /** The status message of the Verified Access endpoint. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const verifiedAccessEndpointStatusSchema: Schema<VerifiedAccessEndpointStatus> =
  s.object<VerifiedAccessEndpointStatus>(
    {
      code: s.optional(s.lazy(() => codeAmazonElasticComputeCloudVerifiedAccessEndpointApiSchema)),
      message: s.optional(s.string()),
      _keysMap: {
        code: "Code",
        message: "Message",
      },
    },
    { additionalProperties: s.json() },
  );
