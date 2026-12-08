import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { capacityBlockStatusSchema, type CapacityBlockStatus } from "./capacity-block-status.js";

export type DescribeCapacityBlockStatusResult = {
  /** The availability of capacity for a Capacity Block. */
  capacityBlockStatuses?: CapacityBlockStatus[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeCapacityBlockStatusResultSchema: Schema<DescribeCapacityBlockStatusResult> =
  s.object<DescribeCapacityBlockStatusResult>(
    {
      capacityBlockStatuses: s.optional(s.array(s.lazy(() => capacityBlockStatusSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        capacityBlockStatuses: "CapacityBlockStatuses",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
