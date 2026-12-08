import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  clientVpnAuthorizationRuleStatusSchema,
  type ClientVpnAuthorizationRuleStatus,
} from "./client-vpn-authorization-rule-status.js";

export type AuthorizationRule = {
  /** The ID of the Client VPN endpoint with which the authorization rule is associated. */
  clientVpnEndpointId?: string;
  /** A brief description of the authorization rule. */
  description?: string;
  /** The ID of the Active Directory group to which the authorization rule grants access. */
  groupId?: string;
  /** Indicates whether the authorization rule grants access to all clients. */
  accessAll?: boolean;
  /**
   * The IPv4 address range, in CIDR notation, of the network to which the authorization rule
   * applies.
   */
  destinationCidr?: string;
  status?: ClientVpnAuthorizationRuleStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const authorizationRuleSchema: Schema<AuthorizationRule> = s.object<AuthorizationRule>(
  {
    clientVpnEndpointId: s.optional(s.string()),
    description: s.optional(s.string()),
    groupId: s.optional(s.string()),
    accessAll: s.optional(s.boolean()),
    destinationCidr: s.optional(s.string()),
    status: s.optional(s.lazy(() => clientVpnAuthorizationRuleStatusSchema)),
    _keysMap: {
      clientVpnEndpointId: "ClientVpnEndpointId",
      description: "Description",
      groupId: "GroupId",
      accessAll: "AccessAll",
      destinationCidr: "DestinationCidr",
      status: "Status",
    },
  },
  { additionalProperties: s.json() },
);
