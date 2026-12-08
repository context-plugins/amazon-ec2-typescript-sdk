import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  egressOnlyInternetGatewayAmazonElasticComputeCloudOperationsApiSchema,
  type EgressOnlyInternetGatewayAmazonElasticComputeCloudOperationsApi,
} from "./egress-only-internet-gateway-amazon-elastic-compute-cloud-operations-api.js";
import { elasticFileSystemSchema, type ElasticFileSystem } from "./elastic-file-system.js";
import {
  internetGatewayAmazonElasticComputeCloudOperationsApiSchema,
  type InternetGatewayAmazonElasticComputeCloudOperationsApi,
} from "./internet-gateway-amazon-elastic-compute-cloud-operations-api.js";
import { lambdaSchema, type Lambda } from "./lambda.js";
import {
  natGatewayAmazonElasticComputeCloudOperationsApiSchema,
  type NatGatewayAmazonElasticComputeCloudOperationsApi,
} from "./nat-gateway-amazon-elastic-compute-cloud-operations-api.js";
import { virtualPrivateGatewaySchema, type VirtualPrivateGateway } from "./virtual-private-gateway.js";
import { vpcLatticeSchema, type VpcLattice } from "./vpc-lattice.js";
import { vpcPeeringSchema, type VpcPeering } from "./vpc-peering.js";

export type AccountVpcEncryptionControlExclusions = {
  /** The exclusion configuration for internet gateway resource. */
  internetGateway?: InternetGatewayAmazonElasticComputeCloudOperationsApi;
  /** The exclusion configuration for egress-only internet gateway resource. */
  egressOnlyInternetGateway?: EgressOnlyInternetGatewayAmazonElasticComputeCloudOperationsApi;
  /** The exclusion configuration for NAT gateway resource. */
  natGateway?: NatGatewayAmazonElasticComputeCloudOperationsApi;
  /** The exclusion configuration for virtual private gateway resource. */
  virtualPrivateGateway?: VirtualPrivateGateway;
  /** The exclusion configuration for VPC peering connection resource. */
  vpcPeering?: VpcPeering;
  /** The exclusion configuration for Lambda service. */
  lambda?: Lambda;
  /** The exclusion configuration for VPC Lattice service. */
  vpcLattice?: VpcLattice;
  /** The exclusion configuration for Elastic File System service. */
  elasticFileSystem?: ElasticFileSystem;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accountVpcEncryptionControlExclusionsSchema: Schema<AccountVpcEncryptionControlExclusions> =
  s.object<AccountVpcEncryptionControlExclusions>(
    {
      internetGateway: s.optional(s.lazy(() => internetGatewayAmazonElasticComputeCloudOperationsApiSchema)),
      egressOnlyInternetGateway: s.optional(
        s.lazy(() => egressOnlyInternetGatewayAmazonElasticComputeCloudOperationsApiSchema),
      ),
      natGateway: s.optional(s.lazy(() => natGatewayAmazonElasticComputeCloudOperationsApiSchema)),
      virtualPrivateGateway: s.optional(s.lazy(() => virtualPrivateGatewaySchema)),
      vpcPeering: s.optional(s.lazy(() => vpcPeeringSchema)),
      lambda: s.optional(s.lazy(() => lambdaSchema)),
      vpcLattice: s.optional(s.lazy(() => vpcLatticeSchema)),
      elasticFileSystem: s.optional(s.lazy(() => elasticFileSystemSchema)),
      _keysMap: {
        internetGateway: "InternetGateway",
        egressOnlyInternetGateway: "EgressOnlyInternetGateway",
        natGateway: "NatGateway",
        virtualPrivateGateway: "VirtualPrivateGateway",
        vpcPeering: "VpcPeering",
        lambda: "Lambda",
        vpcLattice: "VpcLattice",
        elasticFileSystem: "ElasticFileSystem",
      },
    },
    { additionalProperties: s.json() },
  );
