import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The state of the task. The task can be in one of the following states: pending - the replacement
 * volume is being created. in-progress - the original volume is being detached and the replacement
 * volume is being attached. succeeded - the replacement volume has been successfully attached to
 * the instance and the instance is available. failing - the replacement task is in the process of
 * failing. failed - the replacement task has failed but the original root volume is still attached.
 * failing-detached - the replacement task is in the process of failing. The instance might have no
 * root volume attached
 */
export const TaskStateReplaceRootVolumeTask = {
  Pending: "pending",
  InProgress: "in-progress",
  Failing: "failing",
  Succeeded: "succeeded",
  Failed: "failed",
  FailedDetached: "failed-detached",
} as const;
export type TaskStateReplaceRootVolumeTask =
  | (typeof TaskStateReplaceRootVolumeTask)[keyof typeof TaskStateReplaceRootVolumeTask]
  | (string & {});

export const taskStateReplaceRootVolumeTaskSchema: EnumSchema<TaskStateReplaceRootVolumeTask> =
  s.enumOf<TaskStateReplaceRootVolumeTask>(TaskStateReplaceRootVolumeTask);
