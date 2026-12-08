import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The hypervisor for the instance type. */
export const HypervisorAmazonElasticComputeCloudOperationsApi = {
  Nitro: "nitro",
  Xen: "xen",
} as const;
export type HypervisorAmazonElasticComputeCloudOperationsApi =
  | (typeof HypervisorAmazonElasticComputeCloudOperationsApi)[keyof typeof HypervisorAmazonElasticComputeCloudOperationsApi]
  | (string & {});

export const hypervisorAmazonElasticComputeCloudOperationsApiSchema: EnumSchema<HypervisorAmazonElasticComputeCloudOperationsApi> =
  s.enumOf<HypervisorAmazonElasticComputeCloudOperationsApi>(
    HypervisorAmazonElasticComputeCloudOperationsApi,
  );
