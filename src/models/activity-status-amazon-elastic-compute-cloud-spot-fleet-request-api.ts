import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The progress of the Spot Fleet request. If there is an error, the status is error. After all
 * requests are placed, the status is pending_fulfillment. If the size of the fleet is equal to or
 * greater than its target capacity, the status is fulfilled. If the size of the fleet is decreased,
 * the status is pending_termination while Spot Instances are terminating.
 */
export const ActivityStatusAmazonElasticComputeCloudSpotFleetRequestApi = {
  Error: "error",
  PendingFulfillment: "pending_fulfillment",
  PendingTermination: "pending_termination",
  Fulfilled: "fulfilled",
} as const;
export type ActivityStatusAmazonElasticComputeCloudSpotFleetRequestApi =
  | (typeof ActivityStatusAmazonElasticComputeCloudSpotFleetRequestApi)[keyof typeof ActivityStatusAmazonElasticComputeCloudSpotFleetRequestApi]
  | (string & {});

export const activityStatusAmazonElasticComputeCloudSpotFleetRequestApiSchema: EnumSchema<ActivityStatusAmazonElasticComputeCloudSpotFleetRequestApi> =
  s.enumOf<ActivityStatusAmazonElasticComputeCloudSpotFleetRequestApi>(
    ActivityStatusAmazonElasticComputeCloudSpotFleetRequestApi,
  );
