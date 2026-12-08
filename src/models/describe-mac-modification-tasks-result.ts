import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { macModificationTaskSchema, type MacModificationTask } from "./mac-modification-task.js";

export type DescribeMacModificationTasksResult = {
  /** Information about the tasks. */
  macModificationTasks?: MacModificationTask[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeMacModificationTasksResultSchema: Schema<DescribeMacModificationTasksResult> =
  s.object<DescribeMacModificationTasksResult>(
    {
      macModificationTasks: s.optional(s.array(s.lazy(() => macModificationTaskSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        macModificationTasks: "MacModificationTasks",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
