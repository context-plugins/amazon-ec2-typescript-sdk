import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { instanceStateSchema, type InstanceState } from "./instance-state.js";

export type InstanceStateChange = {
  /** The ID of the instance. */
  instanceId?: string;
  currentState?: InstanceState;
  previousState?: InstanceState;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceStateChangeSchema: Schema<InstanceStateChange> = s.object<InstanceStateChange>(
  {
    instanceId: s.optional(s.string()),
    currentState: s.optional(s.lazy(() => instanceStateSchema)),
    previousState: s.optional(s.lazy(() => instanceStateSchema)),
    _keysMap: {
      instanceId: "InstanceId",
      currentState: "CurrentState",
      previousState: "PreviousState",
    },
  },
  { additionalProperties: s.json() },
);
