import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { targetEnvironmentSchema, type TargetEnvironment } from "./target-environment.js";

export type InstanceExportDetails = {
  /** The ID of the resource being exported. */
  instanceId?: string;
  /** The target virtualization environment. */
  targetEnvironment?: TargetEnvironment;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceExportDetailsSchema: Schema<InstanceExportDetails> = s.object<InstanceExportDetails>(
  {
    instanceId: s.optional(s.string()),
    targetEnvironment: s.optional(s.lazy(() => targetEnvironmentSchema)),
    _keysMap: {
      instanceId: "InstanceId",
      targetEnvironment: "TargetEnvironment",
    },
  },
  { additionalProperties: s.json() },
);
