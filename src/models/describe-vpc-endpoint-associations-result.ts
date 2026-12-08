import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { vpcEndpointAssociationSchema, type VpcEndpointAssociation } from "./vpc-endpoint-association.js";

export type DescribeVpcEndpointAssociationsResult = {
  /** Details of the endpoint associations. */
  vpcEndpointAssociations?: VpcEndpointAssociation[];
  /** The pagination token. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeVpcEndpointAssociationsResultSchema: Schema<DescribeVpcEndpointAssociationsResult> =
  s.object<DescribeVpcEndpointAssociationsResult>(
    {
      vpcEndpointAssociations: s.optional(s.array(s.lazy(() => vpcEndpointAssociationSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        vpcEndpointAssociations: "VpcEndpointAssociations",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
