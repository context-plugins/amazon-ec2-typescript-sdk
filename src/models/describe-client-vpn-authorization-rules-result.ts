import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { authorizationRuleSchema, type AuthorizationRule } from "./authorization-rule.js";

export type DescribeClientVpnAuthorizationRulesResult = {
  /** Information about the authorization rules. */
  authorizationRules?: AuthorizationRule[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeClientVpnAuthorizationRulesResultSchema: Schema<DescribeClientVpnAuthorizationRulesResult> =
  s.object<DescribeClientVpnAuthorizationRulesResult>(
    {
      authorizationRules: s.optional(s.array(s.lazy(() => authorizationRuleSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        authorizationRules: "AuthorizationRules",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
