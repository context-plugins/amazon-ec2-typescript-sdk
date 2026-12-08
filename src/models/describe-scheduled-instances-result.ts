import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { scheduledInstanceSchema, type ScheduledInstance } from "./scheduled-instance.js";

export type DescribeScheduledInstancesResult = {
  /**
   * The token required to retrieve the next set of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Information about the Scheduled Instances. */
  scheduledInstanceSet?: ScheduledInstance[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeScheduledInstancesResultSchema: Schema<DescribeScheduledInstancesResult> =
  s.object<DescribeScheduledInstancesResult>(
    {
      nextToken: s.optional(s.string()),
      scheduledInstanceSet: s.optional(s.array(s.lazy(() => scheduledInstanceSchema))),
      _keysMap: {
        nextToken: "NextToken",
        scheduledInstanceSet: "ScheduledInstanceSet",
      },
    },
    { additionalProperties: s.json() },
  );
