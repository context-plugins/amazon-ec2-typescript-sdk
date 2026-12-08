import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { capacityBlockSchema, type CapacityBlock } from "./capacity-block.js";

export type DescribeCapacityBlocksResult = {
  /** The Capacity Blocks. */
  capacityBlocks?: CapacityBlock[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeCapacityBlocksResultSchema: Schema<DescribeCapacityBlocksResult> =
  s.object<DescribeCapacityBlocksResult>(
    {
      capacityBlocks: s.optional(s.array(s.lazy(() => capacityBlockSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        capacityBlocks: "CapacityBlocks",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
