import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionDescribeBundleTasksRequest = {
  /** @default "DescribeBundleTasks" */
  action?: "DescribeBundleTasks";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The bundle task IDs. Default: Describes all your bundle tasks. */
  bundleIds?: string[];
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /**
   * The filters. bundle-id - The ID of the bundle task. error-code - If the task failed, the error
   * code returned. error-message - If the task failed, the error message returned. instance-id -
   * The ID of the instance. progress - The level of task completion, as a percentage (for example,
   * 20%). s3-bucket - The Amazon S3 bucket to store the AMI. s3-prefix - The beginning of the AMI
   * name. start-time - The time the task started (for example, 2013-09-15T17:15:20.000Z). state -
   * The state of the task (pending | waiting-for-shutdown | bundling | storing | cancelling |
   * complete | failed). update-time - The t
   */
  filters?: Filter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeBundleTasksRequestSchema: Schema<ActionDescribeBundleTasksRequest> =
  s.object<ActionDescribeBundleTasksRequest>(
    {
      action: s.defaulted(s.literal("DescribeBundleTasks"), "DescribeBundleTasks"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      bundleIds: s.optional(s.array(s.string())),
      dryRun: s.optional(s.boolean()),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      _keysMap: {
        action: "Action",
        version: "Version",
        bundleIds: "BundleIds",
        dryRun: "DryRun",
        filters: "Filters",
      },
    },
    { additionalProperties: s.json() },
  );
