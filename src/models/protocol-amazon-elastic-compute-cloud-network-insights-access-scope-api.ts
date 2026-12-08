import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ProtocolAmazonElasticComputeCloudNetworkInsightsAccessScopeApi = {
  Tcp: "tcp",
  Udp: "udp",
} as const;
export type ProtocolAmazonElasticComputeCloudNetworkInsightsAccessScopeApi =
  | (typeof ProtocolAmazonElasticComputeCloudNetworkInsightsAccessScopeApi)[keyof typeof ProtocolAmazonElasticComputeCloudNetworkInsightsAccessScopeApi]
  | (string & {});

export const protocolAmazonElasticComputeCloudNetworkInsightsAccessScopeApiSchema: EnumSchema<ProtocolAmazonElasticComputeCloudNetworkInsightsAccessScopeApi> =
  s.enumOf<ProtocolAmazonElasticComputeCloudNetworkInsightsAccessScopeApi>(
    ProtocolAmazonElasticComputeCloudNetworkInsightsAccessScopeApi,
  );
