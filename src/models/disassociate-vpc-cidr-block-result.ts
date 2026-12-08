import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { vpcCidrBlockAssociationSchema, type VpcCidrBlockAssociation } from "./vpc-cidr-block-association.js";
import {
  vpcIpv6CidrBlockAssociationSchema,
  type VpcIpv6CidrBlockAssociation,
} from "./vpc-ipv6-cidr-block-association.js";

export type DisassociateVpcCidrBlockResult = {
  ipv6CidrBlockAssociation?: VpcIpv6CidrBlockAssociation;
  cidrBlockAssociation?: VpcCidrBlockAssociation;
  /** The ID of the VPC. */
  vpcId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const disassociateVpcCidrBlockResultSchema: Schema<DisassociateVpcCidrBlockResult> =
  s.object<DisassociateVpcCidrBlockResult>(
    {
      ipv6CidrBlockAssociation: s.optional(s.lazy(() => vpcIpv6CidrBlockAssociationSchema)),
      cidrBlockAssociation: s.optional(s.lazy(() => vpcCidrBlockAssociationSchema)),
      vpcId: s.optional(s.string()),
      _keysMap: {
        ipv6CidrBlockAssociation: "Ipv6CidrBlockAssociation",
        cidrBlockAssociation: "CidrBlockAssociation",
        vpcId: "VpcId",
      },
    },
    { additionalProperties: s.json() },
  );
