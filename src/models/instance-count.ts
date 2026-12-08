import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  stateAmazonElasticComputeCloudReservedInstancesListingApiSchema,
  type StateAmazonElasticComputeCloudReservedInstancesListingApi,
} from "./state-amazon-elastic-compute-cloud-reserved-instances-listing-api.js";

export type InstanceCount = {
  /** The number of listed Reserved Instances in the state specified by the state. */
  instanceCount?: number;
  /** The states of the listed Reserved Instances. */
  state?: StateAmazonElasticComputeCloudReservedInstancesListingApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceCountSchema: Schema<InstanceCount> = s.object<InstanceCount>(
  {
    instanceCount: s.optional(s.int()),
    state: s.optional(s.lazy(() => stateAmazonElasticComputeCloudReservedInstancesListingApiSchema)),
    _keysMap: {
      instanceCount: "InstanceCount",
      state: "State",
    },
  },
  { additionalProperties: s.json() },
);
