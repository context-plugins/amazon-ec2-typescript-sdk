import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { securityGroupSchema, type SecurityGroup } from "./security-group.js";

export type DescribeSecurityGroupsResult = {
  /**
   * The token to include in another request to get the next page of items. This value is null when
   * there are no more items to return.
   */
  nextToken?: string;
  /** Information about the security groups. */
  securityGroups?: SecurityGroup[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeSecurityGroupsResultSchema: Schema<DescribeSecurityGroupsResult> =
  s.object<DescribeSecurityGroupsResult>(
    {
      nextToken: s.optional(s.string()),
      securityGroups: s.optional(s.array(s.lazy(() => securityGroupSchema))),
      _keysMap: {
        nextToken: "NextToken",
        securityGroups: "SecurityGroups",
      },
    },
    { additionalProperties: s.json() },
  );
