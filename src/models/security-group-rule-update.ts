import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  securityGroupRuleRequestSchema,
  type SecurityGroupRuleRequest,
} from "./security-group-rule-request.js";

export type SecurityGroupRuleUpdate = {
  /** The ID of the security group rule. */
  securityGroupRuleId: string;
  securityGroupRule?: SecurityGroupRuleRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const securityGroupRuleUpdateSchema: Schema<SecurityGroupRuleUpdate> =
  s.object<SecurityGroupRuleUpdate>(
    {
      securityGroupRuleId: s.string(),
      securityGroupRule: s.optional(s.lazy(() => securityGroupRuleRequestSchema)),
      _keysMap: {
        securityGroupRuleId: "SecurityGroupRuleId",
        securityGroupRule: "SecurityGroupRule",
      },
    },
    { additionalProperties: s.json() },
  );
