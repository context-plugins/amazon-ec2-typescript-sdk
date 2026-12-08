import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";
import {
  taskStateReplaceRootVolumeTaskSchema,
  type TaskStateReplaceRootVolumeTask,
} from "./task-state-replace-root-volume-task.js";

export type ReplaceRootVolumeTask = {
  /** The ID of the root volume replacement task. */
  replaceRootVolumeTaskId?: string;
  /** The ID of the instance for which the root volume replacement task was created. */
  instanceId?: string;
  /**
   * The state of the task. The task can be in one of the following states: pending - the
   * replacement volume is being created. in-progress - the original volume is being detached and
   * the replacement volume is being attached. succeeded - the replacement volume has been
   * successfully attached to the instance and the instance is available. failing - the replacement
   * task is in the process of failing. failed - the replacement task has failed but the original
   * root volume is still attached. failing-detached - the replacement task is in the process of
   * failing. The instance might have no root volume attached
   */
  taskState?: TaskStateReplaceRootVolumeTask;
  /** The time the task was started. */
  startTime?: string;
  /** The time the task completed. */
  completeTime?: string;
  /** The tags assigned to the task. */
  tags?: Tag[];
  /** The ID of the AMI used to create the replacement root volume. */
  imageId?: string;
  /** The ID of the snapshot used to create the replacement root volume. */
  snapshotId?: string;
  /**
   * Indicates whether the original root volume is to be deleted after the root volume replacement
   * task completes.
   */
  deleteReplacedRootVolume?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const replaceRootVolumeTaskSchema: Schema<ReplaceRootVolumeTask> = s.object<ReplaceRootVolumeTask>(
  {
    replaceRootVolumeTaskId: s.optional(s.string()),
    instanceId: s.optional(s.string()),
    taskState: s.optional(s.lazy(() => taskStateReplaceRootVolumeTaskSchema)),
    startTime: s.optional(s.string()),
    completeTime: s.optional(s.string()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    imageId: s.optional(s.string()),
    snapshotId: s.optional(s.string()),
    deleteReplacedRootVolume: s.optional(s.boolean()),
    _keysMap: {
      replaceRootVolumeTaskId: "ReplaceRootVolumeTaskId",
      instanceId: "InstanceId",
      taskState: "TaskState",
      startTime: "StartTime",
      completeTime: "CompleteTime",
      tags: "Tags",
      imageId: "ImageId",
      snapshotId: "SnapshotId",
      deleteReplacedRootVolume: "DeleteReplacedRootVolume",
    },
  },
  { additionalProperties: s.json() },
);
