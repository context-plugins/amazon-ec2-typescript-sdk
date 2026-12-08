import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the authorization rule. */
export const CodeAmazonElasticComputeCloudOperationsApi = {
  Authorizing: "authorizing",
  Active: "active",
  Failed: "failed",
  Revoking: "revoking",
} as const;
export type CodeAmazonElasticComputeCloudOperationsApi =
  | (typeof CodeAmazonElasticComputeCloudOperationsApi)[keyof typeof CodeAmazonElasticComputeCloudOperationsApi]
  | (string & {});

export const codeAmazonElasticComputeCloudOperationsApiSchema: EnumSchema<CodeAmazonElasticComputeCloudOperationsApi> =
  s.enumOf<CodeAmazonElasticComputeCloudOperationsApi>(CodeAmazonElasticComputeCloudOperationsApi);
