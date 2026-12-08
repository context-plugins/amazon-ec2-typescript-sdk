import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { replaceRootVolumeTaskSchema, type ReplaceRootVolumeTask } from "./replace-root-volume-task.js";

export type DescribeReplaceRootVolumeTasksResult = {
  /** Information about the root volume replacement task. */
  replaceRootVolumeTasks?: ReplaceRootVolumeTask[];
  /**
   * The token to include in another request to get the next page of items. This value is null when
   * there are no more items to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeReplaceRootVolumeTasksResultSchema: Schema<DescribeReplaceRootVolumeTasksResult> =
  s.object<DescribeReplaceRootVolumeTasksResult>(
    {
      replaceRootVolumeTasks: s.optional(s.array(s.lazy(() => replaceRootVolumeTaskSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        replaceRootVolumeTasks: "ReplaceRootVolumeTasks",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
