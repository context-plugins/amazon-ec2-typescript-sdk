import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  launchTemplateSpotMarketOptionsSchema,
  type LaunchTemplateSpotMarketOptions,
} from "./launch-template-spot-market-options.js";
import {
  marketTypeLaunchTemplateInstanceMarketOptionsSchema,
  type MarketTypeLaunchTemplateInstanceMarketOptions,
} from "./market-type-launch-template-instance-market-options.js";

export type LaunchTemplateInstanceMarketOptionsAmazonElasticComputeCloudOperationsApi = {
  /** The market type. */
  marketType?: MarketTypeLaunchTemplateInstanceMarketOptions;
  spotOptions?: LaunchTemplateSpotMarketOptions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const launchTemplateInstanceMarketOptionsAmazonElasticComputeCloudOperationsApiSchema: Schema<LaunchTemplateInstanceMarketOptionsAmazonElasticComputeCloudOperationsApi> =
  s.object<LaunchTemplateInstanceMarketOptionsAmazonElasticComputeCloudOperationsApi>(
    {
      marketType: s.optional(s.lazy(() => marketTypeLaunchTemplateInstanceMarketOptionsSchema)),
      spotOptions: s.optional(s.lazy(() => launchTemplateSpotMarketOptionsSchema)),
      _keysMap: {
        marketType: "MarketType",
        spotOptions: "SpotOptions",
      },
    },
    { additionalProperties: s.json() },
  );
