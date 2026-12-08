import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PtrUpdateStatus = {
  /** The value for the PTR record update. */
  value?: string;
  /** The status of the PTR record update. */
  status?: string;
  /** The reason for the PTR record update. */
  reason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ptrUpdateStatusSchema: Schema<PtrUpdateStatus> = s.object<PtrUpdateStatus>(
  {
    value: s.optional(s.string()),
    status: s.optional(s.string()),
    reason: s.optional(s.string()),
    _keysMap: {
      value: "Value",
      status: "Status",
      reason: "Reason",
    },
  },
  { additionalProperties: s.json() },
);
