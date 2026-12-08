import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GpuDeviceMemoryInfo = {
  /** The size of the memory available to the GPU accelerator, in MiB. */
  sizeInMiB?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const gpuDeviceMemoryInfoSchema: Schema<GpuDeviceMemoryInfo> = s.object<GpuDeviceMemoryInfo>(
  {
    sizeInMiB: s.optional(s.int()),
    _keysMap: {
      sizeInMiB: "SizeInMiB",
    },
  },
  { additionalProperties: s.json() },
);
