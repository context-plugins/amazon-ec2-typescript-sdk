import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionRevokeClientVpnIngressRequest = {
  /** @default "RevokeClientVpnIngress" */
  action?: "RevokeClientVpnIngress";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the Client VPN endpoint with which the authorization rule is associated. */
  clientVpnEndpointId: string;
  /** The IPv4 address range, in CIDR notation, of the network for which access is being removed. */
  targetNetworkCidr: string;
  /** The ID of the Active Directory group for which to revoke access. */
  accessGroupId?: string;
  /**
   * Indicates whether access should be revoked for all groups for a single TargetNetworkCidr that
   * earlier authorized ingress for all groups using AuthorizeAllGroups. This does not impact other
   * authorization rules that allowed ingress to the same TargetNetworkCidr with a specific
   * AccessGroupId.
   */
  revokeAllGroups?: boolean;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionRevokeClientVpnIngressRequestSchema: Schema<ActionRevokeClientVpnIngressRequest> =
  s.object<ActionRevokeClientVpnIngressRequest>(
    {
      action: s.defaulted(s.literal("RevokeClientVpnIngress"), "RevokeClientVpnIngress"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      clientVpnEndpointId: s.string(),
      targetNetworkCidr: s.string(),
      accessGroupId: s.optional(s.string()),
      revokeAllGroups: s.optional(s.boolean()),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        clientVpnEndpointId: "ClientVpnEndpointId",
        targetNetworkCidr: "TargetNetworkCidr",
        accessGroupId: "AccessGroupId",
        revokeAllGroups: "RevokeAllGroups",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
