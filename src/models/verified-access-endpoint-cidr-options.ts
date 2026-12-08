import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  protocolAmazonElasticComputeCloudVerifiedAccessEndpointApiSchema,
  type ProtocolAmazonElasticComputeCloudVerifiedAccessEndpointApi,
} from "./protocol-amazon-elastic-compute-cloud-verified-access-endpoint-api.js";
import {
  verifiedAccessEndpointPortRangeSchema,
  type VerifiedAccessEndpointPortRange,
} from "./verified-access-endpoint-port-range.js";

export type VerifiedAccessEndpointCidrOptions = {
  /** The CIDR. */
  cidr?: string;
  /** The port ranges. */
  portRanges?: VerifiedAccessEndpointPortRange[];
  /** The protocol. */
  protocol?: ProtocolAmazonElasticComputeCloudVerifiedAccessEndpointApi;
  /** The IDs of the subnets. */
  subnetIds?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const verifiedAccessEndpointCidrOptionsSchema: Schema<VerifiedAccessEndpointCidrOptions> =
  s.object<VerifiedAccessEndpointCidrOptions>(
    {
      cidr: s.optional(s.string()),
      portRanges: s.optional(s.array(s.lazy(() => verifiedAccessEndpointPortRangeSchema))),
      protocol: s.optional(s.lazy(() => protocolAmazonElasticComputeCloudVerifiedAccessEndpointApiSchema)),
      subnetIds: s.optional(s.array(s.string())),
      _keysMap: {
        cidr: "Cidr",
        portRanges: "PortRanges",
        protocol: "Protocol",
        subnetIds: "SubnetIds",
      },
    },
    { additionalProperties: s.json() },
  );
