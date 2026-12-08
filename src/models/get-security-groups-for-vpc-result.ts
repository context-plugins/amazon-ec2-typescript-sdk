import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { securityGroupForVpcSchema, type SecurityGroupForVpc } from "./security-group-for-vpc.js";

export type GetSecurityGroupsForVpcResult = {
  /**
   * The token to include in another request to get the next page of items. This value is null when
   * there are no more items to return.
   */
  nextToken?: string;
  /** The security group that can be used by interfaces in the VPC. */
  securityGroupForVpcs?: SecurityGroupForVpc[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getSecurityGroupsForVpcResultSchema: Schema<GetSecurityGroupsForVpcResult> =
  s.object<GetSecurityGroupsForVpcResult>(
    {
      nextToken: s.optional(s.string()),
      securityGroupForVpcs: s.optional(s.array(s.lazy(() => securityGroupForVpcSchema))),
      _keysMap: {
        nextToken: "NextToken",
        securityGroupForVpcs: "SecurityGroupForVpcs",
      },
    },
    { additionalProperties: s.json() },
  );
