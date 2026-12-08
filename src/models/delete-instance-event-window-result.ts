import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  instanceEventWindowStateChangeSchema,
  type InstanceEventWindowStateChange,
} from "./instance-event-window-state-change.js";

export type DeleteInstanceEventWindowResult = {
  instanceEventWindowState?: InstanceEventWindowStateChange;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteInstanceEventWindowResultSchema: Schema<DeleteInstanceEventWindowResult> =
  s.object<DeleteInstanceEventWindowResult>(
    {
      instanceEventWindowState: s.optional(s.lazy(() => instanceEventWindowStateChangeSchema)),
      _keysMap: {
        instanceEventWindowState: "InstanceEventWindowState",
      },
    },
    { additionalProperties: s.json() },
  );
