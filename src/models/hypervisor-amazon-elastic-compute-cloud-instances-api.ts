import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The hypervisor type of the instance. The value xen is used for both Xen and Nitro hypervisors.
 */
export const HypervisorAmazonElasticComputeCloudInstancesApi = {
  Ovm: "ovm",
  Xen: "xen",
} as const;
export type HypervisorAmazonElasticComputeCloudInstancesApi =
  | (typeof HypervisorAmazonElasticComputeCloudInstancesApi)[keyof typeof HypervisorAmazonElasticComputeCloudInstancesApi]
  | (string & {});

export const hypervisorAmazonElasticComputeCloudInstancesApiSchema: EnumSchema<HypervisorAmazonElasticComputeCloudInstancesApi> =
  s.enumOf<HypervisorAmazonElasticComputeCloudInstancesApi>(HypervisorAmazonElasticComputeCloudInstancesApi);
