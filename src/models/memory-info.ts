import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MemoryInfo = {
  /** The size of the memory, in MiB. */
  sizeInMiB?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const memoryInfoSchema: Schema<MemoryInfo> = s.object<MemoryInfo>(
  {
    sizeInMiB: s.optional(s.int()),
    _keysMap: {
      sizeInMiB: "SizeInMiB",
    },
  },
  { additionalProperties: s.json() },
);
