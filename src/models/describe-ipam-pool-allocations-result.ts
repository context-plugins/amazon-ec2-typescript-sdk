import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ipamPoolAllocationSchema, type IpamPoolAllocation } from "./ipam-pool-allocation.js";

export type DescribeIpamPoolAllocationsResult = {
  /** Information about the IPAM pool allocations. */
  ipamPoolAllocations?: IpamPoolAllocation[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeIpamPoolAllocationsResultSchema: Schema<DescribeIpamPoolAllocationsResult> =
  s.object<DescribeIpamPoolAllocationsResult>(
    {
      ipamPoolAllocations: s.optional(s.array(s.lazy(() => ipamPoolAllocationSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        ipamPoolAllocations: "IpamPoolAllocations",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
