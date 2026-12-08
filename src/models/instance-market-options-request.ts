import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  marketTypeAmazonElasticComputeCloudInstancesApiSchema,
  type MarketTypeAmazonElasticComputeCloudInstancesApi,
} from "./market-type-amazon-elastic-compute-cloud-instances-api.js";
import { spotMarketOptionsSchema, type SpotMarketOptions } from "./spot-market-options.js";

export type InstanceMarketOptionsRequest = {
  /** The market type. */
  marketType?: MarketTypeAmazonElasticComputeCloudInstancesApi;
  spotOptions?: SpotMarketOptions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceMarketOptionsRequestSchema: Schema<InstanceMarketOptionsRequest> =
  s.object<InstanceMarketOptionsRequest>(
    {
      marketType: s.optional(s.lazy(() => marketTypeAmazonElasticComputeCloudInstancesApiSchema)),
      spotOptions: s.optional(s.lazy(() => spotMarketOptionsSchema)),
      _keysMap: {
        marketType: "MarketType",
        spotOptions: "SpotOptions",
      },
    },
    { additionalProperties: s.json() },
  );
