import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { instanceStatusSchema, type InstanceStatus } from "./instance-status.js";

export type DescribeInstanceStatusResult = {
  /** Information about the status of the instances. */
  instanceStatuses?: InstanceStatus[];
  /**
   * The token to include in another request to get the next page of items. This value is null when
   * there are no more items to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeInstanceStatusResultSchema: Schema<DescribeInstanceStatusResult> =
  s.object<DescribeInstanceStatusResult>(
    {
      instanceStatuses: s.optional(s.array(s.lazy(() => instanceStatusSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        instanceStatuses: "InstanceStatuses",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
