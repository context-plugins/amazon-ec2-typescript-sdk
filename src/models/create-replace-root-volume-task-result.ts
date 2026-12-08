import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { replaceRootVolumeTaskSchema, type ReplaceRootVolumeTask } from "./replace-root-volume-task.js";

export type CreateReplaceRootVolumeTaskResult = {
  replaceRootVolumeTask?: ReplaceRootVolumeTask;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createReplaceRootVolumeTaskResultSchema: Schema<CreateReplaceRootVolumeTaskResult> =
  s.object<CreateReplaceRootVolumeTaskResult>(
    {
      replaceRootVolumeTask: s.optional(s.lazy(() => replaceRootVolumeTaskSchema)),
      _keysMap: {
        replaceRootVolumeTask: "ReplaceRootVolumeTask",
      },
    },
    { additionalProperties: s.json() },
  );
