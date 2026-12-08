import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The operation type. This parameter can be used only when the Attribute parameter is
 * launchPermission.
 */
export const OperationTypeAmazonElasticComputeCloudImageAttributeApi = {
  Add: "add",
  Remove: "remove",
} as const;
export type OperationTypeAmazonElasticComputeCloudImageAttributeApi =
  | (typeof OperationTypeAmazonElasticComputeCloudImageAttributeApi)[keyof typeof OperationTypeAmazonElasticComputeCloudImageAttributeApi]
  | (string & {});

export const operationTypeAmazonElasticComputeCloudImageAttributeApiSchema: EnumSchema<OperationTypeAmazonElasticComputeCloudImageAttributeApi> =
  s.enumOf<OperationTypeAmazonElasticComputeCloudImageAttributeApi>(
    OperationTypeAmazonElasticComputeCloudImageAttributeApi,
  );
