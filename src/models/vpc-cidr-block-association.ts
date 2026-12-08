import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { vpcCidrBlockStateSchema, type VpcCidrBlockState } from "./vpc-cidr-block-state.js";

export type VpcCidrBlockAssociation = {
  /** The association ID for the IPv4 CIDR block. */
  associationId?: string;
  /** The IPv4 CIDR block. */
  cidrBlock?: string;
  cidrBlockState?: VpcCidrBlockState;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vpcCidrBlockAssociationSchema: Schema<VpcCidrBlockAssociation> =
  s.object<VpcCidrBlockAssociation>(
    {
      associationId: s.optional(s.string()),
      cidrBlock: s.optional(s.string()),
      cidrBlockState: s.optional(s.lazy(() => vpcCidrBlockStateSchema)),
      _keysMap: {
        associationId: "AssociationId",
        cidrBlock: "CidrBlock",
        cidrBlockState: "CidrBlockState",
      },
    },
    { additionalProperties: s.json() },
  );
