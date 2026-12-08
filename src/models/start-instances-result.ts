import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { instanceStateChangeSchema, type InstanceStateChange } from "./instance-state-change.js";

export type StartInstancesResult = {
  /** Information about the started instances. */
  startingInstances?: InstanceStateChange[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startInstancesResultSchema: Schema<StartInstancesResult> = s.object<StartInstancesResult>(
  {
    startingInstances: s.optional(s.array(s.lazy(() => instanceStateChangeSchema))),
    _keysMap: {
      startingInstances: "StartingInstances",
    },
  },
  { additionalProperties: s.json() },
);
