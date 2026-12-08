import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the delta. Valid values: pending | published | failed. */
export const StateAmazonElasticComputeCloudIpamRoutingPolicyRegistrationApi = {
  Pending: "pending",
  Published: "published",
  Failed: "failed",
} as const;
export type StateAmazonElasticComputeCloudIpamRoutingPolicyRegistrationApi =
  | (typeof StateAmazonElasticComputeCloudIpamRoutingPolicyRegistrationApi)[keyof typeof StateAmazonElasticComputeCloudIpamRoutingPolicyRegistrationApi]
  | (string & {});

export const stateAmazonElasticComputeCloudIpamRoutingPolicyRegistrationApiSchema: EnumSchema<StateAmazonElasticComputeCloudIpamRoutingPolicyRegistrationApi> =
  s.enumOf<StateAmazonElasticComputeCloudIpamRoutingPolicyRegistrationApi>(
    StateAmazonElasticComputeCloudIpamRoutingPolicyRegistrationApi,
  );
