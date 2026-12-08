import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { macModificationTaskSchema, type MacModificationTask } from "./mac-modification-task.js";

export type CreateMacSystemIntegrityProtectionModificationTaskResult = {
  macModificationTask?: MacModificationTask;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createMacSystemIntegrityProtectionModificationTaskResultSchema: Schema<CreateMacSystemIntegrityProtectionModificationTaskResult> =
  s.object<CreateMacSystemIntegrityProtectionModificationTaskResult>(
    {
      macModificationTask: s.optional(s.lazy(() => macModificationTaskSchema)),
      _keysMap: {
        macModificationTask: "MacModificationTask",
      },
    },
    { additionalProperties: s.json() },
  );
