import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  codeAmazonElasticComputeCloudLaunchTemplateVersionApiSchema,
  type CodeAmazonElasticComputeCloudLaunchTemplateVersionApi,
} from "./code-amazon-elastic-compute-cloud-launch-template-version-api.js";

export type ResponseErrorModel = {
  /** The error code. */
  code?: CodeAmazonElasticComputeCloudLaunchTemplateVersionApi;
  /** The error message, if applicable. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const responseErrorModelSchema: Schema<ResponseErrorModel> = s.object<ResponseErrorModel>(
  {
    code: s.optional(s.lazy(() => codeAmazonElasticComputeCloudLaunchTemplateVersionApiSchema)),
    message: s.optional(s.string()),
    _keysMap: {
      code: "Code",
      message: "Message",
    },
  },
  { additionalProperties: s.json() },
);
