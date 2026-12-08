import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of operation to perform to the attribute. */
export const OperationTypeAmazonElasticComputeCloudSnapshotAttributeApi = {
  Add: "add",
  Remove: "remove",
} as const;
export type OperationTypeAmazonElasticComputeCloudSnapshotAttributeApi =
  | (typeof OperationTypeAmazonElasticComputeCloudSnapshotAttributeApi)[keyof typeof OperationTypeAmazonElasticComputeCloudSnapshotAttributeApi]
  | (string & {});

export const operationTypeAmazonElasticComputeCloudSnapshotAttributeApiSchema: EnumSchema<OperationTypeAmazonElasticComputeCloudSnapshotAttributeApi> =
  s.enumOf<OperationTypeAmazonElasticComputeCloudSnapshotAttributeApi>(
    OperationTypeAmazonElasticComputeCloudSnapshotAttributeApi,
  );
