import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { instanceEventWindowSchema, type InstanceEventWindow } from "./instance-event-window.js";

export type DescribeInstanceEventWindowsResult = {
  /** Information about the event windows. */
  instanceEventWindows?: InstanceEventWindow[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeInstanceEventWindowsResultSchema: Schema<DescribeInstanceEventWindowsResult> =
  s.object<DescribeInstanceEventWindowsResult>(
    {
      instanceEventWindows: s.optional(s.array(s.lazy(() => instanceEventWindowSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        instanceEventWindows: "InstanceEventWindows",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
