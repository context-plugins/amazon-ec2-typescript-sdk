import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDeleteIpamPoolRequest = {
  /** @default "DeleteIpamPool" */
  action?: "DeleteIpamPool";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * A check for whether you have the required permissions for the action without actually making
   * the request and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The ID of the pool to delete. */
  ipamPoolId: string;
  /**
   * Enables you to quickly delete an IPAM pool and all resources within that pool, including
   * provisioned CIDRs, allocations, and other pools. You can only use this option to delete pools
   * in the private scope or pools in the public scope with a source resource. A source resource is
   * a resource used to provision CIDRs to a resource planning pool.
   */
  cascade?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDeleteIpamPoolRequestSchema: Schema<ActionDeleteIpamPoolRequest> =
  s.object<ActionDeleteIpamPoolRequest>(
    {
      action: s.defaulted(s.literal("DeleteIpamPool"), "DeleteIpamPool"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      ipamPoolId: s.string(),
      cascade: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        ipamPoolId: "IpamPoolId",
        cascade: "Cascade",
      },
    },
    { additionalProperties: s.json() },
  );
