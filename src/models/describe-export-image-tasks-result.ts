import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { exportImageTaskSchema, type ExportImageTask } from "./export-image-task.js";

export type DescribeExportImageTasksResult = {
  /** Information about the export image tasks. */
  exportImageTasks?: ExportImageTask[];
  /**
   * The token to use to get the next page of results. This value is null when there are no more
   * results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeExportImageTasksResultSchema: Schema<DescribeExportImageTasksResult> =
  s.object<DescribeExportImageTasksResult>(
    {
      exportImageTasks: s.optional(s.array(s.lazy(() => exportImageTaskSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        exportImageTasks: "ExportImageTasks",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
