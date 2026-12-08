import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AcceleratorTotalMemoryMiB = {
  /**
   * The minimum amount of accelerator memory, in MiB. If this parameter is not specified, there is
   * no minimum limit.
   */
  min?: number;
  /**
   * The maximum amount of accelerator memory, in MiB. If this parameter is not specified, there is
   * no maximum limit.
   */
  max?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const acceleratorTotalMemoryMiBSchema: Schema<AcceleratorTotalMemoryMiB> =
  s.object<AcceleratorTotalMemoryMiB>(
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
