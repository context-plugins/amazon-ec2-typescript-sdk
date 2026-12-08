import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDeleteIpamRequest = {
  /** @default "DeleteIpam" */
  action?: "DeleteIpam";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * A check for whether you have the required permissions for the action without actually making
   * the request and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The ID of the IPAM to delete. */
  ipamId: string;
  /**
   * Enables you to quickly delete an IPAM, private scopes, pools in private scopes, and any
   * allocations in the pools in private scopes. You cannot delete the IPAM with this option if
   * there is a pool in your public scope. If you use this option, IPAM does the following:
   * Deallocates any CIDRs allocated to VPC resources (such as VPCs) in pools in private scopes. No
   * VPC resources are deleted as a result of enabling this option. The CIDR associated with the
   * resource will no longer be allocated from an IPAM pool, but the CIDR itself will remain
   * unchanged. Deprovisions all IPv4 CIDRs provisioned to IPAM
   */
  cascade?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDeleteIpamRequestSchema: Schema<ActionDeleteIpamRequest> =
  s.object<ActionDeleteIpamRequest>(
    {
      action: s.defaulted(s.literal("DeleteIpam"), "DeleteIpam"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      ipamId: s.string(),
      cascade: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        ipamId: "IpamId",
        cascade: "Cascade",
      },
    },
    { additionalProperties: s.json() },
  );
