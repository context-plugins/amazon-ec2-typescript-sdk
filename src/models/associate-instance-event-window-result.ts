import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { instanceEventWindowSchema, type InstanceEventWindow } from "./instance-event-window.js";

export type AssociateInstanceEventWindowResult = {
  instanceEventWindow?: InstanceEventWindow;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const associateInstanceEventWindowResultSchema: Schema<AssociateInstanceEventWindowResult> =
  s.object<AssociateInstanceEventWindowResult>(
    {
      instanceEventWindow: s.optional(s.lazy(() => instanceEventWindowSchema)),
      _keysMap: {
        instanceEventWindow: "InstanceEventWindow",
      },
    },
    { additionalProperties: s.json() },
  );
