import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { instanceEventWindowSchema, type InstanceEventWindow } from "./instance-event-window.js";

export type DisassociateInstanceEventWindowResult = {
  instanceEventWindow?: InstanceEventWindow;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const disassociateInstanceEventWindowResultSchema: Schema<DisassociateInstanceEventWindowResult> =
  s.object<DisassociateInstanceEventWindowResult>(
    {
      instanceEventWindow: s.optional(s.lazy(() => instanceEventWindowSchema)),
      _keysMap: {
        instanceEventWindow: "InstanceEventWindow",
      },
    },
    { additionalProperties: s.json() },
  );
