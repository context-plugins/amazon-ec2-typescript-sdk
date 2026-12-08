import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { gpuDeviceInfoSchema, type GpuDeviceInfo } from "./gpu-device-info.js";

export type GpuInfo = {
  /** Describes the GPU accelerators for the instance type. */
  gpus?: GpuDeviceInfo[];
  /** The total size of the memory for the GPU accelerators for the instance type, in MiB. */
  totalGpuMemoryInMiB?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const gpuInfoSchema: Schema<GpuInfo> = s.object<GpuInfo>(
  {
    gpus: s.optional(s.array(s.lazy(() => gpuDeviceInfoSchema))),
    totalGpuMemoryInMiB: s.optional(s.int()),
    _keysMap: {
      gpus: "Gpus",
      totalGpuMemoryInMiB: "TotalGpuMemoryInMiB",
    },
  },
  { additionalProperties: s.json() },
);
