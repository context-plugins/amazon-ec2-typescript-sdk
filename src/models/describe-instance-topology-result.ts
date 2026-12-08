import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { instanceTopologySchema, type InstanceTopology } from "./instance-topology.js";

export type DescribeInstanceTopologyResult = {
  /** Information about the topology of each instance. */
  instances?: InstanceTopology[];
  /**
   * The token to include in another request to get the next page of items. This value is null when
   * there are no more items to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeInstanceTopologyResultSchema: Schema<DescribeInstanceTopologyResult> =
  s.object<DescribeInstanceTopologyResult>(
    {
      instances: s.optional(s.array(s.lazy(() => instanceTopologySchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        instances: "Instances",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
