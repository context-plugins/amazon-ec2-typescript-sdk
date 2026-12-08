import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  egressOnlyInternetGatewayExclusionSchema,
  type EgressOnlyInternetGatewayExclusion,
} from "./egress-only-internet-gateway-exclusion.js";
import {
  elasticFileSystemExclusionSchema,
  type ElasticFileSystemExclusion,
} from "./elastic-file-system-exclusion.js";
import {
  internetGatewayExclusionSchema,
  type InternetGatewayExclusion,
} from "./internet-gateway-exclusion.js";
import { lambdaExclusionSchema, type LambdaExclusion } from "./lambda-exclusion.js";
import {
  modeVpcEncryptionControlSchema,
  type ModeVpcEncryptionControl,
} from "./mode-vpc-encryption-control.js";
import { natGatewayExclusionSchema, type NatGatewayExclusion } from "./nat-gateway-exclusion.js";
import {
  virtualPrivateGatewayExclusionSchema,
  type VirtualPrivateGatewayExclusion,
} from "./virtual-private-gateway-exclusion.js";
import { vpcLatticeExclusionSchema, type VpcLatticeExclusion } from "./vpc-lattice-exclusion.js";
import { vpcPeeringExclusionSchema, type VpcPeeringExclusion } from "./vpc-peering-exclusion.js";

export type ActionModifyVpcEncryptionControlRequest = {
  /** @default "ModifyVpcEncryptionControl" */
  action?: "ModifyVpcEncryptionControl";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The ID of the VPC Encryption Control resource to modify. */
  vpcEncryptionControlId: string;
  /** The encryption mode for the VPC Encryption Control configuration. */
  mode?: ModeVpcEncryptionControl;
  /** Specifies whether to exclude internet gateway traffic from encryption enforcement. */
  internetGatewayExclusion?: InternetGatewayExclusion;
  /**
   * Specifies whether to exclude egress-only internet gateway traffic from encryption enforcement.
   */
  egressOnlyInternetGatewayExclusion?: EgressOnlyInternetGatewayExclusion;
  /** Specifies whether to exclude NAT gateway traffic from encryption enforcement. */
  natGatewayExclusion?: NatGatewayExclusion;
  /** Specifies whether to exclude virtual private gateway traffic from encryption enforcement. */
  virtualPrivateGatewayExclusion?: VirtualPrivateGatewayExclusion;
  /** Specifies whether to exclude VPC peering connection traffic from encryption enforcement. */
  vpcPeeringExclusion?: VpcPeeringExclusion;
  /** Specifies whether to exclude Lambda function traffic from encryption enforcement. */
  lambdaExclusion?: LambdaExclusion;
  /** Specifies whether to exclude VPC Lattice traffic from encryption enforcement. */
  vpcLatticeExclusion?: VpcLatticeExclusion;
  /** Specifies whether to exclude Elastic File System traffic from encryption enforcement. */
  elasticFileSystemExclusion?: ElasticFileSystemExclusion;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionModifyVpcEncryptionControlRequestSchema: Schema<ActionModifyVpcEncryptionControlRequest> =
  s.object<ActionModifyVpcEncryptionControlRequest>(
    {
      action: s.defaulted(s.literal("ModifyVpcEncryptionControl"), "ModifyVpcEncryptionControl"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      vpcEncryptionControlId: s.string(),
      mode: s.optional(s.lazy(() => modeVpcEncryptionControlSchema)),
      internetGatewayExclusion: s.optional(s.lazy(() => internetGatewayExclusionSchema)),
      egressOnlyInternetGatewayExclusion: s.optional(s.lazy(() => egressOnlyInternetGatewayExclusionSchema)),
      natGatewayExclusion: s.optional(s.lazy(() => natGatewayExclusionSchema)),
      virtualPrivateGatewayExclusion: s.optional(s.lazy(() => virtualPrivateGatewayExclusionSchema)),
      vpcPeeringExclusion: s.optional(s.lazy(() => vpcPeeringExclusionSchema)),
      lambdaExclusion: s.optional(s.lazy(() => lambdaExclusionSchema)),
      vpcLatticeExclusion: s.optional(s.lazy(() => vpcLatticeExclusionSchema)),
      elasticFileSystemExclusion: s.optional(s.lazy(() => elasticFileSystemExclusionSchema)),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        vpcEncryptionControlId: "VpcEncryptionControlId",
        mode: "Mode",
        internetGatewayExclusion: "InternetGatewayExclusion",
        egressOnlyInternetGatewayExclusion: "EgressOnlyInternetGatewayExclusion",
        natGatewayExclusion: "NatGatewayExclusion",
        virtualPrivateGatewayExclusion: "VirtualPrivateGatewayExclusion",
        vpcPeeringExclusion: "VpcPeeringExclusion",
        lambdaExclusion: "LambdaExclusion",
        vpcLatticeExclusion: "VpcLatticeExclusion",
        elasticFileSystemExclusion: "ElasticFileSystemExclusion",
      },
    },
    { additionalProperties: s.json() },
  );
