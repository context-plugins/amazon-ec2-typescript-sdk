import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SecurityGroupRuleDescription = {
  /** The ID of the security group rule. */
  securityGroupRuleId?: string;
  /** The description of the security group rule. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const securityGroupRuleDescriptionSchema: Schema<SecurityGroupRuleDescription> =
  s.object<SecurityGroupRuleDescription>(
    {
      securityGroupRuleId: s.optional(s.string()),
      description: s.optional(s.string()),
      _keysMap: {
        securityGroupRuleId: "SecurityGroupRuleId",
        description: "Description",
      },
    },
    { additionalProperties: s.json() },
  );
