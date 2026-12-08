import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The tunnel protocol. */
export const ProtocolAmazonElasticComputeCloudTransitGatewayConnectApi = {
  Gre: "gre",
} as const;
export type ProtocolAmazonElasticComputeCloudTransitGatewayConnectApi =
  | (typeof ProtocolAmazonElasticComputeCloudTransitGatewayConnectApi)[keyof typeof ProtocolAmazonElasticComputeCloudTransitGatewayConnectApi]
  | (string & {});

export const protocolAmazonElasticComputeCloudTransitGatewayConnectApiSchema: EnumSchema<ProtocolAmazonElasticComputeCloudTransitGatewayConnectApi> =
  s.enumOf<ProtocolAmazonElasticComputeCloudTransitGatewayConnectApi>(
    ProtocolAmazonElasticComputeCloudTransitGatewayConnectApi,
  );
