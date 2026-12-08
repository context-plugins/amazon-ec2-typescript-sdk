import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fpgaDeviceMemoryInfoSchema, type FpgaDeviceMemoryInfo } from "./fpga-device-memory-info.js";

export type FpgaDeviceInfo = {
  /** The name of the FPGA accelerator. */
  name?: string;
  /** The manufacturer of the FPGA accelerator. */
  manufacturer?: string;
  /** The count of FPGA accelerators for the instance type. */
  count?: number;
  memoryInfo?: FpgaDeviceMemoryInfo;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fpgaDeviceInfoSchema: Schema<FpgaDeviceInfo> = s.object<FpgaDeviceInfo>(
  {
    name: s.optional(s.string()),
    manufacturer: s.optional(s.string()),
    count: s.optional(s.int()),
    memoryInfo: s.optional(s.lazy(() => fpgaDeviceMemoryInfoSchema)),
    _keysMap: {
      name: "Name",
      manufacturer: "Manufacturer",
      count: "Count",
      memoryInfo: "MemoryInfo",
    },
  },
  { additionalProperties: s.json() },
);
