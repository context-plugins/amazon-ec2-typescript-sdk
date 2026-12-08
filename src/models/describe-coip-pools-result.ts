import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { coipPoolSchema, type CoipPool } from "./coip-pool.js";

export type DescribeCoipPoolsResult = {
  /** Information about the address pools. */
  coipPools?: CoipPool[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeCoipPoolsResultSchema: Schema<DescribeCoipPoolsResult> =
  s.object<DescribeCoipPoolsResult>(
    {
      coipPools: s.optional(s.array(s.lazy(() => coipPoolSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        coipPools: "CoipPools",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
