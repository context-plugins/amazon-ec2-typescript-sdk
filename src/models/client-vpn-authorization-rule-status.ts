import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  codeAmazonElasticComputeCloudOperationsApiSchema,
  type CodeAmazonElasticComputeCloudOperationsApi,
} from "./code-amazon-elastic-compute-cloud-operations-api.js";

export type ClientVpnAuthorizationRuleStatus = {
  /** The state of the authorization rule. */
  code?: CodeAmazonElasticComputeCloudOperationsApi;
  /** A message about the status of the authorization rule, if applicable. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const clientVpnAuthorizationRuleStatusSchema: Schema<ClientVpnAuthorizationRuleStatus> =
  s.object<ClientVpnAuthorizationRuleStatus>(
    {
      code: s.optional(s.lazy(() => codeAmazonElasticComputeCloudOperationsApiSchema)),
      message: s.optional(s.string()),
      _keysMap: {
        code: "Code",
        message: "Message",
      },
    },
    { additionalProperties: s.json() },
  );
