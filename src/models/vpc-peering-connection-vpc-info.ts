import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { cidrBlockSchema, type CidrBlock } from "./cidr-block.js";
import { ipv6CidrBlockSchema, type Ipv6CidrBlock } from "./ipv6-cidr-block.js";
import {
  vpcPeeringConnectionOptionsDescriptionSchema,
  type VpcPeeringConnectionOptionsDescription,
} from "./vpc-peering-connection-options-description.js";

export type VpcPeeringConnectionVpcInfo = {
  /** The IPv4 CIDR block for the VPC. */
  cidrBlock?: string;
  /** The IPv6 CIDR block for the VPC. */
  ipv6CidrBlockSet?: Ipv6CidrBlock[];
  /** Information about the IPv4 CIDR blocks for the VPC. */
  cidrBlockSet?: CidrBlock[];
  /** The ID of the Amazon Web Services account that owns the VPC. */
  ownerId?: string;
  peeringOptions?: VpcPeeringConnectionOptionsDescription;
  /** The ID of the VPC. */
  vpcId?: string;
  /** The Region in which the VPC is located. */
  region?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vpcPeeringConnectionVpcInfoSchema: Schema<VpcPeeringConnectionVpcInfo> =
  s.object<VpcPeeringConnectionVpcInfo>(
    {
      cidrBlock: s.optional(s.string()),
      ipv6CidrBlockSet: s.optional(s.array(s.lazy(() => ipv6CidrBlockSchema))),
      cidrBlockSet: s.optional(s.array(s.lazy(() => cidrBlockSchema))),
      ownerId: s.optional(s.string()),
      peeringOptions: s.optional(s.lazy(() => vpcPeeringConnectionOptionsDescriptionSchema)),
      vpcId: s.optional(s.string()),
      region: s.optional(s.string()),
      _keysMap: {
        cidrBlock: "CidrBlock",
        ipv6CidrBlockSet: "Ipv6CidrBlockSet",
        cidrBlockSet: "CidrBlockSet",
        ownerId: "OwnerId",
        peeringOptions: "PeeringOptions",
        vpcId: "VpcId",
        region: "Region",
      },
    },
    { additionalProperties: s.json() },
  );
