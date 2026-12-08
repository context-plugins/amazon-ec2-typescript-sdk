import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The fleet type. The default value is maintain. maintain - The EC2 Fleet places an asynchronous
 * request for your desired capacity, and continues to maintain your desired Spot capacity by
 * replenishing interrupted Spot Instances. request - The EC2 Fleet places an asynchronous one-time
 * request for your desired capacity, but does submit Spot requests in alternative capacity pools if
 * Spot capacity is unavailable, and does not maintain Spot capacity if Spot Instances are
 * interrupted. instant - The EC2 Fleet places a synchronous one-time request for your desired
 * capacity, and returns errors for any in
 */
export const TypeAmazonElasticComputeCloudFleetApi = {
  Request: "request",
  Maintain: "maintain",
  Instant: "instant",
} as const;
export type TypeAmazonElasticComputeCloudFleetApi =
  | (typeof TypeAmazonElasticComputeCloudFleetApi)[keyof typeof TypeAmazonElasticComputeCloudFleetApi]
  | (string & {});

export const typeAmazonElasticComputeCloudFleetApiSchema: EnumSchema<TypeAmazonElasticComputeCloudFleetApi> =
  s.enumOf<TypeAmazonElasticComputeCloudFleetApi>(TypeAmazonElasticComputeCloudFleetApi);
