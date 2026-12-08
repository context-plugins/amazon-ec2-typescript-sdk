import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The protocol. */
export const ProtocolAmazonElasticComputeCloudVerifiedAccessEndpointApi = {
  Http: "http",
  Https: "https",
  Tcp: "tcp",
} as const;
export type ProtocolAmazonElasticComputeCloudVerifiedAccessEndpointApi =
  | (typeof ProtocolAmazonElasticComputeCloudVerifiedAccessEndpointApi)[keyof typeof ProtocolAmazonElasticComputeCloudVerifiedAccessEndpointApi]
  | (string & {});

export const protocolAmazonElasticComputeCloudVerifiedAccessEndpointApiSchema: EnumSchema<ProtocolAmazonElasticComputeCloudVerifiedAccessEndpointApi> =
  s.enumOf<ProtocolAmazonElasticComputeCloudVerifiedAccessEndpointApi>(
    ProtocolAmazonElasticComputeCloudVerifiedAccessEndpointApi,
  );
