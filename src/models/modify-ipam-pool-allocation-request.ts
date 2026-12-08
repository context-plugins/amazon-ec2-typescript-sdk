import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ModifyIpamPoolAllocationRequest = {
  /**
   * A check for whether you have the required permissions for the action without actually making
   * the request and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The ID of the IPAM pool allocation you want to modify. */
  ipamPoolAllocationId: string;
  /**
   * The new description for the IPAM pool allocation. If you submit a null value, the description
   * is removed from the allocation.
   */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyIpamPoolAllocationRequestSchema: Schema<ModifyIpamPoolAllocationRequest> =
  s.object<ModifyIpamPoolAllocationRequest>(
    {
      dryRun: s.optional(s.boolean()),
      ipamPoolAllocationId: s.string(),
      description: s.optional(s.string()),
      _keysMap: {
        dryRun: "DryRun",
        ipamPoolAllocationId: "IpamPoolAllocationId",
        description: "Description",
      },
    },
    { additionalProperties: s.json() },
  );
