import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { securityGroupRuleSchema, type SecurityGroupRule } from "./security-group-rule.js";

export type AuthorizeSecurityGroupEgressResult = {
  /** Returns true if the request succeeds; otherwise, returns an error. */
  return?: boolean;
  /** Information about the outbound (egress) security group rules that were added. */
  securityGroupRules?: SecurityGroupRule[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const authorizeSecurityGroupEgressResultSchema: Schema<AuthorizeSecurityGroupEgressResult> =
  s.object<AuthorizeSecurityGroupEgressResult>(
    {
      return: s.optional(s.boolean()),
      securityGroupRules: s.optional(s.array(s.lazy(() => securityGroupRuleSchema))),
      _keysMap: {
        return: "Return",
        securityGroupRules: "SecurityGroupRules",
      },
    },
    { additionalProperties: s.json() },
  );
