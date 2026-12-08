import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { securityGroupRuleSchema, type SecurityGroupRule } from "./security-group-rule.js";

export type DescribeSecurityGroupRulesResult = {
  /** Information about security group rules. */
  securityGroupRules?: SecurityGroupRule[];
  /**
   * The token to include in another request to get the next page of items. This value is null when
   * there are no more items to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeSecurityGroupRulesResultSchema: Schema<DescribeSecurityGroupRulesResult> =
  s.object<DescribeSecurityGroupRulesResult>(
    {
      securityGroupRules: s.optional(s.array(s.lazy(() => securityGroupRuleSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        securityGroupRules: "SecurityGroupRules",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
