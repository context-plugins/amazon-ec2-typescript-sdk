import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  egressOnlyInternetGatewayEnableSchema,
  type EgressOnlyInternetGatewayEnable,
} from "./egress-only-internet-gateway-enable.js";
import { elasticFileSystemEnableSchema, type ElasticFileSystemEnable } from "./elastic-file-system-enable.js";
import { internetGatewayEnableSchema, type InternetGatewayEnable } from "./internet-gateway-enable.js";
import { lambdaEnableSchema, type LambdaEnable } from "./lambda-enable.js";
import { modeVariantGpfqshSchema, type ModeVariantGpfqsh } from "./mode-variant-gpfqsh.js";
import { natGatewayEnableSchema, type NatGatewayEnable } from "./nat-gateway-enable.js";
import {
  virtualPrivateGatewayEnableSchema,
  type VirtualPrivateGatewayEnable,
} from "./virtual-private-gateway-enable.js";
import { vpcLatticeEnableSchema, type VpcLatticeEnable } from "./vpc-lattice-enable.js";
import { vpcPeeringEnableSchema, type VpcPeeringEnable } from "./vpc-peering-enable.js";

export type ActionModifyAccountVpcEncryptionControlRequest = {
  /** @default "ModifyAccountVpcEncryptionControl" */
  action?: "ModifyAccountVpcEncryptionControl";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The encryption mode for the account encryption control configuration. */
  mode?: ModeVariantGpfqsh;
  /**
   * Specifies whether to exclude internet gateway resource from account-level encryption
   * enforcement.
   */
  internetGateway?: InternetGatewayEnable;
  /**
   * Specifies whether to exclude egress-only internet gateway resource from account-level
   * encryption enforcement.
   */
  egressOnlyInternetGateway?: EgressOnlyInternetGatewayEnable;
  /**
   * Specifies whether to exclude NAT gateway resource from account-level encryption enforcement.
   */
  natGateway?: NatGatewayEnable;
  /**
   * Specifies whether to exclude virtual private gateway resource from account-level encryption
   * enforcement.
   */
  virtualPrivateGateway?: VirtualPrivateGatewayEnable;
  /**
   * Specifies whether to exclude VPC peering connection resource from account-level encryption
   * enforcement.
   */
  vpcPeering?: VpcPeeringEnable;
  /** Specifies whether to exclude Lambda service from account-level encryption enforcement. */
  lambda?: LambdaEnable;
  /** Specifies whether to exclude VPC Lattice service from account-level encryption enforcement. */
  vpcLattice?: VpcLatticeEnable;
  /**
   * Specifies whether to exclude Elastic File System service from account-level encryption
   * enforcement.
   */
  elasticFileSystem?: ElasticFileSystemEnable;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionModifyAccountVpcEncryptionControlRequestSchema: Schema<ActionModifyAccountVpcEncryptionControlRequest> =
  s.object<ActionModifyAccountVpcEncryptionControlRequest>(
    {
      action: s.defaulted(
        s.literal("ModifyAccountVpcEncryptionControl"),
        "ModifyAccountVpcEncryptionControl",
      ),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      mode: s.optional(s.lazy(() => modeVariantGpfqshSchema)),
      internetGateway: s.optional(s.lazy(() => internetGatewayEnableSchema)),
      egressOnlyInternetGateway: s.optional(s.lazy(() => egressOnlyInternetGatewayEnableSchema)),
      natGateway: s.optional(s.lazy(() => natGatewayEnableSchema)),
      virtualPrivateGateway: s.optional(s.lazy(() => virtualPrivateGatewayEnableSchema)),
      vpcPeering: s.optional(s.lazy(() => vpcPeeringEnableSchema)),
      lambda: s.optional(s.lazy(() => lambdaEnableSchema)),
      vpcLattice: s.optional(s.lazy(() => vpcLatticeEnableSchema)),
      elasticFileSystem: s.optional(s.lazy(() => elasticFileSystemEnableSchema)),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        mode: "Mode",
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
