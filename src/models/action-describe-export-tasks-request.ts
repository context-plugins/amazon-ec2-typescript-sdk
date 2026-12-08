import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionDescribeExportTasksRequest = {
  /** @default "DescribeExportTasks" */
  action?: "DescribeExportTasks";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** the filters for the export tasks. */
  filters?: Filter[];
  /** The export task IDs. */
  exportTaskIds?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeExportTasksRequestSchema: Schema<ActionDescribeExportTasksRequest> =
  s.object<ActionDescribeExportTasksRequest>(
    {
      action: s.defaulted(s.literal("DescribeExportTasks"), "DescribeExportTasks"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      exportTaskIds: s.optional(s.array(s.string())),
      _keysMap: {
        action: "Action",
        version: "Version",
        filters: "Filters",
        exportTaskIds: "ExportTaskIds",
      },
    },
    { additionalProperties: s.json() },
  );
