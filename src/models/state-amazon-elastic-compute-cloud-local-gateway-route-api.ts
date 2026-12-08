import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the route. */
export const StateAmazonElasticComputeCloudLocalGatewayRouteApi = {
  Pending: "pending",
  Active: "active",
  Blackhole: "blackhole",
  Deleting: "deleting",
  Deleted: "deleted",
} as const;
export type StateAmazonElasticComputeCloudLocalGatewayRouteApi =
  | (typeof StateAmazonElasticComputeCloudLocalGatewayRouteApi)[keyof typeof StateAmazonElasticComputeCloudLocalGatewayRouteApi]
  | (string & {});

export const stateAmazonElasticComputeCloudLocalGatewayRouteApiSchema: EnumSchema<StateAmazonElasticComputeCloudLocalGatewayRouteApi> =
  s.enumOf<StateAmazonElasticComputeCloudLocalGatewayRouteApi>(
    StateAmazonElasticComputeCloudLocalGatewayRouteApi,
  );
