import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  transitGatewayRouteAmazonElasticComputeCloudTransitGatewayRouteApiSchema,
  type TransitGatewayRouteAmazonElasticComputeCloudTransitGatewayRouteApi,
} from "./transit-gateway-route-amazon-elastic-compute-cloud-transit-gateway-route-api.js";

export type SearchTransitGatewayRoutesResult = {
  /** Information about the routes. */
  routes?: TransitGatewayRouteAmazonElasticComputeCloudTransitGatewayRouteApi[];
  /** Indicates whether there are additional routes available. */
  additionalRoutesAvailable?: boolean;
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchTransitGatewayRoutesResultSchema: Schema<SearchTransitGatewayRoutesResult> =
  s.object<SearchTransitGatewayRoutesResult>(
    {
      routes: s.optional(
        s.array(s.lazy(() => transitGatewayRouteAmazonElasticComputeCloudTransitGatewayRouteApiSchema)),
      ),
      additionalRoutesAvailable: s.optional(s.boolean()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        routes: "Routes",
        additionalRoutesAvailable: "AdditionalRoutesAvailable",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
