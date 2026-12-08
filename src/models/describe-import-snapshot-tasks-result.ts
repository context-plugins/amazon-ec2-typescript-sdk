import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { importSnapshotTaskSchema, type ImportSnapshotTask } from "./import-snapshot-task.js";

export type DescribeImportSnapshotTasksResult = {
  /**
   * A list of zero or more import snapshot tasks that are currently active or were completed or
   * canceled in the previous 7 days.
   */
  importSnapshotTasks?: ImportSnapshotTask[];
  /**
   * The token to use to get the next page of results. This value is null when there are no more
   * results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeImportSnapshotTasksResultSchema: Schema<DescribeImportSnapshotTasksResult> =
  s.object<DescribeImportSnapshotTasksResult>(
    {
      importSnapshotTasks: s.optional(s.array(s.lazy(() => importSnapshotTaskSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        importSnapshotTasks: "ImportSnapshotTasks",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
