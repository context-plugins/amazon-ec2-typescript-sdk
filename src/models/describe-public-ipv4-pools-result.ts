import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { publicIpv4PoolSchema, type PublicIpv4Pool } from "./public-ipv4-pool.js";

export type DescribePublicIpv4PoolsResult = {
  /** Information about the address pools. */
  publicIpv4Pools?: PublicIpv4Pool[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describePublicIpv4PoolsResultSchema: Schema<DescribePublicIpv4PoolsResult> =
  s.object<DescribePublicIpv4PoolsResult>(
    {
      publicIpv4Pools: s.optional(s.array(s.lazy(() => publicIpv4PoolSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        publicIpv4Pools: "PublicIpv4Pools",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
