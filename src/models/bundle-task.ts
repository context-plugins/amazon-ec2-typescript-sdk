import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { bundleTaskErrorSchema, type BundleTaskError } from "./bundle-task-error.js";
import { stateBundleTaskSchema, type StateBundleTask } from "./state-bundle-task.js";
import { storageSchema, type Storage } from "./storage.js";

export type BundleTask = {
  /** The ID of the instance associated with this bundle task. */
  instanceId?: string;
  /** The ID of the bundle task. */
  bundleId?: string;
  /** The state of the task. */
  state?: StateBundleTask;
  /** The time this task started. */
  startTime?: Date;
  /** The time of the most recent update for the task. */
  updateTime?: Date;
  storage?: Storage;
  /** The level of task completion, as a percent (for example, 20%). */
  progress?: string;
  bundleTaskError?: BundleTaskError;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bundleTaskSchema: Schema<BundleTask> = s.object<BundleTask>(
  {
    instanceId: s.optional(s.string()),
    bundleId: s.optional(s.string()),
    state: s.optional(s.lazy(() => stateBundleTaskSchema)),
    startTime: s.optional(s.dateTime()),
    updateTime: s.optional(s.dateTime()),
    storage: s.optional(s.lazy(() => storageSchema)),
    progress: s.optional(s.string()),
    bundleTaskError: s.optional(s.lazy(() => bundleTaskErrorSchema)),
    _keysMap: {
      instanceId: "InstanceId",
      bundleId: "BundleId",
      state: "State",
      startTime: "StartTime",
      updateTime: "UpdateTime",
      storage: "Storage",
      progress: "Progress",
      bundleTaskError: "BundleTaskError",
    },
  },
  { additionalProperties: s.json() },
);
