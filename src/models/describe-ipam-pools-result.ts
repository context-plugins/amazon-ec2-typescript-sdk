import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ipamPoolSchema, type IpamPool } from "./ipam-pool.js";

export type DescribeIpamPoolsResult = {
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Information about the IPAM pools. */
  ipamPools?: IpamPool[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeIpamPoolsResultSchema: Schema<DescribeIpamPoolsResult> =
  s.object<DescribeIpamPoolsResult>(
    {
      nextToken: s.optional(s.string()),
      ipamPools: s.optional(s.array(s.lazy(() => ipamPoolSchema))),
      _keysMap: {
        nextToken: "NextToken",
        ipamPools: "IpamPools",
      },
    },
    { additionalProperties: s.json() },
  );
