import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionReleaseIpamPoolAllocationRequest = {
  /** @default "ReleaseIpamPoolAllocation" */
  action?: "ReleaseIpamPoolAllocation";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * A check for whether you have the required permissions for the action without actually making
   * the request and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The ID of the IPAM pool which contains the allocation you want to release. */
  ipamPoolId: string;
  /** The CIDR of the allocation you want to release. */
  cidr: string;
  /** The ID of the allocation. */
  ipamPoolAllocationId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionReleaseIpamPoolAllocationRequestSchema: Schema<ActionReleaseIpamPoolAllocationRequest> =
  s.object<ActionReleaseIpamPoolAllocationRequest>(
    {
      action: s.defaulted(s.literal("ReleaseIpamPoolAllocation"), "ReleaseIpamPoolAllocation"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      ipamPoolId: s.string(),
      cidr: s.string(),
      ipamPoolAllocationId: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        ipamPoolId: "IpamPoolId",
        cidr: "Cidr",
        ipamPoolAllocationId: "IpamPoolAllocationId",
      },
    },
    { additionalProperties: s.json() },
  );
