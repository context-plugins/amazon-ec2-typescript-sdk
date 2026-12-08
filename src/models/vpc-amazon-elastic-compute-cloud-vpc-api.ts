import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { blockPublicAccessStatesSchema, type BlockPublicAccessStates } from "./block-public-access-states.js";
import { instanceTenancyVpcSchema, type InstanceTenancyVpc } from "./instance-tenancy-vpc.js";
import { stateVpcSchema, type StateVpc } from "./state-vpc.js";
import { tagSchema, type Tag } from "./tag.js";
import { vpcCidrBlockAssociationSchema, type VpcCidrBlockAssociation } from "./vpc-cidr-block-association.js";
import { vpcEncryptionControlSchema, type VpcEncryptionControl } from "./vpc-encryption-control.js";
import {
  vpcIpv6CidrBlockAssociationSchema,
  type VpcIpv6CidrBlockAssociation,
} from "./vpc-ipv6-cidr-block-association.js";

export type VpcAmazonElasticComputeCloudVpcApi = {
  /** The ID of the Amazon Web Services account that owns the VPC. */
  ownerId?: string;
  /** The allowed tenancy of instances launched into the VPC. */
  instanceTenancy?: InstanceTenancyVpc;
  /** Information about the IPv6 CIDR blocks associated with the VPC. */
  ipv6CidrBlockAssociationSet?: VpcIpv6CidrBlockAssociation[];
  /** Information about the IPv4 CIDR blocks associated with the VPC. */
  cidrBlockAssociationSet?: VpcCidrBlockAssociation[];
  /** Indicates whether the VPC is the default VPC. */
  isDefault?: boolean;
  encryptionControl?: VpcEncryptionControl;
  /** Any tags assigned to the VPC. */
  tags?: Tag[];
  blockPublicAccessStates?: BlockPublicAccessStates;
  /** The ID of the VPC. */
  vpcId?: string;
  /** The current state of the VPC. */
  state?: StateVpc;
  /** The primary IPv4 CIDR block for the VPC. */
  cidrBlock?: string;
  /** The ID of the set of DHCP options you've associated with the VPC. */
  dhcpOptionsId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vpcAmazonElasticComputeCloudVpcApiSchema: Schema<VpcAmazonElasticComputeCloudVpcApi> =
  s.object<VpcAmazonElasticComputeCloudVpcApi>(
    {
      ownerId: s.optional(s.string()),
      instanceTenancy: s.optional(s.lazy(() => instanceTenancyVpcSchema)),
      ipv6CidrBlockAssociationSet: s.optional(s.array(s.lazy(() => vpcIpv6CidrBlockAssociationSchema))),
      cidrBlockAssociationSet: s.optional(s.array(s.lazy(() => vpcCidrBlockAssociationSchema))),
      isDefault: s.optional(s.boolean()),
      encryptionControl: s.optional(s.lazy(() => vpcEncryptionControlSchema)),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      blockPublicAccessStates: s.optional(s.lazy(() => blockPublicAccessStatesSchema)),
      vpcId: s.optional(s.string()),
      state: s.optional(s.lazy(() => stateVpcSchema)),
      cidrBlock: s.optional(s.string()),
      dhcpOptionsId: s.optional(s.string()),
      _keysMap: {
        ownerId: "OwnerId",
        instanceTenancy: "InstanceTenancy",
        ipv6CidrBlockAssociationSet: "Ipv6CidrBlockAssociationSet",
        cidrBlockAssociationSet: "CidrBlockAssociationSet",
        isDefault: "IsDefault",
        encryptionControl: "EncryptionControl",
        tags: "Tags",
        blockPublicAccessStates: "BlockPublicAccessStates",
        vpcId: "VpcId",
        state: "State",
        cidrBlock: "CidrBlock",
        dhcpOptionsId: "DhcpOptionsId",
      },
    },
    { additionalProperties: s.json() },
  );
