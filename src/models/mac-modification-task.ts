import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  macSystemIntegrityProtectionConfigurationSchema,
  type MacSystemIntegrityProtectionConfiguration,
} from "./mac-system-integrity-protection-configuration.js";
import { tagSchema, type Tag } from "./tag.js";
import { taskStateSchema, type TaskState } from "./task-state.js";
import { taskTypeSchema, type TaskType } from "./task-type.js";

export type MacModificationTask = {
  /** The ID of the Amazon EC2 Mac instance. */
  instanceId?: string;
  /** The ID of task. */
  macModificationTaskId?: string;
  macSystemIntegrityProtectionConfig?: MacSystemIntegrityProtectionConfiguration;
  /** The date and time the task was created, in the UTC timezone (YYYY-MM-DDThh:mm:ss.sssZ). */
  startTime?: Date;
  /** The tags assigned to the task. */
  tags?: Tag[];
  /** The state of the task. */
  taskState?: TaskState;
  /** The type of task. */
  taskType?: TaskType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const macModificationTaskSchema: Schema<MacModificationTask> = s.object<MacModificationTask>(
  {
    instanceId: s.optional(s.string()),
    macModificationTaskId: s.optional(s.string()),
    macSystemIntegrityProtectionConfig: s.optional(
      s.lazy(() => macSystemIntegrityProtectionConfigurationSchema),
    ),
    startTime: s.optional(s.dateTime()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    taskState: s.optional(s.lazy(() => taskStateSchema)),
    taskType: s.optional(s.lazy(() => taskTypeSchema)),
    _keysMap: {
      instanceId: "InstanceId",
      macModificationTaskId: "MacModificationTaskId",
      macSystemIntegrityProtectionConfig: "MacSystemIntegrityProtectionConfig",
      startTime: "StartTime",
      tags: "Tags",
      taskState: "TaskState",
      taskType: "TaskType",
    },
  },
  { additionalProperties: s.json() },
);
