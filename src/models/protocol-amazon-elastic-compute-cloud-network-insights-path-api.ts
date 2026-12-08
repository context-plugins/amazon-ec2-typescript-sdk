import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The protocol. */
export const ProtocolAmazonElasticComputeCloudNetworkInsightsPathApi = {
  Tcp: "tcp",
  Udp: "udp",
} as const;
export type ProtocolAmazonElasticComputeCloudNetworkInsightsPathApi =
  | (typeof ProtocolAmazonElasticComputeCloudNetworkInsightsPathApi)[keyof typeof ProtocolAmazonElasticComputeCloudNetworkInsightsPathApi]
  | (string & {});

export const protocolAmazonElasticComputeCloudNetworkInsightsPathApiSchema: EnumSchema<ProtocolAmazonElasticComputeCloudNetworkInsightsPathApi> =
  s.enumOf<ProtocolAmazonElasticComputeCloudNetworkInsightsPathApi>(
    ProtocolAmazonElasticComputeCloudNetworkInsightsPathApi,
  );
