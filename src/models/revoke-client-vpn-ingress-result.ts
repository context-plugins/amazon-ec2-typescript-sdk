import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  clientVpnAuthorizationRuleStatusSchema,
  type ClientVpnAuthorizationRuleStatus,
} from "./client-vpn-authorization-rule-status.js";

export type RevokeClientVpnIngressResult = {
  status?: ClientVpnAuthorizationRuleStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const revokeClientVpnIngressResultSchema: Schema<RevokeClientVpnIngressResult> =
  s.object<RevokeClientVpnIngressResult>(
    {
      status: s.optional(s.lazy(() => clientVpnAuthorizationRuleStatusSchema)),
      _keysMap: {
        status: "Status",
      },
    },
    { additionalProperties: s.json() },
  );
