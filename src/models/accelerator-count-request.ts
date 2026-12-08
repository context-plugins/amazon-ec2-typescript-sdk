import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AcceleratorCountRequest = {
  /** The minimum number of accelerators. To specify no minimum limit, omit this parameter. */
  min?: number;
  /**
   * The maximum number of accelerators. To specify no maximum limit, omit this parameter. To
   * exclude accelerator-enabled instance types, set Max to 0.
   */
  max?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const acceleratorCountRequestSchema: Schema<AcceleratorCountRequest> =
  s.object<AcceleratorCountRequest>(
    {
      min: s.optional(s.int()),
      max: s.optional(s.int()),
      _keysMap: {
        min: "Min",
        max: "Max",
      },
    },
    { additionalProperties: s.json() },
  );
