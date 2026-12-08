import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const InterfaceTypeAmazonElasticComputeCloudOperationsApi = {
  Interface: "interface",
  Efa: "efa",
  EfaOnly: "efa-only",
  Secondary: "secondary",
} as const;
export type InterfaceTypeAmazonElasticComputeCloudOperationsApi =
  | (typeof InterfaceTypeAmazonElasticComputeCloudOperationsApi)[keyof typeof InterfaceTypeAmazonElasticComputeCloudOperationsApi]
  | (string & {});

export const interfaceTypeAmazonElasticComputeCloudOperationsApiSchema: EnumSchema<InterfaceTypeAmazonElasticComputeCloudOperationsApi> =
  s.enumOf<InterfaceTypeAmazonElasticComputeCloudOperationsApi>(
    InterfaceTypeAmazonElasticComputeCloudOperationsApi,
  );
