import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ipv6PoolSchema, type Ipv6Pool } from "./ipv6-pool.js";

export type DescribeIpv6PoolsResult = {
  /** Information about the IPv6 address pools. */
  ipv6Pools?: Ipv6Pool[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeIpv6PoolsResultSchema: Schema<DescribeIpv6PoolsResult> =
  s.object<DescribeIpv6PoolsResult>(
    {
      ipv6Pools: s.optional(s.array(s.lazy(() => ipv6PoolSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        ipv6Pools: "Ipv6Pools",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
