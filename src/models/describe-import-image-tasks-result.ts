import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { importImageTaskSchema, type ImportImageTask } from "./import-image-task.js";

export type DescribeImportImageTasksResult = {
  /**
   * A list of zero or more import image tasks that are currently active or were completed or
   * canceled in the previous 7 days.
   */
  importImageTasks?: ImportImageTask[];
  /**
   * The token to use to get the next page of results. This value is null when there are no more
   * results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeImportImageTasksResultSchema: Schema<DescribeImportImageTasksResult> =
  s.object<DescribeImportImageTasksResult>(
    {
      importImageTasks: s.optional(s.array(s.lazy(() => importImageTaskSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        importImageTasks: "ImportImageTasks",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
