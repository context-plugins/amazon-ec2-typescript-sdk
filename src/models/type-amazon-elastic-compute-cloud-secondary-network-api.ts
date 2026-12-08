import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of the secondary network. */
export const TypeAmazonElasticComputeCloudSecondaryNetworkApi = {
  Rdma: "rdma",
} as const;
export type TypeAmazonElasticComputeCloudSecondaryNetworkApi =
  | (typeof TypeAmazonElasticComputeCloudSecondaryNetworkApi)[keyof typeof TypeAmazonElasticComputeCloudSecondaryNetworkApi]
  | (string & {});

export const typeAmazonElasticComputeCloudSecondaryNetworkApiSchema: EnumSchema<TypeAmazonElasticComputeCloudSecondaryNetworkApi> =
  s.enumOf<TypeAmazonElasticComputeCloudSecondaryNetworkApi>(
    TypeAmazonElasticComputeCloudSecondaryNetworkApi,
  );
