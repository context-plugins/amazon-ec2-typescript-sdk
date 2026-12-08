import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  inferenceDeviceMemoryInfoSchema,
  type InferenceDeviceMemoryInfo,
} from "./inference-device-memory-info.js";

export type InferenceDeviceInfo = {
  /** The number of Inference accelerators for the instance type. */
  count?: number;
  /** The name of the Inference accelerator. */
  name?: string;
  /** The manufacturer of the Inference accelerator. */
  manufacturer?: string;
  memoryInfo?: InferenceDeviceMemoryInfo;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inferenceDeviceInfoSchema: Schema<InferenceDeviceInfo> = s.object<InferenceDeviceInfo>(
  {
    count: s.optional(s.int()),
    name: s.optional(s.string()),
    manufacturer: s.optional(s.string()),
    memoryInfo: s.optional(s.lazy(() => inferenceDeviceMemoryInfoSchema)),
    _keysMap: {
      count: "Count",
      name: "Name",
      manufacturer: "Manufacturer",
      memoryInfo: "MemoryInfo",
    },
  },
  { additionalProperties: s.json() },
);
