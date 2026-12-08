import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The operational status of the BGP session. The status enables you to monitor session liveness if
 * you lack monitoring on your router/appliance.
 */
export const StatusAmazonElasticComputeCloudRouteServerPeerApi = {
  Up: "up",
  Down: "down",
} as const;
export type StatusAmazonElasticComputeCloudRouteServerPeerApi =
  | (typeof StatusAmazonElasticComputeCloudRouteServerPeerApi)[keyof typeof StatusAmazonElasticComputeCloudRouteServerPeerApi]
  | (string & {});

export const statusAmazonElasticComputeCloudRouteServerPeerApiSchema: EnumSchema<StatusAmazonElasticComputeCloudRouteServerPeerApi> =
  s.enumOf<StatusAmazonElasticComputeCloudRouteServerPeerApi>(
    StatusAmazonElasticComputeCloudRouteServerPeerApi,
  );
