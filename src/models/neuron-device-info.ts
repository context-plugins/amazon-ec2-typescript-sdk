import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { neuronDeviceCoreInfoSchema, type NeuronDeviceCoreInfo } from "./neuron-device-core-info.js";
import { neuronDeviceMemoryInfoSchema, type NeuronDeviceMemoryInfo } from "./neuron-device-memory-info.js";

export type NeuronDeviceInfo = {
  /** The number of neuron accelerators for the instance type. */
  count?: number;
  /** The name of the neuron accelerator. */
  name?: string;
  coreInfo?: NeuronDeviceCoreInfo;
  memoryInfo?: NeuronDeviceMemoryInfo;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const neuronDeviceInfoSchema: Schema<NeuronDeviceInfo> = s.object<NeuronDeviceInfo>(
  {
    count: s.optional(s.int()),
    name: s.optional(s.string()),
    coreInfo: s.optional(s.lazy(() => neuronDeviceCoreInfoSchema)),
    memoryInfo: s.optional(s.lazy(() => neuronDeviceMemoryInfoSchema)),
    _keysMap: {
      count: "Count",
      name: "Name",
      coreInfo: "CoreInfo",
      memoryInfo: "MemoryInfo",
    },
  },
  { additionalProperties: s.json() },
);
