import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ipPermissionSchema, type IpPermission } from "./ip-permission.js";
import {
  revokedSecurityGroupRuleSchema,
  type RevokedSecurityGroupRule,
} from "./revoked-security-group-rule.js";

export type RevokeSecurityGroupIngressResult = {
  /** Returns true if the request succeeds; otherwise, returns an error. */
  return?: boolean;
  /**
   * The inbound rules that were unknown to the service. In some cases, unknownIpPermissionSet might
   * be in a different format from the request parameter.
   */
  unknownIpPermissions?: IpPermission[];
  /** Details about the revoked security group rules. */
  revokedSecurityGroupRules?: RevokedSecurityGroupRule[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const revokeSecurityGroupIngressResultSchema: Schema<RevokeSecurityGroupIngressResult> =
  s.object<RevokeSecurityGroupIngressResult>(
    {
      return: s.optional(s.boolean()),
      unknownIpPermissions: s.optional(s.array(s.lazy(() => ipPermissionSchema))),
      revokedSecurityGroupRules: s.optional(s.array(s.lazy(() => revokedSecurityGroupRuleSchema))),
      _keysMap: {
        return: "Return",
        unknownIpPermissions: "UnknownIpPermissions",
        revokedSecurityGroupRules: "RevokedSecurityGroupRules",
      },
    },
    { additionalProperties: s.json() },
  );
