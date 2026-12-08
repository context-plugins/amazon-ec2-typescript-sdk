import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  securityGroupVpcAssociationSchema,
  type SecurityGroupVpcAssociation,
} from "./security-group-vpc-association.js";

export type DescribeSecurityGroupVpcAssociationsResult = {
  /** The security group VPC associations. */
  securityGroupVpcAssociations?: SecurityGroupVpcAssociation[];
  /**
   * The token to include in another request to get the next page of items. This value is null when
   * there are no more items to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeSecurityGroupVpcAssociationsResultSchema: Schema<DescribeSecurityGroupVpcAssociationsResult> =
  s.object<DescribeSecurityGroupVpcAssociationsResult>(
    {
      securityGroupVpcAssociations: s.optional(s.array(s.lazy(() => securityGroupVpcAssociationSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        securityGroupVpcAssociations: "SecurityGroupVpcAssociations",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
