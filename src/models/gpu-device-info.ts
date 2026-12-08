import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { gpuDeviceMemoryInfoSchema, type GpuDeviceMemoryInfo } from "./gpu-device-memory-info.js";

export type GpuDeviceInfo = {
  /** The name of the GPU accelerator. */
  name?: string;
  /** The manufacturer of the GPU accelerator. */
  manufacturer?: string;
  /** The number of GPUs for the instance type. */
  count?: number;
  /** Total number of GPU devices of this type. */
  logicalGpuCount?: number;
  /** The size of each GPU as a fraction of a full GPU, between 0 (excluded) and 1 (included). */
  gpuPartitionSize?: number;
  /** A list of workload types this GPU supports. */
  workloads?: string[];
  memoryInfo?: GpuDeviceMemoryInfo;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const gpuDeviceInfoSchema: Schema<GpuDeviceInfo> = s.object<GpuDeviceInfo>(
  {
    name: s.optional(s.string()),
    manufacturer: s.optional(s.string()),
    count: s.optional(s.int()),
    logicalGpuCount: s.optional(s.int()),
    gpuPartitionSize: s.optional(s.float64()),
    workloads: s.optional(s.array(s.string())),
    memoryInfo: s.optional(s.lazy(() => gpuDeviceMemoryInfoSchema)),
    _keysMap: {
      name: "Name",
      manufacturer: "Manufacturer",
      count: "Count",
      logicalGpuCount: "LogicalGpuCount",
      gpuPartitionSize: "GpuPartitionSize",
      workloads: "Workloads",
      memoryInfo: "MemoryInfo",
    },
  },
  { additionalProperties: s.json() },
);
