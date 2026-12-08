import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  protocolAmazonElasticComputeCloudTransitGatewayConnectApiSchema,
  type ProtocolAmazonElasticComputeCloudTransitGatewayConnectApi,
} from "./protocol-amazon-elastic-compute-cloud-transit-gateway-connect-api.js";

export type TransitGatewayConnectOptions = {
  /** The tunnel protocol. */
  protocol?: ProtocolAmazonElasticComputeCloudTransitGatewayConnectApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const transitGatewayConnectOptionsSchema: Schema<TransitGatewayConnectOptions> =
  s.object<TransitGatewayConnectOptions>(
    {
      protocol: s.optional(s.lazy(() => protocolAmazonElasticComputeCloudTransitGatewayConnectApiSchema)),
      _keysMap: {
        protocol: "Protocol",
      },
    },
    { additionalProperties: s.json() },
  );
