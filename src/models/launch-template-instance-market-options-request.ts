import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  launchTemplateSpotMarketOptionsRequestSchema,
  type LaunchTemplateSpotMarketOptionsRequest,
} from "./launch-template-spot-market-options-request.js";
import {
  marketTypeAmazonElasticComputeCloudInstancesApiSchema,
  type MarketTypeAmazonElasticComputeCloudInstancesApi,
} from "./market-type-amazon-elastic-compute-cloud-instances-api.js";

export type LaunchTemplateInstanceMarketOptionsRequest = {
  /** The market type. */
  marketType?: MarketTypeAmazonElasticComputeCloudInstancesApi;
  spotOptions?: LaunchTemplateSpotMarketOptionsRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const launchTemplateInstanceMarketOptionsRequestSchema: Schema<LaunchTemplateInstanceMarketOptionsRequest> =
  s.object<LaunchTemplateInstanceMarketOptionsRequest>(
    {
      marketType: s.optional(s.lazy(() => marketTypeAmazonElasticComputeCloudInstancesApiSchema)),
      spotOptions: s.optional(s.lazy(() => launchTemplateSpotMarketOptionsRequestSchema)),
      _keysMap: {
        marketType: "MarketType",
        spotOptions: "SpotOptions",
      },
    },
    { additionalProperties: s.json() },
  );
