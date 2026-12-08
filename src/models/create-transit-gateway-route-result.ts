import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  transitGatewayRouteAmazonElasticComputeCloudTransitGatewayRouteApiSchema,
  type TransitGatewayRouteAmazonElasticComputeCloudTransitGatewayRouteApi,
} from "./transit-gateway-route-amazon-elastic-compute-cloud-transit-gateway-route-api.js";

export type CreateTransitGatewayRouteResult = {
  route?: TransitGatewayRouteAmazonElasticComputeCloudTransitGatewayRouteApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createTransitGatewayRouteResultSchema: Schema<CreateTransitGatewayRouteResult> =
  s.object<CreateTransitGatewayRouteResult>(
    {
      route: s.optional(
        s.lazy(() => transitGatewayRouteAmazonElasticComputeCloudTransitGatewayRouteApiSchema),
      ),
      _keysMap: {
        route: "Route",
      },
    },
    { additionalProperties: s.json() },
  );
