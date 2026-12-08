import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  createVerifiedAccessEndpointPortRangeSchema,
  type CreateVerifiedAccessEndpointPortRange,
} from "./create-verified-access-endpoint-port-range.js";
import {
  protocolAmazonElasticComputeCloudVerifiedAccessEndpointApiSchema,
  type ProtocolAmazonElasticComputeCloudVerifiedAccessEndpointApi,
} from "./protocol-amazon-elastic-compute-cloud-verified-access-endpoint-api.js";

export type CreateVerifiedAccessEndpointCidrOptions = {
  /** The protocol. */
  protocol?: ProtocolAmazonElasticComputeCloudVerifiedAccessEndpointApi;
  /** The IDs of the subnets. */
  subnetIds?: string[];
  /** The CIDR. */
  cidr?: string;
  /** The port ranges. */
  portRanges?: CreateVerifiedAccessEndpointPortRange[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createVerifiedAccessEndpointCidrOptionsSchema: Schema<CreateVerifiedAccessEndpointCidrOptions> =
  s.object<CreateVerifiedAccessEndpointCidrOptions>(
    {
      protocol: s.optional(s.lazy(() => protocolAmazonElasticComputeCloudVerifiedAccessEndpointApiSchema)),
      subnetIds: s.optional(s.array(s.string())),
      cidr: s.optional(s.string()),
      portRanges: s.optional(s.array(s.lazy(() => createVerifiedAccessEndpointPortRangeSchema))),
      _keysMap: {
        protocol: "Protocol",
        subnetIds: "SubnetIds",
        cidr: "Cidr",
        portRanges: "PortRanges",
      },
    },
    { additionalProperties: s.json() },
  );
