import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The snapshot attribute you would like to view. */
export const AttributeAmazonElasticComputeCloudSnapshotAttributeApi = {
  ProductCodes: "productCodes",
  CreateVolumePermission: "createVolumePermission",
} as const;
export type AttributeAmazonElasticComputeCloudSnapshotAttributeApi =
  | (typeof AttributeAmazonElasticComputeCloudSnapshotAttributeApi)[keyof typeof AttributeAmazonElasticComputeCloudSnapshotAttributeApi]
  | (string & {});

export const attributeAmazonElasticComputeCloudSnapshotAttributeApiSchema: EnumSchema<AttributeAmazonElasticComputeCloudSnapshotAttributeApi> =
  s.enumOf<AttributeAmazonElasticComputeCloudSnapshotAttributeApi>(
    AttributeAmazonElasticComputeCloudSnapshotAttributeApi,
  );
