import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state. */
export const StateAmazonElasticComputeCloudTransitGatewayRouteTablePropagationApi = {
  Enabling: "enabling",
  Enabled: "enabled",
  Disabling: "disabling",
  Disabled: "disabled",
} as const;
export type StateAmazonElasticComputeCloudTransitGatewayRouteTablePropagationApi =
  | (typeof StateAmazonElasticComputeCloudTransitGatewayRouteTablePropagationApi)[keyof typeof StateAmazonElasticComputeCloudTransitGatewayRouteTablePropagationApi]
  | (string & {});

export const stateAmazonElasticComputeCloudTransitGatewayRouteTablePropagationApiSchema: EnumSchema<StateAmazonElasticComputeCloudTransitGatewayRouteTablePropagationApi> =
  s.enumOf<StateAmazonElasticComputeCloudTransitGatewayRouteTablePropagationApi>(
    StateAmazonElasticComputeCloudTransitGatewayRouteTablePropagationApi,
  );
