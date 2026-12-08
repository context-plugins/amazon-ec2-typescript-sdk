import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  launchTemplateSpotMarketOptionsSchema,
  type LaunchTemplateSpotMarketOptions,
} from "./launch-template-spot-market-options.js";
import {
  marketTypeAmazonElasticComputeCloudInstancesApiSchema,
  type MarketTypeAmazonElasticComputeCloudInstancesApi,
} from "./market-type-amazon-elastic-compute-cloud-instances-api.js";

export type LaunchTemplateInstanceMarketOptions = {
  /** The market type. */
  marketType?: MarketTypeAmazonElasticComputeCloudInstancesApi;
  spotOptions?: LaunchTemplateSpotMarketOptions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const launchTemplateInstanceMarketOptionsSchema: Schema<LaunchTemplateInstanceMarketOptions> =
  s.object<LaunchTemplateInstanceMarketOptions>(
    {
      marketType: s.optional(s.lazy(() => marketTypeAmazonElasticComputeCloudInstancesApiSchema)),
      spotOptions: s.optional(s.lazy(() => launchTemplateSpotMarketOptionsSchema)),
      _keysMap: {
        marketType: "MarketType",
        spotOptions: "SpotOptions",
      },
    },
    { additionalProperties: s.json() },
  );
