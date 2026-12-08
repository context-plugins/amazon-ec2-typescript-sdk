import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { securityGroupRuleUpdateSchema, type SecurityGroupRuleUpdate } from "./security-group-rule-update.js";

export type ModifySecurityGroupRulesRequest = {
  /** The ID of the security group. */
  groupId: string;
  /** Information about the security group properties to update. */
  securityGroupRules: SecurityGroupRuleUpdate[];
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifySecurityGroupRulesRequestSchema: Schema<ModifySecurityGroupRulesRequest> =
  s.object<ModifySecurityGroupRulesRequest>(
    {
      groupId: s.string(),
      securityGroupRules: s.array(s.lazy(() => securityGroupRuleUpdateSchema)),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        groupId: "GroupId",
        securityGroupRules: "SecurityGroupRules",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
