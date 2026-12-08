import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  subnetIpv6CidrBlockAssociationSchema,
  type SubnetIpv6CidrBlockAssociation,
} from "./subnet-ipv6-cidr-block-association.js";

export type DisassociateSubnetCidrBlockResult = {
  ipv6CidrBlockAssociation?: SubnetIpv6CidrBlockAssociation;
  /** The ID of the subnet. */
  subnetId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const disassociateSubnetCidrBlockResultSchema: Schema<DisassociateSubnetCidrBlockResult> =
  s.object<DisassociateSubnetCidrBlockResult>(
    {
      ipv6CidrBlockAssociation: s.optional(s.lazy(() => subnetIpv6CidrBlockAssociationSchema)),
      subnetId: s.optional(s.string()),
      _keysMap: {
        ipv6CidrBlockAssociation: "Ipv6CidrBlockAssociation",
        subnetId: "SubnetId",
      },
    },
    { additionalProperties: s.json() },
  );
