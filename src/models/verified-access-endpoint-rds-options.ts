import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  protocolAmazonElasticComputeCloudVerifiedAccessEndpointApiSchema,
  type ProtocolAmazonElasticComputeCloudVerifiedAccessEndpointApi,
} from "./protocol-amazon-elastic-compute-cloud-verified-access-endpoint-api.js";

export type VerifiedAccessEndpointRdsOptions = {
  /** The protocol. */
  protocol?: ProtocolAmazonElasticComputeCloudVerifiedAccessEndpointApi;
  /** The port. */
  port?: number;
  /** The ARN of the RDS instance. */
  rdsDbInstanceArn?: string;
  /** The ARN of the DB cluster. */
  rdsDbClusterArn?: string;
  /** The ARN of the RDS proxy. */
  rdsDbProxyArn?: string;
  /** The RDS endpoint. */
  rdsEndpoint?: string;
  /** The IDs of the subnets. */
  subnetIds?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const verifiedAccessEndpointRdsOptionsSchema: Schema<VerifiedAccessEndpointRdsOptions> =
  s.object<VerifiedAccessEndpointRdsOptions>(
    {
      protocol: s.optional(s.lazy(() => protocolAmazonElasticComputeCloudVerifiedAccessEndpointApiSchema)),
      port: s.optional(s.int()),
      rdsDbInstanceArn: s.optional(s.string()),
      rdsDbClusterArn: s.optional(s.string()),
      rdsDbProxyArn: s.optional(s.string()),
      rdsEndpoint: s.optional(s.string()),
      subnetIds: s.optional(s.array(s.string())),
      _keysMap: {
        protocol: "Protocol",
        port: "Port",
        rdsDbInstanceArn: "RdsDbInstanceArn",
        rdsDbClusterArn: "RdsDbClusterArn",
        rdsDbProxyArn: "RdsDbProxyArn",
        rdsEndpoint: "RdsEndpoint",
        subnetIds: "SubnetIds",
      },
    },
    { additionalProperties: s.json() },
  );
