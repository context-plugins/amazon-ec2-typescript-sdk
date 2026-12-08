import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MemoryMiBRequest = {
  /** The minimum amount of memory, in MiB. To specify no minimum limit, specify 0. */
  min: number;
  /** The maximum amount of memory, in MiB. To specify no maximum limit, omit this parameter. */
  max?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const memoryMiBRequestSchema: Schema<MemoryMiBRequest> = s.object<MemoryMiBRequest>(
  {
    min: s.int(),
    max: s.optional(s.int()),
    _keysMap: {
      min: "Min",
      max: "Max",
    },
  },
  { additionalProperties: s.json() },
);
