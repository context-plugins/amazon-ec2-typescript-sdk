import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the transit gateway announcement. */
export const StateAmazonElasticComputeCloudTransitGatewayRouteTableAnnouncementApi = {
  Available: "available",
  Pending: "pending",
  Failing: "failing",
  Failed: "failed",
  Deleting: "deleting",
  Deleted: "deleted",
} as const;
export type StateAmazonElasticComputeCloudTransitGatewayRouteTableAnnouncementApi =
  | (typeof StateAmazonElasticComputeCloudTransitGatewayRouteTableAnnouncementApi)[keyof typeof StateAmazonElasticComputeCloudTransitGatewayRouteTableAnnouncementApi]
  | (string & {});

export const stateAmazonElasticComputeCloudTransitGatewayRouteTableAnnouncementApiSchema: EnumSchema<StateAmazonElasticComputeCloudTransitGatewayRouteTableAnnouncementApi> =
  s.enumOf<StateAmazonElasticComputeCloudTransitGatewayRouteTableAnnouncementApi>(
    StateAmazonElasticComputeCloudTransitGatewayRouteTableAnnouncementApi,
  );
