import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { instanceStateChangeSchema, type InstanceStateChange } from "./instance-state-change.js";

export type TerminateInstancesResult = {
  /** Information about the terminated instances. */
  terminatingInstances?: InstanceStateChange[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const terminateInstancesResultSchema: Schema<TerminateInstancesResult> =
  s.object<TerminateInstancesResult>(
    {
      terminatingInstances: s.optional(s.array(s.lazy(() => instanceStateChangeSchema))),
      _keysMap: {
        terminatingInstances: "TerminatingInstances",
      },
    },
    { additionalProperties: s.json() },
  );
