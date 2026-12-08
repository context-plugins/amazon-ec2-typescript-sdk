import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The attribute of the IP address. */
export const AttributeAmazonElasticComputeCloudOperationsApi = {
  DomainName: "domain-name",
} as const;
export type AttributeAmazonElasticComputeCloudOperationsApi =
  | (typeof AttributeAmazonElasticComputeCloudOperationsApi)[keyof typeof AttributeAmazonElasticComputeCloudOperationsApi]
  | (string & {});

export const attributeAmazonElasticComputeCloudOperationsApiSchema: EnumSchema<AttributeAmazonElasticComputeCloudOperationsApi> =
  s.enumOf<AttributeAmazonElasticComputeCloudOperationsApi>(AttributeAmazonElasticComputeCloudOperationsApi);
