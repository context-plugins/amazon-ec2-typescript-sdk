import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ipamPoolAllocationSchema, type IpamPoolAllocation } from "./ipam-pool-allocation.js";

export type ModifyIpamPoolAllocationResult = {
  ipamPoolAllocation?: IpamPoolAllocation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyIpamPoolAllocationResultSchema: Schema<ModifyIpamPoolAllocationResult> =
  s.object<ModifyIpamPoolAllocationResult>(
    {
      ipamPoolAllocation: s.optional(s.lazy(() => ipamPoolAllocationSchema)),
      _keysMap: {
        ipamPoolAllocation: "IpamPoolAllocation",
      },
    },
    { additionalProperties: s.json() },
  );
