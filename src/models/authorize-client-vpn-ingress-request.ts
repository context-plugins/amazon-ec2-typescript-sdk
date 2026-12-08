import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AuthorizeClientVpnIngressRequest = {
  /** The ID of the Client VPN endpoint. */
  clientVpnEndpointId: string;
  /**
   * The IPv4 address range, in CIDR notation, of the network for which access is being authorized.
   */
  targetNetworkCidr: string;
  /**
   * The ID of the group to grant access to, for example, the Active Directory group or identity
   * provider (IdP) group. Required if AuthorizeAllGroups is false or not specified.
   */
  accessGroupId?: string;
  /**
   * Indicates whether to grant access to all clients. Specify true to grant all clients who
   * successfully establish a VPN connection access to the network. Must be set to true if
   * AccessGroupId is not specified.
   */
  authorizeAllGroups?: boolean;
  /** A brief description of the authorization rule. */
  description?: string;
  /**
   * Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * For more information, see Ensuring idempotency.
   */
  clientToken?: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const authorizeClientVpnIngressRequestSchema: Schema<AuthorizeClientVpnIngressRequest> =
  s.object<AuthorizeClientVpnIngressRequest>(
    {
      clientVpnEndpointId: s.string(),
      targetNetworkCidr: s.string(),
      accessGroupId: s.optional(s.string()),
      authorizeAllGroups: s.optional(s.boolean()),
      description: s.optional(s.string()),
      clientToken: s.optional(s.string()),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        clientVpnEndpointId: "ClientVpnEndpointId",
        targetNetworkCidr: "TargetNetworkCidr",
        accessGroupId: "AccessGroupId",
        authorizeAllGroups: "AuthorizeAllGroups",
        description: "Description",
        clientToken: "ClientToken",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
