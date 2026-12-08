import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { instanceStateChangeSchema, type InstanceStateChange } from "./instance-state-change.js";

export type StopInstancesResult = {
  /** Information about the stopped instances. */
  stoppingInstances?: InstanceStateChange[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stopInstancesResultSchema: Schema<StopInstancesResult> = s.object<StopInstancesResult>(
  {
    stoppingInstances: s.optional(s.array(s.lazy(() => instanceStateChangeSchema))),
    _keysMap: {
      stoppingInstances: "StoppingInstances",
    },
  },
  { additionalProperties: s.json() },
);
