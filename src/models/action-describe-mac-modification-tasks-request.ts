import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionDescribeMacModificationTasksRequest = {
  /** @default "DescribeMacModificationTasks" */
  action?: "DescribeMacModificationTasks";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /**
   * Specifies one or more filters for the request: instance-id - The ID of the instance for which
   * the task was created. task-state - The state of the task (successful | failed | in-progress |
   * pending). mac-system-integrity-protection-configuration.sip-status - The overall SIP state
   * requested in the task (enabled | disabled). start-time - The date and time the task was
   * created. task-type - The type of task (sip-modification | volume-ownership-delegation).
   */
  filters?: Filter[];
  /** The ID of task. */
  macModificationTaskIds?: string[];
  /**
   * The maximum number of results to return for the request in a single page. The remaining results
   * can be seen by sending another request with the returned nextToken value. This value can be
   * between 5 and 500. If maxResults is given a larger value than 500, you receive an error.
   */
  maxResults?: number;
  /** The token to use to retrieve the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeMacModificationTasksRequestSchema: Schema<ActionDescribeMacModificationTasksRequest> =
  s.object<ActionDescribeMacModificationTasksRequest>(
    {
      action: s.defaulted(s.literal("DescribeMacModificationTasks"), "DescribeMacModificationTasks"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      macModificationTaskIds: s.optional(s.array(s.string())),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        filters: "Filters",
        macModificationTaskIds: "MacModificationTaskIds",
        maxResults: "MaxResults",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
