import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The operation to perform when evaluating this condition. Valid values include equals, not-equals,
 * contains, and not-contains.
 */
export const OperationAmazonElasticComputeCloudOperationsApi = {
  Equals: "equals",
  NotEquals: "not-equals",
  SubnetOf: "subnet-of",
} as const;
export type OperationAmazonElasticComputeCloudOperationsApi =
  | (typeof OperationAmazonElasticComputeCloudOperationsApi)[keyof typeof OperationAmazonElasticComputeCloudOperationsApi]
  | (string & {});

export const operationAmazonElasticComputeCloudOperationsApiSchema: EnumSchema<OperationAmazonElasticComputeCloudOperationsApi> =
  s.enumOf<OperationAmazonElasticComputeCloudOperationsApi>(OperationAmazonElasticComputeCloudOperationsApi);
