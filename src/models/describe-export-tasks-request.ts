import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type DescribeExportTasksRequest = {
  /** the filters for the export tasks. */
  filters?: Filter[];
  /** The export task IDs. */
  exportTaskIds?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeExportTasksRequestSchema: Schema<DescribeExportTasksRequest> =
  s.object<DescribeExportTasksRequest>(
    {
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      exportTaskIds: s.optional(s.array(s.string())),
      _keysMap: {
        filters: "Filters",
        exportTaskIds: "ExportTaskIds",
      },
    },
    { additionalProperties: s.json() },
  );
